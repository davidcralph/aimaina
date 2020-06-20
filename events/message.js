module.exports = (client, msg) => {
    if (msg.author.bot) return;
    if (msg.mentions.users.size) {
        const mention = msg.mentions.users.first();
        if (mention && client.afk.has(mention.id)) {
          const data = client.afk.get(mention.id);
          msg.channel.send(`**${mention.tag}** is AFK: ${data.reason}`);
        }
    }
    const prefixMention = new RegExp(`^<@!?${client.user.id}> `);
    const prefix = msg.content.match(prefixMention) ? msg.content.match(prefixMention)[0] : client.config.prefix;
    if (msg.content.indexOf(prefix) !== 0) return;
    const args = msg.content.slice(prefix.length).trim().split(/ +/g);
    const cmd = client.commands.get(args.shift().toLowerCase());
    if (!cmd) return;
    if (cmd.ownerOnly && !client.config.owners.includes(msg.author.id)) return;
    try { cmd.execute(client, msg, args);
    } catch (err) { msg.channel.send("```" + err + "```"); }
};