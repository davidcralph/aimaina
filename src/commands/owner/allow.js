module.exports = {
    'name': 'allow',
    'category': 'Owner',
    'description': 'Unbanned',
    'ownerOnly': true,
    async execute(client, msg, args) {
        let id = args[0];
        if (msg.mentions.first()) id = msg.mentions.members.first().id;
        client.db.prepare('DELETE FROM denylist WHERE id=?').run(id);
        msg.channel.send('yeah you got unbanned gg');
    }
};