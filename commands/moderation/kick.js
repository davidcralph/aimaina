exports.run = async (client, msg, args) => {
    let user = msg.mentions.users.first();
    if (!user) return msg.channel.send('can\'t kick no one');
    //msg.guild.member(user).kick();
    const db = client.db.prepare(`SELECT modlogChannel, modlogCase FROM guilds WHERE id="${msg.guild.id}";`).get();
    client.db.prepare(`UPDATE guilds SET modlogCase="${db.modlogCase++}" WHERE id="${msg.guild.id}";`).run();
    const channel = await client.channels.fetch(db.modlogChannel);
    channel.send(`Case ${db.modlogCase} haha yeet kicked someone`);
}