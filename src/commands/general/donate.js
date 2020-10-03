const fetch = require('node-fetch');

module.exports = {
  'name': 'donate',
  'category': 'General',
  'description': 'Money is a motherfucking joke',
  async execute(_client, msg, _args) {
    const sponsors = await fetch(`https://api.augu.dev/sponsors?login=ohlookitsderpy&first=5`)
    .then(res => res.json());

    let donators = [{
      "name": "GitHub Sponsors",
      "value": "\\n",
      "inline": false
    }];
    sponsors.data.forEach(element => {
      donators.push({
        "name": element.sponsor.name,
        "value": element.tier.name,
        "inline": true
      });
    });

    msg.channel.send({
        "embed": {
            "author": {
                "name": "Donate"
            },
            "title": 'Donation Info',
            "color": 2202550,
            "description": `You can donate to server costs here:
            **Patreon**: <https://patreon.com/ohlookitsderpy>
            **Ko-fi**: <https://ko-fi.com/ohlookitsderpy>
            **GitHub Sponsors**: <https://github.com/ohlookitsderpy>
            **PayPal**: <https://paypal.me/ohlookitsderpy>`,
            "fields": [
              donators
            ],
            "footer": {
                "text": "give money for lambo fund pls"
            }
        }
    });
  }
}