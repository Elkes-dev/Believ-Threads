import ConnectedLayout from "@/components/ConnectedLayout/ConnectedLayout";

export default function Search(){
    return(
            <ConnectedLayout>
                <div className="md:w-[700] w-full mx-auto mt-10">
                    <form>
                        <input type="search" placeholder="Rechercher" className='input'/>
                    </form>
                </div>
                <div className="mt-32 text-threads-gray-light text-center">
                    Rechercher des profils 
                </div>
            </ConnectedLayout>
    )
}