const dayjs = require('dayjs');
const fetch = require('node-fetch');

module.exports = {
    'name': 'userinfo',
    'category': 'Utility',
    'description': 'Get information about yourself or another user',
    async execute(client, msg, args) {
        let user = msg.mentions.users.first();
        if (!user) user = msg.author;

        if (user.bot) return msg.channel.send('that\'s not a user >:(');

        const bandata = await fetch(`https://api.ksoft.si/bans/check?user=${user.id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': client.config.tokens.ksoft
                }
            })
            .then(res => res.json());

        const discordbio = await fetch(`https://api.discord.bio/user/details/${user.id}`)
            .then(res => res.json())
            .then(body => body.payload.user.details);

        const genders = ['Male', 'Female', 'Nonbinary', 'Undisclosed']; // https://github.com/Ser-Ames/discord-bio

        const discordrep = await fetch(`https://discordrep.com/api/v3/rep/${user.id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': client.config.tokens.discordrep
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
                "description": discordbio.description ? discordbio.description : 'Undisclosed',
                "fields": [
                    {
                        "name": "Location",
                        "value": discordbio.location ? discordbio.location : 'Undisclosed',
                        "inline": true
                    },
                    {
                        "name": "Birthday",
                        "value": discordbio.birthday ? discordbio.birthday : 'Undisclosed',
                        "inline": true
                    },
                    {
                        "name": "Gender",
                        "value": genders[discordbio.gender],
                        "inline": true
                    },
                    {
                        "name": "Email",
                        "value": discordbio.email ? discordbio.email : 'Undisclosed',
                        "inline": true
                    },
                    {
                        "name": "KSoft Banned",
                        "value": bandata.is_banned ? 'Yes' : 'No',
                        "inline": true
                    },
                    {
                        "name": "Created Account",
                        "value": dayjs(user.createdAt).format('YYYY[-]MM[-]DD HH[:]mm[:]ss'),
                        "inline": true
                    },
                    {
                        "name": "Joined Server ",
                        "value": dayjs(user.joinedTimestamp).format('YYYY[-]MM[-]DD HH[:]mm[:]ss'),
                        "inline": true
                    },
                    {
                        "name": "Upvotes",
                        "value": discordrep.upvotes,
                        "inline": true
                    },
                    {
                        "name": "Downvotes",
                        "value": discordrep.downvotes,
                        "inline": true
                    }
                ],
                "footer": {
                    "text": "ID: " + user.id
                }
            }
        });
    }
}