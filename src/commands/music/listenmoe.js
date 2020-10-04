module.exports = {
    'name': 'moe',
    'category': 'Music',
    'description': 'Get the currently playing LISTEN.moe song',
    async execute(client, msg, args) {
        let connection;
        switch (args[0]) {
            case 'np': {
                const data = client.listen.song;

                switch (args.slice(1).join(" ")) {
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
                        "color": '#ff015b',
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
                break;
            }

            case 'play': {
                if (msg.member.voice.channel) {
                    connection = await msg.member.voice.channel.join();
                    connection.play('https://listen.moe/opus', { volume: false, highWaterMark: 50 });
                }
                break;
            }

            case 'stop': {
                if (msg.member.voice.channel) {
                    await msg.member.voice.channel.leave();
                    msg.channel.send('au revoir');
                }
                break;
            }

            default: {
                msg.channel.send('Available subcommands: ``np``, ``play``, ``stop``');
            }
        }
    }
}