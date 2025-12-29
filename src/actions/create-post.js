"use server";

import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { MongoClient } from "mongodb";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

export const createPost = async (formData)=>{

    const session = await getServerSession(authOptions)


    if(!session.user){
        throw new Error("Vous devez être connecté")
    }

    let client;
    try {
        
    client = await MongoClient.connect(process.env.MONGO_URI)

    const db = client.db(process.env.MONGO_DATABASE)

    await db.collection("posts").insertOne({
        pseudo: session.user.pseudo,
        content: formData.get("content"),
        profile: session.user.profile,
        creation: new Date()
    })

    } catch (e) {
        await client.close()
        throw new Error(error.message)
    }
    await client.close()

    revalidatePath("/")
}