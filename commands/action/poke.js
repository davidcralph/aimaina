/*-------------[ Credits ]----------------*\
|      Author: Wessel "wesselgame" Tip     |
| Description: Poke someone uwu            |
\*----------------------------------------*/
const fetch = require('node-fetch');

module.exports = {
  'name': 'Poke',
  'category': 'Action',
  'description': 'Poke someone',
  async execute(client, msg, args) {
    if (!msg.mentions.users.first() || msg.mentions.users.first().id === msg.author.id) return msg.channel.send("Mention another user, eh?");

    const img = await fetch('https://api.weeb.sh/images/random?type=poke&nsfw=false&filetype=gif', {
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
        "title": `${msg.author.username} just poked ${msg.mentions.users.first().username} uwu`,
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by weeb.sh"
        }
      }
    });
  }
};