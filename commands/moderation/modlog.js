exports.run = (client, msg, args) => {
    let channel = msg.mentions.channels.first();
    client.db.prepare(`INSERT INTO guilds (modlogChannel) VALUES ("${channel}");`).run();
    msg.channel.send(`Modlog channel has been set to ${channel}`);
}