#!/usr/bin/env node
"use strict";
/**
 * nosms CLI - Encode text to emojis and decode back
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const clipboardy_1 = __importDefault(require("clipboardy"));
const encoder_1 = require("./encoder");
const decoder_1 = require("./decoder");
const program = new commander_1.Command();
program
    .name('nosms')
    .description('Encode text to emojis for safe SMS transmission')
    .version('1.0.0')
    .argument('[text]', 'Text to encode (or emoji to decode with -d flag)')
    .option('-d, --decode', 'Decode emoji string back to text')
    .option('-v, --verbose', 'Show detailed encoding/decoding process')
    .option('-c, --no-clipboard', 'Do not copy result to clipboard')
    .action(async (text, options) => {
        try {
            if (!text) {
                const chunks = [];
                if (!process.stdin.isTTY) {
                    for await (const chunk of process.stdin) {
                        chunks.push(Buffer.from(chunk));
                    }
                    text = Buffer.concat(chunks).toString('utf-8').trim();
                }
                if (!text) {
                    console.log(chalk_1.default.yellow('Usage: nosms <text> or nosms -d <emojis>'));
                    console.log(chalk_1.default.gray('       echo "text" | nosms'));
                    process.exit(1);
                }
            }
            if (options.decode) {
                const result = (0, decoder_1.decode)(text, { verbose: options.verbose });
                console.log(chalk_1.default.green('✓ Decoded successfully!'));
                console.log(result.decoded);
                console.log(chalk_1.default.gray(`\nCharacter count: ${result.charCount}`));
                if (options.clipboard !== false) {
                    try {
                        await clipboardy_1.default.write(result.decoded);
                        console.log(chalk_1.default.cyan('📋 Copied to clipboard!'));
                    }
                    catch {
                    }
                }
            }
            else {
                const result = (0, encoder_1.encode)(text, { verbose: options.verbose });
                console.log(chalk_1.default.green('✓ Encoded successfully!'));
                console.log(result.encoded);
                console.log(chalk_1.default.gray(`\nSMS Length: ${result.charCount} characters`));
                if (options.clipboard !== false) {
                    try {
                        await clipboardy_1.default.write(result.encoded);
                        console.log(chalk_1.default.cyan('📋 Copied to clipboard!'));
                    }
                    catch {
                    }
                }
            }
        }
        catch (error) {
            if (error instanceof Error) {
                console.error(chalk_1.default.red(`✗ Error: ${error.message}`));
            }
            else {
                console.error(chalk_1.default.red('✗ An unknown error occurred'));
            }
            process.exit(1);
        }
    });
program.parse();
