const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
require('./models/User.js');
require('./middleware/auth.js');
require('./routes/auth.js');
require('./routes/metrics.js');
require('./routes/repos.js');
require('./routes/search.js');
require('./routes/users.js');   


const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

app.get('/', (req, res) => {
  res.send('DevBoard API Running!');
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/metrics', require('./routes/metrics'));
app.use('/api/repos', require('./routes/repos'));
app.use('/api/search', require('./routes/search'));
app.use('/api/users', require('./routes/users'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));