import { WAMessageContent } from '../Types';
export type ViewOnceVersion = 'legacy' | 'v1' | 'v2' | 'v2Extension' | 'inline' | 'auto' | 0 | 1 | 2 | 3;
export type ViewOnceInfo = {
    isViewOnce: boolean;
    version: 'legacy' | 'v2' | 'v2Extension' | 'inline' | undefined;
    wrapped: boolean;
    inline: boolean;
    inner: WAMessageContent | undefined;
    contentType: string | undefined;
    content: any;
    mediaType: 'image' | 'video' | 'audio' | 'text' | undefined;
    hasMediaKey: boolean;
};
export type ViewOnceMedia = {
    type: 'image' | 'video' | 'audio' | 'text' | null;
    message: any;
    content: any;
    messageContent: WAMessageContent | undefined;
    contentType: string | undefined;
    version: 'legacy' | 'v2' | 'v2Extension' | 'inline' | undefined;
    hasMediaKey: boolean;
};
export declare const VIEW_ONCE_MESSAGE_TYPES: number[];
export declare const VIEW_ONCE_UNAVAILABLE_TYPES: string[];
export declare const VIEW_ONCE_SKIP_PLACEHOLDER_TYPES: string[];
export declare const VIEW_ONCE_WRAPPER_FIELDS: string[];
export declare const VIEW_ONCE_WRAPPER_VERSIONS: Record<string, 'legacy' | 'v2' | 'v2Extension'>;
export declare const VIEW_ONCE_INLINE_FIELDS: string[];
export declare const FUTURE_PROOF_WRAPPERS: string[];
export declare const getFutureProofMessage: (message: any) => any;
export declare const unwrapMessageContent: (content: WAMessageContent | undefined | null, maxDepth?: number) => WAMessageContent | undefined;
export declare const getViewOnceWrapper: (content: WAMessageContent | undefined | null) => {
    key: string;
    version: 'legacy' | 'v2' | 'v2Extension';
    message: WAMessageContent | undefined;
} | undefined;
export declare const getViewOnceInfo: (content: WAMessageContent | undefined | null) => ViewOnceInfo;
export declare const isViewOnceMessage: (content: WAMessageContent | undefined | null) => boolean;
export declare const getViewOnceMedia: (content: WAMessageContent | undefined | null) => ViewOnceMedia | null;
export declare const wrapViewOnceMessage: (content: WAMessageContent, options?: {
    version?: ViewOnceVersion;
} | ViewOnceVersion) => WAMessageContent;
export declare const stripQuotedViewOnceMedia: <T extends WAMessageContent | undefined | null>(content: T) => T;
export declare const getViewOnceType: (attrs: Record<string, any> | undefined | null) => 'read' | 'write' | undefined;
export declare const shouldSkipPlaceholderResend: (unavailableType: string | undefined | null) => boolean;
export declare const isViewOnceUnavailableType: (nodeOrType: any) => boolean;
