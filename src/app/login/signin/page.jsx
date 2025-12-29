"use client";

import { ArrowLeftIcon } from "@phosphor-icons/react";
import Link from "next/link";
import Button from "@/components/Button/Button";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { loginSchema } from "@/lib/validation/login.schema";


export default function Signin(){

    const router = useRouter();

    const prepareLogin = async (formData)=>{
        const email = formData.get("email");
        const password = formData.get("password")

        // If a field is empty
        if(!email || !password){
            return toast.error("Veuillez remplir les champs demandés")
        }

        // Check if the email is valid
        const check = loginSchema.safeParse({email,password})
        if (!check.success) {
            return toast.error("Veuillez entrer un email valide");
        }

        // Signin the user
        try {
            const response = await signIn("credentials",{
                email,
                password,
                redirect:false
            });

            if(response.error){
                return toast.error(response.error)
            }
        } catch (error) {
            return toast.error(error.message)
        }

        toast.success("Vous êtes connecté")

        router.replace("/");
    }

    return(
         <div className="md:w-[440] w-full mx-auto flex flex-col">
            {/*Title*/}
            <h1 className="title flex items-center gap-1">
                <Link href="/login">
                    <ArrowLeftIcon />
                </Link>
                Se connecter
            </h1>

            {/* Form */}
            <form action={prepareLogin}>
                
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
                    Se connecter
                </Button>
            </form>

            <div className="flex justify-center items-center mt-4 ">
                <div className="border-t border-threads-gray-light w-1/4"></div>
                <div className="text-threads-gray-light mx-4">ou</div>
                <div className="border-t border-threads-gray-light w-1/4"></div>
            </div>

            {/* Button */}
            <Link href="/login/signup">
                <Button>
                    Créer un compte
                </Button>
            </Link>
        </div>
    )
}