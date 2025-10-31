const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/auth');

router.get('/users', auth, async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ msg: 'Search query is required' });
  }

  try {
    const { accessToken } = req.user;
    const config = {
      headers: { Authorization: `token ${accessToken}` },
    };

    const response = await axios.get(
      `https://api.github.com/search/users?q=${q}&per_page=20`,
      config
    );

    res.json(response.data.items);

  } catch (error) {
    console.error('Search API error:', error.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;