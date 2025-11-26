const fetch = require('node-fetch');
const express = require('express')
const app = express()

const spotifyAPIBaseUri = 'https://api.spotify.com'
const spotifyAccountsBaseUri = 'https://accounts.spotify.com'

const clientId = process.env['SPOTIFY_CLIENT_ID']
const clientSecret = process.env['SPOTIFY_CLIENT_SECRET']
const refreshToken = process.env['SPOTIFY_REFRESH_TOKEN']
let accessToken = '';

const refreshAccessToken = () => {
  return fetch(`${spotifyAccountsBaseUri}/api/token`, {
    method: 'POST',
    body: `grant_type=refresh&refresh_token=${refreshToken}`,
    headers: {
      'Authorization': `Basic ${new Buffer(`${clientId}:${clientSecret}`).toString('base64')}`
    }
  })
}

const getRecentlyPlayed = () => {
  return fetch(`${spotifyAPIBaseUri}/v1/me/player/recently-played`, {
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  })
}

app.get('/my-recently-played', function (req, res) {
  getRecentlyPlayed()
    .then((recentlyPlayedResponse) => recentlyPlayedResponse.json())
    .then((recentlyPlayedResponseJSON) => {
      res.send(recentlyPlayedResponseJSON);
    })
    .catch(() => {
      refreshAccessToken()
        .then((refreshResponse) => response.json())
        .then((refreshResponseJSON) => {
          accessToken = refreshResponseJSON['access_token'];
          getRecentlyPlayed()
            .then((recentlyPlayedResponse) => recentlyPlayedResponse.json())
            .then((recentlyPlayedResponseJSON) => {
              res.send(recentlyPlayedResponseJSON)
            })
            .catch(() => {
              res.status(500).send('Failed to get recently played tracks');
            })
        })
        .catch(() => {
          res.status(500).send('Failed to refresh Spotify token')
        })
    })
})

app.listen(3000)