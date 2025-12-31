/**
 * Emoji to Text Decoder
 * Converts emoji representation back to original text
 */

import { DecoderOptions, DecodeResult } from './types';
import { reverseEmojiMap, DELIMITER, BASE } from './emojiMap';

/**
 * Split emoji string into individual emojis
 * Handles multi-codepoint emojis (like those with variation selectors)
 */
function splitEmojis(str: string): string[] {
    const emojiRegex = /\p{Extended_Pictographic}(?:\uFE0F)?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|\p{Emoji_Presentation}/gu;
    const matches = str.match(emojiRegex);
    return matches || [];
}

/**
 * Convert base-128 digits back to a number
 * @param digits - Array of digits in base-128
 * @returns The original number
 */
function fromBase128(digits: number[]): number {
    let result = 0;
    for (const digit of digits) {
        result = result * BASE + digit;
    }
    return result;
}

/**
 * Decode emoji string back to original text
 * @param emojiString - The emoji string to decode
 * @param options - Decoder options
 * @returns Decoded text and character count
 */
export function decode(emojiString: string, options?: DecoderOptions): DecodeResult {
    if (!emojiString) {
        return { decoded: '', charCount: 0 };
    }

    if (options?.verbose) {
        console.log('\n📝 Decoding process:');
        console.log(`Input: ${emojiString}\n`);
    }

    const emojis = splitEmojis(emojiString);
    const decoded: string[] = [];
    let currentDigits: number[] = [];

    for (const emoji of emojis) {
        if (emoji === DELIMITER) {
            if (currentDigits.length > 0) {
                const codePoint = fromBase128(currentDigits);
                const char = String.fromCodePoint(codePoint);

                if (options?.verbose) {
                    console.log(`  [${currentDigits.join(', ')}] -> U+${codePoint.toString(16).toUpperCase()} -> '${char}'`);
                }

                decoded.push(char);
                currentDigits = [];
            }
            continue;
        }

        const digit = reverseEmojiMap.get(emoji);

        if (digit === undefined) {
            const normalized = emoji.replace(/\uFE0F/g, '');
            const normalizedDigit = reverseEmojiMap.get(normalized);

            if (normalizedDigit === undefined) {
                throw new Error(`Unknown emoji: ${emoji} (not in mapping)`);
            }
            currentDigits.push(normalizedDigit);
        } else {
            currentDigits.push(digit);
        }
    }

    if (currentDigits.length > 0) {
        const codePoint = fromBase128(currentDigits);
        const char = String.fromCodePoint(codePoint);

        if (options?.verbose) {
            console.log(`  [${currentDigits.join(', ')}] -> U+${codePoint.toString(16).toUpperCase()} -> '${char}'`);
        }

        decoded.push(char);
    }

    const result = decoded.join('');

    if (options?.verbose) {
        console.log(`\nOutput: "${result}"`);
        console.log(`Character count: ${result.length}`);
    }

    return {
        decoded: result,
        charCount: result.length
    };
}
