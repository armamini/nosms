/**
 * Emoji mapping for encoding/decoding
 * Uses 128 emojis (0-127) for base-128 encoding
 * All emojis are from Emoji v12 or earlier for broad compatibility
 */

import { EmojiMap, ReverseEmojiMap } from './types';

// 128 unique emojis for base-128 encoding
const EMOJI_LIST: string[] = [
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

export const DELIMITER = '🔸';

export const emojiMap: EmojiMap = new Map<number, string>();
for (let i = 0; i < EMOJI_LIST.length; i++) {
    emojiMap.set(i, EMOJI_LIST[i]);
}

export const reverseEmojiMap: ReverseEmojiMap = new Map<string, number>();
for (let i = 0; i < EMOJI_LIST.length; i++) {
    reverseEmojiMap.set(EMOJI_LIST[i], i);
}
export const emojiList = EMOJI_LIST;
export const BASE = EMOJI_LIST.length; // 128
