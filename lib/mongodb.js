import dns from "node:dns";
import { MongoClient } from "mongodb";

dns.setServers(["8.8.8.8", "1.1.1.1"]); // استفاده از DNS گوگل و Cloudflare

const client = globalThis._mongoClient ?? new MongoClient(process.env.MONGODB_URI);
globalThis._mongoClient = client;

export default client;