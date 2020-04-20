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

exports.run = async (client, msg, args) => {
  if (msg.author.id != client.config.ownerid) return;

  let res;
  if (msg.content.includes("token")) return msg.channel.send(":x: haha no");

  try {
    res = eval(args.join(" "));
  } catch (err) {
    if (err.length > 1500) return msg.channel.send(await postHaste(client, err));
    return msg.channel.send("```" + err + "```");
  }
  
  if (res.length > 1500) return msg.channel.send(await postHaste(client, res));
  msg.channel.send("```" + res + "```");
}