const fetch = require('node-fetch');

module.exports = {
  'name': 'coffee',
  'category': 'Fun',
  'description': 'Get some coffee!',
  async execute(client, msg, args) {
    const img = await fetch('https://coffee.alexflipnote.dev/random.json')
      .then(res => res.json())
      .then(body => body.file);

    msg.channel.send({
      "embed": {
        "title": 'Coffee :coffee:',
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by coffee.alexflipnote.dev"
        }
      }
    });
  }
};