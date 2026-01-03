import { Header } from "@/components/Header"
import Link from "next/link"

export default function NotFound() {
    return (
        <>
            <Header />
            <h1 className="font-bold text-xl text-center m-5">Personaje no encontrado</h1>
            <hr className='border-gray-200'/>
            <div className="text-center mt-4">
                <Link href="/" className="bg-gray-400 p-1 px-2 rounded text-white hover:bg-gray-900 cursor-pointer font-bold">Volver</Link>
            </div>
        </>
    )
}
