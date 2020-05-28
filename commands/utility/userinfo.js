/*-------------[ Credits ]----------------*\
|  Author: David "ohlookitsderpy" Ralph     |
|  Contributors: Wessel "Wesselgame" Tip   |
| Description: Get Discord Guild Info!    |
\*----------------------------------------*/

const dayjs = require('dayjs');
const fetch = require('node-fetch');

module.exports = {
    'name': 'User Info',
    'category': 'Utility',
    'description': 'Get information about yourself or another user',
    async execute(client, msg, args) {
        let user = msg.mentions.users.first();
        if (!user) user = msg.author;

        let data = await fetch(`https://api.ksoft.si/lyrics/search?user=${user.id}&limit=1`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': client.config.tokens.ksoft
                }
            })
            .then(res => res.json());

        msg.channel.send({
            "embed": {
                "author": {
                    "name": "User Info"
                },
                "title": user.username + '#' + user.discriminator,
                "color": 2202550,
                "thumbnail": {
                    "url": user.avatarURL()
                },
                "fields": [{
                        "name": "Username",
                        "value": user.username,
                        "inline": true
                    },
                    {
                        "name": "Discriminator",
                        "value": user.discriminator,
                        "inlue": true
                    },
                    {
                        "name": "ID",
                        "value": user.id,
                        "inline": true
                    },
                    {
                        "name": "Created Account at",
                        "value": dayjs(user.createdAt).format('YYYY[-]MM[-]DD HH[:]mm[:]ss'),
                        "inline": false
                    },
                    {
                        "name": "KSoft Banned",
                        "value": data.banned ? 'Yes' : 'No',
                        "inline": true
                    }
                ]
            }
        });
    }
}