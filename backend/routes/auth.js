const express = require('express');
const router = express.Router();
const axios = require('axios');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.get('/github', (req, res) => {
  const url = `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&scope=user,repo`;
  res.redirect(url);
});

router.get('/github/callback', async (req, res) => {
  const { code } = req.query;

  try {
    const tokenResponse = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code: code,
      },
      { headers: { Accept: 'application/json' } }
    );
    const { access_token } = tokenResponse.data;

    const userResponse = await axios.get('https://api.github.com/user', {
      headers: { Authorization: `token ${access_token}` },
    });
    const { id, login, avatar_url } = userResponse.data;

    let user = await User.findOne({ githubId: id });
    if (user) {
      user.accessToken = access_token;
      await user.save();
    } else {
      user = await User.create({
        githubId: id,
        username: login,
        avatarUrl: avatar_url,
        accessToken: access_token,
      });
    }

    const payload = { userId: user._id, username: user.username };
    const appToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${appToken}`);

  } catch (error) {
    console.error('Auth error:', error.message);
    res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
  }
});

module.exports = router;