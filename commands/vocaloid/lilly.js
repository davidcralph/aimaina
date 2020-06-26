const fetch = require('node-fetch');

module.exports = {
  'name': 'lilly',
  'category': 'VOCALOID',
  'description': 'uwu',
  async execute(client, msg, args) {
    const img = await fetch('https://api.meek.moe/lilly')
      .then(res => res.json())
      .then(body => body.url);

    msg.channel.send({
      "embed": {
        "title": 'uwu',
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by api.meek.moe"
        }
      }
    });
  }
};