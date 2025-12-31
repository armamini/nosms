#!/usr/bin/env node
/**
 * nosms CLI - Encode text to emojis and decode back
 */

import { Command } from 'commander';
import chalk from 'chalk';
import clipboardy from 'clipboardy';
import { encode } from './encoder';
import { decode } from './decoder';

const program = new Command();

program
    .name('nosms')
    .description('Encode text to emojis for safe SMS transmission')
    .version('1.0.0')
    .argument('[text]', 'Text to encode (or emoji to decode with -d flag)')
    .option('-d, --decode', 'Decode emoji string back to text')
    .option('-v, --verbose', 'Show detailed encoding/decoding process')
    .option('-c, --no-clipboard', 'Do not copy result to clipboard')
    .action(async (text: string | undefined, options: { decode?: boolean; verbose?: boolean; clipboard?: boolean }) => {
        try {
            if (!text) {
                const chunks: Buffer[] = [];

                if (!process.stdin.isTTY) {
                    for await (const chunk of process.stdin) {
                        chunks.push(Buffer.from(chunk));
                    }
                    text = Buffer.concat(chunks).toString('utf-8').trim();
                }

                if (!text) {
                    console.log(chalk.yellow('Usage: nosms <text> or nosms -d <emojis>'));
                    console.log(chalk.gray('       echo "text" | nosms'));
                    process.exit(1);
                }
            }

            if (options.decode) {
                const result = decode(text, { verbose: options.verbose });

                console.log(chalk.green('✓ Decoded successfully!'));
                console.log(result.decoded);
                console.log(chalk.gray(`\nCharacter count: ${result.charCount}`));

                if (options.clipboard !== false) {
                    try {
                        await clipboardy.write(result.decoded);
                        console.log(chalk.cyan('📋 Copied to clipboard!'));
                    } catch {
                    }
                }
            } else {
                const result = encode(text, { verbose: options.verbose });

                console.log(chalk.green('✓ Encoded successfully!'));
                console.log(result.encoded);
                console.log(chalk.gray(`\nSMS Length: ${result.charCount} characters`));

                if (options.clipboard !== false) {
                    try {
                        await clipboardy.write(result.encoded);
                        console.log(chalk.cyan('📋 Copied to clipboard!'));
                    } catch {
                    }
                }
            }
        } catch (error) {
            if (error instanceof Error) {
                console.error(chalk.red(`✗ Error: ${error.message}`));
            } else {
                console.error(chalk.red('✗ An unknown error occurred'));
            }
            process.exit(1);
        }
    });

program.parse();
