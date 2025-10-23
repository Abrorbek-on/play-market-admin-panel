"use client"
import React, { useEffect, useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function chunkArray(array, size) {
    const result = []
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size))
    }
    return result
}

const devices = [
    { id: 1, name: "Top free" },
    { id: 2, name: "Top grossing" },
    { id: 3, name: "Top paid" },
]

function AppGames() {
    const [active, setActive] = useState("Top free")
    const [games, setGames] = useState([])
    const [newGame, setNewGame] = useState({
        name: "",
        category: "",
        rating: "",
        img: "",
        type: "TOP_FREE",
        page: "GAME",
    })
    const [editGame, setEditGame] = useState(null)

    const fetchGames = async () => {
        try {
            const res = await fetch("http://localhost:5000/apps")
            const data = await res.json()
            setGames(data)
        } catch (err) {
            console.error("Fetch error:", err)
        }
    }

    useEffect(() => {
        fetchGames()
    }, [])

    const handleAdd = async () => {
        if (!newGame.name) return alert("Nom kiriting!")

        try {
            const res = await fetch("http://localhost:5000/apps", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: newGame.name,
                    img: newGame.img || "default.png",
                    category: newGame.category || "Unknown",
                    rating: newGame.rating || "0",
                    type:
                        active === "Top free"
                            ? "TOP_FREE"
                            : active === "Top paid"
                                ? "TOP_PAID"
                                : "TOP_GROSSING",
                    page: "GAME",
                }),
            })

            if (!res.ok) throw new Error("Failed to add game")

            setNewGame({
                name: "",
                category: "",
                rating: "",
                img: "",
                type: "TOP_FREE",
                page: "GAME",
            })
            fetchGames()
        } catch (err) {
            console.error("Error adding game:", err)
        }
    }

    const handleEdit = async () => {
        try {
            const res = await fetch(`http://localhost:5000/apps/${editGame.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: editGame.name,
                    category: editGame.category,
                    rating: editGame.rating,
                    img: editGame.img,
                    type: editGame.type || "TOP_FREE",
                    page: editGame.page || "GAME",
                }),
            })

            if (!res.ok) throw new Error("Failed to update")

            setEditGame(null)
            fetchGames()
        } catch (err) {
            console.error("Error updating game:", err)
        }
    }

    const handleDelete = async (id) => {
        if (!confirm("Haqiqatan ham o‘chirmoqchimisiz?")) return
        try {
            await fetch(`http://localhost:5000/apps/${id}`, { method: "DELETE" })
            fetchGames()
        } catch (err) {
            console.error("Delete error:", err)
        }
    }

    const slides = chunkArray(games, 9)

    return (
        <section className="max-w-[1400px] mx-auto mt-10">
            <strong className="text-[25px]">🎮 Game Management</strong>

            <div className="flex flex-wrap gap-2 mt-5">
                <input
                    type="text"
                    placeholder="Game name"
                    value={newGame.name}
                    onChange={(e) => setNewGame({ ...newGame, name: e.target.value })}
                    className="border px-3 py-2 rounded-md"
                />
                <input
                    type="text"
                    placeholder="Image (ex: telegram.png)"
                    value={newGame.img}
                    onChange={(e) => setNewGame({ ...newGame, img: e.target.value })}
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
                <button
                    onClick={handleAdd}
                    className="bg-green-500 text-white px-5 rounded-md"
                >
                    ➕ Add Game
                </button>
            </div>

            <div className="flex gap-3 mt-6 px-3 overflow-x-auto">
                {devices.map((device) => (
                    <button
                        key={device.id}
                        onClick={() => setActive(device.name)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm sm:text-base transition 
            ${active === device.name
                                ? "bg-green-100 text-green-700 border-green-500"
                                : "text-gray-600 border-gray-300"
                            }`}
                    >
                        {device.name}
                    </button>
                ))}
            </div>

            <div className="hidden md:grid grid-cols-3 gap-6 mt-5">
                {games.map((app, index) => (
                    <div
                        key={app.id}
                        className="flex items-center gap-3 p-3 rounded-lg bg-gray-50"
                    >
                        <span className="text-lg font-bold w-6">{index + 1}</span>
                        <div className="flex flex-col">
                            {editGame?.id === app.id ? (
                                <>
                                    <input
                                        value={editGame.name}
                                        onChange={(e) =>
                                            setEditGame({ ...editGame, name: e.target.value })
                                        }
                                        className="border px-2 py-1 rounded mb-1"
                                    />
                                    <input
                                        value={editGame.category}
                                        onChange={(e) =>
                                            setEditGame({ ...editGame, category: e.target.value })
                                        }
                                        className="border px-2 py-1 rounded mb-1"
                                    />
                                    <input
                                        value={editGame.rating}
                                        onChange={(e) =>
                                            setEditGame({ ...editGame, rating: e.target.value })
                                        }
                                        className="border px-2 py-1 rounded mb-2"
                                    />
                                    <button
                                        onClick={handleEdit}
                                        className="bg-blue-500 text-white px-3 py-1 rounded"
                                    >
                                        Save
                                    </button>
                                </>
                            ) : (
                                <>
                                    <h3 className="font-semibold">{app.name}</h3>
                                    <p className="text-xs text-gray-500">{app.category}</p>
                                    <span className="text-sm">{app.rating}</span>
                                </>
                            )}
                        </div>
                        <div className="ml-auto flex gap-2">
                            <button
                                onClick={() => setEditGame(app)}
                                className="bg-yellow-400 text-white px-3 py-1 rounded"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(app.id)}
                                className="bg-red-500 text-white px-3 py-1 rounded"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default AppGames
