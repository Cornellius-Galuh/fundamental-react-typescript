//state
import { useState } from "react";
import { Link } from "react-router-dom";

//props
interface NewsCardProps {
    id: number;
    title: string;
    description: string;
}

//komponen
export function NewsCard(props: NewsCardProps) {
    const [likes, setLikes] = useState(0);

    const handleLikeClick = () => {
        setLikes(likes + 1);
    }

    return (
        <div className="border border-gray-300 p-4 m-3 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-gray-800 mb-2">{props.title}</h2>
            <p className="text-gray-600 mb-4">{props.description}</p>
            <div className="flex gap-2">
                <button onClick={handleLikeClick} className="bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 active:scale-95 transition-all">
                    👍 Suka ({likes})
                </button>
                <Link to={`/news/${props.id}`} className="bg-gray-200 text-gray-800 px-3 py-1.5 rounded-md hover:bg-gray-300 transition-all font-semibold">Baca Selengkapnya</Link>
            </div>
        </div>
    )
}