module.exports = {
    'name': 'ping',
    'category': 'General',
    'description': 'IT JUST WORKS IT JUST WORKS',
    async execute(client, msg, args) {
      msg.channel.send(`lol only **${(client.ws.ping)}**ms should've used digitalocean`);
    }
}