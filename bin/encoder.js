"use strict";
/**
 * Text to Emoji Encoder
 * Converts text to emoji representation using base-128 encoding
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.encode = encode;
const emojiMap_1 = require("./emojiMap");
/**
 * Convert a number to base-128 representation
 * @param num - The number to convert
 * @returns Array of digits in base-128
 */
function toBase128(num) {
    if (num === 0)
        return [0];
    const digits = [];
    while (num > 0) {
        digits.unshift(num % emojiMap_1.BASE);
        num = Math.floor(num / emojiMap_1.BASE);
    }
    return digits;
}
/**
 * Encode a single character to emojis
 * @param char - The character to encode
 * @param options - Encoder options
 * @returns Emoji representation of the character
 */
function encodeChar(char, options) {
    const codePoint = char.codePointAt(0);
    if (codePoint === undefined) {
        throw new Error(`Invalid character: ${char}`);
    }
    const digits = toBase128(codePoint);
    if (options?.verbose) {
        console.log(`  '${char}' (U+${codePoint.toString(16).toUpperCase()}) -> [${digits.join(', ')}]`);
    }
    const emojis = digits.map(d => {
        const emoji = emojiMap_1.emojiMap.get(d);
        if (!emoji) {
            throw new Error(`No emoji mapping for digit: ${d}`);
        }
        return emoji;
    });
    return emojis.join('') + emojiMap_1.DELIMITER;
}
/**
 * Encode text to emoji representation
 * @param text - The text to encode
 * @param options - Encoder options
 * @returns Encoded emoji string and character count
 */
function encode(text, options) {
    if (!text) {
        return { encoded: '', charCount: 0 };
    }
    if (options?.verbose) {
        console.log('\n📝 Encoding process:');
        console.log(`Input: "${text}"\n`);
    }
    const chars = Array.from(text);
    const encodedParts = [];
    for (const char of chars) {
        encodedParts.push(encodeChar(char, options));
    }
    const encoded = encodedParts.join('');
    const emojiCount = Array.from(encoded).filter(c => !c.match(/[\uFE0F\u200D]/)).length;
    if (options?.verbose) {
        console.log(`\nOutput: ${encoded}`);
        console.log(`Emoji count: ${emojiCount}`);
    }
    return {
        encoded,
        charCount: emojiCount
    };
}
