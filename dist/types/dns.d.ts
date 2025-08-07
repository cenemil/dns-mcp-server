export type DnsRecordType = 'A' | 'AAAA' | 'CNAME' | 'MX' | 'TXT' | 'NS' | 'SOA' | 'PTR' | 'SRV' | 'CAA';
export interface DnsRecord {
    type: DnsRecordType;
    name: string;
    value: string | string[];
    ttl?: number;
    priority?: number;
    weight?: number;
    port?: number;
}
export interface DnsLookupResult {
    domain: string;
    recordType: DnsRecordType;
    records: DnsRecord[];
    queryTime: number;
    server?: string;
    timestamp: string;
}
export interface DnsError {
    code: string;
    message: string;
    domain?: string;
    recordType?: DnsRecordType;
}
export interface DnsServerConfig {
    servers: string[];
    timeout?: number;
    retries?: number;
    useTCP?: boolean;
}
export interface BatchDnsQuery {
    domain: string;
    recordTypes: DnsRecordType[];
}
export interface BatchDnsResult {
    results: DnsLookupResult[];
    errors: DnsError[];
    totalTime: number;
}
//# sourceMappingURL=dns.d.ts.map