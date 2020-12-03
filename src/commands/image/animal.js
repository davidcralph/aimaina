const fetch = require('node-fetch');
const allowed = require('../../dep/animalLinks.json');

module.exports = {
  'name': 'animal',
  'category': 'Image',
  'description': 'Gets VOCALOID image',
  async execute(client, msg, args) {
    if (!allowed.includes(args[0])) return msg.channel.send(`Must be one of the following: ${JSON.stringify(allowed)}.`);
    const type = allowed[args[0]];
    const img = await fetch(type.url)
      .then(res => res.json())
      .then(body => body[type.file] || body.file);

    msg.channel.send({
      "embed": {
        "title": args[0],
        "color": 2202550,
        "image": {
          "url": img
        },
        "footer": {
          "text": "Image provided by " + type[url]
        }
      }
    });
  }
};