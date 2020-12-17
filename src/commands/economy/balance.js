module.exports = {
    'name': 'balance',
    'category': 'Economy',
    'description': 'Check ur lambo fund',
    'aliases': ['bal'],
    async execute(client, msg, args) {
        const bux =  await client.eco.fetchMoney(msg.author.id);
        msg.channel.send(`Currently you got like 0 bux but also like ¥${bux} so that's cool right?`);
    }
}