const sharp = require('sharp');
const Discord = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
  'name': 'flip',
  'category': 'Image Generation',
  'description': 'Get lyrics for a song',
  async execute(client, msg, args) {
    let file = await fetch(args[0]);
    file = await file.arrayBuffer();
    sharp(Buffer.from(file, 'binary'))
    .flip()
    .toBuffer((err, res) => {
      msg.channel.send('Here is your image', new Discord.MessageAttachment(res));
    });
  }
}