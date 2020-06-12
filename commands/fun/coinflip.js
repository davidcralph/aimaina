module.exports = {
    'name': 'coinflip',
    'category': 'Fun',
    'description': 'Flip a coin!',
    async execute(client, msg, args) {
        msg.channel.send(`:moneybag: It landed on **${Math.random() >= 0.5 ? 'heads' : 'tails'}**!`);
    }
}