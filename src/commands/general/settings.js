module.exports = {
    'name': 'settings',
    'category': 'General',
    'description': 'why does botum not work',
    'permissions': ['MANAGE_GUILD'],
    'aliases': ['options'], // its aliases u dip shit
    async execute(client, msg, args) {
        switch (args[0]) {
            case 'welcomechannel': {
                let channel = args[1];
                channel = channel.replace('<#', '');
                channel = channel.replace('>', '');
                client.db.prepare('UPDATE guilds SET welcomeChannel=? WHERE id=?;').run(channel, msg.guild.id);
                msg.channel.send(`Welcome channel is now at ${args[1]}`);
                break;
            }

            case 'welcomerole': {
                client.db.prepare('UPDATE guilds SET welcomeRole=? WHERE id=?;').run(args[1], msg.guild.id);
                msg.channel.send(`Welcome role is now <@&${args[1]}>`);
                break;
            }

            case 'welcomemessage': {
                client.db.prepare('UPDATE guilds SET welcomeMessage=? WHERE id=?;').run(args.slice(1).join(' '), msg.guild.id);
                msg.channel.send(`Welcome message is now ${args.slice(1).join(' ')}`);
                break;
            }

            case 'welcome': {
                let validTypes = ['on', 'off'];
                if (!validTypes.includes(args[1])) return msg.channel.send('Must be "on" or "off"!');
                client.db.prepare('UPDATE guilds SET welcome=? WHERE id=?;').run(args[1], msg.guild.id);
                msg.channel.send(`Welcome stuff is now ${args[1]}`);
                break;
            }

            case 'leavechannel': {
                let channel = args[1];
                channel = channel.replace('<#', '');
                channel = channel.replace('>', '');
                client.db.prepare('UPDATE guilds SET leaveChannel=? WHERE id=?;').run(channel, msg.guild.id);
                msg.channel.send(`Leave channel is now at ${args[1]}`);
                break;
            }

            case 'leavemessage': {
                client.db.prepare('UPDATE guilds SET leaveMessage=? WHERE id=?;').run(args.slice(1).join(' '), msg.guild.id);
                msg.channel.send(`Leave message is now ${args.slice(1).join(' ')}`);
                break;
            }

            case 'leave': {
                let validTypes = ['on', 'off'];
                if (!validTypes.includes(args[1])) return msg.channel.send('Must be "on" or "off"!');
                client.db.prepare('UPDATE guilds SET leave=? WHERE id=?;').run(args[1], msg.guild.id);
                msg.channel.send(`Leave stuff is now ${args[1]}`);
                break;
            }

            case 'prefix': {
                client.db.prepare('UPDATE guilds SET prefix=? WHERE id=?;').run(args[1], msg.guild.id);
                msg.channel.send(`Server prefix is now **${args[1]}** (Reminder: Mentioning me still works)`);
                break;
            }

            default: {
                const settings = client.db.prepare('SELECT * FROM guilds WHERE id=?;').get(msg.guild.id);
                msg.channel.send({
                    "embed": {
                        "title": 'Server Settings',
                        "color": 2202550,
                        "fields": [{
                                "name": "Prefix",
                                "value": settings.prefix,
                                "inline": true
                            },
                            {
                                "name": "Welcome",
                                "value": settings.welcome,
                                "inline": true
                            },
                            {
                                "name": "Welcome Channel",
                                "value": settings.welcomeChannel,
                                "inline": true
                            },
                            {
                                "name": "Welcome Role",
                                "value": settings.welcomeRole,
                                "inline": true
                            },
                            {
                                "name": "Welcome Message",
                                "value": settings.welcomeMessage,
                                "inline": true
                            },
                            {
                                "name": "Leave",
                                "value": settings.leave,
                                "inline": true
                            },
                            {
                                "name": "Leave Channel",
                                "value": settings.leaveChannel,
                                "inline": true
                            },
                            {
                                "name": "Leave Message",
                                "value": settings.leaveMessage,
                                "inline": true
                            }
                        ]
                    }
                });
            }
        }
    }
}