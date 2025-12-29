"use client";

import { ArrowLeftIcon } from "@phosphor-icons/react";
import Link from "next/link";
import Button from "@/components/Button/Button";
import {registerSchema} from "@/lib/validation/register.schema";
import { toast } from "react-toastify";
import { createUser } from "@/actions/create-user";
import { useRouter } from "next/navigation";

export default function Signup(){

    const router = useRouter();

    const prepareCreateUser = async (formData) => {

        const data = {
            username : formData.get("username"),
            pseudo : formData.get("pseudo"),
            email : formData.get("email"),
            password : formData.get("password"),
        }

        const check = registerSchema.safeParse(data); 

        // Check if the email is valid
        if(!check.success){
            return toast.error("Formulaire invalide")
        }

        try{
            await createUser(
                data.username,
                data.pseudo,
                data.email,
                data.password,
            );
            // Success
            toast.success("Compte créer");
            // Redirect
            router.push("/login/signin")

        }catch(e){
             toast.error(e.message)
        }

    }
    
    return(
        <div className="md:w-[440] w-full mx-auto flex flex-col">
            {/*Title*/}
            <h1 className="title flex items-center gap-1">
                <Link href="/login">
                    <ArrowLeftIcon />
                </Link>
                Inscrivez-vous
            </h1>

            {/* Form */}
            <form action={prepareCreateUser}>
                <input 
                    type="text" 
                    name="username"
                    placeholder="Nom"
                    className="input"
                    required
                />
                <input 
                    type="text" 
                    name="pseudo"
                    placeholder="Pseudo"
                    className="input"
                    required
                />
                <input 
                    type="email" 
                    name="email"
                    placeholder="Email"
                    className="input"
                    required
                />
                <input 
                    type="password" 
                    name="password"
                    placeholder="Mot de passe"
                    className="input"
                    required
                />
                <Button formButton>
                    S'inscrire
                </Button>
            </form>

            <div className="flex justify-center items-center mt-4 ">
                <div className="border-t border-threads-gray-light w-1/4"></div>
                <div className="text-threads-gray-light mx-4">ou</div>
                <div className="border-t border-threads-gray-light w-1/4"></div>
            </div>

            {/* Button */}
            <Link href="/login/signin">
                <Button>
                    Se connecter
                </Button>
            </Link>
        </div>
    )
}