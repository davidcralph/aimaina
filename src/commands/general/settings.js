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
                if (!channel) return msg.channel.send('Please mention a channel!');
                client.db.prepare('UPDATE guilds SET welcomeChannel=? WHERE id=?;').run(channel, msg.guild.id);
                msg.channel.send(`Welcome channel is now at ${args[1]}`);
                break;
            }

            case 'welcomerole': {
                if (!args[1])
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
                if (!validTypes.includes(args[1])) {
                    const settings = client.db.prepare('SELECT welcome, welcomeChannel, welcomeRole, welcomeMessage FROM guilds WHERE id=?;').get(msg.guild.id);
                    return msg.channel.send({
                        "embed": {
                            "title": 'Server Settings',
                            "color": 2202550,
                            "description": "To set something, run ``<prefix> welcomechannel #general`` etc",
                            "fields": [{
                                    "name": "Enabled",
                                    "value": settings.welcome ? 'Yes' : 'No',
                                    "inline": true
                                },
                                {
                                    "name": "Welcome Channel",
                                    "value": settings.welcomeChannel ? settings.welcomeChannel : 'None set',
                                    "inline": true
                                },
                                {
                                    "name": "Welcome Role",
                                    "value": settings.welcomeRole ? settings.welcomeRole : 'None set',
                                    "inline": true
                                },
                                {
                                    "name": "Welcome Message",
                                    "value": settings.welcomeMessage ? settings.welcomeMessage : 'None set',
                                    "inline": true
                                }
                            ],
                            "footer": {
                                "text": "For assistance, ping @ohlookitsderpy"
                            }
                        }
                    });
                }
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
                if (!validTypes.includes(args[1])) {
                    const settings = client.db.prepare('SELECT leave, leaveChannel, leaveMessage FROM guilds WHERE id=?;').get(msg.guild.id);
                    return msg.channel.send({
                        "embed": {
                            "title": 'Server Settings',
                            "color": 2202550,
                            "description": "To set something, run ``<prefix> welcomechannel #general`` etc",
                            "fields": [{
                                    "name": "Enabled",
                                    "value": settings.leave ? 'Yes' : 'No',
                                    "inline": true
                                },
                                {
                                    "name": "Leave Channel",
                                    "value": settings.leaveChannel ? settings.leaveChannel : 'None set',
                                    "inline": true
                                },
                                {
                                    "name": "Leave Message",
                                    "value": settings.leaveMessage ? settings.leaveMessage : 'None set',
                                    "inline": true
                                }
                            ],
                            "footer": {
                                "text": "For assistance, ping @ohlookitsderpy"
                            }
                        }
                    });
                }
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
                const settings = client.db.prepare('SELECT prefix, welcome, leave FROM guilds WHERE id=?;').get(msg.guild.id);
                msg.channel.send({
                    "embed": {
                        "title": 'Server Settings',
                        "color": 2202550,
                        "description": "To set something, run ``<prefix> welcomechannel #general`` etc",
                        "fields": [{
                                "name": "Prefix",
                                "value": settings.prefix ? settings.prefix : 'ai',
                                "inline": true
                            },
                            {
                                "name": "Welcome",
                                "value": settings.welcome ? settings.welcome : 'None set :(',
                                "inline": true
                            },
                            {
                                "name": "Leave",
                                "value": settings.leave ? settings.leave : 'none xd',
                                "inline": true
                            }
                        ],
                        "footer": {
                            "text": "For assistance, ping @ohlookitsderpy"
                        }
                    }
                });
            }
        }
    }
}