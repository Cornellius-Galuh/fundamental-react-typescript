import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

interface NewsItem {
    id: number;
    title: string;
    body: string;
}

export function NewsDetail() {
    const { id } = useParams();
    const [news, setNews] = useState<NewsItem | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then((response) => response.json())
            .then((data) => {
                setNews(data);
                setIsLoading(false);
            });
    }, [id]) //kalau url id dirubah, maka akan refresh

    return (
        <div className="max-w-3xl mx-auto p-8 mt-10">
            <Link to="/" className="text-blue-600 hover:underline mb-6 inline-block">
                Kembali ke Beranda
            </Link>

            {isLoading && (
                <div className="text-center text-blue-500 font-bold mt-10 animate-pulse">
                    Memuat Detail Berita...
                </div>
            )}

            {!isLoading && news && (
                <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-6 capitalize">
                        {news.title}
                    </h1>
                    <p className="text-gray-700 text-lg leading-relaxed">{news.body}</p>
                </div>
            )}
        </div>
    )
}