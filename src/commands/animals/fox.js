const fetch = require('node-fetch');

module.exports = {
  'name': 'fox',
  'category': 'Animals',
  'description': 'Foxes!',
  async execute(client, msg, args) {
    const img = await fetch('https://randomfox.ca/floof')
      .then(res => res.json())
      .then(body => body.image);

    msg.channel.send({
      "embed": {
        "title": 'Nice fox',
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by randomfox.ca"
        }
      }
    });
  }
};