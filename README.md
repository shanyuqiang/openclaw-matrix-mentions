# OpenClaw Matrix Plugin with Mentions Support

This is a fork of the official OpenClaw Matrix plugin with added support for Matrix mentions (`m.mentions`).

## Features

- Automatically detects `@user:domain` format in messages
- Adds `m.mentions` field to outgoing messages (MSC3952)
- Triggers highlight notifications for mentioned users

## Installation

```bash
openclaw plugins install @shanyuqiang/matrix-mentions
```

## Usage

When sending messages through OpenClaw to Matrix, any text containing `@user:domain` will automatically:
1. Extract the user ID
2. Add it to the `m.mentions.user_ids` array
3. Send the message with proper mention metadata

Example:
```
@hahaha:matrix.local 你好呀~
```

This will trigger a highlight notification for `@hahaha:matrix.local`.

## Changes from Official Plugin

Modified files:
- `src/outbound.ts` - Added `buildMentionsFromText()` function
- `src/matrix/send.ts` - Added `extractMentionsFromText()` and `resolveMentions()` functions
- `src/matrix/send/types.ts` - Added `MatrixMentions` type and `mentions` option
- `src/matrix/send/formatting.ts` - Added mentions support in `buildTextContent()`

## License

Same as OpenClaw
