module.exports = {
    'name': 'denylist',
    'category': 'Owner',
    'description': 'Yikes',
    'ownerOnly': true,
    async execute(client, msg, args) {
        msg.channel.send(client.db.prepare('SELECT * FROM denylist;').all());
    }
};