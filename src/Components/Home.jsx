import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    const addEmp = () => navigate("/add-employe");
    const allEmp = () => navigate("/all-employe");

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-300 via-purple-200 to-pink-200 p-4">
            <div className="bg-white/60 backdrop-blur-md p-8 rounded-lg shadow-xl text-center w-full max-w-md">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Employee Management</h1>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={addEmp}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded transition"
                    >
                        Add Employee
                    </button>
                    <button
                        onClick={allEmp}
                        className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded transition"
                    >
                        All Employees
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;
