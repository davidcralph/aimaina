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
                msg.channel.send(`Welcome role is now ${args[1]}`);
                break;
            }

            case 'welcomemessage': {
                client.db.prepare('UPDATE guilds SET welcomeMessage=? WHERE id=?;').run(args.slice(1).join(' '), msg.guild.id);
                msg.channel.send(`Welcome message is now ${args.slice(1).join(' ')}`);
                break;
            }

            case 'prefix': {
                client.db.prepare('UPDATE guilds SET prefix=? WHERE id=?;').run(args[1], msg.guild.id);
                break;
            }

            default: {
                msg.channel.send('I can\'t change nothing you dumbass');
            }
        }
    }
}