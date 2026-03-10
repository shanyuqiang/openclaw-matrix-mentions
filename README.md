# OpenClaw Matrix Plugin with Mentions Support

This is a fork of the official OpenClaw Matrix plugin with added support for Matrix mentions (`m.mentions`) and improved group chat detection.

## Features

### 1. Matrix Mentions (MSC3952)
- Automatically detects `@user:domain` format in messages
- Adds `m.mentions` field to outgoing messages
- Triggers highlight notifications for mentioned users

### 2. Fixed Group Chat Detection
- Fixed issue where multi-member rooms were incorrectly treated as DMs
- Rooms with more than 2 members are now correctly identified as group chats
- Group chats require `@mention` to trigger responses (configurable)

## Installation

### Method 1: Install from GitHub

```bash
openclaw plugins install https://github.com/shanyuqiang/openclaw-matrix-mentions
```

### Method 2: Install from local package

Download `shanyuqiang-matrix-mentions-2026.3.8.tgz` from releases, then:

```bash
openclaw plugins install /path/to/shanyuqiang-matrix-mentions-2026.3.8.tgz
```

### Method 3: Install from local source

```bash
# Clone the repository
git clone https://github.com/shanyuqiang/openclaw-matrix-mentions.git
cd openclaw-matrix-mentions

# Create package
npm pack

# Install in OpenClaw
openclaw plugins install ./shanyuqiang-matrix-mentions-2026.3.8.tgz
```

## Usage

### Sending Mentions

When sending messages through OpenClaw to Matrix, any text containing `@user:domain` will automatically:
1. Extract the user ID
2. Add it to the `m.mentions.user_ids` array
3. Send the message with proper mention metadata

Example:
```
@hahaha:matrix.local 你好呀~
```

This will trigger a highlight notification for `@hahaha:matrix.local`.

### Group Chat Behavior

In group chats (rooms with 3+ members):
- By default, the bot only responds when `@mentioned`
- To enable auto-reply without mentions, configure in `openclaw.json`:

```json
{
  "channels": {
    "matrix": {
      "groups": {
        "!roomId:matrix.local": {
          "autoReply": true,
          "requireMention": false
        }
      }
    }
  }
}
```

## Changes from Official Plugin

Modified files:
- `src/outbound.ts` - Added `buildMentionsFromText()` function
- `src/matrix/send.ts` - Added `extractMentionsFromText()` and `resolveMentions()` functions
- `src/matrix/send/types.ts` - Added `MatrixMentions` type and `mentions` option
- `src/matrix/send/formatting.ts` - Added mentions support in `buildTextContent()`
- `src/matrix/monitor/direct.ts` - Fixed multi-member room DM detection

## Version

Current version: **2026.3.8**

## License

Same as OpenClaw
