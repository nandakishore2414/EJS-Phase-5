import { connectDB } from "../config/database.js";
import { ObjectId } from 'mongodb';
import { hashpassword } from "../utils/bcrypt.js";

async function getcollection() {
    const db = connectDB();
    return db.collection('users');
}

//create new user

export async function createUser(userData) {
    const collection = await getcollection();

    // Check if user already exists
    const existinguser = await collection.findOne({
        $or: [
            { email: userData.email },
            { username: userData.username }
        ]
    });

    if (existinguser) {
        throw new Error('user already exists');
    }

    const hashedpassword = await hashpassword(userData.password);

    const user = {
        username: userData.username,
        email: userData.email,
        password: hashedpassword,
        role: userData.role || 'user',
        status:'active'
    }

    const result = await collection.insertOne(user);

    return{_id:result.insertedId,...user}
}

//find user by email
export async function finduserbyemail(email) {
    const collection = await getcollection();
    return await collection.findOne({ email });
}

//find user by id
export async function finduserbyid(userid) {
    const collection = await getcollection();
    try {
        const user = await collection.findOne({ id: new ObjectId(userid) });
        return user;
    } catch (error) {
        throw new Error('invalid user id')
    }
}

//get all user

export async function getallusers() {
    const collection = await getcollection();


   
    return await collection.find().toArray();
}

//update user status
export async function updateuserstatus(userid,status) {
    const collection = await getcollection();

    try {
        const result = await collection.updateOne({ _id: new ObjectId(userid) }, { $set: { status, updatedat: new Date() } });

        if (result.matchedCount === 0) {
            throw new Error('user not found');
        }
        return true;
    } catch (error) {
        throw new Error('invalid user id')
    }
        
}