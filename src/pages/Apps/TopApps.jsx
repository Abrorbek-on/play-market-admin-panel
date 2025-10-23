import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from 'react-router-dom';

function TopApps() {
    const [appsdata, setAppsdata] = useState([]);
    const [form, setForm] = useState({
        title: "",
        company: "",
        img: "",
        percentage: "85%",
        age: "Everyone"
    });
    const [editingId, setEditingId] = useState(null);

    const fetchApps = async () => {
        try {
            const res = await fetch("http://localhost:5000/banners");
            const data = await res.json();
            setAppsdata(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchApps();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await fetch("http://localhost:5000/banners", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });
            setForm({ title: "", company: "", img: "", percentage: "85%", age: "Everyone" });
            fetchApps();
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await fetch(`http://localhost:5000/banners/${editingId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });
            setEditingId(null);
            setForm({ title: "", company: "", img: "", percentage: "85%", age: "Everyone" });
            fetchApps();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Rostdan ham o‘chirmoqchimisiz?")) return;
        try {
            await fetch(`http://localhost:5000/banners/${id}`, { method: "DELETE" });
            fetchApps();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEditClick = (app) => {
        setEditingId(app.id);
        setForm({
            title: app.title,
            company: app.company,
            img: app.img,
            percentage: app.percentage,
            age: app.age
        });
    };

    return (
        <>
            <section className="max-w-[1400px] mx-auto mt-12 px-4">
                <form
                    onSubmit={editingId ? handleUpdate : handleAdd}
                    className="flex flex-wrap items-center gap-3 mb-8 bg-gray-100 p-4 rounded-2xl"
                >
                    <input
                        type="text"
                        placeholder="App title"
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
                        placeholder="Image URL"
                        value={form.img}
                        onChange={(e) => setForm({ ...form, img: e.target.value })}
                        className="border rounded-xl px-3 py-2 w-64"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Percentage"
                        value={form.percentage}
                        onChange={(e) => setForm({ ...form, percentage: e.target.value })}
                        className="border rounded-xl px-3 py-2 w-24"
                    />
                    <input
                        type="text"
                        placeholder="Age"
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        className="border rounded-xl px-3 py-2 w-32"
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
                                setForm({ title: "", company: "", img: "", percentage: "85%", age: "Everyone" });
                            }}
                            className="bg-gray-400 text-white px-4 py-2 rounded-xl"
                        >
                            Cancel
                        </button>
                    )}
                </form>

                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={40}
                    slidesPerView={1}
                    className="rounded-3xl"
                >
                    {appsdata.map((app) => (
                        <SwiperSlide key={app.id}>
                            <div className="flex flex-col md:flex-row items-center shadow-2xl rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-lg">
                                <div className="flex-1 p-10">
                                    <span className="text-xs font-semibold text-blue-500 px-3 py-1 rounded-full">
                                        Update available
                                    </span>

                                    <h2 className="text-2xl md:text-3xl font-bold mt-5 mb-8">
                                        Choose your protection level
                                    </h2>

                                    <div className="flex items-center gap-5">
                                        <img
                                            src={app.img}
                                            alt={app.title}
                                            className="w-16 h-16 rounded-2xl border border-gray-100"
                                        />
                                        <div>
                                            <p className="font-semibold text-lg">{app.title}</p>
                                            <p className="text-sm text-gray-500">
                                                {app.company} • {app.age || "Everyone"}
                                            </p>
                                        </div>

                                        <div className="ml-auto flex items-center gap-2">
                                            <Link
                                                to={`/app/install/${app.id}`}
                                                className="bg-blue-600 hover:bg-blue-700 text-sm text-white px-5 py-2 rounded-xl transition-all duration-200"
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
                                </div>

                                <div className="relative w-full md:w-1/2 p-10 flex justify-center items-center">
                                    <div className="text-center">
                                        <div className="relative">
                                            <div className="w-40 h-72 mx-auto rounded-[2rem] border border-gray-200 flex flex-col items-center justify-center shadow-sm">
                                                <div className="text-green-600 text-5xl font-bold">
                                                    {app.percentage || "85%"}
                                                </div>
                                                <div className="mt-6">
                                                    <div className="relative w-36 h-5 rounded-full overflow-hidden mx-auto">
                                                        <div
                                                            className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-500"
                                                            style={{ width: app.percentage || "85%" }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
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

export default TopApps;
