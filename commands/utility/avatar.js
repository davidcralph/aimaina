/*-------------[ Credits ]----------------*\
|  Author: David "ohlookitsderpy" Ralph     |
|  Contributors: Wessel "Wesselgame" Tip   |
| Description: Get Discord Guild Info!    |
\*----------------------------------------*/

module.exports = {
    'name': 'Avatar',
    'category': 'Utility',
    'description': 'Get your avatar or someone else\'s',
    async execute(client, msg, args) {
        let user = msg.mentions.users.first();
        if (!user) user = msg.author;

        msg.channel.send({
            "embed": {
                "author": {
                    "name": "Avatar"
                },
                "title": user.username + "'s avatar",
                "color": 2202550,
                "image": {
                    "url": user.avatarURL()
                }
            }
        });
    }
}