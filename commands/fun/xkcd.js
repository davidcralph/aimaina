const fetch = require('node-fetch');

module.exports = {
  'name': 'xkcd',
  'category': 'Fun',
  'description': 'Comedy',
  async execute(client, msg, args) {
    const data = await fetch(args[0] ? `https://xkcd.com/${args[0]}/info.0.json` : 'https://xkcd.com/info.0.json')
      .then(res => res.json());

    msg.channel.send({
      "embed": {
        "author": {
          "name": "XKCD"
        },
        "title": `${data.safe_title} [${data.num}]`,
        "color": 2202550,
        "image": {
          "url": data.img
        },
        "description": data.alt ? `||${data.alt}||` : 'No description',
        "footer": {
          "text": `Published ${data.day}/${data.month}/${data.year}`
        }
      }
    });
  }
};