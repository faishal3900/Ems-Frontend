// src/App.jsx

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPosts, setSelectedPost } from '../store/PostSlice';
import { useNavigate } from 'react-router-dom';

const AddEmploye = () => {
    const dispatch = useDispatch();
    const posts = useSelector((state) => state.post.posts);
    const selectedPost = useSelector((state) => state.post.selectedPost);


    const [name, setName] = useState("")
    const [position, setPosition] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [address, setAddress] = useState("")
    const [salary, setSalary] = useState("")
    const navigate = useNavigate()
    const fetchAddEmploye = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("https://ems-backend-4xoh.onrender.com//add-employe", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, position, email, phone, address, salary })
            });

            const data = await res.json();
            console.log("Fetched data:", data);

            // If backend returns updated post list
            dispatch(setPosts(data));

            // Reset form
            setName("");
            setPosition("");
            setEmail("");
            setPhone("");
            setAddress("");
            setSalary("");
            navigate("/all-employe")

        } catch (err) {
            console.error('Failed to fetch posts:', err);
        }
    };

    function backHome() {
        navigate("/")
    }

    console.log(name);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-red-200 to-yellow-200 p-4">
            <div className="w-full max-w-2xl bg-white/30 backdrop-blur-lg shadow-xl rounded-xl p-8">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
                    Add Employee Form
                </h2>
                <form onSubmit={fetchAddEmploye} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="col-span-1">
                        <label className="block text-gray-700 font-medium mb-1">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="w-full rounded-md px-4 py-2 bg-white/60 backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Position */}
                    <div className="col-span-1">
                        <label className="block text-gray-700 font-medium mb-1">Position</label>
                        <input
                            type="text"
                            name="position"
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                            required
                            className="w-full rounded-md px-4 py-2 bg-white/60 backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Email */}
                    <div className="col-span-1">
                        <label className="block text-gray-700 font-medium mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full rounded-md px-4 py-2 bg-white/60 backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Phone */}
                    <div className="col-span-1">
                        <label className="block text-gray-700 font-medium mb-1">Phone</label>
                        <input
                            type="tel"
                            name="phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            className="w-full rounded-md px-4 py-2 bg-white/60 backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Address (Full width) */}
                    <div className="col-span-1 md:col-span-2">
                        <label className="block text-gray-700 font-medium mb-1">Address</label>
                        <textarea
                            name="address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            required
                            className="w-full rounded-md px-4 py-2 bg-white/60 backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows="3"
                        ></textarea>
                    </div>

                    {/* Salary */}
                    <div className="col-span-1 md:col-span-2">
                        <label className="block text-gray-700 font-medium mb-1">Salary</label>
                        <input
                            type="number"
                            name="salary"
                            value={salary}
                            onChange={(e) => setSalary(e.target.value)}
                            required
                            className="w-full rounded-md px-4 py-2 bg-white/60 backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="col-span-1 md:col-span-2 ">
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
                        >
                            Add
                        </button>
                    </div>
                    <div className='flex justify-center col-span-1 md:col-span-2'>
                        <button onClick={backHome} className="w-50  bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition " > Back to Home
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddEmploye;
