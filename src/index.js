const { readdir } = require('fs').promises;
const { Client, Collection } = require('discord.js-light');
const sqlite = require('better-sqlite3');
const { Harusame } = require('harusame');
const Logger = require('leekslazylogger');

const client = new Client({
  disableEveryone: true,
  autoReconnect: true,
  ws: {
    intents: [
      'GUILDS',
      'GUILD_MESSAGES',
      'GUILD_VOICE_STATES'
    ]
  },
  cacheChannels: true
});

client.config = require('./config.json');
client.commands = new Collection();
client.db = sqlite('../bot.db');
client.afk = new Collection();
client.db.pragma('journal_mode = WAL');
client.listen = new Harusame({
  attempts: 3,
  interval: 5000
});
client.log = new Logger();

const doStuff = async () => { // ASYNC!
  const events = await readdir('./events/');
  events.forEach(file => {
    const event = require(`./events/${file}`);
    client.on(file.split('.')[0], event.bind(null, client));
  });

  const categories = await readdir('./commands');
  categories.forEach(async category => {
    const commands = await readdir(`./commands/${category}`);
    commands.forEach(file => client.commands.set(file.split('.')[0], require(`./commands/${category}/${file}`)));
  });
}

doStuff();

client.login(client.config.tokens.discord);