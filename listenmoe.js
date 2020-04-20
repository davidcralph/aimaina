const { Harusame } = require('harusame');
const listen = new Harusame({ 
    attempts: 3, 
    interval: 5000 
});
const polka = require('polka');
const app = polka().listen(8080);

app.get('/song', (req, res) => {
    res.end(JSON.stringify(listen.song));
});
