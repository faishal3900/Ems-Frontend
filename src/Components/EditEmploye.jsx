import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';


const EditEmploye = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        position: "",
        email: "",
        phone: "",
        address: "",
        salary: ""
    });

    const fetchAllEmploye = async () => {
        try {
            const res = await fetch("https://ems-backend-4xoh.onrender.com/all-employe");
            const data = await res.json();
            const emp = data.employes.find((e) => e._id === id);

            if (emp) {
                setFormData({
                    name: emp.name,
                    position: emp.position,
                    email: emp.email,
                    phone: emp.phone,
                    address: emp.address,
                    salary: emp.salary
                });
            } else {
                console.warn("Employee not found for id:", id);
            }
        } catch (err) {
            console.error('Failed to fetch employee:', err);
        }
    };

    useEffect(() => {
        fetchAllEmploye();
    }, [id]);

    const editEmploye = async (e) => {
        e.preventDefault();
        const confirmDelete = window.confirm("Are you sure you want to  this employee data change ?");
        if (!confirmDelete) return;

        const { name, position, email, phone, address, salary } = formData;
        if (!name || !position || !email || !phone || !address || !salary) {
            console.log("Please fill all fields!");

            return;
        }
        try {
            const res = await fetch(`https://ems-backend-4xoh.onrender.com/edit-employe/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                console.log(formData);

                console.log("Employee updated successfully!");

                setTimeout(() => navigate("/all-employe"), 1500);
            } else {
                const data = await res.json();
                console.log("Failed to update employee!");

            }
        } catch (err) {
            console.log(err, "Something went wrong!");
        }
    };



    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-red-200 to-yellow-200 p-4">
            <div className="w-full max-w-2xl bg-white/30 backdrop-blur-lg shadow-xl rounded-xl p-8">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Edit Employee</h2>

                <form onSubmit={editEmploye} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { label: "Name", name: "name", type: "text" },
                        { label: "Position", name: "position", type: "text" },
                        { label: "Email", name: "email", type: "email" },
                        { label: "Phone", name: "phone", type: "text" },
                        { label: "Address", name: "address", type: "text" },
                        { label: "Salary", name: "salary", type: "text" },
                    ].map(({ label, name, type }) => (

                        <div key={name} className="col-span-1">
                            <label className="block text-gray-700 font-medium mb-1">{label}</label>
                            <input
                                type={type}
                                name={name}
                                value={formData[name]}
                                onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
                                required
                                className="w-full rounded-md px-4 py-2 bg-white/60 backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            {console.log(formData)
                            }
                        </div>
                    ))}

                    <div className="col-span-1 md:col-span-2">
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
                        >
                            Update Employee
                        </button>
                    </div>

                    <div className="flex justify-center col-span-1 md:col-span-2">
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="w-50 bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition"
                        >
                            Back to Home
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditEmploye;
