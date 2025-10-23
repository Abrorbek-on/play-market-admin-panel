import React, { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from 'react-router-dom';

function NewApps() {

    function chunkArray(array, size) {
        const result = [];
        for (let i = 0; i < array.length; i += size) {
            result.push(array.slice(i, i + size));
        }
        return result;
    }

    const devices = [
        { id: 1, name: "Top free" },
        { id: 2, name: "Top grossing" },
        { id: 3, name: "Top paid" },
    ];

    const [active, setActive] = useState("Top free");
    const [topApps, setTopApps] = useState([]);
    const [form, setForm] = useState({
        name: "",
        category: "",
        img: "",
        rating: 0
    });
    const [editingId, setEditingId] = useState(null);

    const fetchApps = async () => {
        try {
            const res = await fetch(`http://localhost:5000/apps/category/${encodeURIComponent(active)}`);
            const data = await res.json();
            setTopApps(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchApps();
    }, [active]);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/apps", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: form.name,
                    category: form.category || "Unknown",
                    img: form.img || "/default.png",
                    rating: Number(form.rating) || 0,
                    type: "TOP_FREE",
                    page: "APP"
                })
            });

            if (!res.ok) {
                const errData = await res.json();
                console.error("Server error:", errData);
                return;
            }

            setForm({ name: "", category: "", img: "", rating: 0 });
            fetchApps();
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await fetch(`http://localhost:5000/apps/${editingId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });
            setEditingId(null);
            setForm({ name: "", category: "", img: "", rating: 0 });
            fetchApps();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Rostdan ham o‘chirmoqchimisiz?")) return;
        try {
            await fetch(`http://localhost:5000/apps/${id}`, { method: "DELETE" });
            fetchApps();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEditClick = (app) => {
        setEditingId(app.id);
        setForm({
            name: app.name,
            category: app.category,
            img: app.img,
            rating: app.rating
        });
    };

    const slides = chunkArray(topApps, 9);

    return (
        <>
            <section className="max-w-[1400px] mx-auto mt-10 px-4">
                <strong className="text-[25px] block mb-5">Top charts</strong>

                <div className="flex flex-wrap gap-3 justify-center sm:justify-start mb-6">
                    {devices.map((device) => (
                        <button
                            key={device.id}
                            onClick={() => setActive(device.name)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm sm:text-base transition-all duration-300 
                                ${active === device.name
                                    ? "bg-green-100 text-green-700 border-green-500 shadow-sm"
                                    : "text-gray-600 border-gray-300 hover:border-green-400 hover:text-green-600"}
                            `}
                        >
                            {device.name}
                        </button>
                    ))}
                </div>

                <form
                    onSubmit={editingId ? handleUpdate : handleAdd}
                    className="flex flex-wrap items-center gap-3 mb-8 bg-gray-100 p-4 rounded-2xl"
                >
                    <input
                        type="text"
                        placeholder="App name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="border rounded-xl px-3 py-2"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Category"
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="border rounded-xl px-3 py-2"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Image URL"
                        value={form.img}
                        onChange={(e) => setForm({ ...form, img: e.target.value })}
                        className="border rounded-xl px-3 py-2 w-64"
                        required
                    />
                    <input
                        type="number"
                        placeholder="Rating"
                        value={form.rating}
                        onChange={(e) => setForm({ ...form, rating: e.target.value })}
                        className="border rounded-xl px-3 py-2 w-24"
                        min="0"
                        max="5"
                        step="0.1"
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
                                setForm({ name: "", category: "", img: "", rating: 0 });
                            }}
                            className="bg-gray-400 text-white px-4 py-2 rounded-xl"
                        >
                            Cancel
                        </button>
                    )}
                </form>

                <div className="block md:hidden">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        navigation
                        pagination={{ clickable: true }}
                        spaceBetween={20}
                        slidesPerView={1}
                        className="pb-10"
                    >
                        {slides.map((group, pageIndex) => (
                            <SwiperSlide key={pageIndex}>
                                <div className="grid grid-cols-1 gap-4">
                                    {group.map((app, index) => (
                                        <div
                                            key={app.id}
                                            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all duration-300"
                                        >
                                            <span className="text-lg font-bold text-gray-700 w-6">
                                                {pageIndex * 9 + index + 1}
                                            </span>
                                            <img
                                                src={app.img}
                                                alt={app.name}
                                                className="w-12 h-12 rounded-xl object-cover shadow-sm"
                                            />
                                            <div className="flex flex-col">
                                                <h3 className="font-semibold text-gray-800">{app.name}</h3>
                                                <p className="text-xs text-gray-500">{app.category}</p>
                                                <span className="text-sm text-yellow-600 font-medium">
                                                    ⭐ {app.rating}
                                                </span>
                                            </div>
                                            <div className="ml-auto flex gap-2">
                                                <Link
                                                    to={`/instal/${app.id}`}
                                                    className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-sm px-6 py-2 rounded-2xl font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                                                >
                                                    Install
                                                </Link>
                                                <button
                                                    onClick={() => handleEditClick(app)}
                                                    className="bg-yellow-400 hover:bg-yellow-500 text-sm px-3 py-2 rounded-xl"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(app.id)}
                                                    className="bg-red-600 hover:bg-red-700 text-sm px-3 py-2 rounded-xl text-white"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <div className="hidden md:grid grid-cols-3 gap-6 mt-[30px]">
                    {slides.flat().map((app, index) => (
                        <div
                            key={app.id}
                            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-green-400 hover:shadow-md transition-all duration-300"
                        >
                            <span className="text-lg font-bold text-gray-700 w-6">{index + 1}</span>
                            <img
                                src={app.img}
                                alt={app.name}
                                className="w-12 h-12 rounded-xl object-cover shadow-sm"
                            />
                            <div className="flex flex-col">
                                <h3 className="font-semibold text-gray-800">{app.name}</h3>
                                <p className="text-xs text-gray-500">{app.category}</p>
                                <span className="text-sm text-yellow-600 font-medium">
                                    ⭐ {app.rating}
                                </span>
                            </div>
                            <div className="ml-auto flex gap-2">
                                <Link
                                    to={`/instal/${app.id}`}
                                    className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-sm px-6 py-2 rounded-2xl font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                                >
                                    Install
                                </Link>
                                <button
                                    onClick={() => handleEditClick(app)}
                                    className="bg-yellow-400 hover:bg-yellow-500 text-sm px-3 py-2 rounded-xl"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(app.id)}
                                    className="bg-red-600 hover:bg-red-700 text-sm px-3 py-2 rounded-xl text-white"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}

export default NewApps;
