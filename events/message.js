module.exports = (client, msg) => {
    if (msg.author.bot) return;
    const prefixMention = new RegExp(`^<@!?${client.user.id}> `);
    const prefix = msg.content.match(prefixMention) ? msg.content.match(prefixMention)[0] : client.config.prefix;
    if (msg.content.indexOf(prefix) !== 0) return;
    const args = msg.content.slice(prefix.length).trim().split(/ +/g);
    const cmd = client.commands.get(args.shift().toLowerCase());
    if (!cmd) return;
    if (cmd.ownerOnly && msg.author.id != client.config.ownerid) return;
    try {
        cmd.execute(client, msg, args);
    } catch (err) {
        msg.channel.send("```" + err + "```");
    }
};