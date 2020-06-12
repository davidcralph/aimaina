const fetch = require('node-fetch');

module.exports = {
  'name': 'cat',
  'category': 'Animals',
  'description': 'Cats!',
  async execute(client, msg, args) {
    const img = await fetch('https://aws.random.cat/meow')
      .then(res => res.json())
      .then(body => body.file);

    msg.channel.send({
      "embed": {
        "title": 'Nice cat',
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by random.cat"
        }
      }
    });
  }
};