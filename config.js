// config.js - Centralized configuration 
require('dotenv').config();

const config = {
    // MongoDB Configuration (only this is from process.env)
    MONGODB_URL: process.env.MONGODB_URL || 'introvertalpha0_db_user:EZzmGJs6UBLJKkhF@cluster0.7dlyo6v.mongodb.net/',
    
    // Fixed Database Name
    DB_NAME: process.env.DB_NAME || 'ahmed-x0',
    
    // Collections Configuration
    COLLECTIONS: {
        SESSIONS: 'whatsapp_sessions',
        NUMBERS: 'active_numbers',
        CONFIGS: 'bot_configs'
    },
    
    // Bot Configuration
    AUTO_VIEW_STATUS: 'true',
    AUTO_RECORDING: 'false',
    AUTO_REACT: 'false',
    AUTO_TYPING: 'false',
    ALWAYS_ONLINE: 'false',
    VERSION: '1.1.0 Bᴇᴛᴀ',
    DESCRIPTION: '*© 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ*',
    ANTI_DELETE_PATH: 'inbox',
    ANTI_DELETE: 'false',
    ANTI_EDIT_PATH: 'inbox',
    ANTI_EDIT: 'false',
    STICKER_NAME: '𝐀𝐇𝐌𝐄𝐃-𝐌𝐃',
    ANTI_LINK: 'true',
    WELCOME: 'false',
    GOODBYE: 'false',
   WELCOME_MESSAGE: `
╭━━━〔 𝐀𝐇𝐌𝐄𝐃-𝐌𝐃 〕━━━╮
┃
┃  ✦ ʜᴇʏ, @user! 🦋
┃
┃  💗 ᴡᴇʟᴄᴏᴍᴇ ᴛᴏ ᴏᴜʀ ᴄᴏᴍᴍᴜɴɪᴛʏ!
┃
┃  ✨ ʏᴏᴜʀ ᴘʀᴇsᴇɴᴄᴇ ᴍᴀᴋᴇs ᴜs
┃     ᴇᴠᴇɴ ᴍᴏʀᴇ sᴘᴇᴄɪᴀʟ.
┃
┃  💎 ʙᴇ ᴋɪɴᴅ • sᴛᴀʏ ᴀᴄᴛɪᴠᴇ
┃     & ᴇɴᴊᴏʏ ᴛʜᴇ ᴠɪʙᴇ!
┃
╰━━━━━━━━━━━━━━━━━━━━╯
   © 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ
`,
    GOODBYE_MESSAGE: `
╭━━━〔 𝐀𝐇𝐌𝐄𝐃-𝐌𝐃 〕━━━╮
┃
┃  🥀 ɢᴏᴏᴅʙʏᴇ, @user!
┃
┃  💔 ʏᴏᴜʀ ᴘʀᴇsᴇɴᴄᴇ ᴡɪʟʟ ʙᴇ
┃     ᴍɪssᴇᴅ ɪɴ ᴛʜɪs ɢʀᴏᴜᴘ.
┃
┃  🦋 ᴡɪsʜɪɴɢ ʏᴏᴜ ᴀʟʟ ᴛʜᴇ ʙᴇsᴛ!
┃
╰━━━━━━━━━━━━━━━━━━━━╯
   © 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ
`,
    ADMIN_ACTION: 'false',
    MODE: 'public',
    PREFIX: '.',
    ANTI_CALL: 'false',
    REJECT_MSG: `
╭━━━〔 𝐀𝐇𝐌𝐄𝐃-𝐌𝐃 〕━━━╮
┃
┃  📵 ᴄᴀʟʟ ʀᴇᴊᴇᴄᴛᴇᴅ!
┃
┃  ⚠️ ɪɴᴄᴏᴍɪɴɢ ᴄᴀʟʟ ᴡᴀs
┃     ʀᴇᴊᴇᴄᴛᴇᴅ ᴀᴜᴛᴏᴍᴀᴛɪᴄᴀʟʟʏ.
┃
┃  💎 ᴘʟᴇᴀsᴇ sᴇɴᴅ ᴀ ᴍᴇssᴀɢᴇ
┃     ɪɴsᴛᴇᴀᴅ.
┃
╰━━━━━━━━━━━━━━━━━━━━╯
   © 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ
`,
    READ_MESSAGE: 'false',
    AUTO_STATUS_SEEN: 'true',
    OWNER_REACT: 'false',
    OWNER_EMOJIS: ['❤️', '🧡', '💛', '💚', '🩵', '💙', '💜', '🩷', '🤎', '🖤', '🩶', '🤍', '❤️‍🔥', '❤️‍🩹', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '♥️'],
    REACT_EMOJIS: [
'❤️','🔥','👏','😮','😢','👍','🎉','🙏','😍','😊','🥰','💕','🤩','✨','😎','🥳','🙌',
'💖','💗','💓','💞','💘','💝','💟','❣️','♥️','❤️‍🔥','❤️‍🩹',
'🧡','💛','💚','🩵','💙','💜','🩷','🤍','🤎','🖤','🩶',
'🌹','🌺','🌸','💐','🌷','🪷','🌻','🌼',
'⭐','🌟','💫','✨','⚡','☀️','🌈','☄️',
'👑','💎','🏆','🥇','🎖️','🏅',
'🎁','🎀','🧸','🍫','🍭','🍬',
'🦋','🕊️','🦢','🦚','🦜','🐬','🐳','🐠',
'🍓','🍒','🍑','🍍','🥭','🍉','🍇',
'🎵','🎶','🎤','🎧','🎸','🎹',
'🚀','🛸','🌍','🌎','🌏','🌙','⭐',
'💯','✔️','✅','☑️','💥','💫','🫶','🤝','💪',
'🏖️','🌊','⛱️','🏝️','🌅','🌄',
'🎇','🎆','🎊','🎈','🎂','🍰','🧁',
'💌','📩','📨','💍','💐','🪄',
'🔮','🪙','💠','🔷','🔹','🔸','🔶',
'🕯️','🪔','🏵️','🎗️','🌠','🌌',
'🫰','🤲','🙌','🙏','💐','💝',
'♾️','☘️','🍀','🌿','🌱','🌴','🎋',
'🧿','🪬','💎','👑','🏰','🗝️'
] ,
    
    // Bot Identity
    BOT_NAME: '𝐀𝐇𝐌𝐄𝐃-𝐌𝐃',
    OWNER_NAME: '𝐀𝐇𝐌𝐄𝐃',
    OWNER_NUMBER: '923368414082',
    DEV: '923368414082',
    IK_IMAGE_PATH: './lib/ahmii.jpg',
    BOT_IMAGE: 'https://files.catbox.moe/o7qrmz.jpg',
    



    // System Configuration
    MAX_RETRIES: 3,
    OTP_EXPIRY: 300000,
        BANNED: [],
        SUDO: [
            "923368414082@s.whatsapp.net"
    ],
    
    // Default Settings Template
    DEFAULT_SETTINGS: {
        // Status & View Settings
        AUTO_VIEW_STATUS: 'true',
        AUTO_STATUS_SEEN: 'true',
        READ_MESSAGE: 'false',
        
        // Auto Actions
        AUTO_RECORDING: 'false',
        AUTO_REACT: 'false',
        AUTO_TYPING: 'false',
        ALWAYS_ONLINE: 'false',
        OWNER_REACT: 'false',
        
        // Anti Features
        ANTI_DELETE: 'false',
        ANTI_DELETE_PATH: 'inbox',
        ANTI_EDIT: 'false',
        ANTI_EDIT_PATH: 'inbox',
        ANTI_CALL: 'false',
        ANTI_LINK: 'true',
        
        // Group Events
        WELCOME: 'false',
        GOODBYE: 'false',
        ADMIN_ACTION: 'false',
        
        // Message Templates
        WELCOME_MESSAGE: `
╭━━━〔 𝐀𝐇𝐌𝐄𝐃-𝐌𝐃 〕━━━╮
┃
┃  ✦ ʜᴇʏ, @user! 🦋
┃
┃  💗 ᴡᴇʟᴄᴏᴍᴇ ᴛᴏ ᴏᴜʀ ᴄᴏᴍᴍᴜɴɪᴛʏ!
┃
┃  ✨ ʏᴏᴜʀ ᴘʀᴇsᴇɴᴄᴇ ᴍᴀᴋᴇs ᴜs
┃     ᴇᴠᴇɴ ᴍᴏʀᴇ sᴘᴇᴄɪᴀʟ.
┃
┃  💎 ʙᴇ ᴋɪɴᴅ • sᴛᴀʏ ᴀᴄᴛɪᴠᴇ
┃     & ᴇɴᴊᴏʏ ᴛʜᴇ ᴠɪʙᴇ!
┃
╰━━━━━━━━━━━━━━━━━━━━╯
   © 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ
`,
        GOODBYE_MESSAGE: `
╭━━━〔 💎 𝐀𝐇𝐌𝐄𝐃-𝐌𝐃 〕━━━╮
┃
┃  🥀 ɢᴏᴏᴅʙʏᴇ, @user!
┃
┃  💔 ʏᴏᴜʀ ᴘʀᴇsᴇɴᴄᴇ ᴡɪʟʟ ʙᴇ
┃     ᴍɪssᴇᴅ ɪɴ ᴛʜɪs ɢʀᴏᴜᴘ.
┃
┃  🦋 ᴡɪsʜɪɴɢ ʏᴏᴜ ᴀʟʟ ᴛʜᴇ ʙᴇsᴛ!
┃
╰━━━━━━━━━━━━━━━━━━━━╯
   © 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ
`,
        REJECT_MSG: `
╭━━━〔 💎 𝐀𝐇𝐌𝐄𝐃-𝐌𝐃 〕━━━╮
┃
┃  📵 ᴄᴀʟʟ ʀᴇᴊᴇᴄᴛᴇᴅ!
┃
┃  ⚠️ ɪɴᴄᴏᴍɪɴɢ ᴄᴀʟʟ ᴡᴀs
┃     ʀᴇᴊᴇᴄᴛᴇᴅ ᴀᴜᴛᴏᴍᴀᴛɪᴄᴀʟʟʏ.
┃
┃  💎 ᴘʟᴇᴀsᴇ sᴇɴᴅ ᴀ ᴍᴇssᴀɢᴇ
┃     ɪɴsᴛᴇᴀᴅ.
┃
╰━━━━━━━━━━━━━━━━━━━━╯
   © 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ
`,
        // Bot Identity
        VERSION: '1.1.0 Bᴇᴛᴀ',
        OWNER_NAME: '𝐀𝐇𝐌𝐄𝐃',
        OWNER_NUMBER: '923368414082',
        DEV: '923368414082',
        DESCRIPTION: '*© 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ*',
        STICKER_NAME: '𝐀𝐇𝐌𝐄𝐃-𝐌𝐃',
        MODE: 'public',
        PREFIX: '.',
        BOT_NAME: '𝐀𝐇𝐌𝐄𝐃-𝐌𝐃',
        BOT_IMAGE: 'https://files.catbox.moe/o7qrmz.jpg',
        
        REACT_EMOJIS: ['😂', '❤️', '🔥', '👏', '😮', '😢', '🤣', '👍', '🎉', '🤔', '🙏', '😍', '😊', '🥰', '💕', '🤩', '✨', '😎', '🥳', '🙌'],
        OWNER_EMOJIS: ['❤️', '🔥', '👑', '⭐', '💎'],
        
        // Lists
        BANNED: [],
        SUDO: [
            "923368414082@s.whatsapp.net"
        ]
    }
};

module.exports = config;
