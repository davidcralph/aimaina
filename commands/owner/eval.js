const fetch = require('node-fetch');
const { inspect } = require('util');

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
  'name': 'eval',
  'category': 'Owner',
  'description': 'Fucks up the bot and sends its token',
  'ownerOnly': true,
  async execute(client, msg, args) {
    let res;

    try {
      res = eval(args.join(' '));

      if (res instanceof Promise) res = await res;
      if (res instanceof Object) res = inspect(res, {
        depth: +!inspect(res, { depth: 1 }),
        showHidden: false,
      });
    } catch (err) {
      return msg.channel.send("```js\n" + err + "```");
    }

    if (res.length > 1500) return msg.channel.send(await postHaste(client, res));
    msg.channel.send("```js\n" + res + "```");
  }
}