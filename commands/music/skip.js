exports.run = async (client, msg, args) => {
    msg.guild.music.connectionObject.end();
    msg.channel.send('Skipped!');
};