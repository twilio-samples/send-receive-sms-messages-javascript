# Send & receive SMS messages with JavaScript

Learn how to send and receive SMS with Twilio and JavaScript using the Twilio REST API and TwiML webhooks.

## Environment Variables

Copy `.env.example` to `.env`. Never commit `.env`.

```bash
cp .env.example .env
```

| Variable | Where to find | Format |
| -------- | ------------- | ------ |
| `TWILIO_ACCOUNT_SID` | Console homepage or Admin dropdown (top right) → Account Management → Keys & Credentials → API Keys & Tokens | Starts with `AC` |
| `TWILIO_AUTH_TOKEN` | Console homepage or Admin dropdown (top right) → Account Management → Keys & Credentials → API Keys & Tokens → click to reveal | 32-char string. Treat as a password. |
| `TWILIO_PHONE_NUMBER` | Console → Phone Numbers → Manage → Active Numbers | E.164 format: `+15551234567` |
| `RECIPIENT` | The destination phone number you want to send SMS to | E.164 format: `+15551234567` |

## Commands

```bash
# Install
npm install

# Send an SMS
node send-sms.js

# Start the receive/reply server
node reply-sms.js

# Expose webhooks locally
# Requires ngrok — install and authenticate at https://ngrok.com before running
ngrok http 3000
# Set the resulting URL as the webhook in Twilio Console
```

## Project Structure

- `send-sms.js` — sends a single SMS via the Twilio REST API
- `reply-sms.js` — Express server (port 3000) with two webhook endpoints for receiving inbound SMS
- `.env.example` — template for required credentials

## Agent Boundaries

**Always:**
- Confirm `.env` is configured before running any command
- Use the Environment Variables section to guide the user to each credential — don't ask them to find values without direction
- Confirm the app is running before asking the user to test it

**Never:**
- Run the app with missing or placeholder credentials
- Hardcode credentials or phone numbers in source files
- Skip the `cp .env.example .env` step

## Verify It's Working

**Send:** Run `node send-sms.js` and check the console for a message SID (e.g. `SMxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`). The number in `RECIPIENT` should receive the SMS within a few seconds.

**Receive:** Start `node reply-sms.js`, run `ngrok http 3000`, and set the ngrok forwarding URL + `/receive/with-response` as the webhook in the Twilio Console under your phone number's Messaging Configuration. Text "never gonna" to the number in `TWILIO_PHONE_NUMBER` and expect a Rick Astley lyric in reply.

## Twilio Resources

- [Twilio Console](https://console.twilio.com) — credentials, phone numbers, webhook configuration
- [Twilio SMS docs](https://www.twilio.com/docs/sms) — sending and receiving SMS
- [TwiML for Messaging](https://www.twilio.com/docs/messaging/twiml) — TwiML reference for SMS responses
- [Node.js helper library](https://www.twilio.com/docs/libraries/node) — SDK reference
