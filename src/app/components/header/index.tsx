import Image from "next/image";
import Link from "next/link";

export function Header() {
    return (
        <nav className="menu">
            <section className="bandeira">
                <h1>🎌Japão</h1>
            </section>


            <ul className="flex text-black items-center justify-center gap-2">
                <li>
                    <Link href="/">Home</Link>
                </li>

                <li>
                    <Link href="/volei">Volei</Link>
                </li>

                <li>
                    <Link href="/jogadores">Jogadores</Link>
                </li>

                <li>
                    <Link href="/japao">Japão</Link>
                </li>
            </ul>
        </nav>
    )
}