const fetch = require('node-fetch');

module.exports = {
  'name': 'duck',
  'category': 'Animals',
  'description': 'Ducks!',
  async execute(client, msg, args) {
    const img = await fetch('https://random-d.uk/api/v1/random')
      .then(res => res.json())
      .then(body => body.url);

    msg.channel.send({
      "embed": {
        "title": 'Nice duck',
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by random-d.uk"
        }
      }
    });
  }
};