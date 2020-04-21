module.exports = {
    'name': 'Roll',
    'category': 'Fun',
    'description': 'Roll the dice!',
    async execute(client, msg, args) {    
        msg.channel.send(`:game_die: I rolled a **${Math.floor(Math.random() * 6) + 1}**!`);
    }
}