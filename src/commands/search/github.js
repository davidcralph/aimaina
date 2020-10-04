const fetch = require('node-fetch');

module.exports = {
    'name': 'github',
    'category': 'Search',
    'description': 'Search for a user or repository',
    async execute(client, msg, args) {
        switch (args[0]) {
            case 'repo': {
                let search = `${args[1]}/${args[2]}`;
                if (!args[2]) {
                    if (args[1].includes('/') === false) return msg.channel.send('You must provide a user/org and the name of the repository!');
                    search = args[1];
                }
                const res = await fetch(`https://api.github.com/repos/${search}`)
                    .then(res => res.json())
                    .then(body => body);

                if (res.message === 'Not Found') return msg.channel.send('Not found!');
                msg.channel.send({
                    "embed": {
                        "author": {
                            "name": "GitHub Repo"
                        },
                        "title": res.owner.login + '/' + res.name,
                        "color": 2202550,
                        "description": res.description,
                        "fields": [
                            {
                                "name": "License",
                                "value": res.license.spdx_id,
                                "inline": true
                            }, {
                                "name": "Stars",
                                "value": res.stargazers_count,
                                "inline": true
                            }, {
                                "name": "Forks",
                                "value": res.forks,
                                "inline": true
                            }, {
                                "name": "Main Language",
                                "value": res.language,
                                "inline": true
                            }, {
                                "name": "Watchers",
                                "value": res.subscribers_count,
                                "inline": true
                            }, {
                                "name": "Open Issues",
                                "value": res.open_issues_count,
                                "inline": true
                            }, {
                                "name": "Homepage",
                                "value": res.homepage,
                                "inline": true
                            }
                        ]
                    }
                });
                break;
            }

            case 'user': {
                const res = await fetch(`https://api.github.com/users/${args[1]}`)
                    .then(res => res.json())
                    .then(body => body);

                if (res.message === 'Not Found') return msg.channel.send('Not found!');
                msg.channel.send({
                    "embed": {
                        "author": {
                            "name": "GitHub User"
                        },
                        "title": res.login,
                        "color": 2202550,
                        "thumbnail": {
                            "url": res.avatar_url
                        },
                        "description": res.bio,
                        "fields": [
                            {
                                "name": "Name",
                                "value": res.name,
                                "inline": true
                            },
                            {
                                "name": "Location",
                                "value": res.location ? res.location : 'Not Specified',
                                "inline": true
                            }, {
                                "name": "Twitter",
                                "value": res.twitter_username ? res.twitter_username : 'Not Specified',
                                "inline": true
                            },
                            {
                                "name": "Repositories",
                                "value": res.public_repos,
                                "inline": true
                            }, {
                                "name": "Followers",
                                "value": res.followers,
                                "inline": true
                            }, {
                                "name": "Following",
                                "value": res.following,
                                "inline": true
                            }, {
                                "name": "Website",
                                "value": res.blog ? `[Link](${res.blog})`: 'Not Specified',
                                "inline": true
                            }, {
                                "name": "Company",
                                "value": res.company ? res.company : 'Not Specified',
                                "inline": true
                            }
                        ]
                    }
                });
                break;
            }

            case 'org': {
                const res = await fetch(`https://api.github.com/orgs/${args[1]}`)
                    .then(res => res.json())
                    .then(body => body);

                if (res.message === 'Not Found') return msg.channel.send('Not found!');
                msg.channel.send({
                    "embed": {
                        "author": {
                            "name": "GitHub Org"
                        },
                        "title": res.login,
                        "color": 2202550,
                        "thumbnail": {
                            "url": res.avatar_url
                        },
                        "description": res.description,
                        "fields": [
                            {
                                "name": "Name",
                                "value": res.name,
                                "inline": true
                            },
                            {
                                "name": "Location",
                                "value": res.location ? res.location : 'Not Specified',
                                "inline": true
                            }, {
                                "name": "Twitter",
                                "value": res.twitter_username ? res.twitter_username : 'Not Specified',
                                "inline": true
                            },
                            {
                                "name": "Repositories",
                                "value": res.public_repos,
                                "inline": true
                            }, {
                                "name": "Website",
                                "value": res.blog ? `[Link](${res.blog})`: 'Not Specified',
                                "inline": true
                            }
                        ]
                    }
                });
                break;
            }

            default: {
                msg.channel.send('Supported options are "repo", "user" and "org"');
            }
        }
    }
};