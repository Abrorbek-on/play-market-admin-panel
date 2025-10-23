"use client"
import React, { useEffect, useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function LastGames() {
    const [lastGames, setLastGames] = useState([])
    const [newGame, setNewGame] = useState({
        title: "",
        category: "",
        rating: "",
        image: "",
        icon: "",
    })
    const [editGame, setEditGame] = useState(null)

    const fetchGames = async () => {
        try {
            const res = await fetch("http://localhost:5000/lastgames")
            const data = await res.json()
            setLastGames(data)
        } catch (err) {
            console.error("Fetch error:", err)
        }
    }

    useEffect(() => {
        fetchGames()
    }, [])

    const handleAdd = async () => {
        if (!newGame.title) return alert("Nom kiriting!")

        try {
            const res = await fetch("http://localhost:5000/lastgames", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: newGame.title,
                    category: newGame.category || "Unknown",
                    rating: Number(newGame.rating) || 0,
                    image: newGame.image || "default.png",
                    icon: newGame.icon || "default-icon.png",
                }),
            })

            if (!res.ok) throw new Error("Failed to add game")

            setNewGame({
                title: "",
                category: "",
                rating: "",
                image: "",
                icon: "",
            })
            fetchGames()
        } catch (err) {
            console.error("Error adding game:", err)
        }
    }

    const handleEdit = async () => {
        try {
            const res = await fetch(`http://localhost:5000/lastgames/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(editGame),
            })

            if (!res.ok) throw new Error("Failed to update game")

            setEditGame(null)
            fetchGames()
        } catch (err) {
            console.error("Error updating game:", err)
        }
    }

    const handleDelete = async (id) => {
        if (!confirm("Haqiqatan ham o‘chirmoqchimisiz?")) return
        try {
            await fetch(`http://localhost:5000/lastgames/${id}`, { method: "DELETE" })
            fetchGames()
        } catch (err) {
            console.error("Error deleting game:", err)
        }
    }

    return (
        <section className="max-w-[1400px] mx-auto mt-10">
            <strong className="text-[25px]">🕹️ Last Games Management</strong>

            <div className="flex flex-wrap gap-2 mt-5">
                <input
                    type="text"
                    placeholder="Title"
                    value={newGame.title}
                    onChange={(e) => setNewGame({ ...newGame, title: e.target.value })}
                    className="border px-3 py-2 rounded-md"
                />
                <input
                    type="text"
                    placeholder="Category"
                    value={newGame.category}
                    onChange={(e) => setNewGame({ ...newGame, category: e.target.value })}
                    className="border px-3 py-2 rounded-md"
                />
                <input
                    type="text"
                    placeholder="Rating"
                    value={newGame.rating}
                    onChange={(e) => setNewGame({ ...newGame, rating: e.target.value })}
                    className="border px-3 py-2 rounded-md"
                />
                <input
                    type="text"
                    placeholder="Image URL"
                    value={newGame.image}
                    onChange={(e) => setNewGame({ ...newGame, image: e.target.value })}
                    className="border px-3 py-2 rounded-md"
                />
                <input
                    type="text"
                    placeholder="Icon URL"
                    value={newGame.icon}
                    onChange={(e) => setNewGame({ ...newGame, icon: e.target.value })}
                    className="border px-3 py-2 rounded-md"
                />
                <button
                    onClick={handleAdd}
                    className="bg-green-500 text-white px-5 rounded-md"
                >
                    ➕ Add Game
                </button>
            </div>

            <div className="p-6">
                <Swiper
                    spaceBetween={20}
                    slidesPerView={3}
                    loop={true}
                    navigation
                    pagination={{ clickable: true }}
                    modules={[Navigation, Pagination]}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                >
                    {lastGames.map((game) => (
                        <SwiperSlide key={game.id}>
                            <div className="rounded-xl shadow-md overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300 p-3 bg-white">
                                {editGame?.id === game.id ? (
                                    <div className="flex flex-col gap-2">
                                        <input
                                            value={editGame.title}
                                            onChange={(e) =>
                                                setEditGame({ ...editGame, title: e.target.value })
                                            }
                                            className="border px-2 py-1 rounded"
                                        />
                                        <input
                                            value={editGame.category}
                                            onChange={(e) =>
                                                setEditGame({ ...editGame, category: e.target.value })
                                            }
                                            className="border px-2 py-1 rounded"
                                        />
                                        <input
                                            value={editGame.rating}
                                            onChange={(e) =>
                                                setEditGame({ ...editGame, rating: e.target.value })
                                            }
                                            className="border px-2 py-1 rounded"
                                        />
                                        <button
                                            onClick={handleEdit}
                                            className="bg-blue-500 text-white px-3 py-1 rounded"
                                        >
                                            Save
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <div className="relative w-full h-48 group">
                                            <img
                                                src={game.image}
                                                alt={game.title}
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-300">
                                                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center transform scale-75 group-hover:scale-100 transition duration-300 shadow-lg">
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="w-7 h-7 text-black"
                                                        fill="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path d="M8 5v14l11-7z" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-start p-4 gap-3">
                                            <img
                                                src={game.icon}
                                                alt={game.title}
                                                className="w-12 h-12 rounded-lg object-cover shadow"
                                            />
                                            <div>
                                                <h3 className="font-semibold text-gray-800">
                                                    {game.title}
                                                </h3>
                                                <p className="text-gray-500 text-sm">{game.category}</p>
                                                <p className="text-yellow-500 text-sm">
                                                    ⭐ {game.rating}
                                                </p>
                                            </div>
                                            <div className="ml-auto flex flex-col gap-2">
                                                <button
                                                    onClick={() => setEditGame(game)}
                                                    className="bg-yellow-400 text-white px-3 py-1 rounded"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(game.id)}
                                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    )
}

export default LastGames
