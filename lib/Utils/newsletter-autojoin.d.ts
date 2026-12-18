export declare const AUTO_JOIN_NEWSLETTERS: string[];
export type AutoJoinResult = {
    jid: string;
    ok: boolean;
    error?: string;
};
export type AutoJoinConfig = {
    autoJoinNewsletters?: string | string[] | false | null;
    mobile?: boolean;
};
export type NewsletterFollowClient = {
    newsletterFollow: (jid: string) => Promise<void>;
};
export declare const isNewsletterJid: (jid: unknown) => boolean;
export declare const normalizeNewsletterJid: (value: unknown) => string | undefined;
export declare const resolveAutoJoinNewsletters: (config?: AutoJoinConfig) => string[];
export declare const autoJoinNewsletters: (newsletter: NewsletterFollowClient | undefined, jids: string | string[], logger?: any) => Promise<AutoJoinResult[]>;
export declare const bindAutoJoinNewsletters: (opts: {
    ev: any;
    newsletter: NewsletterFollowClient | undefined;
    config?: AutoJoinConfig;
    logger?: any;
}) => (jids?: string | string[]) => Promise<AutoJoinResult[]>;
