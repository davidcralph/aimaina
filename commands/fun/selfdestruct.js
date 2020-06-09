module.exports = {
  'name': 'Self Destruct',
  'category': 'Fun',
  'description': 'Bruh why',
  async execute(client, msg, args) {
    msg.channel.send({
      "embed": {
        "image": {
          "url": "https://cdn.derpyenterprises.org/aimaina/selfdestruct.gif"
        },
        "footer": {
          "text": "ultimate senpai"
        }
      }
    });
  }
};