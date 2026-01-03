import { Character } from "@/models/characters.model"
import Link from "next/link"
import Image from "next/image"


interface CharacterPageProps {
    character: Character
}


export const CharacterCard = ({character}: CharacterPageProps) => {
    return (
        <div key={character.id} className="flex flex-col items-center gap-8 bg-slate-200 m-6 p-2 rounded-xl text-center"> 
            <Link href={`/character/${character.id}`} >
                <Image className="h-60 w-auto object-contain" src={character.image} height={300} width={200} alt={character.name} priority={character.id < 5}/>
                <h3 className='font-bold'>
                    {character.name} 
                </h3>
            </Link>
            
        </div>
    )
}