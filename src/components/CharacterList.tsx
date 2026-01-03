
import { getCharacters } from '@/services/character'
import { CharacterCard } from './CharacterCard'
import { Character } from '@/models/characters.model'

export const ListCharacters = async () => {
    const characters: Character[] = await getCharacters()


    return (
        <div className='grid xs:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 m-5'>
            {
                characters.map((character) => (
                    <CharacterCard key={character.id} character={character} />
                ))
            }
        </div>
    )
}