module.exports = {
    'name': 'moeplaying',
    'category': 'Music',
    'description': 'Get the currently playing LISTEN.moe song',
    async execute(client, msg, args) {
        const data = JSON.stringify(listen.song);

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