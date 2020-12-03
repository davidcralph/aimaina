const fetch = require('node-fetch');

module.exports = {
    'name': 'mue',
    'category': 'Fun',
    'description': 'Need a low IQ to use the Mue',
    async execute(client, msg, args) {
        const img = await fetch('https://api.muetab.com/getImage')
        .then(res => res.json());

        const quote = await fetch('https://api.muetab.com/getQuote')
        .then(res => res.json());

        msg.channel.send({
            "embed": {
              "title": "Mue",
              "image": {
                "url": img.file
              },
              "color": '#ffb032',
              "description": `"${quote.quote}" - ${quote.author}`,
              "fields": [
                  {
                      "name": "Photographer",
                      "value": img.photographer,
                      "inline": true
                  },
                  {
                      "name": "Location",
                      "value": img.location,
                      "inline": true
                  }
              ],
              "footer": {
                  "icon_url": "https://raw.githubusercontent.com/mue/branding/master/logo/logo_round.png",
                  "text": "Powered by Mue API (https://api.muetab.com)"
              }
            }
          });
    }
}