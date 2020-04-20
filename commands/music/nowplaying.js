exports.run = async (client, msg, args) => {
    msg.channel.send(msg.guild.music.nowPlaying);
};