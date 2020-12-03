module.exports = {
    'name': 'pinohate',
    'category': 'PinocchioP',
    'description': 'stinky man ruined miku\'s songs',
    async execute(client, msg, args) {
      const albums = require('../../dep/pinocchiopAlbumList.json');
      msg.channel.send({
          "embed": {
            "author": {
              name: 'PinocchioP Albums',
              icon_url: 'https://cdn.discordapp.com/emojis/603234855807090688.png'
            },
            "title": `A list of all albums you can get information for with this bot, along with the code in brackets.`,
            "color": 2202550,
            "description": albums.join('\n'),
            "footer": {
              "icon_url": "https://cdn.discordapp.com/emojis/603234855807090688.png",
              "text": `Information sourced from Vocaloid Wikia, Booth and Spotify`
            }
          }
        });
    }
  }