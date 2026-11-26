const mongoose = require('mongoose');

// Check that the app can reach the database
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected');
    return mongoose.disconnect();
  })
  .catch(err => {
    console.error(err.message);
    process.exitCode = 1;
  });
