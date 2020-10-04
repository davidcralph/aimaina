module.exports = {
    'name': 'reload',
    'category': 'Owner',
    'description': 'Make commands good',
    'ownerOnly': true,
    async execute(client, msg, args) {
        if (!args || args.size < 0) return msg.channel.send('Provide a category please thank you');
        if (!args || args.size < 1) return msg.channel.send('Can\'t reload nothing bro');

        const categoryName = args[0];
        const commandName = args[1];

        if (!client.commands.has(commandName)) return msg.channel.send('Ay yo jason, why yo shit so bad?');
        delete require.cache[require.resolve(`../${categoryName}/${commandName}.js`)];
        client.commands.delete(commandName);

        const props = require(`../${categoryName}/${commandName}.js`);
        client.commands.set(commandName, props);
        client.log.warn(`Reloaded command ${commandName} (${categoryName})`);
        msg.channel.send(`Managed to (re)load command **${commandName}** from category **${categoryName}**`);
    }
};