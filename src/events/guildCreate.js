module.exports = (client, guild) => {
    client.db.prepare('INSERT into guilds (id) VALUES (?);').run(guild.id);
};