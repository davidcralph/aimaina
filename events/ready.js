module.exports = (client) => {
    const status = require('../dep/status.json');
    client.user.setActivity(status[Math.floor(Math.random() * status.length)]);
    setInterval(() => client.user.setActivity(status[Math.floor(Math.random() * status.length)]), 120000);
};