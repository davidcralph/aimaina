const fetch = require('node-fetch');

module.exports = {
  'name': 'currency',
  'category': 'Utility',
  'description': 'Convert one currency to another',
  async execute(client, msg, args) {
    if (!args[0] || !args[1] || !args[2]) return msg.channel.send('please provide da currency to convert from, currency to convert to and the amount of money ~~you wish to send derpy for lambo fund pls kthx~~');
    const data = await fetch(`https://api.ksoft.si/kumo/currency?from=${args[0]}&to=${args[1]}&value=${args[2]}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': client.config.tokens.ksoft
        }
      })
      .then(res => res.json())
      .then(body => body.pretty);

      msg.channel.send(`A small loan of **${data}**`);
  }
}