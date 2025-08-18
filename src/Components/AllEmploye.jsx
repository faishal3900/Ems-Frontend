import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPosts } from '../store/PostSlice';
import { useNavigate, useParams } from 'react-router-dom';


const AllEmploye = () => {
    const dispatch = useDispatch();
    const posts = useSelector((state) => state.post.posts);
    const navigate = useNavigate()

    const fetchAllEmploye = async () => {
        try {
            const res = await fetch("https://ems-backend-fcpj.onrender.com/all-employe", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const data = await res.json();

            dispatch(setPosts(data.employes));
        } catch (err) {
            console.error('Failed to fetch posts:', err);
        }
    };

    const handleDelete = async (employeId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this employee?");
        if (!confirmDelete) return;

        try {
            const res = await fetch(`https://ems-backend-fcpj.onrender.com/delete-employe/${employeId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const data = await res.json();
            console.log(data);
            fetchAllEmploye()

        } catch (error) {
            console.error(error);
            toast.error("Error deleting employee!");
        }
    };

    const handleEdit = (employee) => {
        console.log(employee._id);
        navigate("/edit-employe/" + employee._id)
    };

    useEffect(() => {
        fetchAllEmploye();
    }, [dispatch]);

    function backHome() {
        navigate("/")
    }

    return (
        <div className="min-h-screen bg-gradient-to-r from-indigo-200 via-red-200 to-yellow-100 p-4 md:p-6">
            <div className="max-w-7xl mx-auto bg-white/60 backdrop-blur-lg shadow-xl rounded-lg p-4 md:p-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6 md:mb-8">All Employees</h2>

                {/* ✅ Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="min-w-full text-sm border border-gray-300 shadow-md rounded-lg overflow-hidden">
                        <thead className="bg-blue-600 text-white text-left">
                            <tr>
                                <th className="px-4 py-3">Name</th>
                                <th className="px-4 py-3">Position</th>
                                <th className="px-4 py-3">Email</th>
                                <th className="px-4 py-3">Phone</th>
                                <th className="px-4 py-3">Address</th>
                                <th className="px-4 py-3">Salary</th>
                                <th className="px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 text-gray-700">
                            {posts.length > 0 ? (
                                posts.map((emp, index) => (
                                    <tr key={emp._id || index} className="hover:bg-gray-100 transition">
                                        <td className="px-4 py-3">{emp.name}</td>
                                        <td className="px-4 py-3">{emp.position || "-"}</td>
                                        <td className="px-4 py-3">{emp.email}</td>
                                        <td className="px-4 py-3">{emp.phone}</td>
                                        <td className="px-4 py-3">{emp.address}</td>
                                        <td className="px-4 py-3">₹{emp.salary}</td>
                                        <td className="px-4 py-3 text-center flex gap-2 justify-center">
                                            <button
                                                onClick={() => handleEdit(emp)}
                                                className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded text-xs"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(emp._id)}
                                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="text-center text-gray-500 py-4">
                                        No employees found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* ✅ Mobile Card View */}
                <div className="block md:hidden space-y-4">
                    {posts.length > 0 ? (
                        posts.map((emp, index) => (
                            <div
                                key={emp._id || index}
                                className="bg-white rounded-lg shadow p-4 space-y-2 text-sm text-gray-700"
                            >
                                <div><strong>Name:</strong> {emp.name}</div>
                                <div><strong>Position:</strong> {emp.position || "-"}</div>
                                <div><strong>Email:</strong> {emp.email}</div>
                                <div><strong>Phone:</strong> {emp.phone}</div>
                                <div><strong>Address:</strong> {emp.address}</div>
                                <div><strong>Salary:</strong> ₹{emp.salary}</div>
                                <div className="flex gap-2 pt-2">
                                    <button
                                        onClick={() => handleEdit(emp)}
                                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded text-xs"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(emp._id)}
                                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-500">No employees found.</p>
                    )}
                </div>
                <div className='flex mt-5 justify-center col-span-1 md:col-span-2'>
                    <button onClick={backHome} className="w-50  bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition " > Back to Home
                    </button>
                </div>
            </div>
        </div>

    );
};

export default AllEmploye;
