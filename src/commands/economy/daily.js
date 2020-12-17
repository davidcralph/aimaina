module.exports = {
    'name': 'daily',
    'category': 'Economy',
    'description': 'Check ur lambo fund',
    async execute(client, msg, args) {
        const bux = await client.eco.daily(msg.author.id, false, 500);
        msg.channel.send(`You've found your daily 500 yen coin on the floor again, well done! Now get a proper fucking job for once and make at least 10 mil..current bal ${bux.money}`);
    }
}