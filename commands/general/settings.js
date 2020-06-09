module.exports = {
    'name': 'Settings',
    'category': 'General',
    'description': 'why does botum not work',
    async execute(client, msg, args) {
        switch (args[0]) {
            case 'welcomechannel': {
                let channel = args[1];
                channel = channel.replace('<#', '');
                channel = channel.replace('>', '');
                client.db.prepare(`UPDATE guilds SET welcomeChannel="${channel}" WHERE id="${msg.guild.id}";`).run();
                msg.channel.send(`Welcome channel is now at ${args[1]}`);
                break;
            }

            case 'welcomerole': {
                client.db.prepare(`UPDATE guilds SET welcomeRole="'${args[1]}'" WHERE id="${msg.guild.id}";`).run();
                msg.channel.send(`Welcome role is now ${args[1]}`);
                break;
            }

            case 'welcomemessage': {
                client.db.prepare(`UPDATE guilds SET welcomeMessage="${args.slice(1).join(' ')}" WHERE id="${msg.guild.id}";`).run();
                msg.channel.send(`Welcome message is now ${args.slice(1).join(' ')}`);
                break;
            }

            default: {
                msg.channel.send('I can\'t change nothing you dumbass');
            }
        }
    }
}