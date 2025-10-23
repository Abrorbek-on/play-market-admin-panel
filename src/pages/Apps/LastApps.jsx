import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from 'react-router-dom';

function LastApps() {
    const [games, setGames] = useState([]);
    const [form, setForm] = useState({
        name: "",
        title: "",
        company: "",
        imgMain: "",
        imgIcon: "",
        endsOn: ""
    });
    const [editingId, setEditingId] = useState(null);

    const fetchGames = async () => {
        try {
            const res = await fetch("http://localhost:5000/games");
            const data = await res.json();
            setGames(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchGames();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/games", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });

            if (!res.ok) {
                const errData = await res.json();
                console.error("Server error:", errData);
                return;
            }

            setForm({ name: "", title: "", company: "", imgMain: "", imgIcon: "", endsOn: "" });
            fetchGames();
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:5000/games/${editingId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });

            if (!res.ok) {
                const errData = await res.json();
                console.error("Update error:", errData);
                return;
            }

            setEditingId(null);
            setForm({ name: "", title: "", company: "", imgMain: "", imgIcon: "", endsOn: "" });
            fetchGames();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Haqiqatan ham o‘chirmoqchimisiz?")) return;
        try {
            await fetch(`http://localhost:5000/games/${id}`, { method: "DELETE" });
            fetchGames();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEditClick = (game) => {
        setEditingId(game.id);
        setForm({
            name: game.name,
            title: game.title,
            company: game.company,
            imgMain: game.imgMain,
            imgIcon: game.imgIcon,
            endsOn: game.endsOn
        });
    };

    return (
        <>
            <section className="max-w-[1400px] mx-auto mt-10 px-4">
                <strong className="text-[25px] block mb-5">Top Games</strong>

                <form
                    onSubmit={editingId ? handleUpdate : handleAdd}
                    className="flex flex-wrap items-center gap-3 mb-8 bg-gray-100 p-4 rounded-2xl"
                >
                    <input
                        type="text"
                        placeholder="Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="border rounded-xl px-3 py-2"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Title"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="border rounded-xl px-3 py-2"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Company"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="border rounded-xl px-3 py-2"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Main Image URL"
                        value={form.imgMain}
                        onChange={(e) => setForm({ ...form, imgMain: e.target.value })}
                        className="border rounded-xl px-3 py-2 w-64"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Icon Image URL"
                        value={form.imgIcon}
                        onChange={(e) => setForm({ ...form, imgIcon: e.target.value })}
                        className="border rounded-xl px-3 py-2 w-64"
                        required
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition"
                    >
                        {editingId ? "Update" : "Add"}
                    </button>
                    {editingId && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditingId(null);
                                setForm({ name: "", title: "", company: "", imgMain: "", imgIcon: "", endsOn: "" });
                            }}
                            className="bg-gray-400 text-white px-4 py-2 rounded-xl"
                        >
                            Cancel
                        </button>
                    )}
                </form>

                <Swiper
                    spaceBetween={25}
                    loop={true}
                    navigation
                    pagination={{ clickable: true }}
                    modules={[Navigation, Pagination]}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 1.5 },
                        1024: { slidesPerView: 2.5 },
                    }}
                    className="pb-10"
                >
                    {games.map((game) => (
                        <SwiperSlide key={game.id}>
                            <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transform hover:scale-[1.03] transition-all duration-500 relative group bg-white">
                                <div className="relative w-full h-[350px] sm:h-[400px]">
                                    <img
                                        src={game.imgMain}
                                        alt={game.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                                    <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs sm:text-sm font-semibold rounded-tl-xl rounded-br-xl px-4 py-1 shadow-md">
                                        Ends on {game.endsOn}
                                    </div>
                                    <div className="absolute bottom-24 left-6 text-white drop-shadow-lg">
                                        <p className="text-xl sm:text-2xl font-bold">{game.title}</p>
                                    </div>
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between backdrop-blur-md bg-white/70 p-4 sm:p-5 rounded-t-2xl">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <img
                                            src={game.imgIcon}
                                            alt={`${game.name} icon`}
                                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-gray-200 shadow-sm"
                                        />
                                        <div>
                                            <p className="text-base sm:text-lg font-semibold text-gray-800">{game.name}</p>
                                            <p className="text-xs sm:text-sm text-gray-500">{game.company}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <Link
                                            to={`/install/${game.id}`}
                                            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-2xl h-[38px] sm:h-[42px] px-5 sm:px-6 flex items-center justify-center font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                                        >
                                            Install
                                        </Link>
                                        <button
                                            onClick={() => handleEditClick(game)}
                                            className="bg-yellow-400 hover:bg-yellow-500 text-sm px-3 py-2 rounded-xl"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(game.id)}
                                            className="bg-red-600 hover:bg-red-700 text-sm px-3 py-2 rounded-xl text-white"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>
        </>
    )
}

export default LastApps
