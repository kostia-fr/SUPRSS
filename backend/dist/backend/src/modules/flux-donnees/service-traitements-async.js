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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceTraitementsAsync = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("bullmq");
const ioredis_1 = __importDefault(require("ioredis"));
let ServiceTraitementsAsync = class ServiceTraitementsAsync {
    constructor() {
        this.connexionRedis = new ioredis_1.default({
            host: process.env.REDIS_HOST || 'localhost',
            port: parseInt(process.env.REDIS_PORT || '6379'),
            maxRetriesPerRequest: 3,
        });
        this.fileTraitementFlux = new bullmq_1.Queue('recuperation-flux', {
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
    async programmerRecuperationSource(sourceId) {
        const identifiantTache = `source-${sourceId}`;
        await this.arreterRecuperationSource(sourceId);
        await this.fileTraitementFlux.add('recuperer-source', { sourceId }, {
            jobId: identifiantTache,
            repeat: { pattern: '0 */1 * * *' },
        });
    }
    async arreterRecuperationSource(sourceId) {
        const identifiantTache = `source-${sourceId}`;
        const tachesRepetees = await this.fileTraitementFlux.getRepeatableJobs();
        for (const tache of tachesRepetees) {
            if (tache.id === identifiantTache) {
                await this.fileTraitementFlux.removeRepeatableByKey(tache.key);
            }
        }
        const tachesEnAttente = await this.fileTraitementFlux.getJobs(['waiting', 'delayed']);
        for (const tache of tachesEnAttente) {
            if (tache.id === identifiantTache) {
                await tache.remove();
            }
        }
    }
    async obtenirStatutFile() {
        const statistiques = await this.fileTraitementFlux.getJobCounts('waiting', 'active', 'completed', 'failed');
        return statistiques;
    }
};
exports.ServiceTraitementsAsync = ServiceTraitementsAsync;
exports.ServiceTraitementsAsync = ServiceTraitementsAsync = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], ServiceTraitementsAsync);
//# sourceMappingURL=service-traitements-async.js.map