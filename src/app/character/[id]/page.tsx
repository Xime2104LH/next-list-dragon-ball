import { Header } from "@/components/Header"
import { getCharacterById } from "@/services/character"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Metadata } from "next"

interface CharacterPageProps {
    params: Promise <{ id: string}>
}

export async function generateStaticParams() {
    return [
        { id: '1'},
        { id: '2'},
        { id: '3'}
    ]
}

export async function generateMetadata({params}: CharacterPageProps): Promise<Metadata> {
    const { id } = await params
    const character = await getCharacterById(id)

    return {
        title: character?.name || 'Personaje'
    }

}

export default async function CharacterPage({params}: CharacterPageProps) {
    const { id } = await params

    const character = await getCharacterById(id)
    console.log('Character', character)
    if (character.id === undefined) {
        notFound();
    }

    return (
        <div className="">
            <Header/>
            <section className="max-w-3xl mx-auto p-5 flex">
                <div>
                    <Image className="h-60 object-contain min-w-52" src={character.image} alt={character.name} height={500} width={500}/>
                </div>
                <div>
                    <h1 className="text-xl font-bold mb-3">{character.name} <small className="font-light text-xs text-gray-500">{character.race}</small></h1>
                    <p>
                        {character.description}
                    </p>
                </div>
            </section>
            <hr className='border-gray-200'/>
            <div className="text-center mt-4">
                <Link href="/" className="bg-gray-400 p-1 px-2 rounded text-white hover:bg-gray-900 cursor-pointer font-bold">Volver</Link>
            </div>
        </div>
    )
}