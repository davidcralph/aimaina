const fetch = require('node-fetch');

module.exports = {
  'name': 'lizard',
  'category': 'Animals',
  'description': 'Lizards!',
  async execute(client, msg, args) {
    const img = await fetch('https://nekos.life/api/lizard')
      .then(res => res.json())
      .then(body => body.url);

    msg.channel.send({
      "embed": {
        "title": 'Nice lizard',
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by nekos.life"
        }
      }
    });
  }
};