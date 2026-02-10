# Beocraft Status API

The most simplest API merger written in express that allows a much faster integration of the minecraft server status in web and mobile applications

HTTP Request: GET `/status`
```
{
  "max": 40,
  "online": 3,
  "list": [
    {
      "id": 5044,
      "name": "realFa1th",
      "uuid": "8909f568b6fd46bfbcee9184a5bd6d76",
      "discordId": "822545075808239618",
      "tag": "realFa1th",
      "avatar": "https://cdn.discordapp.com/avatars/822545075808239618/a_5ee02f375d2c6daa4039b6eebb7cceff.gif",
      "guildId": "1088934690385317928",
      "createdAt": "2026-01-31T14:29:01",
      "joinedAt": "2026-01-31T13:22:22",
      "cachedAt": "2026-02-10T00:02:18"
    },
    {
      "id": 5072,
      "name": "ixxery",
      "uuid": "bebed5f18bd74372955dc86a2ff2840d",
      "discordId": "859487611293794344",
      "tag": "Will loves HötPot and Joyce",
      "avatar": "https://cdn.discordapp.com/avatars/859487611293794344/2ca6ee30a7128a89c701453520b50cab.png",
      "guildId": "1088934690385317928",
      "createdAt": "2026-02-09T01:16:48",
      "joinedAt": "2026-02-09T00:14:29",
      "cachedAt": "2026-02-10T00:02:21"
    },
    {
      "id": 4785,
      "name": "DunDanny",
      "uuid": "cb99107a28b14f03b519c33c54824ea4",
      "discordId": "109044143174451200",
      "tag": "DunDanny",
      "avatar": "https://cdn.discordapp.com/avatars/109044143174451200/15da4996acf4ecbbbf6646745beaae3b.png",
      "guildId": "1088934690385317928",
      "createdAt": "2025-12-07T23:59:17",
      "joinedAt": "2026-01-10T16:28:25",
      "cachedAt": "2026-02-10T00:01:58"
    }
  ]
}
```

Example `.env`
```
SERVER_PORT=3300
```