const Kitsu = require('kitsu.js');
const kitsu = new Kitsu();

module.exports = {
  'name': 'anime',
  'category': 'Search',
  'description': 'Get information for an anime',
  async execute(client, msg, args) {
    const anime = await kitsu.searchAnime(args.slice(0).join(" "));
    msg.channel.send({
        "embed": {
          "author": {
            name: 'Anime Information',
            icon_url: 'https://cdn.discordapp.com/emojis/564363882009985034.png'
          },
          "title": anime[0].titles.canonical,
          "color": 2202550,
          "thumbnail": {
            "url": anime[0].posterImage.large
          },
          "description": anime[0].synopsis,
          "fields": [
              {
                  "name": "Start Date",
                  "value": anime[0].startDate,
                  "inline": true
              },
              {
                "name": "End Date",
                "value": anime[0].endDate ? anime[0].endDate : 'Still Airing',
                "inline": true
            },
            {
                "name": "Age Rating",
                "value": anime[0].ageRating + ' - ' + anime[0].ageRatingGuide,
                "inline": true
            },
            {
                "name": "Type",
                "value": anime[0].showType,
                "inline": true
            },
            {
                "name": "Episodes",
                "value": anime[0].episodeCount ? anime[0].episodeCount : 'Unknown',
                "inline": true
            },
            {
                "name": "Episode Length",
                "value": anime[0].episodeLength ? anime[0].episodeLength : 'Unknown',
                "inline": true
            },
            {
              "name": "Average User Rating",
              "value": anime[0].averageRating ? anime[0].averageRating + '%' : 'None',
              "inline": true
            },
            {
              "name": "YouTube Trailer",
              "value": `[Link](https://youtu.be/${anime[0].youtubeVideoId})`,
              "inline": true
            }
          ],
          "footer": {
            "icon_url": "https://avatars1.githubusercontent.com/u/7648832",
            "text": `Information provided by Kitsu`
          }
        }
      });
  }
}