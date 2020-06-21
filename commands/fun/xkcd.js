const fetch = require('node-fetch');

module.exports = {
  'name': 'xkcd',
  'category': 'Fun',
  'description': 'Comedy',
  async execute(client, msg, args) {
    let query = args[0] ? `https://xkcd.com/${args[0]}/info.0.json` : "https://xkcd.com/info.0.json";
    const data = await fetch(query)
      .then(res => res.json());

    msg.channel.send({
      "embed": {
        "author": "XKCD",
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