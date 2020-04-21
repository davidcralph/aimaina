const prism = require('prism-media');

exports.run = async (client, msg, args) => {
    const channel = await msg.member.voice.channel.join();
    channel.play('https://listen.moe/opus');
};