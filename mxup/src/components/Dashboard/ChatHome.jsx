import React from "react";
import {
  FaSearch,
  FaPlus,
  FaUserCircle,
  FaPaperPlane,
  FaCog,
  FaBell,
  FaSignOutAlt,
} from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

export const ChatHome = () => {
  //Search functionality
  const [querry, setQuerry] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Sidebar */}
      <aside className="w-20 bg-black flex flex-col items-center py-6">
        <h1 className="text-3xl font-bold text-white mb-10">M</h1>
        <nav className="flex flex-col items-center space-y-8">
          <FaCog className="text-xl text-purple-600 hover:text-purple-400 cursor-pointer" />
          <FaBell className="text-xl text-purple-600 hover:text-purple-400 cursor-pointer" />
          <FaSignOutAlt className="text-xl text-purple-600 hover:text-purple-400 cursor-pointer" />
        </nav>
      </aside>

      {/* Chat list */}
      <aside className="w-72 border-r border-gray-200 bg-white flex flex-col">
        {/* Search */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full w-full">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>
          <FaSearch className="text-purple-600 cursor-pointer hover:text-purple-400 ml-2" />
          <FaPlus className="ml-4 text-purple-600 cursor-pointer hover:text-purple-400" />
        </div>

        {/* Chats list */}
        <div className="flex-1 overflow-y-auto">
          <ul>
            <li className="flex items-center px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-100">
              <FaUserCircle className="text-2xl text-gray-400 mr-3" />
              <div>
                <h4 className="font-medium">John Doe</h4>
                <p className="text-xs text-gray-400">Last message...</p>
              </div>
            </li>
            {/* Add more list items here */}
          </ul>
        </div>
      </aside>

      {/* Main chat area */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center space-x-4">
            <FaUserCircle className="text-4xl text-gray-500" />
            <div>
              <h2 className="font-semibold text-gray-800">Chat Name</h2>
              <p className="text-sm text-green-500">Active Now</p>
            </div>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
          {/* Chat bubbles will go here */}
        </div>

        {/* Input */}
        <footer className="p-4 border-t border-gray-200 flex items-center bg-white">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 bg-gray-100 px-4 py-2 rounded-full outline-none border border-gray-200 focus:border-purple-500 transition"
          />
          <button className="ml-3 bg-purple-600 text-white p-3 rounded-full hover:bg-purple-500 transition">
            <FaPaperPlane />
          </button>
        </footer>
      </main>
    </div>
  );
};

export default ChatHome;
