/**
 * Text to Emoji Encoder
 * Converts text to emoji representation using base-128 encoding
 */
import { EncoderOptions, EncodeResult } from './types';
/**
 * Encode text to emoji representation
 * @param text - The text to encode
 * @param options - Encoder options
 * @returns Encoded emoji string and character count
 */
export declare function encode(text: string, options?: EncoderOptions): EncodeResult;
