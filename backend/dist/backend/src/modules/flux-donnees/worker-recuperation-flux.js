"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var WorkerRecuperationFlux_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkerRecuperationFlux = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("bullmq");
const ioredis_1 = __importDefault(require("ioredis"));
const service_flux_donnees_1 = require("./service-flux-donnees");
let WorkerRecuperationFlux = WorkerRecuperationFlux_1 = class WorkerRecuperationFlux {
    constructor(serviceFluxDonnees) {
        this.serviceFluxDonnees = serviceFluxDonnees;
        this.logger = new common_1.Logger(WorkerRecuperationFlux_1.name);
        this.connexionRedis = new ioredis_1.default({
            host: process.env.REDIS_HOST || 'localhost',
            port: parseInt(process.env.REDIS_PORT || '6379'),
            maxRetriesPerRequest: 3,
        });
    }
    async onModuleInit() {
        try {
            this.worker = new bullmq_1.Worker('recuperation-flux', async (job) => {
                const { sourceId } = job.data;
                this.logger.log(`Traitement du job de récupération pour la source ${sourceId}`);
                try {
                    const resultat = await this.serviceFluxDonnees.actualiserSource(1, sourceId);
                    this.logger.log(`Source ${sourceId} mise à jour avec succès: ${resultat.ajoutés} articles ajoutés`);
                    return resultat;
                }
                catch (erreur) {
                    this.logger.error(`Erreur lors de la mise à jour de la source ${sourceId}: ${erreur.message}`, erreur.stack);
                    throw erreur;
                }
            }, {
                connection: this.connexionRedis,
                concurrency: 3,
            });
            this.worker.on('completed', (job) => {
                this.logger.log(`Job terminé: ${job.id} pour la source ${job.data.sourceId}`);
            });
            this.worker.on('failed', (job, err) => {
                this.logger.error(`Job échoué: ${job.id} - ${err.message}`);
            });
            this.logger.log('Worker de récupération de flux démarré');
        }
        catch (erreur) {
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
};
exports.WorkerRecuperationFlux = WorkerRecuperationFlux;
exports.WorkerRecuperationFlux = WorkerRecuperationFlux = WorkerRecuperationFlux_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [service_flux_donnees_1.ServiceFluxDonnees])
], WorkerRecuperationFlux);
//# sourceMappingURL=worker-recuperation-flux.js.map