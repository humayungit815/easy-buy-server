require("dotenv").config();
const cors = require("cors");
const express = require("express");
const port = process.env.PORT || 5000;
app = express();

// middleware
app.use(cors());
app.use(express.json());
const {MongoClient, ServerApiVersion, ObjectId} = require("mongodb");
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.ulplndh.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
	serverApi: {
		version: ServerApiVersion.v1,
		strict: true,
		deprecationErrors: true,
	},
});

async function run() {
	try {
		// Connect the client to the server	(optional starting in v4.7)
		// await client.connect();
		const db = client.db("easyBuyDB");
		const itemsCollection = db.collection("items");

		// ******* Add Items *******
		app.post("/add-item", async (req, res) => {
			try {
				const items = req.body;
				const result = await itemsCollection.insertOne(items);
				res.send(result);
			} catch (error) {
				console.log("Error Adding Item", error);
				res.status(500).send({message: "failed to add item database"});
			}
		});

		// ********* Get Items *********
		app.get("/items", async (req, res) => {
			const result = await itemsCollection.find().toArray();
			res.send(result);
		});

		// ******** GET Single Item *********
		app.get("/item/:id", async (req, res) => {
			const id = req.params.id;
			const query = {_id: new ObjectId(id)};
			const result = await itemsCollection.findOne(query);
			res.send(result);
		});
		// Send a ping to confirm a successful connection
		await client.db("admin").command({ping: 1});
		console.log(
			"Pinged your deployment. You successfully connected to MongoDB!",
		);
	} finally {
		// Ensures that the client will close when you finish/error
		// await client.close();
	}
}
run().catch(console.dir);

app.get("/", (req, res) => {
	res.send("Hello World!");
});

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`);
});
