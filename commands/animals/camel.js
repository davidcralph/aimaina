const fetch = require('node-fetch');

module.exports = {
  'name': 'camel',
  'category': 'Animals',
  'description': 'yes',
  async execute(client, msg, args) {
    const img = await fetch('https://apis.duncte123.me/animal/camel')
      .then(res => res.json())
      .then(body => body.file);

    msg.channel.send({
      "embed": {
        "title": 'Nice camel',
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by apis.duncte123.me"
        }
      }
    });
  }
};