"use client";
import { ArrowLeftIcon } from "@phosphor-icons/react"
import Link from "next/link";
import Button from "@/components/Button/Button";
import { useRouter } from "next/navigation";
import { setCookie } from "cookies-next";

export default function Pass(){

    // Variables 
    const router = useRouter();
    //Function
    const onContinue = ()=>{
        //Generate o new Cookie 
        setCookie("guest","true")
    //Redirect 
    router.push("/")
    };

    return (
        <div className="w-[440px] mx-auto">
            {/*Title*/}
            <h1 className="title flex items-center gap-1">
                <Link href="/login">
                    <ArrowLeftIcon className="title"/>
                </Link>
                Continuez en mode invité
            </h1>

            {/*Text*/}
            <p className="w-[440px] mt-5 mx-auto text-threads-gray-light">
                Vous pouvez naviguer sur Threads sans profil.
                Mais vous ne pourrez pas interagir avec du contenu ni en publier.
            </p>
                {/*Button Pass*/}
            <Button onClick={onContinue}>Continuer</Button>
        </div>
    )
}