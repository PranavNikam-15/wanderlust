const mongoose = require('mongoose');
const Listing = require('../models/listing');
const Review = require('../models/review');

const initData = require('./data');

const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';

(async function seedDB() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("MongoDB Connected");


        await Listing.deleteMany({});
        await Review.deleteMany({});
        initData.data = initData.data.map((obj)=> ({...obj, owner : "689a23bb2582c68862cb5657"}));

        await Listing.insertMany(initData.data);
        console.log("Data was initialized successfully.");

        await mongoose.connection.close();
        console.log("Connection closed.");
    } catch (err) {
        console.error("Error initializing database:", err);
    }
})();