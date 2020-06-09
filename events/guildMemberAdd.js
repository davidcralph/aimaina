module.exports = (client, member) => {
    const server = client.db.prepare(`SELECT welcomerole, welcomemessage, welcomechannel FROM guilds WHERE id="${member.guild.id}";`).get();
    member.roles.add(server.welcomerole);
    client.channels.cache.get(server.welcomechannel).send('Welcome  to **/r/PinocchioP**! :aimainawave: Make sure to check the welcome channel for information on what roles you can get etc.')
};