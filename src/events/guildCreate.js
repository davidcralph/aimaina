module.exports = async (client, guild) => {
    client.log.warn(`Joined guild ${guild.id}, creating data`);
    const banned = client.db.prepare('SELECT * FROM denylist WHERE id=?;').get(msg.author.id);
    if (banned) {
        await guild.leave();
        return client.log.warn('Banned guild tried adding bot with ID ' + guild.id);
    }
    client.db.prepare('INSERT INTO guilds (id) VALUES (?);').run(guild.id);
};