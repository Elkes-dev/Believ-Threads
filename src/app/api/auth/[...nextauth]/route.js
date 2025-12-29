import { MongoClient } from "mongodb";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcrypt";


//PROVIDERS

//AUTHORIZE
export const authOptions = {

    providers: [
        Credentials({
            name:"Credentials",
            credentials: {},

            async authorize(credentials){

                const {email, password}= credentials;

                try {
                    // Connect to MongoDB
                    const client = await MongoClient.connect(process.env.MONGO_URI)

                    //Connect to the MongoDB Db
                    const db = client.db(process.env.MONGO_DATABASE)
                    //FIRST : GET THE USER FOR THIS EMAIL
                    // Select the User
                    let user = await db.collection("users").findOne({email})

                    // If the email is not find
                    if(!user){
                        await client.close();

                        throw new Error("Cet utilisateur n'existe pas")
                    };

                    //SECOND: VERIFY THE PASSWORD

                    const isValidPassword = await bcrypt.compare(password, user.password)

                     // If the password is not find
                     if(!isValidPassword){
                        await client.close();

                        throw new Error("Ce mot de passe n'existe pas")
                     }

                    // THIRD: Our user is authenticated
                    // Format user DONT ASS SENSITIVE DATA LIKE A PASSWORD

                    const safeUser = {
                        _id: user._id.toString(),
                        username: user.username,
                        pseudo: user.pseudo,
                        email: user.email,
                        profile: user.profile
                    };

                    await client.close();
                    
                    return safeUser;
                } catch (e) {
                    throw new Error(e.message)
                }
            }
        })
    ],


    //SESSION
    session: {
        strategy : "jwt"
    },

    //SECRET => DANS .env
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: "/login/signin",
    },
    callbacks:{
        async jwt({token,user}){
            user && (token.user = user)
                return token;
        },
        async session({session,token}){
            session.user = token.user;

            const email = token.user.email;
                 // Connect to MongoDB
                    const client = await MongoClient.connect(process.env.MONGO_URI)

                    //Connect to the MongoDB Db
                    const db = client.db(process.env.MONGO_DATABASE)
                    //FIRST : GET THE USER FOR THIS EMAIL
                    // Select the User
                    let userDb = await db.collection("users").findOne({email})

                    if(!userDb){
                        return session
                    }
                    userDb= {
                        _id: userDb._id.toString(),
                        username: userDb.username,
                        pseudo: userDb.pseudo,
                        email: userDb.email,
                        profile: userDb.profile || null,
                    }
                    await client.close();

                    return session;
        },
    },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST }
