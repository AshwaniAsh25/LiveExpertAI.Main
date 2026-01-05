import { HubConnection, HubConnectionBuilder, LogLevel, HttpTransportType } from '@microsoft/signalr';

class SignalRService {
    private connection: HubConnection | null = null;
    private static instance: SignalRService;

    private constructor() { }

    public static getInstance(): SignalRService {
        if (!SignalRService.instance) {
            SignalRService.instance = new SignalRService();
        }
        return SignalRService.instance;
    }

    public async startConnection(token: string): Promise<void> {
        if (this.connection) return;

        // Hub URL from environment variables
        const hubUrl = `${import.meta.env.VITE_SIGNALR_HUB_URL}/chat`;

        this.connection = new HubConnectionBuilder()
            .withUrl(hubUrl, {
                accessTokenFactory: () => token,
                skipNegotiation: true,
                transport: HttpTransportType.WebSockets
            })
            .withAutomaticReconnect()
            .configureLogging(LogLevel.Information)
            .build();

        try {
            await this.connection.start();
            console.log('SignalR Connected.');
        } catch (err) {
            console.error('SignalR Connection Error: ', err);
            // Retry logic could go here
        }
    }

    public stopConnection(): void {
        if (this.connection) {
            this.connection.stop();
            this.connection = null;
        }
    }

    public on(methodName: string, newMethod: (...args: any[]) => void): void {
        if (this.connection) {
            this.connection.on(methodName, newMethod);
        }
    }

    public off(methodName: string): void {
        if (this.connection) {
            this.connection.off(methodName);
        }
    }

    public async invoke(methodName: string, ...args: any[]): Promise<any> {
        if (this.connection) {
            return this.connection.invoke(methodName, ...args);
        }
        return Promise.reject('No connection');
    }

    public getConnectionState() {
        return this.connection?.state;
    }
}

export const signalRService = SignalRService.getInstance();
