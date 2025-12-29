"use client";

import Image from "next/image";
import Link from "next/link";

import { formatDistanceToNow } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import { fr } from "date-fns/locale";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { DotsThreeIcon } from "@phosphor-icons/react/dist/ssr";
import { toast } from "react-toastify";
import { deletePost } from "@/actions/delete-post";


export default function Post({post}){

    //Variables
    const {data: session} = useSession();

    //State
    const [optionsAreOpen, setOptionsAreOpen] = useState(false);

    //Function
    const onDeletePost = async ()=>{

        if(!confirm("Voulez-vous vraiment supprimer ce Threads?")){
            return
        }

        try {
            await deletePost(post._id)
            
        } catch (e) {
            toast.error(e.message)
        }
        toast.success("Le Thread a bien été supprimé !")
    }

    // Gestion de la date avec une valeur par défaut
    const postDate = post.creation
        ? formatDistanceToNow(toZonedTime(new Date(post.creation), "Europe/Paris"), {
              addSuffix: true,
              locale: fr,
          })
        : "Il y a quelques instants"

    return(

        <div className="post">

            {/* Photo*/}
            <div>
                <Image src={post.profile} alt="Photo de profil" width={50} height={50} unoptimized/>
            </div>

            {/* Content */}
            <div className="text-white w-full">
            {/* Infos */}
                <div className="flex items-center justify-between">
                    <Link href={`/@${post.pseudo}`}>
                        <b>{post.pseudo}</b>
                    </Link>
                    <div className="flex items-center gap-1 text-sm text-threads-gray-light relative">
                        <div className="text-sm text-threads-gray-light">
                            {postDate}
                        </div>
                                
                    {session?.user &&(
                        <div>
                            <DotsThreeIcon
                                width={20}
                                className="cursor-pointer"
                                onClick={()=> setOptionsAreOpen(prev => !prev)}
                            />  
                        </div>
                        )}

            {/* Options */}
                            {optionsAreOpen && session?.user && (
                            <div className="options">
                                {session?.user &&
                                session.user.pseudo !== post.pseudo ? (
                                     <div className="option">Signaler</div>
                                ) : (
                                    <>
                                        <div className="option">Modifier</div>
                                        <div
                                         className="option"
                                         onClick={onDeletePost}
                                         >
                                            Supprimer
                                        </div>
                                    </>
                                )}
                            </div>
                            )}     
                    </div>
                </div>

                    {/* Text */}
                <div className="mt-3 whitespace-pre-line">
                        {post.content}
                </div>
            </div>
        </div>
    )
}