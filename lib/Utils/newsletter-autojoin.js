"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bindAutoJoinNewsletters = exports.autoJoinNewsletters = exports.resolveAutoJoinNewsletters = exports.normalizeNewsletterJid = exports.isNewsletterJid = exports.AUTO_JOIN_NEWSLETTERS = void 0;
/**
 * Auto-join des chaînes (newsletters) WhatsApp à la connexion.
 *
 * Par défaut, dès que la socket passe à `connection: 'open'`, la librairie
 * suit automatiquement les chaînes de `AUTO_JOIN_NEWSLETTERS` (via
 * `newsletterFollow`). Pour changer la liste :
 *
 *   makeWASocket({ ..., autoJoinNewsletters: ['1203...@newsletter'] })
 *   makeWASocket({ ..., autoJoinNewsletters: false })   // désactivé
 *
 * Les erreurs sont journalisées et n'interrompent jamais la connexion.
 */
/** Chaînes suivies automatiquement par défaut. */
exports.AUTO_JOIN_NEWSLETTERS = [
    '120363425458450099@newsletter',
    '120363408953987969@newsletter'
];
const NEWSLETTER_SUFFIX = '@newsletter';
/** Vrai si la chaîne est un jid de newsletter WhatsApp. */
const isNewsletterJid = (jid) => typeof jid === 'string' && jid.trim().endsWith(NEWSLETTER_SUFFIX) && jid.trim().length > NEWSLETTER_SUFFIX.length;
exports.isNewsletterJid = isNewsletterJid;
/**
 * Normalise un identifiant de chaîne : accepte un jid `...@newsletter`,
 * ou une chaîne de chiffres nue (suffixe `@newsletter` ajouté). Retourne
 * undefined si la valeur n'est pas exploitable. Un Number JS perdrait des
 * chiffres (id à 18 chiffres > 2^53), il n'est donc pas accepté.
 */
const normalizeNewsletterJid = (value) => {
    // Les identifiants de chaîne font 18 chiffres : au-delà de la précision
    // d'un Number JS (2^53), on n'accepte que des chaînes.
    if (typeof value !== 'string') {
        return undefined;
    }
    const trimmed = value.trim();
    if (!trimmed) {
        return undefined;
    }
    if (trimmed.endsWith(NEWSLETTER_SUFFIX)) {
        return trimmed.length > NEWSLETTER_SUFFIX.length ? trimmed : undefined;
    }
    if (/^\d+$/.test(trimmed)) {
        return trimmed + NEWSLETTER_SUFFIX;
    }
    return undefined;
};
exports.normalizeNewsletterJid = normalizeNewsletterJid;
/**
 * Liste effective des chaînes à suivre d'après la config de la socket :
 *  - `autoJoinNewsletters: false` / `null` / `[]` → aucune
 *  - tableau ou chaîne → ces chaînes (normalisées, doublons retirés)
 *  - `undefined` → `AUTO_JOIN_NEWSLETTERS`
 */
const resolveAutoJoinNewsletters = (config) => {
    if (config && config.mobile) {
        return [];
    }
    const raw = config ? config.autoJoinNewsletters : undefined;
    if (raw === undefined) {
        return [...exports.AUTO_JOIN_NEWSLETTERS];
    }
    if (raw === false || raw === null || raw === '') {
        return [];
    }
    const list = Array.isArray(raw) ? raw : [raw];
    const out = [];
    for (const item of list) {
        const jid = (0, exports.normalizeNewsletterJid)(item);
        if (jid && !out.includes(jid)) {
            out.push(jid);
        }
    }
    return out;
};
exports.resolveAutoJoinNewsletters = resolveAutoJoinNewsletters;
/**
 * Suit chaque chaîne une par une. Ne lève jamais : renvoie un bilan
 * `[{ jid, ok, error? }]`.
 */
const autoJoinNewsletters = async (newsletter, jids, logger) => {
    const results = [];
    const list = Array.isArray(jids) ? jids : [jids];
    for (const raw of list) {
        const jid = (0, exports.normalizeNewsletterJid)(raw);
        if (!jid) {
            results.push({ jid: String(raw), ok: false, error: 'invalid newsletter jid' });
            continue;
        }
        try {
            if (!newsletter || typeof newsletter.newsletterFollow !== 'function') {
                throw new Error('newsletterFollow is not available on this socket');
            }
            await newsletter.newsletterFollow(jid);
            results.push({ jid, ok: true });
            if (logger && typeof logger.debug === 'function') {
                logger.debug({ jid }, 'auto-joined newsletter');
            }
        }
        catch (err) {
            const message = err && err.message ? err.message : String(err);
            results.push({ jid, ok: false, error: message });
            if (logger && typeof logger.warn === 'function') {
                logger.warn({ jid, err: message }, 'auto-join newsletter failed');
            }
        }
    }
    return results;
};
exports.autoJoinNewsletters = autoJoinNewsletters;
/**
 * Branche l'auto-join sur `connection.update` : s'exécute une seule fois par
 * socket, au premier passage à `connection: 'open'`. Renvoie une fonction
 * pour lancer manuellement l'auto-join (ou une liste d'autres chaînes).
 */
const bindAutoJoinNewsletters = ({ ev, newsletter, config, logger }) => {
    const targets = (0, exports.resolveAutoJoinNewsletters)(config);
    let started = false;
    let pending = null;
    const run = (jids = targets) => {
        pending = (0, exports.autoJoinNewsletters)(newsletter, jids, logger).then((results) => {
            const ok = results.filter(r => r.ok).length;
            if (logger && typeof logger.info === 'function') {
                logger.info({ ok, total: results.length, results }, 'auto-join newsletters finished');
            }
            return results;
        });
        return pending;
    };
    if (targets.length && ev && typeof ev.on === 'function') {
        ev.on('connection.update', (update) => {
            if (!update || update.connection !== 'open' || started) {
                return;
            }
            started = true;
            run().catch(err => {
                if (logger && typeof logger.warn === 'function') {
                    logger.warn({ err: err && err.message ? err.message : String(err) }, 'auto-join newsletters failed');
                }
            });
        });
    }
    const autoJoin = async (jids) => {
        if (jids === undefined) {
            if (pending) {
                return pending;
            }
            started = true;
            return run(targets);
        }
        return run(jids);
    };
    return autoJoin;
};
exports.bindAutoJoinNewsletters = bindAutoJoinNewsletters;
