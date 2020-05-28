module.exports = {
    'name': '8ball',
    'category': 'Fun',
    'description': 'The magic 8ball',
    async execute(client, msg, args) {
        let responses = require('../../dep/8ballresponses.json');

        if (!args[0]) return msg.channel.send('Didn\'t quite catch that. Maybe next time actually include a question?');
        msg.channel.send(`:8ball: ${responses[Math.floor(responses.length * Math.random())]}`);
    }
}