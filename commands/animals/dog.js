const fetch = require('node-fetch');

module.exports = {
  'name': 'dog',
  'category': 'Animals',
  'description': 'Dogs!',
  async execute(client, msg, args) {
    const img = await fetch('https://dog.ceo/api/breeds/image/random')
      .then(res => res.json())
      .then(body => body.message);

    msg.channel.send({
      "embed": {
        "title": 'Nice dog',
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by dog.ceo"
        }
      }
    });
  }
};