"use server";

import { MongoClient } from "mongodb";
import bcrypt from "bcrypt"

export const createUser = async (username,pseudo,email,password)=>{
    
    // Connect to the MongoDB cluster
    const client = await MongoClient.connect(process.env.MONGO_URI);

    // Connect to the MongoDB database
    const db = await client.db(process.env.MONGO_DATABASE)
   
    try {
         // FIRST: Verify if this email is already used
        // Select the "users" collection
        let user = await db.collection("users").find({email}).limit(1).toArray();

        // If the email is already used
        if(user.length !== 0){
            await client.close();
            throw new Error("Cet email est déjà utilisé");
        }
        // SECOND: Verify if this pseudo is already used
        // Select the "users" collection
        let pseudoUser = await db.collection("users").find({pseudo}).limit(1).toArray();

        // If the pseudo is already used
        if(pseudoUser.length !== 0){
            await client.close();
            throw new Error("Ce pseudo est déjà utilisé");
        }
        
        // THIRD: Encrypt the password

        const encrytPassword = await bcrypt.hash(password, Number(process.env.SALT_ROUND));

        // FOURTH: Create the user
        await db.collection("users").insertOne({
            username,
            pseudo,
            email,
            password:encrytPassword,
            profile:"/picture.png",
            bio:"-",
            url:"",
            creation: new Date()
        });

    } catch(e) {
        throw new Error(e);
    }


};