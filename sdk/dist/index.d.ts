export declare class AREntityClient {
    private apiUrl;
    private apiKey?;
    constructor(config: {
        apiUrl: string;
        apiKey?: string;
    });
    analyzeCode(code: string, options?: {
        role?: string;
        username?: string;
    }): Promise<any>;
    scanSecurity(projectPath: string, username?: string): Promise<any>;
    analyzeSBOM(projectPath: string, username?: string): Promise<any>;
    getMetrics(username: string): Promise<any>;
}
export default AREntityClient;
