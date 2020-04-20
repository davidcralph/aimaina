/*-------------[ Credits ]----------------*\
|  Author: David "ohlookitsderpy" Ralph     |
|  Contributors: Wessel "Wesselgame" Tip   |
| Description: Get Discord Guild Info!    |
\*----------------------------------------*/

exports.run = async (client, msg, args) => {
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