/*-------------[ Credits ]----------------*\
|      Author: Wessel "wesselgame" Tip     |
| Description: Slap someone o h            |
\*----------------------------------------*/
const fetch = require('node-fetch');

module.exports = {
  'name': 'tickle',
  'category': 'Action',
  'description': 'Tickle someone xd',
  async execute(client, msg, args) {
    if (!msg.mentions.users.first() || msg.mentions.users.first().id === msg.author.id) return msg.channel.send("Mention another user, eh?");

     const img = await fetch('https://purrbot.site/api/img/sfw/tickle/gif', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      .then(res => res.json())
      .then(body => body.link);

    msg.channel.send({
      "embed": {
        "title": `${msg.author.username} just tickled ${msg.mentions.users.first().username} mm`,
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