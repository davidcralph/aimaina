const fetch = require('node-fetch');

module.exports = {
    'name': 'Listen.moe Now Playing',
    'category': 'Music',
    'description': 'Get the currently playing LISTEN.moe song',
    async execute(client, msg, args) {
        const data = await fetch('http://127.0.0.1:3456/song', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(res => res.json());

        switch (args.slice(0).join(" ")) {
            case 'jpop': {
                station = data.JPOP;
                break;
            }
            case 'kpop': {
                station = data.KPOP;
                break;
            }
            default: {
                station = data.JPOP;
            }
        }

        msg.channel.send({
            "embed": {
                "author": {
                    name: 'LISTEN.moe Now Playing',
                    icon_url: 'https://avatars3.githubusercontent.com/u/26034028?s=200&v=4'
                },
                "title": `${station.songArtist} - ${station.songName}`,
                "color": 2202550,
                "thumbnail": {
                    "url": station.songCover
                },
                "fields": [{
                        "name": "Listeners",
                        "value": station.listeners,
                        "inline": true
                    },
                    {
                        "name": "Requested By",
                        "value": station.songRequest,
                        "inline": true
                    }
                ],
                "footer": {
                    "icon_url": "https://avatars3.githubusercontent.com/u/26034028?s=200&v=4",
                    "text": `Information from LISTEN.moe`
                }
            }
        });
    }
}