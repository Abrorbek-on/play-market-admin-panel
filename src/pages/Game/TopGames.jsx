import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function TopGames() {
    const [games, setGames] = useState([]);
    const [newGame, setNewGame] = useState({
        title: "",
        name: "",
        company: "",
        imgMain: "",
        imgIcon: "",
        endsOn: "",
    });
    const [editingGame, setEditingGame] = useState(null);

    useEffect(() => {
        fetch("http://localhost:5000/games")
            .then((res) => res.json())
            .then((data) => setGames(data))
            .catch((err) => console.error("Error fetching games:", err));
    }, []);

    const handleAddGame = (e) => {
        e.preventDefault();

        fetch("http://localhost:5000/games", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newGame),
        })
            .then((res) => res.json())
            .then((data) => {
                setGames([...games, data]);
                setNewGame({
                    title: "",
                    name: "",
                    company: "",
                    imgMain: "",
                    imgIcon: "",
                    endsOn: "",
                });
            })
            .catch((err) => console.error("Error adding game:", err));
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this game?")) {
            fetch(`http://localhost:5000/games/${id}`, { method: "DELETE" })
                .then(() => setGames(games.filter((g) => g.id !== id)))
                .catch((err) => console.error("Error deleting game:", err));
        }
    };

    const handleEdit = (game) => {
        setEditingGame(game);
        setNewGame(game);
    };
    const handleUpdate = async (id, updatedData) => {
        try {
            console.log("Updating ID:", id, "Data:", updatedData);

            const response = await fetch(`http://localhost:5000/games/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedData),
            });

            if (!response.ok) {
                throw new Error(`Failed to update: ${response.status}`);
            }

            const updatedGame = await response.json();
            console.log("Updated:", updatedGame);

            setGames((prevGames) =>
                prevGames.map((g) => (g.id === id ? updatedGame : g))
            );

            alert("✅ Game updated successfully!");
        } catch (error) {
            console.error("Error updating game:", error);
        }
    };


    return (
        <section className="max-w-[1400px] mx-auto mt-10 px-4">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
                🔥 Top Games
            </h2>

            <form
                onSubmit={editingGame ? handleUpdate : handleAddGame}
                className="bg-white shadow-md rounded-lg p-4 mb-8 flex flex-wrap gap-4"
            >
                <input
                    type="text"
                    placeholder="Title"
                    value={newGame.title}
                    onChange={(e) => setNewGame({ ...newGame, title: e.target.value })}
                    className="border p-2 rounded-md flex-1"
                    required
                />
                <input
                    type="text"
                    placeholder="Name"
                    value={newGame.name}
                    onChange={(e) => setNewGame({ ...newGame, name: e.target.value })}
                    className="border p-2 rounded-md flex-1"
                    required
                />
                <input
                    type="text"
                    placeholder="Company"
                    value={newGame.company}
                    onChange={(e) => setNewGame({ ...newGame, company: e.target.value })}
                    className="border p-2 rounded-md flex-1"
                    required
                />
                <input
                    type="text"
                    placeholder="Main image URL"
                    value={newGame.imgMain}
                    onChange={(e) => setNewGame({ ...newGame, imgMain: e.target.value })}
                    className="border p-2 rounded-md flex-1"
                    required
                />
                <input
                    type="text"
                    placeholder="Icon image URL"
                    value={newGame.imgIcon}
                    onChange={(e) => setNewGame({ ...newGame, imgIcon: e.target.value })}
                    className="border p-2 rounded-md flex-1"
                    required
                />
                <input
                    type="text"
                    placeholder="Ends on (e.g. 11/05)"
                    value={newGame.endsOn}
                    onChange={(e) => setNewGame({ ...newGame, endsOn: e.target.value })}
                    className="border p-2 rounded-md flex-1"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition"
                >
                    {editingGame ? "💾 Save Changes" : "➕ Add Game"}
                </button>
                {editingGame && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingGame(null);
                            setNewGame({
                                title: "",
                                name: "",
                                company: "",
                                imgMain: "",
                                imgIcon: "",
                                endsOn: "",
                            });
                        }}
                        className="bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition"
                    >
                        ❌ Cancel
                    </button>
                )}
            </form>

            <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={1.2}
                breakpoints={{
                    640: { slidesPerView: 1.5 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 2.5 },
                }}
                className="pb-10"
            >
                {games.map((game) => (
                    <SwiperSlide key={game.id}>
                        <div className="relative group">
                            <div className="overflow-hidden rounded-2xl shadow-lg">
                                <img
                                    src={game.imgMain}
                                    alt={game.name}
                                    className="w-full h-[400px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm font-semibold rounded-tl-2xl rounded-br-2xl px-4 py-1 shadow-md">
                                Ends on {game.endsOn}
                            </div>

                            <div className="absolute bottom-28 left-6 text-white drop-shadow-lg">
                                <p className="text-2xl font-bold">{game.title}</p>
                            </div>

                            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-center sm:justify-between bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-xl p-4 shadow-lg">
                                <div className="flex items-center gap-4 mb-4 sm:mb-0">
                                    <img
                                        src={game.imgIcon}
                                        alt={`${game.name} icon`}
                                        className="w-12 h-12 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                                    />
                                    <div>
                                        <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                                            {game.name}
                                        </p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {game.company}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Link
                                        to={`/install/${game.id}`}
                                        className="bg-gradient-to-r from-blue-400 to-indigo-500 hover:from-blue-500 hover:to-indigo-600 text-white rounded-2xl h-[40px] px-6 flex items-center justify-center font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                                    >
                                        Install
                                    </Link>

                                    <button
                                        onClick={() => handleEdit(game)}
                                        className="bg-yellow-500 text-white rounded-2xl h-[40px] px-4 hover:bg-yellow-600 transition"
                                    >
                                        ✏️
                                    </button>

                                    <button
                                        onClick={() => handleDelete(game.id)}
                                        className="bg-red-500 text-white rounded-2xl h-[40px] px-4 hover:bg-red-600 transition"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}
