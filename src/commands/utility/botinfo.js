const dayjs = require('dayjs');
const fetch = require('node-fetch');

module.exports = {
    'name': 'botinfo',
    'category': 'Utility',
    'description': 'Get information about bot from Discord Boats aka Discord Botums owned by Agenic',
    async execute(client, msg, args) {
        const user = msg.mentions.users.first();
        if (!user) return msg.channel.send('pls mention botum');
        if (!user.bot) return msg.channel.send('that\'s not a bot >:(');

        const boats = await fetch(`https://discord.boats/api/v2/bot/${user.id}`)
        .then(res => res.json());

        if (boats.bot_prefix === undefined) return msg.channel.send('shit bot not even on https://discord.boats go add it noob');

        msg.channel.send({
            "embed": {
                "author": {
                    "name": "Bot Info"
                },
                "title": user.username + '#' + user.discriminator,
                "color": 2202550,
                "thumbnail": {
                    "url": user.avatarURL()
                },
                "description": boats.bot_short_desc,
                "fields": [
                    {
                        "name": "Prefix",
                        "value": boats.bot_prefix,
                        "inline": true
                    },
                    {
                        "name": "Library",
                        "value": boats.bot_library,
                        "inline": true
                    },
                    {
                        "name": "Server Count",
                        "value": boats.bot_server_count ? boats.bot_server_count : 'Not Public',
                        "inline": true
                    },
                    {
                        "name": "Vote Count",
                        "value": boats.bot_vote_count,
                        "inline": true
                    },
                    {
                        "name": "Certified",
                        "value": boats.bot_certified ? 'Yes' : 'No',
                        "inline": true
                    },
                    {
                        "name": "Support Server",
                        "value": boats.bot_support_discord ? boats.bot_support_discord : 'None',
                        "inline": true
                    },
                    {
                        "name": "GitHub",
                        "value": boats.bot_github_repo ? boats.bot_github_repo : 'None',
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
                ],
                "footer": {
                    "text": "ID: " + user.id
                }
            }
        });
    }
}