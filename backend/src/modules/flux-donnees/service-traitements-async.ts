import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import IORedis from 'ioredis';

@Injectable()
export class ServiceTraitementsAsync {
  private fileTraitementFlux: Queue;
  private connexionRedis: IORedis;

  constructor() {
    this.connexionRedis = new IORedis({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      maxRetriesPerRequest: 3,
    });

    this.fileTraitementFlux = new Queue('recuperation-flux', {
      connection: this.connexionRedis,
      defaultJobOptions: {
        removeOnComplete: 100,
        removeOnFail: 50,
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
      },
    });
  }

  async programmerRecuperationSource(sourceId: number) {
    const identifiantTache = `source-${sourceId}`;
    
    // Supprimer les tâches existantes pour cette source
    await this.arreterRecuperationSource(sourceId);

    // Programmer une nouvelle tâche récurrente (toutes les heures par défaut)
    await this.fileTraitementFlux.add(
      'recuperer-source',
      { sourceId },
      {
        jobId: identifiantTache,
        repeat: { pattern: '0 */1 * * *' }, // Cron: chaque heure
      }
    );
  }

  async arreterRecuperationSource(sourceId: number) {
    const identifiantTache = `source-${sourceId}`;
    
    // Supprimer toutes les tâches répétitives pour cette source
    const tachesRepetees = await this.fileTraitementFlux.getRepeatableJobs();
    for (const tache of tachesRepetees) {
      if (tache.id === identifiantTache) {
        await this.fileTraitementFlux.removeRepeatableByKey(tache.key);
      }
    }

    // Supprimer les tâches en attente
    const tachesEnAttente = await this.fileTraitementFlux.getJobs(['waiting', 'delayed']);
    for (const tache of tachesEnAttente) {
      if (tache.id === identifiantTache) {
        await tache.remove();
      }
    }
  }

  async obtenirStatutFile() {
    const statistiques = await this.fileTraitementFlux.getJobCounts(
      'waiting', 'active', 'completed', 'failed'
    );
    return statistiques;
  }
}