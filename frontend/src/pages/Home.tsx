import { useEffect, useState } from "react";
import { NewsCard } from "../components/NewsCard"

//untuk data berita dari API
interface NewsItem {
    id: number;
    title: string;
    body: string;
}

export function Home() {
    const [newsData, setNewsData] = useState<NewsItem[]>([]) //untuk simpan data dari API, awalnya array kosong
    const [isLoading, setIsLoading] = useState(true) //untuk cek apakah data sedang dimuat, state awalnya loading

    useEffect(() => { //dijalankan saat halaman pertama kali diload
        fetch("https://jsonplaceholder.typicode.com/posts?_limit=3") //ambil data API
            .then((response) => response.json())
            .then((data) => {
                setNewsData(data); //data yang di fetch masuk kesini
                setIsLoading(false); //loading dimatikan
            });
    }, []) //array kosong untuk menjalankan fetch 1 kali saja saat halaman dibuka

    return (
        <div className="max-w-2xl mx-auto p-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Beranda Portal Berita</h1>
            <p className="text-gray-500 mb-6">Berita terkini hari ini:</p>

            {isLoading && ( //ini saat data belum terfetch, kasih state loading
                <div className="text-center text-blue-500 font-bold mt-10 animate-pulse">
                    Memuat Berita...
                </div>
            )}

            {!isLoading && newsData.map((news) => ( //kalau udah berhasil fetch > loading dimatikan > tampilin cards
                <NewsCard
                    key={news.id}
                    id={news.id}
                    title={news.title}
                    description={news.body} />
            ))}
        </div>
    );
}