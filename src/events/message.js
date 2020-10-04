/**
 * statically type ur code moron
 * @param {import('discord.js').Client} client fuck
 * @param {import('discord.js').Message} msg you
 * @returns fuck discord.js
 */
module.exports = (client, msg) => {
    if (msg.author.bot || !msg.guild) return;

    if (msg.mentions.users.size) { // AFK
        const banned = client.db.prepare('SELECT * FROM denylist WHERE id=?;').get(msg.author.id);
        if (banned) return client.log.warn('Banned user tried using bot with ID ' + msg.author.id);

        const mention = msg.mentions.users.first();
        if (mention && client.afk.has(mention.id)) {
          const data = client.afk.get(mention.id);
          msg.channel.send(`**${mention.tag}** is AFK: ${data.reason}`);
        }
    }

    // prefix stuff
    const prefixMention = new RegExp(`^<@!?${client.user.id}> `);
    const data = client.db.prepare('SELECT prefix FROM guilds WHERE id=?;').get(msg.guild.id);
    if (!data || data.prefix === null) setPrefix = client.config.prefix;
    else setPrefix = data.prefix;
    const prefix = msg.content.match(prefixMention) ? msg.content.match(prefixMention)[0] : setPrefix;
    if (msg.content.indexOf(prefix) !== 0) return;

    // check if banned
    const banned = client.db.prepare('SELECT * FROM denylist WHERE id=?;').get(msg.author.id);
    if (banned) return client.log.warn('Banned user tried using bot with ID ' + msg.author.id);

    const args = msg.content.slice(prefix.length).trim().split(/ +/g);
    const name = args.shift();
    const cmd = client.commands.filter(x => x.name === name || (x.hasOwnProperty('aliases') ? x.aliases : []).includes(name)).array(); // Aliases
    if (!cmd.length) return;

    // permissions
    const command = cmd[0];
    if (command.ownerOnly && !client.config.owners.includes(msg.author.id)) return;
    if (command.permissions !== undefined && Array.isArray(command.permissions) && msg.guild) { // Permissions stuff
      const doesntHave = command.permissions.some(x => !msg.member.permissions.has(x));
      if (doesntHave) {
        const missing = command.permissions.filter(x => !msg.member.permissions.has(x));
        return msg.channel.send(`You're missing the following permissions: ${missing.join(', ')}`);
      }
    }

    try {
      client.log.info('Attempting to run cmd ' + command.name + ' (ran by ' + msg.author.id + ')');
      command.execute(client, msg, args);
    } catch (err) {
      client.log.error(err);
      return msg.channel.send("```" + err + "```");
    }
};