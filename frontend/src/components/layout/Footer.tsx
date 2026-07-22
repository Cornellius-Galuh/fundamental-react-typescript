import { Link } from "react-router-dom"
import { Container } from "./Container"

export function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground py-12 mt-auto">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    {/* Bagian Kiri: Logo dan Deskripsi */}
                    <div className="text-center md:text-left">
                        <Link to="/" className="flex items-center justify-center md:justify-start space-x-2">
                            <span className="text-2xl font-heading font-bold tracking-tight">
                                SALATIGA<span className="text-accent text-sm ml-1 font-sans">NEWS</span>
                            </span>
                        </Link>
                        <p className="text-sm text-primary-foreground/70 mt-2">
                            Sumber berita terpercaya untuk wawasan Anda.
                        </p>
                    </div>

                    {/* Bagian Kanan: Hak Cipta */}
                    <div className="text-sm text-primary-foreground/70">
                        &copy; {new Date().getFullYear()} Salatiga News. Hak cipta dilindungi.
                    </div>
                </div>
            </Container>
        </footer>
    )
}
