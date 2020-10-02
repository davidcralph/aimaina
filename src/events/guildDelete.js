module.exports = (client, guild) => {
    client.db.prepare('DELETE FROM guilds WHERE id=?').run(guild.id);
};