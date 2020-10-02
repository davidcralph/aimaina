const translate = require('google-translate-open-api').default;

module.exports = {
    'name': 'translate',
    'category': 'Utility',
    'description': 'Translate a string from one language to another.',
    async execute(client, msg, args) {
        const result = await translate(args.slice(1).join(' '), {
            tld: 'com',
            to: args[0],
        });
        msg.channel.send(`Translation: ${result.data[0]}`);
    }
}