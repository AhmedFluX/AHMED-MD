import * as __dep0 from "./store.js";
import * as __dep1 from "./functions.js";
import * as __dep2 from "./msg.js";
import * as __dep3 from "./antidel.js";
import * as __dep4 from "./warning.js";
import * as __dep5 from "./antiedit.js";
// lib/index.js - AHMED-MD 
const { 
    saveContact,
    loadMessage,
    getName,
    getChatSummary,
    saveGroupMetadata,
    getGroupMetadata,
    saveMessageCount,
    getInactiveGroupMembers,
    getGroupMembersMessageCount,
    saveMessage
} = (__dep0.default ?? __dep0);

// Import other functions from lib/functions.js
const {
    getBuffer,
    getGroupAdmins,
    getRandom,
    h2k,
    isUrl,
    Json,
    runtime,
    sleep,
    fetchJson,
    lidToPhone,
    cleanPN,
    delay  // Added delay from functions.js
} = (__dep1.default ?? __dep1);

// Import msg functions from lib/msg.js
const { sms, downloadMediaMessage } = (__dep2.default ?? __dep2);

// Import antidelete functions from lib/antidelete.js
const { 
    DeletedText,
    DeletedMedia,
    AntiDelete 
} = (__dep3.default ?? __dep3);

// Import warning functions from lib/warning.js (ONLY THE 3 ESSENTIAL FUNCTIONS)
const { 
    getWarning,
    addWarning,
    clearWarning
} = (__dep4.default ?? __dep4);

// Import anti-edit functions from lib/antiedit.js
const { 
    AntiEdit 
} = (__dep5.default ?? __dep5);

// Export everything
export { saveContact, loadMessage, getName, getChatSummary, saveGroupMetadata, getGroupMetadata, saveMessageCount, getInactiveGroupMembers, getGroupMembersMessageCount, saveMessage, getBuffer, getGroupAdmins, getRandom, h2k, isUrl, Json, runtime, sleep, fetchJson, lidToPhone, cleanPN, delay, sms, downloadMediaMessage, DeletedText, DeletedMedia, AntiDelete, getWarning, addWarning, clearWarning, AntiEdit };
export default { saveContact, loadMessage, getName, getChatSummary, saveGroupMetadata, getGroupMetadata, saveMessageCount, getInactiveGroupMembers, getGroupMembersMessageCount, saveMessage, getBuffer, getGroupAdmins, getRandom, h2k, isUrl, Json, runtime, sleep, fetchJson, lidToPhone, cleanPN, delay, sms, downloadMediaMessage, DeletedText, DeletedMedia, AntiDelete, getWarning, addWarning, clearWarning, AntiEdit };;
