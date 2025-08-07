import { DnsServerConfig } from '../types/dns';
export interface Config {
    dns: DnsServerConfig;
    cache?: {
        enabled: boolean;
        ttl: number;
        maxSize: number;
    };
    logging?: {
        level: 'debug' | 'info' | 'warn' | 'error';
        file?: string;
    };
}
export declare class ConfigManager {
    private config;
    private configPath;
    constructor(configPath?: string);
    private loadConfig;
    private getDefaultConfig;
    getDnsConfig(): DnsServerConfig;
    getCacheConfig(): {
        enabled: boolean;
        ttl: number;
        maxSize: number;
    } | undefined;
    getLoggingConfig(): {
        level: "debug" | "info" | "warn" | "error";
        file?: string;
    } | undefined;
    updateDnsServers(servers: string[]): void;
    private saveConfig;
}
//# sourceMappingURL=config.d.ts.map