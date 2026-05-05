const express = require('express');
const { MessagingResponse } = require('twilio').twiml;

const app = express();

app.use(express.urlencoded());

/// The route's response will contain TwiML that provides no further instructions to Twilio.
/// In addition the response's status code will be an HTTP 200 OK, and the response will have
/// the Content-Type header set to "application/xml; charset=utf-8".
app.post('/receive/no-response', (req, res) => {
    const twiml = new MessagingResponse();
    res.type('text/xml').send(twiml.toString());
});

/// If the request's form data contains an element named "Body" with the value "never gonna",
/// the function's response will contain TwiML that instructs Twilio to send a reply SMS to
/// the sender of the original SMS with a line from Rick Astley's hit "Never Gonna Give You Up".
/// Otherwise it sends the same, stock line from the same song.
///
/// In addition the response's status code will be an HTTP 200 OK, and the response will have
/// the Content-Type header set to "application/xml; charset=utf-8".
app.post('/receive/with-response', (req, res) => {
    const twiml = new MessagingResponse();
    const default_option = "I just wanna tell you how I'm feeling - Gotta make you understand";
    const options = [
        "give you up",
        "let you down",
        "make you cry",
        "run around and desert you",
        "say goodbye",
        "tell a lie, and hurt you",
    ];
    const body = req.body.Body;
    if (body.toLowerCase() == "never gonna") {
        const index = Math.floor(Math.random() * options.length - 1) + 1;
        twiml.message(options[index]);
    } else {
        twiml.message(default_option);
    }

    res.type('text/xml').send(twiml.toString());
});

app.listen(3000, () => {
    console.log('Express server listening on port 3000');
});
