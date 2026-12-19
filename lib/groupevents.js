import * as __dep0 from "@whiskeysockets/baileys";
import * as __dep1 from "../config.js";
import * as __dep2 from "./functions.js";

// Credits AhmedFluX - AHMED-MD 💜
const { isJidGroup } = __dep0;
const config = (__dep1.default ?? __dep1);
const { lidToPhone } = (__dep2.default ?? __dep2);

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const FOOTER = '© 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ';

const GroupEvents = async (conn, update) => {
    try {
        if (!update || !update.id) return;

        const isGroup = isJidGroup(update.id);
        if (!isGroup) return;

        if (!update.participants ||
            !Array.isArray(update.participants) ||
            update.participants.length === 0) return;

        const userConfig = conn.userConfig || {
            ...config.DEFAULT_SETTINGS
        };

        let metadata;

        try {
            metadata = await conn.groupMetadata(update.id);
        } catch (err) {
            if (
                err.message?.includes('rate-overlimit') ||
                err.message?.includes('429')
            ) {
                console.log(`[⏱️] Group event rate limit: ${update.id}`);
                return;
            }

            console.error('Group metadata error:', err.message);
            return;
        }

        if (!metadata) return;

        const participants = update.participants;
        const desc = metadata.desc || 'No Description';
        const groupMembersCount = metadata.participants
            ? metadata.participants.length
            : 0;

        const timestamp = new Date().toLocaleString();

        for (let i = 0; i < participants.length; i++) {
            const user = participants[i];

            if (!user) continue;

            const lid = user.id || user;
            if (!lid) continue;

            let userName;

            try {
                const userPN = await lidToPhone(conn, lid);
                userName = userPN || lid.split('@')[0] || 'unknown';
            } catch (e) {
                userName = lid.split('@')[0] || 'unknown';
            }

            try {

                // WELCOME MESSAGE
                if (
                    update.action === 'add' &&
                    userConfig.WELCOME === 'true'
                ) {
                    const template =
                        userConfig.WELCOME_MESSAGE ||
                        config.WELCOME_MESSAGE;

                    if (!template) continue;

                    let welcomeMsg = template
                        .replace(/@user/g, `@${userName}`)
                        .replace(/@group/g, metadata.subject || 'Group')
                        .replace(/@desc/g, desc)
                        .replace(/@count/g, groupMembersCount)
                        .replace(/@bot/g, userConfig.BOT_NAME || config.BOT_NAME || 'Bot')
                        .replace(/@time/g, timestamp);

                    await conn.sendMessage(update.id, {
                        text: welcomeMsg,
                        mentions: [lid]
                    });

                    await delay(1000);

                }

                // GOODBYE MESSAGE
                else if (
                    update.action === 'remove' &&
                    userConfig.GOODBYE === 'true'
                ) {
                    const template =
                        userConfig.GOODBYE_MESSAGE ||
                        config.GOODBYE_MESSAGE;

                    if (!template) continue;

                    let goodbyeMsg = template
                        .replace(/@user/g, `@${userName}`)
                        .replace(/@group/g, metadata.subject || 'Group')
                        .replace(/@desc/g, desc)
                        .replace(/@count/g, groupMembersCount)
                        .replace(/@bot/g, userConfig.BOT_NAME || config.BOT_NAME || 'Bot')
                        .replace(/@time/g, timestamp);

                    await conn.sendMessage(update.id, {
                        text: goodbyeMsg,
                        mentions: [lid]
                    });

                    await delay(1000);

                }

                // DEMOTE ALERT
                else if (
                    update.action === 'demote' &&
                    userConfig.ADMIN_ACTION === 'true'
                ) {
                    if (!update.author) continue;

                    const authorLid = update.author;
                    let authorName;

                    try {
                        const authorPN = await lidToPhone(conn, authorLid);
                        authorName = authorPN ||
                            authorLid.split('@')[0] ||
                            'unknown';
                    } catch (e) {
                        authorName = authorLid.split('@')[0] || 'unknown';
                    }

                    const message = `╭━━━〔 𝐀𝐇𝐌𝐄𝐃-𝐌𝐃 〕━━━╮
┃
┃  ⬇️ ᴀᴅᴍɪɴ ᴅᴇᴍᴏᴛᴇᴅ!
┃
┃  👤 ᴀᴄᴛɪᴏɴ ʙʏ: @${authorName}
┃
┃  👥 ᴍᴇᴍʙᴇʀ: @${userName}
┃
┃  ⚠️ ᴀᴅᴍɪɴ ᴘᴇʀᴍɪssɪᴏɴs ʀᴇᴍᴏᴠᴇᴅ.
┃
╰━━━━━━━━━━━━━━━━━━━━╯
${FOOTER}`;

                    await conn.sendMessage(update.id, {
                        text: message,
                        mentions: [authorLid, lid]
                    });

                    await delay(500);

                }

                // PROMOTE ALERT
                else if (
                    update.action === 'promote' &&
                    userConfig.ADMIN_ACTION === 'true'
                ) {
                    if (!update.author) continue;

                    const authorLid = update.author;
                    let authorName;

                    try {
                        const authorPN = await lidToPhone(conn, authorLid);
                        authorName = authorPN ||
                            authorLid.split('@')[0] ||
                            'unknown';
                    } catch (e) {
                        authorName = authorLid.split('@')[0] || 'unknown';
                    }

                    const message = `╭━━━〔 𝐀𝐇𝐌𝐄𝐃-𝐌𝐃 〕━━━╮
┃
┃  ⬆️ ᴀᴅᴍɪɴ ᴘʀᴏᴍᴏᴛᴇᴅ!
┃
┃  👤 ᴀᴄᴛɪᴏɴ ʙʏ: @${authorName}
┃
┃  👥 ᴍᴇᴍʙᴇʀ: @${userName}
┃
┃  💎 ᴀᴅᴍɪɴ ᴘᴇʀᴍɪssɪᴏɴs ɢʀᴀɴᴛᴇᴅ.
┃
╰━━━━━━━━━━━━━━━━━━━━╯
${FOOTER}`;

                    await conn.sendMessage(update.id, {
                        text: message,
                        mentions: [authorLid, lid]
                    });

                    await delay(500);
                }

            } catch (err) {
                if (
                    err.message?.includes('rate-overlimit') ||
                    err.message?.includes('429')
                ) {
                    console.log(
                        `[⏱️] Rate limit hit for ${update.action}, skipping`
                    );
                    continue;
                }

                console.error(
                    `Error sending ${update.action} message:`,
                    err.message
                );
            }
        }

    } catch (err) {
        if (!err.message?.includes('rate-overlimit')) {
            console.error('Group event error:', err.message);
        }
    }
};

export default GroupEvents;
