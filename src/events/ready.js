const status = require('../dep/status.json');

module.exports = (client) => {
    client.log.info('i am woke')
    client.user.setActivity(status[Math.floor(Math.random() * status.length)]);
    setInterval(() => client.user.setActivity(status[Math.floor(Math.random() * status.length)]), 120000);
};