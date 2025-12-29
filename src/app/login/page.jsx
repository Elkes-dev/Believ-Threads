import Link from "next/link"

export default function Login(){
    return(
        <>
            {/*Title */}
            <div>
                <h1 className="title ">Comment souhaitez-vous utilisez Threads ? </h1>
            </div>
            {/*Sign-up-Sign-in */}
            <div className="mt-5 w-[500px] mx-auto flex flex-col gap-5">
                <Link href="/login/signup">
                    <div className="auth-method">
                        <h2 className="font-bold text-white">S'inscrire ou se connecter avec une adesse email</h2>
                        <div className="text-threads-gray-light mt-4">
                            <p>Connectez-vous Créez un profil threads avec une adresse email.
                                Cela vous permettra de publier du contenu et d'interagir sur Threads
                            </p>
                        </div>
                    </div>
                </Link>
            {/*Invited*/}
                <Link href="/login/pass">
                    <div className="auth-method">
                        <h2 className="title">Utiliser sans profil</h2>
                        <div className="text-threads-gray-light mt-4">
                        <p>Vous pouvez naviguer sur Threads sans profil.
                            Mais vous ne pourrez pas interagir avec du contenu ni en publier.
                        </p>
                        </div>
                    </div>
                </Link>
            </div>
            
        </>
    )
}