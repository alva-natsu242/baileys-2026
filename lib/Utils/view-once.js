"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isViewOnceUnavailableType = exports.shouldSkipPlaceholderResend = exports.VIEW_ONCE_SKIP_PLACEHOLDER_TYPES = exports.getViewOnceType = exports.stripQuotedViewOnceMedia = exports.wrapViewOnceMessage = exports.getViewOnceMedia = exports.getViewOnceInfo = exports.isViewOnceMessage = exports.getViewOnceWrapper = exports.unwrapMessageContent = exports.getFutureProofMessage = exports.FUTURE_PROOF_WRAPPERS = exports.VIEW_ONCE_INLINE_FIELDS = exports.VIEW_ONCE_WRAPPER_VERSIONS = exports.VIEW_ONCE_WRAPPER_FIELDS = exports.VIEW_ONCE_UNAVAILABLE_TYPES = exports.VIEW_ONCE_MESSAGE_TYPES = void 0;
/**
 * Helpers « vue unique » (view once) alignés sur le comportement observé
 * côté WhatsApp (Android 2.26.41.6) :
 *  - wrappers legacy : viewOnceMessage (37), viewOnceMessageV2 (55),
 *    viewOnceMessageV2Extension (59), tous de la forme { message }
 *  - champ inline viewOnce sur ImageMessage (25), VideoMessage (20),
 *    AudioMessage (21) et ExtendedTextMessage (30)
 *  - déballage générique partagé avec ephemeralMessage, editedMessage,
 *    documentWithCaptionMessage, botInvokeMessage, groupMentionedMessage…
 *  - signalisation disponible : <unavailable type="view_once"> et
 *    <unavailable type="view_once_unavailable_fanout">
 *  - jeton d'attribut view_once="read"|"write" sur <enc>
 */
/** Types de message WhatsApp pour les contenus vue unique (image, vidéo, texte, audio). */
exports.VIEW_ONCE_MESSAGE_TYPES = [42, 43, 78, 82];
/** Types de nœuds <unavailable> pour lesquels aucun renvoi de placeholder n'est demandé. */
exports.VIEW_ONCE_UNAVAILABLE_TYPES = ['view_once', 'view_once_unavailable_fanout'];
/** Types d'<unavailable> qui ne doivent jamais déclencher de demande de renvoi (comme WA Web). */
exports.VIEW_ONCE_SKIP_PLACEHOLDER_TYPES = [
    'bot_unavailable_fanout',
    'hosted_unavailable_fanout',
    'view_once_unavailable_fanout'
];
/** Champs de Message qui portent un wrapper vue unique. */
exports.VIEW_ONCE_WRAPPER_FIELDS = ['viewOnceMessage', 'viewOnceMessageV2', 'viewOnceMessageV2Extension'];
/** Correspondance champ wrapper -> génération du protocole. */
exports.VIEW_ONCE_WRAPPER_VERSIONS = {
    viewOnceMessage: 'legacy',
    viewOnceMessageV2: 'v2',
    viewOnceMessageV2Extension: 'v2Extension'
};
/** Champs de contenu qui acceptent le booléen inline `viewOnce`. */
exports.VIEW_ONCE_INLINE_FIELDS = ['imageMessage', 'videoMessage', 'audioMessage', 'extendedTextMessage'];
/** Wrappers génériques « future proof » (table de déballage partagée, comme côté WhatsApp). */
exports.FUTURE_PROOF_WRAPPERS = [
    'ephemeralMessage',
    'viewOnceMessage',
    'documentWithCaptionMessage',
    'viewOnceMessageV2',
    'viewOnceMessageV2Extension',
    'editedMessage',
    'associatedChildMessage',
    'groupStatusMessage',
    'groupStatusMessageV2',
    'groupMentionedMessage',
    'botInvokeMessage'
];
const MAX_UNWRAP_DEPTH = 10;
const MEDIA_TYPE_BY_FIELD = {
    imageMessage: 'image',
    videoMessage: 'video',
    audioMessage: 'audio',
    extendedTextMessage: 'text'
};
const QUOTED_STRIP_FIELDS = ['mediaKey', 'fileSha256', 'fileEncSha256', 'directPath'];
const getFutureProofMessage = (message) => {
    if (!message || typeof message !== 'object') {
        return undefined;
    }
    for (const key of exports.FUTURE_PROOF_WRAPPERS) {
        if (message[key]) {
            return message[key];
        }
    }
    return undefined;
};
exports.getFutureProofMessage = getFutureProofMessage;
/**
 * Déballe récursivement les wrappers (view once, éphémère, édité, …).
 * Gère l'imbrication dans n'importe quel ordre :
 * ephemeralMessage{viewOnceMessageV2{imageMessage{viewOnce}}} et l'inverse.
 */
const unwrapMessageContent = (content, maxDepth = MAX_UNWRAP_DEPTH) => {
    if (!content) {
        return undefined;
    }
    let current = content;
    for (let i = 0; i < maxDepth; i++) {
        const inner = getFutureProofMessage(current);
        if (!inner) {
            break;
        }
        current = inner.message;
    }
    return current;
};
exports.unwrapMessageContent = unwrapMessageContent;
/** Retourne le premier wrapper vue unique rencontré (en traversant les autres wrappers). */
const getViewOnceWrapper = (content) => {
    let current = content;
    for (let i = 0; i < MAX_UNWRAP_DEPTH && current && typeof current === 'object'; i++) {
        for (const key of exports.VIEW_ONCE_WRAPPER_FIELDS) {
            if (current[key]) {
                return { key, version: exports.VIEW_ONCE_WRAPPER_VERSIONS[key], message: current[key].message };
            }
        }
        const next = getFutureProofMessage(current);
        if (!next) {
            break;
        }
        current = next.message;
    }
    return undefined;
};
exports.getViewOnceWrapper = getViewOnceWrapper;
/**
 * Décrit un contenu au regard de la vue unique.
 * @returns {{ isViewOnce: boolean, version: string|undefined, wrapped: boolean, inline: boolean,
 *   inner: any, contentType: string|undefined, content: any, mediaType: string|undefined,
 *   hasMediaKey: boolean }}
 */
const getViewOnceInfo = (content) => {
    if (!content || typeof content !== 'object') {
        return {
            isViewOnce: false,
            version: undefined,
            wrapped: false,
            inline: false,
            inner: undefined,
            contentType: undefined,
            content: undefined,
            mediaType: undefined,
            hasMediaKey: false
        };
    }
    const wrapper = getViewOnceWrapper(content);
    const inner = (0, exports.unwrapMessageContent)(content);
    let contentType;
    let leaf;
    if (inner && typeof inner === 'object') {
        contentType = Object.keys(inner).find(k => k === 'conversation' || k.includes('Message'));
        if (contentType && inner[contentType] && typeof inner[contentType] === 'object') {
            leaf = inner[contentType];
        }
    }
    const inline = !!(leaf && leaf.viewOnce === true);
    const wrapped = !!wrapper;
    const version = wrapper ? wrapper.version : inline ? 'inline' : undefined;
    return {
        isViewOnce: wrapped || inline,
        version,
        wrapped,
        inline,
        inner,
        contentType,
        content: leaf,
        mediaType: contentType ? MEDIA_TYPE_BY_FIELD[contentType] : undefined,
        hasMediaKey: !!(leaf && leaf.mediaKey)
    };
};
exports.getViewOnceInfo = getViewOnceInfo;
/** Vrai si le contenu est un message vue unique (wrapper, champ inline, ou les deux). */
const isViewOnceMessage = (content) => (0, exports.getViewOnceInfo)(content).isViewOnce;
exports.isViewOnceMessage = isViewOnceMessage;
/**
 * Extrait le média/texte vue unique d'un contenu.
 * Retourne null si le contenu n'est pas une vue unique ; sinon
 * { type: 'image'|'video'|'audio'|'text'|null, message, content, messageContent, version, hasMediaKey }.
 */
const getViewOnceMedia = (content) => {
    const info = (0, exports.getViewOnceInfo)(content);
    if (!info.isViewOnce) {
        return null;
    }
    const leaf = info.content || (info.inner && info.inner[info.contentType]);
    return {
        type: info.mediaType || null,
        message: leaf,
        content: leaf,
        messageContent: info.inner,
        contentType: info.contentType,
        version: info.version,
        hasMediaKey: info.hasMediaKey
    };
};
exports.getViewOnceMedia = getViewOnceMedia;
const normalizeViewOnceVersion = (version) => {
    switch (version) {
        case undefined:
        case null:
        case '':
        case 'legacy':
        case 'v1':
        case 1:
            return 'legacy';
        case 'v2':
        case 2:
            return 'v2';
        case 'v2Extension':
        case 'extension':
        case 3:
            return 'v2Extension';
        case 'inline':
        case 'inline-only':
        case 0:
            return 'inline';
        case 'auto':
            return 'auto';
        default:
            return 'legacy';
    }
};
/**
 * Emballe un contenu en message vue unique.
 * @param content contenu « nu » (ex. { imageMessage: { ... } })
 * @param options.version
 *   - 'legacy' (défaut) : { viewOnceMessage: { message } }
 *   - 'v2'              : { viewOnceMessageV2: { message } }
 *   - 'v2Extension'     : { viewOnceMessageV2Extension: { message } }
 *   - 'inline'          : champ inline `viewOnce: true` seul, sans wrapper
 *                         (comportement Android actuel, flag 8784 activé)
 *   - 'auto'            : inline pour image/vidéo/audio/texte, wrapper legacy sinon
 * Pour les versions avec wrapper, le champ inline `viewOnce: true` est aussi posé
 * sur le média/texte (comportement WhatsApp quand le flag 8784 est désactivé).
 * Les contenus non pris en charge par le champ inline (boutons, interactif, …)
 * retombent toujours sur le wrapper legacy (future-proof).
 */
const wrapViewOnceMessage = (content, options = {}) => {
    const version = normalizeViewOnceVersion(options.version !== undefined ? options.version : options);
    const contentType = content && typeof content === 'object'
        ? exports.VIEW_ONCE_INLINE_FIELDS.find(k => content[k] && typeof content[k] === 'object')
        : undefined;
    const inlineCapable = !!contentType;
    let resolved = version;
    if (resolved === 'auto') {
        resolved = inlineCapable ? 'inline' : 'legacy';
    }
    if (resolved === 'inline' && !inlineCapable) {
        resolved = 'legacy';
    }
    if (resolved === 'inline') {
        content[contentType].viewOnce = true;
        return content;
    }
    if (inlineCapable && content[contentType].viewOnce === undefined) {
        content[contentType].viewOnce = true;
    }
    switch (resolved) {
        case 'v2':
            return { viewOnceMessageV2: { message: content } };
        case 'v2Extension':
            return { viewOnceMessageV2Extension: { message: content } };
        case 'legacy':
        default:
            return { viewOnceMessage: { message: content } };
    }
};
exports.wrapViewOnceMessage = wrapViewOnceMessage;
/**
 * Retire les champs sensibles du média d'un message vue unique cité, comme WhatsApp
 * (flag 25572) : mediaKey, fileSha256, fileEncSha256, directPath. Le reste
 * (légende, dimensions, miniature, drapeau viewOnce) est conservé.
 * Retourne une copie, le contenu d'origine n'est pas modifié.
 */
const stripQuotedViewOnceMedia = (content) => {
    const sanitize = (node, depth = 0) => {
        if (!node || typeof node !== 'object' || depth > MAX_UNWRAP_DEPTH) {
            return node;
        }
        const copy = Array.isArray(node) ? [...node] : { ...node };
        for (const key of exports.FUTURE_PROOF_WRAPPERS) {
            const wrapper = copy[key];
            if (wrapper && typeof wrapper === 'object') {
                copy[key] = { ...wrapper, message: sanitize(wrapper.message, depth + 1) };
            }
        }
        for (const field of exports.VIEW_ONCE_INLINE_FIELDS) {
            const leaf = copy[field];
            if (leaf && typeof leaf === 'object' && leaf.viewOnce === true) {
                const cleaned = { ...leaf };
                for (const stripKey of QUOTED_STRIP_FIELDS) {
                    delete cleaned[stripKey];
                }
                copy[field] = cleaned;
            }
        }
        return copy;
    };
    return sanitize(content);
};
exports.stripQuotedViewOnceMedia = stripQuotedViewOnceMedia;
/** Lit attrs.view_once="read"|"write" sur un nœud <enc> ; retourne undefined sinon. */
const getViewOnceType = (attrs) => {
    const value = attrs && attrs.view_once;
    if (value === 'read' || value === 'write') {
        return value;
    }
    return undefined;
};
exports.getViewOnceType = getViewOnceType;
/** Vrai pour les types d'<unavailable> qui ne doivent pas déclencher de demande de renvoi. */
const shouldSkipPlaceholderResend = (unavailableType) => exports.VIEW_ONCE_SKIP_PLACEHOLDER_TYPES.includes(unavailableType);
exports.shouldSkipPlaceholderResend = shouldSkipPlaceholderResend;
/** Vrai si un nœud <unavailable> (ou son type) concerne une vue unique. */
const isViewOnceUnavailableType = (nodeOrType) => {
    const type = typeof nodeOrType === 'string' ? nodeOrType : nodeOrType && nodeOrType.attrs && nodeOrType.attrs.type;
    return exports.VIEW_ONCE_UNAVAILABLE_TYPES.includes(type);
};
exports.isViewOnceUnavailableType = isViewOnceUnavailableType;
