/*-------------[ Credits ]----------------*\
|      Author: Wessel "wesselgame" Tip     |
| Description: Slap someone o h            |
\*----------------------------------------*/
const fetch = require('node-fetch');

module.exports = {
  'name': 'slap',
  'category': 'Action',
  'description': 'Slap someone xd',
  async execute(client, msg, args) {
    if (!msg.mentions.users.first() || msg.mentions.users.first().id === msg.author.id) return msg.channel.send("Mention another user, eh?");

    const img = await fetch('https://api.weeb.sh/images/random?type=slap&nsfw=false&filetype=gif', {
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
        "title": `${msg.author.username} just slapped ${msg.mentions.users.first().username} o h`,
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