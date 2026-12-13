export declare class MailService {
    private logger;
    send(to: string, subject: string, text: string): Promise<boolean>;
}
