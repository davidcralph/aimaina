const { version } = require('discord.js-light');
const ms = require('pretty-ms');

module.exports = {
  'name': 'stats',
  'category': 'General',
  'description': 'Check to see if we have the facilities bigman',
  async execute(client, msg, args) {
    msg.channel.send({
        "embed": {
          "author": {
            name: 'Statistics',
            icon_url: 'https://cdn.discordapp.com/emojis/564363882009985034.png'
          },
          "title": 'Aimaina',
          "color": 2202550,
          "thumbnail": {
            "url": client.user.avatarURL()
          },
          "fields": [
              {
                "name": "Discord.js Version",
                "value": version,
                "inline": true
              },
              {
                "name": "Node.js Version",
                "value": process.version,
                "inline": true
            },
            {
              "name": "Uptime",
              "value": ms(process.uptime() * 1000),
              "inline": true
            },
            {
              "name": "Servers",
              "value": client.guilds.cache.size,
              "inline": true
            },
            {
              "name": "Users",
              "value": "no one gives two shits if your bot is in top.gg",
              "inline": true
            }
          ],
          "footer": {
            "icon_url": "https://cdn.discordapp.com/emojis/602243906733735943.png",
            "text": 'Like this bot? Send me money | ai donate'
          }
        }
      });
  }
}