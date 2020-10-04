module.exports = {
    'name': 'deny',
    'category': 'Owner',
    'description': 'Banned',
    'ownerOnly': true,
    async execute(client, msg, args) {
        let type = args[0];
        let id = args[1];
        if (type !== 'user' && type !== 'guild') return msg.channel.send('dumb');
        if (type === 'user' && msg.mentions.members.first()) id = msg.mentions.members.first().id;
        client.db.prepare('INSERT INTO denylist (id, type) VALUES (?, ?);').run(id, type);
        msg.channel.send('fucking banned');
    }
};