module.exports = {
    'name': 'afk',
    'category': 'Utility',
    'description': 'Need a shit? Don\'t want to return to ping spam? Use this command! I doubt it\'ll stop people though.',
    async execute(client, msg, args) {
        let reason = args.join(' ') ? args.join(' ') : 'Currently, I am AFK. I will respond as soon as possible!';

        if (!client.afk.get(msg.author.id)) {
            let construct = {
                id: msg.author.id,
                reason: reason
            };

            client.afk.set(msg.author.id, construct);
            return msg.channel.send('You are now AFK.');
        } else {
            client.afk.delete(msg.author.id);
            msg.channel.send('Welcome back');
        }
    }
}