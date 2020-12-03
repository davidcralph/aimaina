const fetch = require('node-fetch');

module.exports = {
  'name': 'lyrics',
  'category': 'Music',
  'description': 'Get lyrics for a song',
  async execute(client, msg, args) {
    let data = await fetch(`https://api.ksoft.si/lyrics/search?q=${args.slice(0).join(' ')}&limit=1`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': client.config.tokens.ksoft
        }
      })
      .then(res => res.json());

    if (data.data[0].lyrics.length > 2000) return msg.channel.send(data.data[0].url);

    msg.channel.send({
      'embed': {
        'author': {
          name: 'Lyrics',
          icon_url: 'https://cdn.discordapp.com/emojis/564363881942876166.png'
        },
        'title': `${data.data[0].artist} - ${data.data[0].name}`,
        'color': '#209cee',
        'thumbnail': {
          'url': data.data[0].album_art
        },
        'description': data.data[0].lyrics,
        'footer': {
          'icon_url': 'https://cdn.ksoft.si/images/Logo1024%20-%20W.png',
          'text': `Lyrics provided by KSoft.Si | © ${data.data[0].artist} ${data.data[0].album_year}`
        }
      }
    });
  }
}