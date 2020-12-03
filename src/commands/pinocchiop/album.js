module.exports = {
  'name': 'pinoalbum',
  'category': 'PinocchioP',
  'description': 'Get information about a PinocchioP album',
  async execute(client, msg, args) {
    let album;
    try {
      album = require(`../../dep/pinocchiopAlbums/${args.slice(0).join(" ")}.json`);
    } catch (e) {
      return msg.channel.send('Hmm, can\'t find that album...');
    }
    msg.channel.send({
        "embed": {
          "author": {
            name: 'PinocchioP Album Information',
            icon_url: 'https://cdn.discordapp.com/emojis/603234855807090688.png'
          },
          "title": `${album.name}`,
          "color": 2202550,
          "thumbnail": {
            "url": album.icon
          },
          "description": album.description + '\n\nTracklist:\n' + album.tracklist.join('\n'),
          "fields": [
              {
                  "name": "Release Date",
                  "value": album.release,
                  "inline": true
              },
              {
                "name": "Label",
                "value": album.label ? album.label : 'Independent',
                "inline": true
              }
          ],
          "footer": {
            "icon_url": "https://cdn.discordapp.com/emojis/603234855807090688.png",
            "text": `Information sourced from Vocaloid Wikia, Booth, VocaDB and Spotify`
          }
        }
      });
  }
}