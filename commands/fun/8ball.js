module.exports = {
    'name': '8ball',
    'category': 'Fun',
    'description': 'The magic 8ball',
    async execute(client, msg, args) {
        let responses = [
            "It is certain.",
            "It is decidedly so.",
            "Without a doubt.",
            "Yes - definitely.",
            "You may rely on it.",
            "As I see it, yes.",
            "Most likely.", "Outlook good.",
            "Yes.",
            "Signs point to yes.",
            "Reply hazy, try again",
            "Ask again later.",
            "Better not tell you now.",
            "Cannot predict now.",
            "Concentrate and ask again.",
            "Don't count on it.",
            "My reply is no.",
            "My sources say no.",
            "Outlook not so good.",
            "Very doubtful."
        ];

        if (!args[0]) return msg.channel.send('Didn\'t quite catch that. Maybe next time actually include a question?');
        msg.channel.send(`:8ball: ${responses[Math.floor(responses.length * Math.random())]}`);
    }
}