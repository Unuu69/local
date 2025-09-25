"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Home, Users, FileText, CheckSquare, Receipt, Settings, LogOut } from "lucide-react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Page() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState<User[]>([]);
  const [activeTab, setActiveTab] = useState<
    "home" | "users" | "request" | "approval" | "expense" | "settings" | "logout"
  >("home");

  const API = "http://127.0.0.1:8000/users/";

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get<User[]>(API, { timeout: 8000 });
      setUsers(res.data || []);
      setFiltered(res.data || []);
    } catch (err: any) {
      console.error(err);
      setError(
        "Өгөгдөл татахад алдаа гарлаа. FastAPI ажиллаж байна уу, CORS зөв үү шалгана уу."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "users") {
      fetchUsers();
    }
  }, [activeTab]);

  useEffect(() => {
    if (!query) return setFiltered(users);
    const q = query.toLowerCase();
    setFiltered(
      users.filter(
        (u) =>
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      )
    );
  }, [query, users]);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="bg-white text-gray-800 p-6 rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Миний хөрөнгө</h1>
            <p>Энд таны хөрөнгөний мэдээлэл харагдана...</p>
          </div>
        );
      case "users":
        return (
          <div>
            {/* Header */}
            <div className="flex justify-between items-center text-gray-800 mb-4 bg-white p-4 rounded shadow">
              <h1 className="text-2xl font-bold">FastAPI-с ирсэн Users</h1>
              <div className="space-x-2">
                <button
                  onClick={fetchUsers}
                  className="px-4 py-2 bg-blue-800 text-white rounded hover:bg-blue-700"
                >
                  Refresh
                </button>
                <button
                  onClick={() => {
                    setUsers([]);
                    setFiltered([]);
                  }}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-600"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Search bar */}
            <div className="mb-4">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Хайх: Нэр эсвэл email"
                className="w-80 px-4 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-400"
              />
            </div>

            {/* States */}
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-600">{error}</p>}

            {/* Table */}
            {!loading && !error && (
              <>
                {filtered.length === 0 ? (
                  <div className="bg-white rounded shadow p-6">
                    <p>Өгөгдөл алга байна.</p>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-lg shadow">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-slate-800 text-white">
                        <tr>
                          <th className="px-4 py-2 border border-slate-700">ID</th>
                          <th className="px-4 py-2 border border-slate-700">Нэр</th>
                          <th className="px-4 py-2 border border-slate-700">Email</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((user, idx) => (
                          <tr
                            key={user.id}
                            className={`${
                              idx % 2 === 0 ? "bg-white" : "bg-gray-100"
                            } hover:bg-blue-100 transition`}
                          >
                            <td className="px-4 py-2 border border-slate-300 text-gray-800">
                              {user.id}
                            </td>
                            <td className="px-4 py-2 border border-slate-300 text-gray-800">
                              {user.name}
                            </td>
                            <td className="px-4 py-2 border border-slate-300 text-gray-800">
                              {user.email}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </div>
        );
      case "request":
        return (
          <div className="bg-white text-gray-800 p-6 rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Шаардах хуудас</h1>
            <p>Энд шаардах хуудасны мэдээлэл харагдана...</p>
          </div>
        );
      case "approval":
        return (
          <div className="bg-white text-gray-800 p-6 rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Зөвшөөрлийн хуудас</h1>
            <p>Энд зөвшөөрлийн мэдээлэл харагдана...</p>
          </div>
        );
      case "expense":
        return (
          <div className="bg-white text-gray-800 p-6 rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Зарлагын баримт</h1>
            <p>Энд зарлагын баримтын мэдээлэл харагдана...</p>
          </div>
        );
      case "settings":
        return (
          <div className="bg-white text-gray-800 p-6 rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Тохиргоо</h1>
            <p>Энд тохиргооны мэдээлэл харагдана...</p>
          </div>
        );
      case "logout":
        return (
          <div className="bg-white text-gray-800 p-6 rounded shadow">
            <h1 className="text-2xl font-bold mb-4 text-red-500">Гарах</h1>
            <p>Системээс гарах үйлдэл хийгдэнэ...</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen font-sans bg-cyan-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white text-black p-5 flex flex-col border border-gray-300 rounded shadow-md">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <img src="/logo.svg" alt="logo" className="w-50 h-20" />
        </div>

        {/* Navigation */}
        <nav className="space-y-3 flex-1">
          <button
            className={`flex items-center w-full text-left px-2 py-2 rounded gap-2 ${
              activeTab === "home" ? "bg-slate-300" : "hover:bg-slate-400"
            }`}
            onClick={() => setActiveTab("home")}
          >
            <Home size={18} /> Миний хөрөнгө
          </button>
          <button
            className={`flex items-center w-full text-left px-2 py-2 rounded gap-2 ${
              activeTab === "users" ? "bg-slate-300" : "hover:bg-slate-400"
            }`}
            onClick={() => setActiveTab("users")}
          >
            <Users size={18} /> Ажилчид
          </button>
          <button
            className={`flex items-center w-full text-left px-2 py-2 rounded gap-2 ${
              activeTab === "request" ? "bg-slate-300" : "hover:bg-slate-400"
            }`}
            onClick={() => setActiveTab("request")}
          >
            <FileText size={18} /> Шаардах хуудас
          </button>
          <button
            className={`flex items-center w-full text-left px-2 py-2 rounded gap-2 ${
              activeTab === "approval" ? "bg-slate-300" : "hover:bg-slate-400"
            }`}
            onClick={() => setActiveTab("approval")}
          >
            <CheckSquare size={18} /> Зөвшөөрлийн хуудас
          </button>
          <button
            className={`flex items-center w-full text-left px-2 py-2 rounded gap-2 ${
              activeTab === "expense" ? "bg-slate-300" : "hover:bg-slate-400"
            }`}
            onClick={() => setActiveTab("expense")}
          >
            <Receipt size={18} /> Зарлагын баримт
          </button>
          <button
            className={`flex items-center w-full text-left px-2 py-2 rounded gap-2 ${
              activeTab === "settings" ? "bg-slate-300" : "hover:bg-slate-400"
            }`}
            onClick={() => setActiveTab("settings")}
          >
            <Settings size={18} /> Тохиргоо
          </button>
        </nav>

        {/* Logout */}
        <button
          className={`flex items-center w-full text-left px-2 py-2 rounded gap-2 text-red-400 hover:text-red-300 mt-auto ${
            activeTab === "logout" ? "bg-slate-300" : "hover:bg-slate-400"
          }`}
          onClick={() => setActiveTab("logout")}
        >
          <LogOut size={18} /> Гарах
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">{renderContent()}</main>
    </div>
  );
}
