/*-------------[ Credits ]----------------*\
|  Author: David "ohlookitsderpy" Ralph     |
|  Contributors: Wessel "Wesselgame" Tip   |
| Description: Get Discord Guild Info!    |
\*----------------------------------------*/

module.exports = {
    'name': 'avatar',
    'category': 'Utility',
    'description': 'Get your avatar or someone else\'s',
    async execute(client, msg, args) {
        let user = msg.mentions.users.first();
        if (!user) user = msg.author;
        let size;
        if (args[0] === 128 || args[0] === 512 || args[0] === 1024 || args[0] === 2048 || args[0] === 4096) size = args[0];

        msg.channel.send({
            "embed": {
                "author": {
                    "name": "Avatar"
                },
                "title": user.username + "'s avatar",
                "color": 2202550,
                "image": {
                    "url": user.avatarURL() + `?size=${args[0]}`
                }
            }
        });
    }
}