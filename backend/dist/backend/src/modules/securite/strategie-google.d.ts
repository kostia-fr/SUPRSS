import { Strategy, VerifyCallback } from 'passport-google-oauth20';
declare const StrategieGoogle_base: new (...args: [options: import("passport-google-oauth20").StrategyOptionsWithRequest] | [options: import("passport-google-oauth20").StrategyOptions] | [options: import("passport-google-oauth20").StrategyOptions] | [options: import("passport-google-oauth20").StrategyOptionsWithRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class StrategieGoogle extends StrategieGoogle_base {
    constructor();
    validate(jetonAcces: string, jetonRafraichissement: string, profil: any, done: VerifyCallback): Promise<any>;
}
export {};
