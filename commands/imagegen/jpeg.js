const sharp = require('sharp');
const Discord = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
  'name': 'jpeg',
  'category': 'Image Generation',
  'description': 'Get lyrics for a song',
  async execute(client, msg, args) {
    let file = await fetch(args[0]);
    file = await file.arrayBuffer();
    sharp(Buffer.from(file, 'binary'))
    .jpeg({ quality: 5, chromaSubsampling: '4:4:4' })
    .toBuffer((err, res) => {
      msg.channel.send('Here is your image', new Discord.MessageAttachment(res));
    });
  }
}