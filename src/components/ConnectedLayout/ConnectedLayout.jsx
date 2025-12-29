"use client";

import { HouseIcon, MagnifyingGlassIcon, UsersIcon, NotePencilIcon } from '@phosphor-icons/react';
import Footer from '../Footer/Footer'
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Button from '../Button/Button';
import { signOut, useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import NewPostForm from '../NewPostForm/NewPostForm';
import { createPortal } from 'react-dom';


export default function ConnectedLayout({children}){
    // Variables
    const pathname = usePathname();
    console.log(pathname);

    const { data: session, status }  = useSession();

    const [openModale, setOpenModale] = useState(false);

    //Cycle
    useEffect(()=>{
        if(openModale){
            document.body.style.overflow = "hidden";
        }else{
            document.body.style.overflow = "unset";
        }
    }, [openModale])


    return(
        <>
            <section className="flex flex-col min-h-screen px-5">
                {openModale &&
                    createPortal(
                        <div
                             className="modale-background"
                             onClick={(e) =>{
                                if(e.target === e.currentTarget){
                                    setOpenModale(false)
                                }
                             }}
                             >
                        <div className="modale-foreground">
                            <NewPostForm
                                closeModale= {()=> setOpenModale(false)}
                            />
                        </div>
                    </div>, document.body)
                }
                {/* Header*/}
                <header className="flex justify-between items-center py-4">
                    <nav className="absolute left-0 right-0 top-0 flex justify-center py-7 gap-5 z-0">
                        {/* Index*/}
                        <Link href="/">
                                <HouseIcon 
                                    size={32}  
                                    weight="fill"
                                    className={`hover:bg-threads-gray-dark duration-150 p-1 rounded-xl ${pathname == "/" ? "text-white" : "text-threads-gray-light"}`} 
                                />
                        </Link>

                        {/* Search */} 
                        <Link href="/search">
                                <MagnifyingGlassIcon 
                                    size={32} 
                                    weight="bold"
                                    className={`hover:bg-threads-gray-dark duration-150 p-1 rounded-xl ${pathname =="/search" ? "text-white" : "text-threads-gray-light"}`}
                                /> 
                        </Link>

                        {/* Create */}
                        {session?.user?.email && (
                                <NotePencilIcon 
                                    size={32}
                                    weight="bold"
                                    className="hover:bg-threads-gray-dark duration-150 p-1 rounded-xl text-threads-gray-light  cursor-pointer "
                                onClick={() => setOpenModale(true)}
                                />
                        )}

                        {/* User */}
                        {session?.user?.username &&(
                            <Link href={`/@${session.user.pseudo}`}>
                                <UsersIcon 
                                    size={32}
                                    weight="bold"
                                    className={`hover:bg-threads-gray-dark duration-150 p-1 rounded-xl ${pathname.includes("@") ? "text-white" : "text-threads-gray-light"}`}
                                />
                            </Link>
                        )}
                    </nav>
                     <Image src="/logo.png" alt="Threads" width={40} height={40}/>
                    <div className='z-10'>
                        {status === "authenticated" ?(
                           <Button withoutMarginTop onClick={() => signOut()}>Se déconnecter</Button> 
                            ) : (
                        <Link href="/login">
                            <Button withoutMarginTop>Se connecter</Button>
                        </Link>
                            )};
                    </div>
                </header>
                {/* Content */}
                <div className="flex-1">
                    {children}
                </div>
                {/* Footer */}
                <Footer />
            </section>
        </>
    )
};