import { Strategy } from 'passport-jwt';
declare const StrategieJwt_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class StrategieJwt extends StrategieJwt_base {
    constructor();
    validate(donneesJeton: any): Promise<{
        userId: any;
        email: any;
        sub: any;
    }>;
}
export {};
