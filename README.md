

# nosms 🔐➡️😀

Text to Emoji Encoder CLI - Convert any text to emojis and back.

## Quick Start

```bash
# Encode (no install required)
npx nosms "your-secret-text"

# Decode
npx nosms -d "💜🔸💻🔸💙🔸💜🔸"
```

**Requires Node.js >= 14.0.0**

---

## Local Installation

```bash
npm install -g nosms
```

Or clone and build:

```bash
git clone https://github.com/armamini/nosms.git
cd nosms
npm install
npm run build
npm link
```

## Usage

### Encode

```bash
nosms "your text here"
nosms "vmore://uuid@server:port?encryption=none"

# With verbose output
nosms -v "test"

# Pipe from stdin
echo "secret message" | nosms
```

### Decode

```bash
nosms -d "🍎🌟🐱🎨"
nosms --decode "�🔸💻🔸💙🔸"

# Pipe emojis
echo "�🔸💻🔸" | nosms -d
```

### Options

| Option | Description |
|--------|-------------|
| `-d, --decode` | Decode emoji string back to text |
| `-v, --verbose` | Show detailed encoding/decoding process |
| `-c, --no-clipboard` | Do not copy result to clipboard |
| `-h, --help` | Show help |

## License

MIT
