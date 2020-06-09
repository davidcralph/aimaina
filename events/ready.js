module.exports = (client) => {
    let status = [
        'Ultimate Senpai',
        'in slowmotion',
        'Stay Doushite',
        'making out with DAIHAKKEN-kun',
        'sick sick sick',
        'Mei mei!',
        'P+',
        'Vocaloids are lame',
        'Ghosts play to the online audience due to corona',
        'lurking with PinocchioP',
        'Utsu-P please collab with PinocchioP again some time',
        'Matsuri hey come on HA HA',
        'Apple dot com (not an Apple ad)',
        'OSOBA has been found...scanlation when?',
        'VOCALOID'
    ];
    client.user.setActivity(status[Math.floor(Math.random() * status.length)]);
    setInterval(() => client.user.setActivity(status[Math.floor(Math.random() * status.length)]), 120000);
};