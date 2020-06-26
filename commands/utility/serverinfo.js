/*-------------[ Credits ]----------------*\
|  Author: David "ohlookitsderpy" Ralph     |
|  Contributors: Wessel "Wesselgame" Tip   |
| Description: Get Discord Guild Info!    |
\*----------------------------------------*/

const dayjs = require('dayjs');

module.exports = {
    'name': 'serverinfo',
    'category': 'Utility',
    'description': 'Get information about the server you are in',
    async execute(client, msg, args) {
        let region;
        switch (msg.guild.region) {
            case 'europe':
                region = ':flag_eu: Europe';
                break;
            case 'russia':
                region = ':flag_ru: Russia';
                break;
            case 'hongkong':
                region = ':flag_hk: Hong Kong';
                break;
            case 'india':
                region = ':flag_in: India';
                break;
            case 'japan':
                region = ':flag_jp: Japan';
                break;
            case 'us-central':
                region = ':flag_us: US Central';
                break;
            case 'us-east':
                region = ':flag_us: US East';
                break;
            case 'us-west':
                region = ':flag_us: US West';
                break;
            case 'us-south':
                region = ':flag_us: US South';
                break;
            case 'singapore':
                region = ':flag_si: Singapore';
                break;
            case 'southafrica':
                region = ':flag_sa: South Africa';
                break;
            case 'sydney':
                region = ':flag_au: Sydney, Australia';
                break;
            default:
                region = ':earth: Unknown';
        }

        let verificationLevel;
        switch (msg.guild.verificationLevel) {
            case 'VERY_HIGH':
              verificationLevel = 'Highest';
              break;
            default:
                verificationLevel = msg.guild.verificationLevel[0] + msg.guild.verificationLevel.slice(1).toLowerCase(); 
        }

        msg.channel.send({
            "embed": {
                "author": {
                    "name": "Guild Info"
                },
                "title": msg.guild.name,
                "color": 2202550,
                "thumbnail": {
                    "url": msg.guild.iconURL()
                },
                "fields": [{
                        "name": "**Owner**",
                        "value": msg.guild.owner.user.username,
                        "inline": true
                    },
                    {
                        "name": "**Region**",
                        "value": region,
                        "inline": true
                    },
                    {
                        "name": "**Created At**",
                        "value": dayjs(msg.guild.createdAt).format('YYYY[-]MM[-]DD HH[:]mm[:]ss'),
                        "inline": false
                    },
                    {
                        "name": "**User Count** (Users, Bots, Total)",
                        "value": msg.guild.members.cache.filter(member => !member.user.bot).size + ', ' + msg.guild.members.cache.filter(member => member.user.bot).size + ', ' +  msg.guild.members.cache.size,
                        "inline": true
                    }, {
                        "name": "Verification Level",
                        "value": verificationLevel,
                        "inline": true
                    },
                    {
                        "name": "Owner",
                        "value": `<@${msg.guild.ownerID}>`,
                        "inline": true
                    }
                ]
            }
        });
    }
}