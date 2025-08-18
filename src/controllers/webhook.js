import axios from 'axios';
import Whatsapp from '../models/Whatsapp.js';

const verifyToken = process.env.VERIFY_TOKEN;


const whatsappChatSending = (message, number) => {
    let data = JSON.stringify({
    "messaging_product": "whatsapp",
    "recipient_type": "individual",
    "to": `91${number}`,
    "type": "text",
    "text": {
      "body": message
    }
  });

  let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'https://graph.facebook.com/v22.0/741173759081322/messages',
    headers: { 
      'Content-Type': 'application/json', 
      'Authorization': 'Bearer EAASI8pv7svABPAZB8aFgkmKEetJdGIEhBLlr3UpLaX4DfnnArMvBwfHVHwJr3mdRUyxxXevZBx9Gc4eWE5pPButZBYxJkYhVZBcVhYJgTeuLoYF6WZBcH6NLk9ljt0w5ZAunMK33geZA5lASiJXyqc5ScutxI0RMW5rDpq5sqnfTDQJlNZAdR7wnGXuXsnMjKgZDZD'
    },
    data : data
  };

  axios.request(config)
  .then((response) => {
    console.log(JSON.stringify(response.data));
  })
  .catch((error) => {
    console.log(error);
  });
}




export const verifyWhatsappToken = async (req, res) => {
  const { 'hub.mode': mode, 'hub.challenge': challenge, 'hub.verify_token': token } = req.query;

  if (mode === 'subscribe' && token === verifyToken) {
    console.log('WEBHOOK VERIFIED');
    res.status(200).send(challenge);
  } else {
    res.status(403).end();
  }
};

export const whatsappWebhook = async (req, res) => {
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
  console.log(`\n\nWebhook received ${timestamp}\n`);
  console.log(JSON.stringify(req.body, null, 2));
  const body = req.body;
  try {
    const phoneNum = body.entry[0].changes[0].value.metadata.display_phone_number;
    const parsed = body.entry[0].changes[0].value.messages[0];
    const contact = body.entry[0].changes[0].value.contacts[0];
    const newWhatsappMessage = new Whatsapp({
        from: parsed.from,
        to: phoneNum,
        body: parsed.text.body,
        timestamp: parsed.timestamp,
        name: contact.profile.name
    })
    await newWhatsappMessage.save()
            .then(async () => {
              const { data } = await axios.post(
                "https://boxer-humble-luckily.ngrok-free.app/api/generate",
                {
                  model: "test_convex",
                  prompt: parsed.text.body,
                  stream: false, // 👈 disables streaming
                }
              );
              whatsappChatSending(data.response, parsed.from)
              res.status(200).end()
            })
            .catch(e => {
                console.log(e, e.toString());
                res.status(500).json();
            })
    
  } catch (e) {
    console.log(e, e.toString());
    res.status(500).json();
  }
}
export const chatSample = async (req, res) => {
  try {
    console.log("Reached", "Text", req.body.text);

    const { data } = await axios.post(
      "https://boxer-humble-luckily.ngrok-free.app/api/generate",
      {
        model: "test_convex",
        prompt: req.body.text,
        stream: false, // 👈 disables streaming
      }
    );

    console.log(data); // This will be the full final output in one object

    return res.status(200).json({
      response: data.response,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json();
  }
};


