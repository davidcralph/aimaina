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
        let sizeArgs = args[0];

        let stuff = {
            name: user.username,
            avatarURL: user.avatarURL()
        }

        if (args[0] === 'server') {
            stuff = {
              name: msg.guild.name,
              avatarURL: msg.guild.iconURL()
            }
            sizeArgs = args[1];
        }

        if (sizeArgs === 128 || sizeArgs === 512 || sizeArgs === 1024 || sizeArgs === 2048 || sizeArgs === 4096) size = sizeArgs;

        msg.channel.send({
            "embed": {
                "author": {
                    "name": "Avatar"
                },
                "title": stuff.name + "'s avatar",
                "color": 2202550,
                "image": {
                    "url": stuff.avatarURL + `?size=${sizeArgs}`
                }
            }
        });
    }
}