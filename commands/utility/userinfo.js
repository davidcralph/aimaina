/*-------------[ Credits ]----------------*\
|  Author: David "ohlookitsderpy" Ralph     |
|  Contributors: Wessel "Wesselgame" Tip   |
| Description: Get Discord Guild Info!    |
\*----------------------------------------*/

const dayjs = require('dayjs');
const fetch = require('node-fetch');

module.exports = {
    'name': 'userinfo',
    'category': 'Utility',
    'description': 'Get information about yourself or another user',
    async execute(client, msg, args) {
        let user = msg.mentions.users.first();
        if (!user) user = msg.author;

        const bandata = await fetch(`https://api.ksoft.si/lyrics/search?user=${user.id}&limit=1`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': client.config.tokens.ksoft
                }
            })
            .then(res => res.json());

        const discordbio = await fetch(`https://api.discord.bio/v1/user/details/${user.id}`)
            .then(res => res.json())
            .then(body => body.payload.user.details);

        const genders = ['Male', 'Female', 'Nonbinary', 'Undisclosed']; // https://github.com/Ser-Ames/discord-bio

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
                        "name": "Biography",
                        "value": discordbio.description ? discordbio.description : 'Undisclosed',
                        "inline": false
                    },
                    {
                        "name": "Location",
                        "value": discordbio.location ? discordbio.location : 'Undisclosed',
                        "inline": true
                    },
                    {
                        "name": "Email",
                        "value": discordbio.email ? discordbio.email : 'Undisclosed',
                        "inline": true
                    },
                    {
                        "name": "Gender",
                        "value": genders[discordbio.gender],
                        "inline": true
                    },
                    {
                        "name": "Birthday",
                        "value": discordbio.birthday ? discordbio.birthday : 'Undisclosed',
                        "inline": true
                    },
                    {
                        "name": "ID",
                        "value": user.id,
                        "inline": true
                    },
                    {
                        "name": "Created Account at",
                        "value": dayjs(user.createdAt).format('YYYY[-]MM[-]DD HH[:]mm[:]ss'),
                        "inline": true
                    },
                    {
                        "name": "Joined server at",
                        "value": dayjs(user.joinedTimestamp).format('YYYY[-]MM[-]DD HH[:]mm[:]ss'),
                        "inlue": true
                    },
                    {
                        "name": "KSoft Banned",
                        "value": bandata.banned ? 'Yes' : 'No',
                        "inline": true
                    }
                ]
            }
        });
    }
}