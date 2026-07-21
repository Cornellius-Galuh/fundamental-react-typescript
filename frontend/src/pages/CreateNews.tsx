import React, { useState } from "react";

export function CreateNews() {
    //buat state untuk setiap input
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); //agar tidak refresh halaman (yang bekerja dibelakang)

        setIsSubmitting(true); //submit dijalankan

        const newData = { title: title, body: body }; //ini nanti kalau mau simulasi kirim data ke backend

        setTimeout(() => {
            alert(`Berhasil mengirim berita!\n\nJudul: ${newData.title}\nBody: ${newData.body}`);
            setTitle("") //state dikosongkan lagi setelah berhasil
            setBody("") //state dikosongkan kembali
            setIsSubmitting(false) //kondisi awal dikembalikan
        }, 1500) //simulasi delay 1.5 detik
    };

    return (
        <div className="max-w-2xl mx-auto p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Tulis Berita Baru</h1>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2">Judul Berita</label>
                    {/*ini nanti trigger dari onchange > masukkan data ke e > targetnya html input > ambil teks terbaru dari value > isi state title */}
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Masukkan Judul" />
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 font-semibold mb-2">Isi Berita</label>
                    <textarea
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        required
                        rows={5}
                        className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Masukkan Isi Berita"></textarea>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full text-white font-bold py-2 px-4 rounded-md transition-all ${isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 active:scale-95"}`}>
                    {isSubmitting ? "Menyimpan..." : "Simpan Berita"}
                </button>
            </form>
        </div>
    )
}