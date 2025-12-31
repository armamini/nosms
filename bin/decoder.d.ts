/**
 * Emoji to Text Decoder
 * Converts emoji representation back to original text
 */
import { DecoderOptions, DecodeResult } from './types';
/**
 * Decode emoji string back to original text
 * @param emojiString - The emoji string to decode
 * @param options - Decoder options
 * @returns Decoded text and character count
 */
export declare function decode(emojiString: string, options?: DecoderOptions): DecodeResult;
