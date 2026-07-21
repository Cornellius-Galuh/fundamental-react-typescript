import { Link } from "react-router-dom";

export function Navbar() {
    return (
        <nav className="bg-gray-800 text-white p-4 flex gap-4 justify-center">
            <Link to="/" className="hover:text-blue-300">Beranda</Link>
            <Link to="/about" className="hover:text-blue-300">Tentang Kami</Link>
            <Link to="/create" className="hover:text-blue-300">Tulis Berita</Link>
        </nav>
    )
}