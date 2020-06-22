//const yt = require('ytdl-core-discord');
//const ytsr = require('ytsr');
//const validator = require('validator');

module.exports = {
    'name': 'Play',
    'category': 'Music',
    'description': 'Play a song yee',
    async execute(client, msg, args) {
    /*if (!msg.guild.music) msg.guild.music = {
        songs: [],
        'nowPlaying': ''        
    }

    if (msg.guild.music.songs.length > 0) {
        //if (validator.isURL(args.slice(0).join(" "))) msg.guild.music.songs.push(args.slice(0).join(" "));
        msg.guild.music.songs.push(args.slice(0).join(" "));
        return msg.channel.send('Queued!');
    }*/

    const channel = await msg.member.voice.channel.join();
    /*const search = await ytsr(args.slice(0).join(" "), {
      //  safeSearch: true,
      //  limit: 10
    //});
    //msg.channel.send*/
   // let dispatcher = channel.play(yt('args.slice(0).join(" ")', { audioonly: true, type: 'opus' }));
    //msg.guild.music.songs.push(args.slice(0).join(" "));
    //msg.guild.music.connectionObject = dispatcher;

    dispatcher.on('finish', () => {
        //if (!msg.guild.music.songs) {
            //msg.guild.music = null;
            return channel.leave();
        //}
        /*else {
            if (msg.guild.music.songs.length >= 1) msg.guild.music.songs.shift();
            else msg.guild.music.songs = [];
            dispatcher = channel.play(yt(msg.guild.music.songs[0], { audioonly: true }));
            msg.guild.music.connectionObject = dispatcher;
        }*/
    });
}
};