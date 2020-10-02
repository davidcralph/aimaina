const { Zuikaku } = require('zuikaku');
const humanNumber = require('human-number');

module.exports = {
    'name': 'osu',
    'category': 'Games',
    'description': 'Get osu profile info',
    async execute(client, msg, args) {
        const zuikaku = new Zuikaku(client.config.tokens.osu);
        const data = await zuikaku.getUser({ u: args[0], m: 0 });
        msg.channel.send({
            "embed": {
              "author": {
                  "name": "osu"
              },
              "title": data[0].username,
              "color": 2202550,
              "description": data[0].definition,
              "fields": [
                  {
                      "name": "Play Count",
                      "value": data[0].playcount,
                      "inline": true
                  },
                  {
                      "name": "Level",
                      "value": Number(data[0].level).toFixed(0),
                      "inline": true
                  },
                  {
                      "name": "Accuracy",
                      "value": Number(data[0].level).toFixed(1) + '%',
                      "inline": true
                  },
                  {
                      "name": "Country",
                      "value": data[0].country,
                      "inline": true
                  },
                  {
                      "name": "Ranking (Global)",
                      "value": humanNumber(data[0].pp_rank),
                      "inline": true
                  }, {
                      "name": "Ranking (Country)",
                      "value": humanNumber(data[0].pp_country_rank),
                      "inline": true
                  },
                  {
                      "name": "Rank S+",
                      "value": Number(data[0].count_rank_ss) + Number(data[0].count_rank_ssh) + Number(data[0].count_rank_s) + Number(data[0].count_rank_sh),
                      "inline": true
                  },
                  {
                      "name": "Rank A",
                      "value": data[0].count_rank_a,
                      "inline": true
                  },
                  {
                      "name": "Play Count",
                      "value": data[0].playcount,
                      "inline": true
                  },
              ],
              "footer": {
                "icon_url": "https://avatars3.githubusercontent.com/u/995763",
                "text": "Information from osu.ppy.sh"
              }
            }
        });
    }
}