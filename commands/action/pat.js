/*-------------[ Credits ]----------------*\
|      Author: Wessel "wesselgame" T       |
| Wessel was here giving derp the patties  |
| Description: Pat someone uwu             |
\*----------------------------------------*/
const fetch = require('node-fetch');

module.exports = {
  'name': 'pat',
  'category': 'Action',
  'description': 'Pat someone uwu',
  async execute(client, msg, args) {
    if (!msg.mentions.users.first() || msg.mentions.users.first().id === msg.author.id) return msg.channel.send("Mention another user, eh?");

    const img = await fetch('https://purrbot.site/api/img/sfw/pat/gif', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      .then(res => res.json())
      .then(body => body.link);

    msg.channel.send({
      "embed": {
        "title": `${msg.author.username} just patted ${msg.mentions.users.first().username} uwu`,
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