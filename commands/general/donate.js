module.exports = {
    'name': 'Donate',
    'category': 'General',
    'description': 'Money is a motherfucking joke',
    async execute(client, msg, args) {
      msg.channel.send(`You can donate to server costs here:
      **Patreon**: <https://patreon.com/ohlookitsderpy>
      **Ko-fi**: <https://ko-fi.com/ohlookitsderpy>
      **GitHub Sponsors**: <https://github.com/ohlookitsderpy>
      **PayPal**: <https://paypal.me/ohlookitsderpy>
      `);
    }
  }