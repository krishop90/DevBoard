const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/auth');

router.get('/:owner/:repoName/details', auth, async (req, res) => {
  try {
    const { accessToken } = req.user;
    const { owner, repoName } = req.params;

    const GITHUB_API_URL = 'https://api.github.com';
    const config = {
      headers: { Authorization: `token ${accessToken}` },
      validateStatus: status => status >= 200 && status < 300,
    };

    const commitStatsResponse = await axios.get(
      `${GITHUB_API_URL}/repos/${owner}/${repoName}/stats/commit_activity`,
      config
    );

    if (commitStatsResponse.status === 202) {
      return res.status(202).json({ msg: 'GitHub is compiling stats. Please try again in a moment.' });
    }

    const pullsResponse = await axios.get(
      `${GITHUB_API_URL}/repos/${owner}/${repoName}/pulls?state=all&per_page=50`,
      config
    );

    const commitActivity = commitStatsResponse.data || [];
    const pulls = pullsResponse.data || [];

    const mergedPRs = pulls.filter(pr => pr.merged_at).length;
    const openPRs = pulls.filter(pr => pr.state === 'open').length;

    res.json({
      commitActivity,
      mergedPRs,
      openPRs,
    });

  } catch (error) {
    console.error(`Error fetching details for ${req.params.owner}/${req.params.repoName}:`, error.message);
    
    if (error.response) {
      return res.status(error.response.status).json({ 
        msg: error.response.data.message || 'An error occurred fetching data from GitHub.' 
      });
    }
    
    res.status(500).send('Server Error');
  }
});

module.exports = router;