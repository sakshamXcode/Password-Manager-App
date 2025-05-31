// Importing Express - lightweight web framework to create server and APIs
const express = require("express");

// Importing dotenv - loads environment variables from a .env file into process.env
const dotenv = require("dotenv");
dotenv.config(); // Load environment variables from .env file

// Importing body-parser - parses incoming JSON requests into req.body
const bodyparser = require("body-parser");

// Importing MongoClient from mongodb - used to connect and interact with MongoDB
const { MongoClient } = require("mongodb");

//Using CORS
const cors=require('cors');

const app = express();
const port = 3000;

console.log(process.env.MONGO_URI); // Just to confirm .env is working

// Using bodyparser middleware to parse JSON requests
app.use(bodyparser.json());
app.use(cors())
// MongoDB connection URL
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

// MongoDB Database Name
const dbName = "Password_Manager";

// Connect to the MongoDB client
client.connect();

// GET all passwords
app.get("/", async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection("Passwords");
  const findResults = await collection.find({}).toArray();
  res.json(findResults);
});

// SAVE password
app.post("/", async (req, res) => {
  const password= req.body
  const db = client.db(dbName);
  const collection = db.collection("Passwords");
  const findResults = await collection.insertOne(password)
  res.send({success:true, result: findResults})
});

// Delete password
app.delete("/", async (req, res) => {
  const password= req.body
  const db = client.db(dbName);
  const collection = db.collection("Passwords");
  const findResults = await collection.deleteOne(password)
  res.send({success:true, result: findResults})
});


// Start server on specified port
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
