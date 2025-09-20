const mongoose = require('mongoose');

async function connectToMongo(url) {
    try {
        await mongoose.connect(url, {
            useNewUrlParser: true,
          
        });
        console.log('MongoDB connected');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1); // optional: exit app if DB fails
    }
}


module.exports = connectToMongo;
