const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/auth');
const User = require('../models/User');

const fetchAndCacheMetrics = async (user) => {
  try {
    const { accessToken, username } = user;
    const reposResponse = await axios.get('https://api.github.com/user/repos?type=owner&sort=updated', {
      headers: { Authorization: `token ${accessToken}` },
    });
    const repos = reposResponse.data || [];

    const eventsResponse = await axios.get(`https://api.github.com/users/${username}/events/public`, {
      headers: { Authorization: `token ${accessToken}` },
    });
    const pushEvents = (eventsResponse.data || []).filter(event => event.type === 'PushEvent');
    
    const commitCount = pushEvents.reduce((acc, event) => {
      if (event.payload && event.payload.commits) {
        return acc + event.payload.commits.length;
      }
      return acc;
    }, 0); 

    const overview = {
      totalRepos: repos.length,
      totalCommitsLast90d: commitCount,
      stars: repos.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0),
      forks: repos.reduce((acc, repo) => acc + (repo.forks_count || 0), 0),
    };
    
    const repoList = repos.map(repo => ({
      name: repo.name,
      id: repo.id,
      stars: repo.stargazers_count,
      url: repo.html_url,
      owner: repo.owner.login,
    }));

    const metricsData = { ...overview, repos: repoList };

    user.metrics = metricsData;
    user.lastSync = new Date();
    await user.save();

    return metricsData;

  } catch (error) {
    console.error('Error fetching/caching metrics:', error.message);
    throw new Error('Failed to fetch data from GitHub.');
  }
};

router.get('/overview', auth, async (req, res) => {
  try {
    const { user } = req;
    
    const cacheValid = user.metrics && user.lastSync && 
                       (new Date() - user.lastSync) / 1000 / 60 < 60;

    if (cacheValid) {
      return res.json(user.metrics);
    }

    const newData = await fetchAndCacheMetrics(user);
    res.json(newData);

  } catch (error) {
    console.error('Metrics overview error:', error.message);
    res.status(500).send('Server Error');
  }
});

router.post('/sync', auth, async (req, res) => {
  try {
    const { user } = req;
    
    const newData = await fetchAndCacheMetrics(user);
    
    res.json(newData);

  } catch (error) {
    console.error('Sync error:', error.message);
    res.status(500).send('Server Error');
  }
});


module.exports = router;