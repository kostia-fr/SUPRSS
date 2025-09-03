import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
export declare class GardeWebSocketJwt implements CanActivate {
    private readonly serviceJwt;
    constructor(serviceJwt: JwtService);
    canActivate(context: ExecutionContext): boolean;
    private extraireJeton;
}
