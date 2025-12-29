"use client";

import ConnectedLayout from "@/components/ConnectedLayout/ConnectedLayout";
import Image from "next/image";
import Post from "@/components/Posts/post";
import { useEffect, useState } from "react";
import { notFound, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { createPortal } from "react-dom";
import Button from "@/components/Button/Button";

export default  function Profile (){

    const params = useParams();
    const pseudo = params.pseudo.slice(3);

    const router = useRouter();

    const {data: session} = useSession();
        
    //States

    const [user, setUser] =  useState(null);
    const [posts, setPosts] = useState([]);
    const [openModale,setOpenModale] = useState(false)
    const [profileInput, setProfileInput] = useState("")
    const [bioInput, setBioInput] = useState("")
    const [linkInput, setLinkInput] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    useEffect(()=>{
        if(!pseudo){
            router.push("/")
            return ;
        }

        fetchUserDataPosts();
    }, [pseudo]);

    useEffect(()=>{
        if(openModale){
            document.body.style.overflow = "hidden";
        }else{
            document.body.style.overflow = "unset";
        }
    }, [openModale])

    //Functions
    const fetchUserDataPosts = async () =>{
        const response = await fetch ("/api/user",{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({pseudo}),
        })

        const data = await response.json();

        if(!response.ok){
            toast.error("Une erreur est survenue")
        }

        if(!data.user){
            router.push("/")
        }


        setUser(data.user)
        setPosts(data.posts)
    }

    const edit = () =>{
        //SetInputs
        setProfileInput(user.profile);
        setBioInput(user.bio);
        setLinkInput(user.url);

        setOpenModale(true);
    }

    const editUser = async () =>{
        if(isLoading) return

        setIsLoading(true);

        const response = await fetch("/api/user/edit",{
            method : "POST",
            headers : {
                "Content-type" : "application/json"
            },
            body : JSON.stringify({
                pseudo,
                profile : profileInput,
                bio : bioInput,
                url : linkInput
            })
        })
        const data = await response.json();

        if(!response.ok) {
            setIsLoading(false)
            toast.error("Une erreur est intervenue")
            return
        }

        const newUser = {
            ...user,
            profile : profileInput,
            bio : bioInput,
            url : linkInput
        }
        setUser(newUser)

        setOpenModale(false);
        setIsLoading(false);

        toast.success("Profil mis à jours")
    }


    return(
        <div>
            <ConnectedLayout>
                {openModale  && 
                    createPortal (
                    <div 
                        className="modale-background"
                        onClick={ (e)=> {
                            if (e.target === e.currentTarget){
                                setOpenModale(true)
                            }
                        }}
                    >
                        <div className="modale-user-foreground">
                            {/* PHOTO */}
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <label className="label" htmlFor="picture" >
                                        Photo de profil
                                    </label>
                                    <input
                                        type="url"
                                        name="picture"
                                        id="picture"
                                        className="input" 
                                        placeholder="http.."
                                        value={profileInput}
                                        onChange={(e)=>
                                            setProfileInput(e.target.value)
                                        } />
                                </div>
                                {user &&(
                                <div>
                                    {console.log("user.profile =", user.profile)}
                                    <Image 
                                        src={user.profile}
                                        alt="user"
                                        width={100}
                                        height={100}
                                        className="rounded-full object-cover"
                                        unoptimized
                                    />
                                </div>
                                )}
                            </div>
                            {/* BIO */}
                            <div className="mt-5">
                                <label className="label" htmlFor="bio">
                                    Bio
                                </label>
                                <textarea
                                    name="bio" 
                                    id="bio"
                                    className="input"
                                    placeholder="Bio"
                                    value={bioInput}
                                    onChange={(e) =>
                                        setBioInput(e.target.value)
                                    }                                      
                                ></textarea>
                            </div>
                            {/* URL */}
                            <div className="mt-5">
                                <label className="label" htmlFor="url">
                                    Lien
                                </label>
                                <input
                                    type="url"
                                    id="url"
                                    placeholder="https://google.com"
                                    value={linkInput}
                                    className="input"
                                    onChange={(e) =>
                                        setLinkInput(e.target.value)
                                    }
                                />
                            </div>
                            <div className="flex justify-end mt-1">
                                <div>
                                    <Button onClick={editUser} disabled={isLoading}>
                                        Terminer
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}
                <div className=" mt-10 md:w-[700px] mx-auto text-white">
                    <div className="flex justify-between">
                        {/* Data */}                        
                        <div> 
                            {user &&(
                                <>
                            <h1 className="text-3xl font-semibold ">
                                {user.username}
                            </h1>
                            <div className="text-threads-gray-light mt-4">
                                @{pseudo}
                            </div>
                            <div className="mt-5 whitespace-pre-line">
                                {user.bio}
                            </div>
                            {user && user.url &&(
                            <div className="mt-5 text-blue-500 hover:text-blue-400 inline-block">
                                <a href={user.url} target="_blank">
                                    {user.url}
                                </a>
                            </div>
                            )};
                            </>
                            )}
                        </div>
                        {/* Photo */}
                        <div>
                            {user && user.profile &&(
                            <Image 
                                src={user.profile} 
                                alt="User"
                                width={100}
                                height={100}
                                className="rounded-full object-cover"
                                unoptimized
                            />
                            )}
                        </div>
                    </div>
                    {/* Updating */}
                    {session?.user?.pseudo === pseudo && (
                        <div 
                            className="user-button"
                            onClick={edit}
                        >
                            Modifier le profil
                        </div>
                    )}

                    {/* Tabs */}
                    <div className="mt-10 flex " >
                        <div className="flex-1 text-center pb-4 px-4 border-b border-white text-threads-gray-light  hover:text-white hover:border-white duration-150 cursor-pointer">
                            Threads
                        </div>
                         <div className="flex-1 text-center pb-4 px-4 border-b text-threads-gray-light hover:text-white  hover:border-white cursor-pointer">
                            Réponses
                        </div>
                        <div className="flex-1 text-center pb-4 px-4 border-b  text-threads-gray-light hover:text-white  hover:border-white cursor-pointer">
                            Republications
                        </div>
                    </div>
                    {/* Posts */}
                    <div>
                        {posts.map(post =>(
                            <div key={post._id}>
                                <Post post={post}/>
                            </div>
                        ))}
                    </div>
                </div>
            </ConnectedLayout>
        </div>
    )
}