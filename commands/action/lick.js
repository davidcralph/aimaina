/*-------------[ Credits ]----------------*\
|      Author: Wessel "wesselgame" Tip     |
| Description: Lick someone uwu            |
\*----------------------------------------*/
const fetch = require('node-fetch');

module.exports = {
  'name': 'lick',
  'category': 'Action',
  'description': 'Lick someone owo',
  async execute(client, msg, args) {
    if (!msg.mentions.users.first() || msg.mentions.users.first().id === msg.author.id) return msg.channel.send("Mention another user, eh?");

    const img = await fetch('https://purrbot.site/api/img/sfw/lick/gif', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    .then(res => res.json())
    .then(body => body.link);

    msg.channel.send({
      "embed": {
        "title": `${msg.author.username} just licked ${msg.mentions.users.first().username} uwu`,
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by purrbot.site"
        }
      }
    });
  }
};