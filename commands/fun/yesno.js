exports.run = (client, msg, args) => {
    msg.channel.send(`:8ball: ${responses[Math.floor(responses.length * Math.random())]}`);
}