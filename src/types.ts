/**
 * Type definitions for nosms encoder/decoder
 */

export interface EncoderOptions {
    verbose?: boolean;
}

export interface DecoderOptions {
    verbose?: boolean;
}

export type EmojiMap = Map<number, string>;
export type ReverseEmojiMap = Map<string, number>;

export interface EncodeResult {
    encoded: string;
    charCount: number;
}

export interface DecodeResult {
    decoded: string;
    charCount: number;
}
