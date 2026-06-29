# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Two standalone Node.js scripts demonstrating Twilio SMS with JavaScript:

- `send-sms.js` — sends a single SMS using the Twilio REST API
- `reply-sms.js` — Express app (port 3000) that receives inbound Twilio webhooks and optionally replies

There are no tests and no lint scripts configured.

## Running the code

Copy `.env.example` to `.env` and fill in the four variables before running anything:

```
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=   # your Twilio number in E.164 format
RECIPIENT=             # destination number in E.164 format
```

**Send an SMS:**

```bash
node send-sms.js
```

**Start the receive/reply server:**

```bash
node reply-sms.js
```

The server exposes two POST endpoints that Twilio calls as webhooks:

- `/receive/no-response` — acknowledges the SMS without replying
- `/receive/with-response` — replies with a Rick Astley lyric (send "never gonna" to trigger a random line)

For Twilio to reach the local server you need ngrok running (`ngrok http 3000`) and the forwarding URL set as the webhook in the Twilio Console under the phone number's Messaging Configuration.

## Architecture

Both files are self-contained — no shared modules. `send-sms.js` uses `twilio` client directly; `reply-sms.js` uses `twilio/twiml.MessagingResponse` to build TwiML XML responses that Express returns with `Content-Type: text/xml`.
