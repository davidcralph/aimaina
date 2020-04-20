const { readdir, readdirSync } = require('fs');
const { Client, Collection } = require('discord.js');
const sqlite = require('better-sqlite3');

const client = new Client({
  disableEveryone: true,
  autoReconnect: true
});

readdir('./events/', (err, files) => {
  if (err) return console.log(err);
  files.forEach(file => {
    const event = require(`./events/${file}`);
    let eventName = file.split('.')[0];
    console.log(`Loading ${eventName}.js!`);
    client.on(eventName, event.bind(null, client));
  });
});

client.config = require('./config.json');
client.commands = new Collection();
client.db = sqlite('bot.db');

const categories = readdirSync('./commands');
categories.forEach(category => {
  readdir(`./commands/${category}`, (err, files) => {
    if (err) return console.log(err);
    files.forEach(file => {
      let commandName = file.split('.')[0];
      console.log(`Loading ${commandName}.js!`);
      client.commands.set(commandName, require(`./commands/${category}/${file}`));
    });
  });
});

client.login(client.config.tokens.discord);