import { ResponseGetCharacters, Character } from '@/models/characters.model'


export const getCharacters = async () => {
    const response = await fetch("https://dragonball-api.com/api/characters")
    const data: ResponseGetCharacters = await response.json()

    return data.items
}

export const getCharacterById = async (id: string) => {
    const response = await fetch(`https://dragonball-api.com/api/characters/${id}`, {
        next: {
            revalidate: 60 * 60 * 24 //cada cuanto se va a verificar la api
        }
    })
    const data: Character = await response.json()
   
    return data
}