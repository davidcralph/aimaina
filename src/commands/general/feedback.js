module.exports = {
    'name': 'feedback',
    'category': 'General',
    'description': 'This bot fucking sucks',
    async execute(client, msg, args) {
        client.channels.cache.get('762269961849929728').send({
            embed: {
                'title': 'Feedback',
                'author': {
                    'name': msg.author.username + '#' + msg.author.discriminator + ' (' + msg.author.id + ')',
                    'icon_url': msg.author.avatarURL()
                },
                'description': args.slice(0).join(' '),
                'footer': {
                    'text': 'Vote on this feedback with the 👍 and 👎 reactions'
                }
            }
        }).then((why) => {
            why.react('👍');
            why.react('👎');
        });
        msg.channel.send('**Succ**essfully sent feedback to the developer.');
    }
}