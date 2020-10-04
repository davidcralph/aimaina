module.exports = (client, guild) => {
    client.log.warn(`Left guild ${guild.id}, nuking data`);
    client.db.prepare('DELETE FROM guilds WHERE id=?').run(guild.id);
};