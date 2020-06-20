module.exports = {
    'name': 'Rock Paper Scissors',
    'category': 'Fun',
    'description': 'yes',
    execute(client, msg, args) {
        let rock = ['Rock :black_circle:', 'Paper :pencil:', 'Scissors :scissors:'];
        msg.channel.send(rock[Math.floor(rock.length * Math.random())]);
    }
};