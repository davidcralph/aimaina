const Kitsu = require('kitsu.js');
const kitsu = new Kitsu();

module.exports = {
  'name': 'manga',
  'category': 'Search',
  'description': 'Get information for an manga',
  async execute(client, msg, args) {
    const manga = await kitsu.searchManga(args.slice(0).join(" "));
    msg.channel.send({
        "embed": {
          "author": {
            name: 'Manga Information',
            icon_url: 'https://cdn.discordapp.com/emojis/564363882009985034.png'
          },
          "title": manga[0].titles.canonical,
          "color": 2202550,
          "thumbnail": {
            "url": manga[0].posterImage.large
          },
          "description": manga[0].synopsis,
          "fields": [
              {
                  "name": "Start Date",
                  "value": manga[0].startDate,
                  "inline": true
              },
              {
                "name": "End Date",
                "value": manga[0].endDate ? manga[0].endDate : 'Still Going',
                "inline": true
            },
            {
                "name": "Age Rating",
                "value": manga[0].ageRating ? manga[0].ageRating : 'Unknown',
                "inline": true
            },
            {
                "name": "Serialization",
                "value": manga[0].serialization,
                "inline": true
            },
            {
                "name": "Chapter Count",
                "value": manga[0].chapterCount ? manga[0].chapterCount : 'Unknown',
                "inline": true
            },
            {
                "name": "Volume Count",
                "value": manga[0].volumeCount ? manga[0].volumeCount : 'Unknown',
                "inline": true
            },
            {
              "name": "Average User Rating",
              "value": anime[0].averageRating ? anime[0].averageRating + '%' : 'None',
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