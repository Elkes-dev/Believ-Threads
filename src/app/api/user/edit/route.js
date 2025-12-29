import { MongoClient } from "mongodb";
import { NextResponse } from "next/server";

export async function POST(request){

    const data = await request.json();

    const pseudo = data.pseudo;
    const profile = data.profile;
    let bio = data.bio;
    const url = data.url;

    if(!bio){
        bio = "-"
    }

    let client; 

    try {
        client = await MongoClient.connect(process.env.MONGO_URI)

        const db = client.db(process.env.MONGO_DATABASE)

        let user = await db.collection("users").findOne({pseudo})

        if(!user){
            await client.close();

            return NextResponse.json({
                error: "Utilisateur inexistant"
            }, {
                status: 404
            })
        }

        await db.collection("users").updateOne(
            {pseudo},
            {   
                $set: { 
                    profile,
                    bio,
                    url,
                },
            },
        );
            await client.close();
            return NextResponse.json({user}, {status: 200});

     } 

    catch (e) {
        if(client){
       await client.close();
        }

       return NextResponse.json(
        {
        error: e.message
       }, {status: 500})
       }
}