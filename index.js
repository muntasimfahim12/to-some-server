const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion } = require('mongodb');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const uri = process.env.MONGO_URI;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

let menuCollection;
let reviewCollection;

async function run() {
    try {
        await client.connect();
        console.log("✅ MongoDB Connected Successfully!");

        // Collections
        const database = client.db("toSome"); // DB name
        menuCollection = database.collection("menu");
        reviewCollection = database.collection("reviews");

    } catch (error) {
        console.error("❌ MongoDB Connection Error:", error);
    }
}
run().catch(console.dir);

// Routes

// Root
app.get('/', (req, res) => {
    res.send('🚀 TO SOME Server Is Running Successfully!');
});

// Get Menu
app.get('/menu', async (req, res) => {
    try {
        if (!menuCollection) return res.status(500).send({ error: "Database not connected" });
        const result = await menuCollection.find().toArray();
        res.send(result);
    } catch (err) {
        console.error("Menu Fetch Error:", err);
        res.status(500).send({ error: "Failed to fetch menu" });
    }
});

// Get Reviews
app.get('/reviews', async (req, res) => {
    try {
        if (!reviewCollection) return res.status(500).send({ error: "Database not connected" });
        const result = await reviewCollection.find().toArray();
        console.log("REVIEWS FROM DB:", result); // Debug
        res.send(result);
    } catch (err) {
        console.error("Reviews Fetch Error:", err);
        res.status(500).send({ error: "Failed to fetch reviews" });
    }
});

// Start Server
app.listen(port, () => {
    console.log(`🚀 TO SOME Server running at http://localhost:${port}`);
});
