const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/auth');

router.get('/:username/profile', auth, async (req, res) => {
  try {
    const { username } = req.params;
    const { accessToken } = req.user;
    const config = {
      headers: { Authorization: `token ${accessToken}` },
    };
    const GITHUB_API_URL = 'https://api.github.com';

    const profilePromise = axios.get(`${GITHUB_API_URL}/users/${username}`, config);
    const reposPromise = axios.get(`${GITHUB_API_URL}/users/${username}/repos?per_page=50&sort=updated`, config);
    const eventsPromise = axios.get(`${GITHUB_API_URL}/users/${username}/events/public`, config);

    const [profileRes, reposRes, eventsRes] = await Promise.all([
      profilePromise,
      reposPromise,
      eventsPromise,
    ]);

    const profile = profileRes.data;
    const repos = reposRes.data || [];
    const events = eventsRes.data || [];

    const pushEvents = events.filter(event => event.type === 'PushEvent');
    const commitCount = pushEvents.reduce((acc, event) => {
      if (event.payload && event.payload.commits) {
        return acc + event.payload.commits.length;
      }
      return acc;
    }, 0);

    const repoList = repos.map(repo => ({
      name: repo.name,
      id: repo.id,
      stars: repo.stargazers_count,
      owner: repo.owner.login, 
    }));

    res.json({
      profile,
      stats: {
        totalRepos: repos.length,
        totalCommitsLast90d: commitCount,
        totalStars: repos.reduce((acc, repo) => acc + repo.stargazers_count, 0),
        followers: profile.followers,
        following: profile.following,
      },
      repos: repoList,
    });

  } catch (error) {
    console.error('Get profile error:', error.message);
    res.status(404).json({ msg: 'User not found or API error' });
  }
});

module.exports = router;