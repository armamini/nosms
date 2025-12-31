"use strict";
/**
 * Emoji mapping for encoding/decoding
 * Uses 128 emojis (0-127) for base-128 encoding
 * All emojis are from Emoji v12 or earlier for broad compatibility
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BASE = exports.emojiList = exports.reverseEmojiMap = exports.emojiMap = exports.DELIMITER = void 0;
// 128 unique emojis for base-128 encoding
const EMOJI_LIST = [
    // Fruits (0-15)
    '🍎', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍒',
    '🍑', '🍍', '🥝', '🍅', '🥑', '🍆', '🥕', '🌽',
    // Animals (16-47)
    '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼',
    '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔',
    '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇', '🐺',
    '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞',
    // Nature (48-63)
    '🌸', '🌺', '🌻', '🌹', '🌷', '🌱', '🌲', '🌳',
    '🌴', '🌵', '🍀', '🍁', '🍂', '🍃', '🌾', '🌿',
    // Weather & Sky (64-79)
    '☀️', '🌙', '⭐', '🌟', '✨', '⚡', '🔥', '💧',
    '🌊', '❄️', '☁️', '🌈', '💨', '🌪️', '🌫️', '☔',
    // Objects (80-111)
    '🎈', '🎉', '🎊', '🎁', '🎀', '🎗️', '🎟️', '🎫',
    '🎮', '🎯', '🎲', '🎭', '🎨', '🎤', '🎧', '🎸',
    '🎹', '🎺', '🎻', '🥁', '📱', '💻', '⌨️', '🖥️',
    '📷', '📹', '📺', '📻', '⏰', '🔋', '💡', '🔦',
    // Symbols & Shapes (112-127)
    '❤️', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎',
    '💔', '💕', '💖', '💗', '💘', '💝', '💞', '💟'
];
exports.DELIMITER = '🔸';
exports.emojiMap = new Map();
for (let i = 0; i < EMOJI_LIST.length; i++) {
    exports.emojiMap.set(i, EMOJI_LIST[i]);
}
exports.reverseEmojiMap = new Map();
for (let i = 0; i < EMOJI_LIST.length; i++) {
    exports.reverseEmojiMap.set(EMOJI_LIST[i], i);
}
exports.emojiList = EMOJI_LIST;
exports.BASE = EMOJI_LIST.length; // 128
