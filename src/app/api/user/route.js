import { MongoClient } from "mongodb";
import { NextResponse } from "next/server";


export  async function POST(request){
    // Get the Pseudo
    const data = await request.json();
    const { pseudo } = data;
    let client;

    try {
        client = await MongoClient.connect(process.env.MONGO_URI)

        const db = client.db(process.env.MONGO_DATABASE)

        let user = await db.collection("users").find({pseudo}).limit(1).toArray();

        if(user.length === 0){
            throw new Error("Lutilisateur n'existe pas")
        }

        user = user.map(user =>({
            ...user,
            _id: user._id.toString()
        }))[0]

        let posts = await db.collection("posts").find({pseudo}).sort({creation : -1}).toArray();

        posts = posts.map(post =>({
            ...post, 
            _id: post._id.toString()
        }));

        await client.close();

        return NextResponse.json(
            {
            user,
            posts,
        },
        {status: 200}
    );


    } catch (e) {
        await client.close();
        throw new Error(e.message)
    }
}