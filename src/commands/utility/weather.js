const fetch = require('node-fetch');

module.exports = {
  'name': 'weather',
  'category': 'Utility',
  'description': 'Alexa, what\'s the weather in Slough?',
  async execute(client, msg, args) {
    const data = await fetch(`https://api.ksoft.si/kumo/weather/currently?q=${args[0]}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': client.config.tokens.ksoft
        }
      })
      .then(res => res.json())
      .then(body => body.data);

      msg.channel.send({
        "embed": {
          "author": {
            name: 'Weather',
            icon_url: 'https://cdn.discordapp.com/emojis/564363882009985034.png'
          },
          "title": data.location.address,
          "color": 2202550,
          "thumbnail": {
            "url": data.icon_url
          },
          "fields": [
              {
                  "name": "Temperature",
                  "value": `${data.temperature} °C`,
                  "inline": true
              },
              {
                  "name": "Humidity",
                  "value": `${data.humidity * 100 / 1}%`,
                  "inline": true
              }
          ],
          "footer": {
            "icon_url": "https://cdn.ksoft.si/images/Logo1024%20-%20W.png",
            "text": `Information provided by KSoft`
          }
        }
      });
  }
}