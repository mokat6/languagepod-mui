import { MongoClient } from "mongodb";

if (!process.env.MONGODB_URI) {
  throw new Error("Please add your Mongo URI to .env.local");
}

const uri = process.env.MONGODB_URI;
const options = {};

let client;
let clientPromise: Promise<MongoClient>;
// TODO: if needed fix, gives errors in netlify logs, no errors on localhost. Seems like the error comes from here, can't connect. probably ip restrictions on mongodb.com
/*
declare global {
  // allow global `var` declarations
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (process.env.NODE_ENV === "development") {
  // In dev mode, use global to prevent multiple connections
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri!, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In prod, create new connection
  client = new MongoClient(uri!, options);
  clientPromise = client.connect();
}

export default clientPromise;
*/
