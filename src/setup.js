const db = require('better-sqlite3')('bot.db');

db.prepare('CREATE TABLE guilds (id INTEGER PRIMARY KEY, welcomeChannel TEXT, welcomeMessage TEXT, welcomeRole INTEGER, modlogChannel TEXT, modlogCase INTEGER);').run();