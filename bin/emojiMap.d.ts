/**
 * Emoji mapping for encoding/decoding
 * Uses 128 emojis (0-127) for base-128 encoding
 * All emojis are from Emoji v12 or earlier for broad compatibility
 */
import { EmojiMap, ReverseEmojiMap } from './types';
export declare const DELIMITER = "\uD83D\uDD38";
export declare const emojiMap: EmojiMap;
export declare const reverseEmojiMap: ReverseEmojiMap;
export declare const emojiList: string[];
export declare const BASE: number;
