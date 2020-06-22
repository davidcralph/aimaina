/**
 * ok i need my auto typing
 * @param {import('discord.js').Client} client fuck me
 * @param {import('discord.js').GuildMember} member fuck u
 */
module.exports = (client, member) => {
    const server = client.db.prepare(`SELECT welcomerole, welcomemessage, welcomechannel, welcome FROM guilds WHERE id="${member.guild.id}";`).get();
    if (server.welcome === 'off') return;
    if (server.welcomeRole != undefined) member.roles.add(server.welcomeRole);
    const channel = client.channels.cache.get(server.welcomeChannel);

    if (channel === undefined) return;
    else {
        const message = server
            .welcomeMessage
            .replace('[MEMBER]', `<@${member.user.id}>`); // yeah i ping users

        return channel.send(message, {
            allowedMentions: {
                users: [member.user.id]
            }
        });
    }
};