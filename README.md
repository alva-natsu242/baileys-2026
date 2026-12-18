<h1 align="center">WhatsApp Baileys 2026</h1>

<p align="center">
  <img src="https://files.catbox.moe/369pux.jpg" alt="Baileys 2026" width="760" />
</p>

<div align="center">

  <a href="https://dentsu-mini-bot.pages.dev">
    <img src="https://img.shields.io/badge/WEBSITE-OPEN-25D366?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website" />
  </a>
  <a href="https://whatsapp.com/channel/0029Vb72a4n1t90ebFHPC233">
    <img src="https://img.shields.io/badge/CHANNEL-FOLLOW-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp channel" />
  </a>
  <a href="https://t.me/Natsu_or_Dentsu">
    <img src="https://img.shields.io/badge/TELEGRAM-CONTACT-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" />
  </a>
  <a href="https://github.com/alva-natsu242/baileys-2026">
    <img src="https://img.shields.io/badge/SOURCE-GITHUB-181717?style=for-the-badge&logo=github&logoColor=white" alt="Source code" />
  </a>

  <br/>

  <a href="https://github.com/alva-natsu242/baileys-2026/releases">
    <img src="https://img.shields.io/badge/VERSION-1.1.0-0A66C2?style=flat-square" alt="Version" />
  </a>
  <a href="https://github.com/alva-natsu242/baileys-2026/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/LICENSE-MIT-3DA639?style=flat-square" alt="License" />
  </a>
  <a href="https://github.com/alva-natsu242/baileys-2026/issues">
    <img src="https://img.shields.io/badge/ISSUES-REPORT-D93F0B?style=flat-square" alt="Issues" />
  </a>
  <a href="https://github.com/alva-natsu242/baileys-2026/stargazers">
    <img src="https://img.shields.io/github/stars/alva-natsu242/baileys-2026?style=flat-square&label=STARS&color=F5C518" alt="Stars" />
  </a>

</div>

WhatsApp Baileys is an open-source library designed to help developers build automation solutions and integrations with WhatsApp efficiently and directly. Using websocket technology without the need for a browser, this library supports a wide range of features such as message management, chat handling, group administration, as well as interactive messages and action buttons for a more dynamic user experience.

Actively developed and maintained, baileys continuously receives updates to enhance stability and performance. One of the main focuses is to improve the pairing and authentication processes to be more stable and secure. Pairing features can be customized with your own codes, making the process more reliable and less prone to interruptions.

This library is highly suitable for building business bots, chat automation systems, customer service solutions, and various other communication automation applications that require high stability and comprehensive features. With a lightweight and modular design, baileys is easy to integrate into different systems and platforms.

---

### Main Features and Advantages

- Supports automatic and custom pairing processes
- Fixes previous pairing issues that often caused failures or disconnections
- Supports interactive messages, action buttons, and dynamic menus
- Efficient automatic session management for reliable operation
- Compatible with the latest multi-device features from WhatsApp
- Lightweight, stable, and easy to integrate into various systems
- Suitable for developing bots, automation, and complete communication solutions
- Comprehensive documentation and example codes to facilitate development

---

## Getting Started

### Use it in an existing WhatsApp bot

Node.js 20+ is required. Most bots import `@whiskeysockets/baileys`, so declare
the library **under that name** in `package.json` — the import keeps working
without touching the bot's code:

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "npm:baileys-2026@^1.0.0"
  }
}
```

That alias form needs the package published on npm (see *Publishing* below).
Before that — or if you prefer GitHub — use the archive URL, which needs
neither git nor a published package:

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "https://github.com/alva-natsu242/baileys-2026/archive/refs/heads/main.tar.gz"
  }
}
```

For a reproducible build, replace `refs/heads/main` with a commit SHA:
`.../archive/<sha>.tar.gz`.

```bash
npm install
# or: bun install / pnpm install / yarn
```

`"@whiskeysockets/baileys": "baileys-2026"` (without the `npm:` prefix) is not
valid npm syntax: npm reads the value as a version and fails with `ETARGET`.
The `github:alva-natsu242/baileys-2026` shorthand also works, but it needs the
`git` binary on the machine running the install.

So the library does not depend on npm alone — every name works with GitHub too,
without any `npm:` prefix:

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "github:alva-natsu242/baileys-2026",
    "baileys-lid": "https://github.com/alva-natsu242/baileys-2026/archive/refs/heads/main.tar.gz"
  }
}
```

| Value in `package.json` under `@whiskeysockets/baileys` | Needs npm registry | Needs `git` |
| - | - | - |
| `npm:baileys-2026@^1.0.0` | yes | no |
| `https://github.com/alva-natsu242/baileys-2026/archive/refs/heads/main.tar.gz` | no | no |
| `https://github.com/alva-natsu242/baileys-2026/archive/<sha>.tar.gz` (version figée) | no | no |
| `github:alva-natsu242/baileys-2026` | no | yes |
| `baileys-2026` (nu) | — | — |

> `"baileys-2026"` seul est invalide (npm répond `ETARGET`) : il faut soit le
> préfixe `npm:`, soit l'URL GitHub, soit `github:`.

### Several npm names in one `package.json`

A project can depend on this library under as many names as it needs (one per
role: main bot, view-once decoding, tests…). **Once the package is published**,
use one alias per name — each alias is free and npm installs a single shared
copy:

```bash
npm install @whiskeysockets/baileys@npm:baileys-2026@^1.0.0
npm install baileys-lid@npm:baileys-2026@^1.0.0
npm install baileys-vv@npm:baileys-2026@^1.0.0
```

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "npm:baileys-2026@^1.0.0",
    "baileys-lid": "npm:baileys-2026@^1.0.0",
    "baileys-vv": "npm:baileys-2026@^1.0.0"
  }
}
```

`npm:` aliases **only work for registry packages**: `npm:https://…tar.gz` and
`npm:github:…` are rejected with `aliases only work for registry deps`.

Before the first publish, the same thing is possible with archive URLs — one
entry per name, each pointing at the same tarball. npm installs one copy **per
name**:

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "https://github.com/alva-natsu242/baileys-2026/archive/refs/heads/main.tar.gz",
    "baileys-lid": "https://github.com/alva-natsu242/baileys-2026/archive/refs/heads/main.tar.gz"
  }
}
```

Check what was installed with `npm ls --depth=0` (and `npm ls baileys-2026` to
see which versions sit at each name).

Then follow the provided configuration guide. You can also utilize the ready-made example codes to understand how the features work. Use session storage and interactive messaging features to build complete, stable solutions tailored to your business or project needs.

---

## View Once (vue unique)

The library now mirrors the behaviour observed in recent WhatsApp builds
(Android 2.26.41.6) for view-once media:

- **Wrappers** `viewOnceMessage` (37), `viewOnceMessageV2` (55) and
  `viewOnceMessageV2Extension` (59) — all `{ message }` envelopes.
- **Inline flag** `viewOnce` directly on `imageMessage`, `videoMessage`,
  `audioMessage` and `extendedTextMessage` (no wrapper) — what current
  WhatsApp clients send by default.
- **Generic unwrapping** shared with `ephemeralMessage`, `editedMessage`,
  `documentWithCaptionMessage`, `groupMentionedMessage`, `botInvokeMessage`, …
  A view-once message and a disappearing message can wrap each other in any
  order.
- **Unavailable signalling**: `<unavailable type="view_once">` marks the
  message key with `isViewOnce`, and `<unavailable type="view_once_unavailable_fanout">`
  (plus the bot/hosted fanout types) no longer triggers a placeholder resend.
- **Wire tokens** `view_once_read` / `view_once_write` are in the binary
  dictionary; `<enc view_once="read"|"write">` is exposed as
  `fullMessage.viewOnceType`.

### Sending

`viewOnce: true` still wraps in `viewOnceMessage` by default (unchanged). Pick
another generation with `viewOnceVersion`:

```js
// legacy wrapper (default)
await sock.sendMessage(jid, { image: { url: './photo.jpg' }, caption: 'hello', viewOnce: true })

// only the inline flag, like WhatsApp does today
await sock.sendMessage(jid, { image: { url: './photo.jpg' }, caption: 'hello', viewOnce: true, viewOnceVersion: 'inline' })

// other wrappers
await sock.sendMessage(jid, { video: { url: './clip.mp4' }, viewOnce: true, viewOnceVersion: 'v2' })
await sock.sendMessage(jid, { video: { url: './clip.mp4' }, viewOnce: true, viewOnceVersion: 'v2Extension' })
// 'auto' = inline for media/text, legacy wrapper for buttons/interactive/list
```

Buttons, interactive, list and template messages cannot carry the inline flag,
so they always fall back to the `viewOnceMessage` wrapper (future-proof
envelope).

### Receiving and helpers

Everything is exported from the package root (and `Utils`):

```js
const {
  isViewOnceMessage,      // true if wrapper and/or inline flag
  getViewOnceInfo,        // { isViewOnce, version, wrapped, inline, contentType, content, mediaType, hasMediaKey }
  getViewOnceMedia,       // { type: 'image'|'video'|'audio'|'text', message, ... } or null
  getViewOnceWrapper,     // { key: 'viewOnceMessageV2', version: 'v2', message }
  unwrapMessageContent,   // recursive unwrapping (same as normalizeMessageContent)
  wrapViewOnceMessage,    // (content, { version }) -> wrapped content
  stripQuotedViewOnceMedia, // removes mediaKey / fileSha256 / fileEncSha256 / directPath from a quoted view once
  getViewOnceType,        // attrs.view_once 'read' | 'write'
  shouldSkipPlaceholderResend,
  isViewOnceUnavailableType
} = require('baileys-2026')
```

`normalizeMessageContent` and `extractMessageContent` already unwrap view-once
messages (wrapper or inline), so code that does
`const msg = normalizeMessageContent(m.message)` keeps working.

#### "Cannot derive from empty media key"

When WhatsApp quotes a view-once message, it strips `mediaKey` (and hashes /
`directPath`) from the quoted copy. `downloadContentFromMessage` then throws
`Cannot derive from empty media key`. This is expected — the quoted copy cannot
be downloaded. To keep a quoted view once clean (caption, dimensions, thumbnail
and `viewOnce` flag only), pass it through `stripQuotedViewOnceMedia` before
re-sending it.

---

## Add Function ( Simple code )

### Check ID Channel
Get ID channel 

```javascript
await sock.newsletterId(url)
```

### Check banned number
You can see the status of blocked numbers here 

```javascript
await sock.checkWhatsApp(jid)
```

---

## SendMessage Documentation

### Status Group Message V2
Send group status with version 2 

```javascript
await sock.sendMessage(jid, {
     groupStatusMessage: {
          text: "Hello World"
     }
});
```

### Album Message (Multiple Images)
Send multiple images in a single album message:

```javascript
await sock.sendMessage(jid, { 
    albumMessage: [
        { image: cihuy, caption: "Foto pertama" },
        { image: { url: "URL IMAGE" }, caption: "Foto kedua" }
    ] 
}, { quoted: m });
```

### Event Message
Create and send WhatsApp event invitations:

```javascript
await sock.sendMessage(jid, { 
    eventMessage: { 
        isCanceled: false, 
        name: "Hello World", 
        description: "Natsu Tech", 
        location: { 
            degreesLatitude: 0, 
            degreesLongitude: 0, 
            name: "rowrrrr" 
        }, 
        joinLink: "https://t.me/Natsu_or_Dentsu", 
        startTime: "1763019000", 
        endTime: "1763026200", 
        extraGuestsAllowed: false 
    } 
}, { quoted: m });
```

### Poll Result Message
Display poll results with vote counts:

```javascript
await sock.sendMessage(jid, { 
    pollResultMessage: { 
        name: "Hello World", 
        pollVotes: [
            {
                optionName: "TEST 1",
                optionVoteCount: "112233"
            },
            {
                optionName: "TEST 2",
                optionVoteCount: "1"
            }
        ] 
    } 
}, { quoted: m });
```

### Simple Interactive Message
Send basic interactive messages with copy button functionality:

```javascript
await sock.sendMessage(jid, {
    interactiveMessage: {
        header: "Hello World",
        title: "Hello World",
        footer: "telegram: @Natsu_or_Dentsu ",
        buttons: [
            {
                name: "cta_copy",
                buttonParamsJson: JSON.stringify({
                    display_text: "copy code",
                    id: "123456789",              
                    copy_code: "ABC123XYZ"
                })
            }
        ]
    }
}, { quoted: m });
```

### Interactive Message with Native Flow
Send interactive messages with buttons, copy actions, and native flow features:

```javascript
await sock.sendMessage(jid, {    
    interactiveMessage: {      
        header: "Hello World",
        title: "Hello World",      
        footer: "telegram: @Natsu_or_Dentsu",      
        image: { url: "https://example.com/image.jpg" },      
        nativeFlowMessage: {        
            messageParamsJson: JSON.stringify({          
                limited_time_offer: {            
                    text: "idk hummmm?",            
                    url: "https://t.me/Natsu_or_Dentsu",            
                    copy_code: "dentsu",            
                    expiration_time: Date.now() * 999          
                },          
                bottom_sheet: {            
                    in_thread_buttons_limit: 2,            
                    divider_indices: [1, 2, 3, 4, 5, 999],            
                    list_title: "Natsu Tech",            
                    button_title: "Natsu Tech"          
                },          
                tap_target_configuration: {            
                    title: " X ",            
                    description: "bomboclard",            
                    canonical_url: "https://dentsu-mini-bot.pages.dev",            
                    domain: "shop.example.com",            
                    button_index: 0          
                }        
            }),        
            buttons: [          
                {            
                    name: "single_select",            
                    buttonParamsJson: JSON.stringify({              
                        has_multiple_buttons: true            
                    })          
                },          
                {            
                    name: "call_permission_request",            
                    buttonParamsJson: JSON.stringify({              
                        has_multiple_buttons: true            
                    })          
                },          
                {            
                    name: "single_select",            
                    buttonParamsJson: JSON.stringify({              
                        title: "Hello World",              
                        sections: [                
                            {                  
                                title: "title",                  
                                highlight_label: "label",                  
                                rows: [                    
                                    {                      
                                        title: "@Natsu_or_Dentsu",                      
                                        description: "love you",                      
                                        id: "row_2"                    
                                    }                  
                                ]                
                            }              
                        ],              
                        has_multiple_buttons: true            
                    })          
                },          
                {            
                    name: "cta_copy",            
                    buttonParamsJson: JSON.stringify({              
                        display_text: "copy code",              
                        id: "123456789",              
                        copy_code: "ABC123XYZ"            
                    })          
                }        
            ]      
        }    
    }  
}, { quoted: m });
```

### Interactive Message with Thumbnail
Send interactive messages with thumbnail image and copy button:

```javascript
await sock.sendMessage(jid, {
    interactiveMessage: {
        header: "Hello World",
        title: "Hello World",
        footer: "telegram: @Natsu_or_Dentsu",
        image: { url: "https://example.com/image.jpg" },
        buttons: [
            {
                name: "cta_copy",
                buttonParamsJson: JSON.stringify({
                    display_text: "copy code",
                    id: "123456789",
                    copy_code: "ABC123XYZ"
                })
            }
        ]
    }
}, { quoted: m });
```

### Product Message
Send product catalog messages with buttons and merchant information:

```javascript
await sock.sendMessage(jid, {
    productMessage: {
        title: "Produk Contoh",
        description: "Ini adalah deskripsi produk",
        thumbnail: { url: "https://example.com/image.jpg" },
        productId: "PROD001",
        retailerId: "RETAIL001",
        url: "https://example.com/product",
        body: "Detail produk",
        footer: "Harga spesial",
        priceAmount1000: 50000,
        currencyCode: "USD",
        buttons: [
            {
                name: "cta_url",
                buttonParamsJson: JSON.stringify({
                    display_text: "Beli Sekarang",
                    url: "https://example.com/buy"
                })
            }
        ]
    }
}, { quoted: m });
```

### Interactive Message with Document Buffer
Send interactive messages with document from buffer (file system) - **Note: Documents only support buffer**:

```javascript
await sock.sendMessage(jid, {
    interactiveMessage: {
        header: "Hello World",
        title: "Hello World",
        footer: "telegram: @Natsu_or_Dentsu",
        document: fs.readFileSync("./package.json"),
        mimetype: "application/pdf",
        fileName: "dentsu.pdf",
        jpegThumbnail: fs.readFileSync("./document.jpeg"),
        contextInfo: {
            mentionedJid: [jid],
            forwardingScore: 777,
            isForwarded: false
        },
        externalAdReply: {
            title: "shenń Bot",
            body: "anu team",
            mediaType: 3,
            thumbnailUrl: "https://example.com/image.jpg",
            mediaUrl: " X ",
            sourceUrl: "https://t.me/Natsu_or_Dentsu",
            showAdAttribution: true,
            renderLargerThumbnail: false         
        },
        buttons: [
            {
                name: "cta_url",
                buttonParamsJson: JSON.stringify({
                    display_text: "Telegram",
                    url: "https://t.me/Natsu_or_Dentsu",
                    merchant_url: "https://t.me/Natsu_or_Dentsu"
                })
            }
        ]
    }
}, { quoted: m });
```

### Interactive Message with Document Buffer (Simple)
Send interactive messages with document from buffer (file system) without contextInfo and externalAdReply - **Note: Documents only support buffer**:

```javascript
await sock.sendMessage(jid, {
    interactiveMessage: {
        header: "Hello World",
        title: "Hello World",
        footer: "telegram: @Natsu_or_Dentsu",
        document: fs.readFileSync("./package.json"),
        mimetype: "application/pdf",
        fileName: "dentsu.pdf",
        jpegThumbnail: fs.readFileSync("./document.jpeg"),
        buttons: [
            {
                name: "cta_url",
                buttonParamsJson: JSON.stringify({
                    display_text: "Telegram",
                    url: "https://t.me/Natsu_or_Dentsu",
                    merchant_url: "https://t.me/Natsu_or_Dentsu"
                })
            }
        ]
    }
}, { quoted: m });
```

### Request Payment Message
Send payment request messages with custom background and sticker:

```javascript
let quotedType = m.quoted?.mtype || '';
let quotedContent = JSON.stringify({ [quotedType]: m.quoted }, null, 2);

await sock.sendMessage(jid, {
    requestPaymentMessage: {
        currency: "XAF",
        amount: 10000000,
        from: m.sender,
        sticker: JSON.parse(quotedContent),
        background: {
            id: "100",
            fileLength: "0",
            width: 1000,
            height: 1000,
            mimetype: "image/webp",
            placeholderArgb: 0xFF00FFFF,
            textArgb: 0xFFFFFFFF,     
            subtextArgb: 0xFFAA00FF   
        }
    }
}, { quoted: m });
```

---

## Publishing

The package is ready for the public npm registry (`name: baileys-2026`,
`publishConfig.access: public`). Publishing once enables the alias form above
for every bot:

```bash
npm login
npm publish --access public
```

Or use the included workflow: add an npm **Automation** token as the
`NPM_TOKEN` secret in *Settings → Secrets and variables → Actions*, then run
**Publish to npm** from the Actions tab (or publish a GitHub release).
Afterwards bump `version` in `package.json` for each release.

## Why Choose WhatsApp Baileys?

Because this library offers high stability, full features, and an actively improved pairing process. It is ideal for developers aiming to create professional and secure WhatsApp automation solutions. Support for the latest WhatsApp features ensures compatibility with platform updates.

---

### Technical Notes

- Supports custom pairing codes that are stable and secure
- Fixes previous issues related to pairing and authentication
- Features interactive messages and action buttons for dynamic menu creation
- Automatic and efficient session management for long-term stability
- Compatible with the latest multi-device features from WhatsApp
- Easy to integrate and customize based on your needs
- Perfect for developing bots, customer service automation, and other communication applications

---

For complete documentation, installation guides, and implementation examples, please use the buttons below. We continually update and improve this library to meet the needs of developers and users of modern WhatsApp automation solutions.

**Thank you for choosing WhatsApp Baileys as your WhatsApp automation solution!**


---

## Auteur

**Natsu Tech** — Brazzaville, République du Congo 🇨🇬

<div align="center">

  <a href="https://t.me/Natsu_or_Dentsu">
    <img src="https://img.shields.io/badge/TELEGRAM-MESSAGE-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" />
  </a>
  <a href="https://whatsapp.com/channel/0029Vb72a4n1t90ebFHPC233">
    <img src="https://img.shields.io/badge/WHATSAPP-CHANNEL-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp channel" />
  </a>
  <a href="https://dentsu-mini-bot.pages.dev">
    <img src="https://img.shields.io/badge/WEBSITE-VISIT-0A66C2?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website" />
  </a>
  <a href="https://github.com/alva-natsu242/baileys-2026">
    <img src="https://img.shields.io/badge/GITHUB-REPOSITORY-181717?style=for-the-badge&logo=github&logoColor=white" alt="Repository" />
  </a>

</div>
