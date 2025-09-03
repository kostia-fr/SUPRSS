import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { Worker } from 'bullmq';
import IORedis from 'ioredis';
import { ServiceFluxDonnees } from './service-flux-donnees';

@Injectable()
export class WorkerRecuperationFlux implements OnModuleInit {
  private readonly logger = new Logger(WorkerRecuperationFlux.name);
  private worker: Worker;
  private connexionRedis: IORedis;

  constructor(private readonly serviceFluxDonnees: ServiceFluxDonnees) {
    this.connexionRedis = new IORedis({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      maxRetriesPerRequest: 3,
    });
  }

  async onModuleInit() {
    try {
      this.worker = new Worker(
        'recuperation-flux',
        async (job) => {
          const { sourceId } = job.data;
          this.logger.log(`Traitement du job de récupération pour la source ${sourceId}`);

          try {
            // Utiliser un utilisateur système (ID 1) pour les tâches automatiques
            const resultat = await this.serviceFluxDonnees.actualiserSource(1, sourceId);
            this.logger.log(
              `Source ${sourceId} mise à jour avec succès: ${resultat.ajoutés} articles ajoutés`
            );
            return resultat;
          } catch (erreur) {
            this.logger.error(
              `Erreur lors de la mise à jour de la source ${sourceId}: ${erreur.message}`,
              erreur.stack
            );
            throw erreur;
          }
        },
        {
          connection: this.connexionRedis,
          concurrency: 3,
        }
      );

      this.worker.on('completed', (job) => {
        this.logger.log(`Job terminé: ${job.id} pour la source ${job.data.sourceId}`);
      });

      this.worker.on('failed', (job, err) => {
        this.logger.error(`Job échoué: ${job.id} - ${err.message}`);
      });

      this.logger.log('Worker de récupération de flux démarré');
    } catch (erreur) {
      this.logger.error(`Erreur lors du démarrage du worker: ${erreur.message}`);
    }
  }

  async onModuleDestroy() {
    if (this.worker) {
      await this.worker.close();
      this.logger.log('Worker de récupération de flux arrêté');
    }
    if (this.connexionRedis) {
      this.connexionRedis.disconnect();
    }
  }
}