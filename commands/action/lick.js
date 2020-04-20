/*-------------[ Credits ]----------------*\
|      Author: Wessel "wesselgame" Tip     |
| Description: Lick someone uwu            |
\*----------------------------------------*/
const fetch = require('node-fetch');

exports.run = async (client, msg, args) => {
  if (!msg.mentions.users.first()) return msg.channel.send(":x: Error: `You need to mention a user!`");

  const img = await fetch('https://api.weeb.sh/images/random?type=lick&nsfw=false&filetype=gif', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': client.config.tokens.weeb
      }
    })
    .then(res => res.json())
    .then(body => body.url);

  msg.channel.send({
    "embed": {
      "title": `${msg.author.username} just licked ${msg.mentions.users.first().username} uwu`,
      "color": 2202550,
      "image": {
        "url": img
      },
      "footer": {
        "text": "Image provided by weeb.sh"
      }
    }
  });
};