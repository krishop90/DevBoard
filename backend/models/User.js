const mongoose = require('mongoose');

const MetricSchema = new mongoose.Schema({
  totalRepos: Number,
  totalCommitsLast90d: Number,
  stars: Number,
  forks: Number,
  repos: [{
    name: String,
    id: Number,
    stars: Number,
    url: String,
    owner: String
  }]
}, { _id: false });

const UserSchema = new mongoose.Schema({
  githubId: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  avatarUrl: { type: String },
  accessToken: { type: String, required: true },
  
  lastSync: { type: Date },
  metrics: MetricSchema 

}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);