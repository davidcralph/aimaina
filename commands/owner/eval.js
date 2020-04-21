const fetch = require('node-fetch');

const postHaste = async (client, input) => {
  const options = {
    method: 'POST',
    body: input,
    headers: {
      'Content-Type': 'application/json'
    }
  }

  let res = await fetch(`${client.config.hasteurl}/documents`, options);
  res = await res.json();
  return `${client.config.hasteurl}/${res.key}`;
}

module.exports = {
  'name': 'Eval',
  'category': 'Owner',
  'description': 'Fucks up the bot and sends its token',
  'ownerOnly': true,
  async execute(client, msg, args) {
    let res;

    try {
      res = eval(args.join(' '));
    } catch (err) {
      if (err.length > 1500) return msg.channel.send(await postHaste(client, err));
      return msg.channel.send("```" + err + "```");
    }

    msg.channel.send("```" + res + "```");
  }
}