
const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const dbName = "sjeccse";

const Client = new MongoClient(uri);

async function main() {
  try {
    await Client.connect();
    console.log("Connected to MongoDB");

    const db = Client.db(dbName);

    await insertDocument(db);
    await findDocument(db);

  } catch (err) {
    console.error(err);
  } finally {
    await Client.close();
    console.log("Disconnected from MongoDB");
  }
}

async function insertDocument(db) {
  const collection = db.collection("documents");

  const result = await collection.insertOne({
    name: "John Doe",
    age: 30
  });

  console.log(`Document inserted with id: ${result.insertedId}`);
}

async function findDocument(db) {
  const collection = db.collection("documents");

  const cursor = collection.find();

  await cursor.forEach((doc) => {
    console.log(doc);
  });
}

main().catch(console.error);
