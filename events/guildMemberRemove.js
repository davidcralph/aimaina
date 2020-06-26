/**
 * ok i need my auto typing
 * @param {import('discord.js').Client} client fuck me
 * @param {import('discord.js').GuildMember} member fuck u
 */
module.exports = (client, member) => {
    const server = client.db.prepare('SELECT leavemessage, leavechannel, leave FROM guilds WHERE id=?;').get(member.guild.id);
    if (server.leave === 'off') return;
    const channel = client.channels.cache.get(server.leaveChannel);

    if (channel === undefined) return;
    else {
        const message = server
            .leaveMessage
            .replace('[MEMBER]', `<@${member.user.id}>`); // yeah i ping users

        return channel.send(message, {
            allowedMentions: {
                users: [member.user.id]
            }
        });
    }
};