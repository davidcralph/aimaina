const fetch = require('node-fetch');

module.exports = {
  'name': 'urban',
  'category': 'Fun',
  'description': 'Comedy',
  async execute(client, msg, args) {
    if (!msg.channel.nsfw) return msg.channel.send('I\'ve been told this command is NSFW so you need to be 18+ and in an NSFW-marked channel use this. If you are still getting this error in an NSFW channel please contact the support team at contact@derpyenterprises.org. Thank you and have a nice day!');

    const data = await fetch(`https://api.urbandictionary.com/v0/define?term=${args[0]}`)
      .then(res => res.json())
      .then(body => body.list[0]);

    if (!data) return msg.channel.send('Not found!');

    msg.channel.send({
      "embed": {
        "author": {
            "name": "Urban Dictionary"
        },
        "title": data.word,
        "color": 2202550,
        "description": data.definition,
        "fields": [
            {
                "name": "Upvotes",
                "value": data.thumbs_up,
                "inline": true
            },
            {
                "name": "Downvotes",
                "value": data.thumbs_down,
                "inline": true
            },
            {
                "name": "Author",
                "value": data.author,
                "inline": true
            }
        ]
      }
    });
  }
};