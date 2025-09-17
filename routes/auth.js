const express = require('express')
     const axios = require('axios')
       const User = require('../models/User')
const { generateToken } = require('../utils/jwt')

const router = express.Router()
const {
  GITHUB_CLIENT_ID,
  GITHUB_CLIENT_SECRET,
  GITHUB_CALLBACK_URL,
} = process.env
router.get('/github', (req, res) => {
  const redirectUrl = `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}&redirect_uri=${GITHUB_CALLBACK_URL}&scope=user:email`;
  res.redirect(redirectUrl);
})
      router.get('/github/callback', async (req, res) => {
  const { code } = req.query;

  try {
             const tokenRes = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        client_id: GITHUB_CLIENT_ID,
               client_secret: GITHUB_CLIENT_SECRET,
        code,
      },
      {
        headers: { Accept: 'application/json' },
      }
    )
           const accessToken = tokenRes.data.access_token
    const userRes = await axios.get('https://api.github.com/user', {
           headers: { Authorization: `Bearer ${accessToken}` },
    });

    const emailsRes = await axios.get('https://api.github.com/user/emails', {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
    const primaryEmail = emailsRes.data.find((email) => email.primary).email;

    const githubUser = {
  githubId: userRes.data.id,
        username: userRes.data.login,
      email: primaryEmail,
    }
         let user = await User.findOne({ githubId: githubUser.githubId })
    if (!user) {
         user = await User.create(githubUser)
    }
                 const token = generateToken(user)
    res.json({ token })
  }        catch (err) {
            console.error('GitHub OAuth Error:', err.message)
    res.status(500).json({ error: 'GitHub OAuth failed' })
  }
})
module.exports = router