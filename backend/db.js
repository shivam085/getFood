const mongoose = require('mongoose');

const mongoURI = "mongodb://localhost:27017/getfoooood"

const mongoDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("Connected successfully");
        const food_itemsCollection = mongoose.connection.db.collection("food_items");
        const food_categoryCollection = mongoose.connection.db.collection("food_category");
        
        
        const food_items = await food_itemsCollection.find({}).toArray();
        const food_category = await food_categoryCollection.find({}).toArray();

        global.food_items = food_items;
        global.food_category = food_category;
    } catch (err) {
        console.error("Error fetching data:", err);
    }
};

module.exports = mongoDB;