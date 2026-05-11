import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    LayoutDashboard,
    Package,
    LogOut,
    Search,
    Filter,
    Plus,
    Trash2,
    Pencil,
} from "lucide-react";

export default function Dashboard() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(100000);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [form, setForm] = useState({
        productName: "",
        productPrice: "",
    });

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    const API = axios.create({
        baseURL: "http://localhost:5000",
    });

    API.interceptors.request.use((req) => {
        const token = localStorage.getItem("token");

        if (token) {
            req.headers.authorization = `Bearer ${token}`;
        }

        return req;
    });

    // ==========================
    // GET PRODUCTS
    // ==========================

    const getProducts = async () => {
        try {
            setLoading(true);

            const res = await API.get(
                `/product/viewProduct?page=${page}&limit=5&min=${min}&max=${max}&search=${search}`,
            );

            setProducts(res.data.data);
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getProducts();
    }, [page, search, min, max]);

    // ==========================
    // ADD PRODUCT
    // ==========================

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const addProduct = async (e) => {
        e.preventDefault();

        try {
            await API.post("/product/createProduct", form);

            alert("Product Added Successfully");

            setForm({
                productName: "",
                productPrice: "",
            });

            getProducts();
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Error");
        }
    };

    // ==========================
    // DELETE PRODUCT
    // ==========================

    const deleteProduct = async (id) => {
        try {
            await API.delete(`/product/deleteProduct/${id}`);

            alert("Product Deleted");

            getProducts();
        } catch (error) {
            console.log(error);
        }
    };

    // ==========================
    // LOGOUT
    // ==========================

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "/";
    };

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* SIDEBAR */}

            <div className="w-[260px] bg-black text-white p-5 flex flex-col justify-between">
                <div>
                    <h1 className="text-3xl font-bold mb-10">Admin Panel</h1>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 bg-gray-800 p-3 rounded-xl cursor-pointer">
                            <LayoutDashboard size={20} />
                            <span>Dashboard</span>
                        </div>

                        <div className="flex items-center gap-3 hover:bg-gray-800 p-3 rounded-xl cursor-pointer transition">
                            <Package size={20} />
                            <span>Products</span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={logout}
                    className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 transition p-3 rounded-xl"
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </div>

            {/* MAIN */}

            <div className="flex-1 p-8 overflow-auto">
                {/* TOP BAR */}

                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">Dashboard</h1>
                        <p className="text-gray-500 mt-1">Welcome back, {user?.name}</p>
                    </div>

                    <div className="bg-white shadow px-5 py-3 rounded-2xl">
                        <p className="font-semibold">Role : {user?.role}</p>
                    </div>
                </div>

                {/* STATS */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <h2 className="text-gray-500">Total Products</h2>
                        <h1 className="text-4xl font-bold mt-3">{products.length}</h1>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h2 className="text-gray-500">Minimum Price</h2>
                        <h1 className="text-4xl font-bold mt-3">₹{min}</h1>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h2 className="text-gray-500">Maximum Price</h2>
                        <h1 className="text-4xl font-bold mt-3">₹{max}</h1>
                    </div>
                </div>

                {/* FILTERS */}

                <div className="bg-white shadow rounded-2xl p-5 mb-8">
                    <div className="flex flex-col lg:flex-row gap-4 items-center">
                        <div className="flex items-center border rounded-xl px-4 py-3 flex-1 w-full">
                            <Search size={18} className="text-gray-500" />

                            <input
                                type="text"
                                placeholder="Search Product"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="outline-none w-full ml-3"
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <Filter size={20} />

                            <input
                                type="number"
                                placeholder="Min"
                                value={min}
                                onChange={(e) => setMin(e.target.value)}
                                className="border px-4 py-2 rounded-xl w-[120px]"
                            />

                            <input
                                type="number"
                                placeholder="Max"
                                value={max}
                                onChange={(e) => setMax(e.target.value)}
                                className="border px-4 py-2 rounded-xl w-[120px]"
                            />

                            <button
                                onClick={getProducts}
                                className="bg-black text-white px-5 py-2 rounded-xl"
                            >
                                Apply
                            </button>
                        </div>
                    </div>
                </div>

                {/* ADD PRODUCT */}

                {(user?.role === "admin" || user?.role === "subadmin") && (
                    <div className="bg-white shadow rounded-2xl p-6 mb-8">
                        <div className="flex items-center gap-2 mb-5">
                            <Plus />
                            <h2 className="text-2xl font-bold">Add Product</h2>
                        </div>

                        <form
                            onSubmit={addProduct}
                            className="grid grid-cols-1 md:grid-cols-3 gap-4"
                        >
                            <input
                                type="text"
                                name="productName"
                                placeholder="Product Name"
                                value={form.productName}
                                onChange={handleChange}
                                className="border px-4 py-3 rounded-xl"
                            />

                            <input
                                type="number"
                                name="productPrice"
                                placeholder="Product Price"
                                value={form.productPrice}
                                onChange={handleChange}
                                className="border px-4 py-3 rounded-xl"
                            />

                            <button
                                type="submit"
                                className="bg-black text-white rounded-xl px-4 py-3"
                            >
                                Add Product
                            </button>
                        </form>
                    </div>
                )}

                {/* PRODUCT TABLE */}

                <div className="bg-white rounded-2xl shadow overflow-hidden">
                    <div className="p-5 border-b">
                        <h2 className="text-2xl font-bold">Products</h2>
                    </div>

                    {loading ? (
                        <div className="p-10 text-center">Loading...</div>
                    ) : (
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="text-left p-4">#</th>
                                    <th className="text-left p-4">Product Name</th>
                                    <th className="text-left p-4">Price</th>
                                    <th className="text-left p-4">Created By</th>
                                    <th className="text-left p-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map((item, index) => (
                                    <tr key={item._id} className="border-t hover:bg-gray-50">
                                        <td className="p-4">{index + 1}</td>

                                        <td className="p-4 font-semibold">{item.productName}</td>

                                        <td className="p-4">₹{item.productPrice}</td>

                                        <td className="p-4">{item.createdBy?.name}</td>

                                        <td className="p-4 flex gap-3">
                                            <button className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600">
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                onClick={() => deleteProduct(item._id)}
                                                className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* PAGINATION */}

                <div className="flex justify-center gap-3 mt-8">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                        className="px-5 py-2 bg-black text-white rounded-xl disabled:opacity-40"
                    >
                        Prev
                    </button>

                    <div className="px-5 py-2 bg-white rounded-xl shadow">
                        Page {page} of {totalPages}
                    </div>

                    <button
                        disabled={page >= totalPages}
                        onClick={() => setPage(page + 1)}
                        className="px-5 py-2 bg-black text-white rounded-xl disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
