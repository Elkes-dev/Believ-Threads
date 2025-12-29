"use server";

import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { MongoClient, ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

export const deletePost = async (postId) => {

    const session = await getServerSession(authOptions)

    if(!session.user){
        throw new Error("Vous devez être connecté")
    }

        //Connect to the MongoDb
        const client = await MongoClient.connect(process.env.MONGO_URI)

        // Connect to DB 
        const db = client.db(process.env.MONGO_DATABASE)

        //Get the Post
        let post = await db
                        .collection("posts")
                        .find({_id: new ObjectId(postId) })
                        .limit(1)
                        .toArray();
        
        // If the post doesn't exist
        if(post.length === 0){
            return ("Ce post n'existe pas")
        }

        // If the user is not the author of the post
        if(post[0].pseudo !== session.user.pseudo) {
            throw new Error("Vous n'êtes pas l'auteur de ce post")
        }

        try {
            await db.collection("posts").deleteOne({
                _id: new ObjectId(postId),
            })
            
        } catch (e) {
            throw new Error(e)
        }

        await client.close();

        revalidatePath("/", "/[pseudo]");
    
}