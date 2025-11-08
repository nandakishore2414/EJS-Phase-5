import { MongoClient } from 'mongodb';

let db;
let client;

export async function connectDB() {
    try {
        client = new MongoClient('mongodb://localhost:27017/');

        await client.connect();

        db = client.db('MyDB');
        console.log('connected');

        return db;
        


    }
    catch (error) {
        console.log(error);
        
    }
}
