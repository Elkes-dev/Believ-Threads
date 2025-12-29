"use client";

import { useSession } from "next-auth/react";
import Image from "next/image"
import { useState } from "react";
import Button from "../Button/Button";
import { toast } from "react-toastify";
import { createPost } from "@/actions/create-post";

export default function NewPostForm({closeModale =() => {}}){

    //Variables
    const {data: session} = useSession();

    const [textarea, setTextArea] = useState("");

    const onPrepare = async (formData)=>{
        
        await createPost(formData);
        setTextArea("");

        try {
            
        } catch (e) {
            toast.error(e.message)
        }
        closeModale();
    }

    return(
        <>
        <form action={onPrepare}>
            <div className="flex gap-3 ">
                {/* Image*/}
                <div>
                    src={session?.user?.profile &&( 
                    <Image 
                        src={session?.user.profile} 
                        alt="User"
                        width={50}
                        height={50} 
                        className="rounded-full mt-5"
                        unoptimized
                    />
                        )}
                </div>

                {/* Content*/}
                <div className="flex-1">
                    <textarea
                    placeholder="Commencez un thread"
                    name="content"
                    className="input"
                    value={textarea}
                    onChange={(e)=> setTextArea(e.target.value)}
                    ></textarea>
                </div>
                <div className="flex justify-end">
                    <Button formButton disabled={textarea.length < 1}>Publier</Button>
                </div>
             </div>
        </form>
        </>
    )
}