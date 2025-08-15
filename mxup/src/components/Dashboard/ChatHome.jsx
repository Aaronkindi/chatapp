import React from "react";
import {
  FaSearch,
  FaPlus,
  FaUserCircle,
  FaPaperPlane,
  FaCog,
  FaBell,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const SidebarIcon = ({ icon, label, onClick }) => (
  <div className="relative group">
    <button onClick={onClick}>
      <div className="text-xl text-purple-600 hover:text-purple-400 cursor-pointer">
        {icon}
      </div>
    </button>
    <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-purple-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
      {label}
    </span>
  </div>
);

const FriendList = ({
  users,
  label,
  onClickType,
  setSelectedType,
  setSelectedUser,
}) => (
  <ul>
    {users.map((user) => (
      <li
        key={user._id}
        onClick={() => {
          setSelectedUser(user);
          setSelectedType(onClickType);
        }}
        className="flex items-center px-4 py-3 hover:bg-gray-100 cursor-pointer border-b"
      >
        <FaUserCircle className="text-2xl text-gray-400 mr-3" />
        <div>
          <h4 className="font-medium">{user.username}</h4>
          <p className="text-xs text-gray-500">{user.email}</p>
          {label && <p className="text-xs text-purple-500">{label}</p>}
        </div>
      </li>
    ))}
  </ul>
);

export const ChatHome = () => {
  //Search functionality
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [isPopupOpen, setisPopupOpen] = useState(false);

  const togglePopup = () => setisPopupOpen(!isPopupOpen);

  //logOut functionality
  const Navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    Navigate("/login"); // Redirect to login page after logout
  };

  // Function to fetch users based on the search query
  const fetchUsers = async () => {
    if (!query) {
      setResults([]);
      const errorMessage = "Please enter a search query";
      setError(errorMessage);
      return;
    }

    const token = localStorage.getItem("token");
    try {
      const res = await axios.get(
        `http://localhost:5000/api/chat/users?q=${query}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setResults(Array.isArray(res.data) ? res.data : []);
      setError("");
      console.log("Search results:", res.data);
    } catch (err) {
      setResults([]);
      setError(err.response?.data?.message || "Error searching users");
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchUsers();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  //logic to send the friend request
  const handleSendRequest = async (targetUserId) => {
    const token = localStorage.getItem("token"); // Get the token from local storage
    try {
      const res = await axios.post(
        `http://localhost:5000/api/chat/send-request`, //send request endpoint
        { targetUserId },
        {
          headers: {
            Authorization: `Bearer ${token}`, // Include the token in the request headers for authentication
          },
        }
      );

      console.log("Friend request sent:", res.data);
      alert("Friend request sent successfully");
      setisPopupOpen(false); // Close the popup after sending the request
      setQuery(""); // Clear the search query
      setResults([]); // Clear the search results

      window.location.reload(); // Reload the page to update the friend requests
    } catch (error) {
      console.error("Error sending friend request:", error);
      setError("Failed to send friend request");
    }
  };
  //logic to accept friend request
  const handleAccept = async (targetUserId) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `http://localhost:5000/api/chat/accept-request`, // Endpoint to accept friend request
        { targetUserId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Friend request accepted successfully");
      console.log("Friend request accepted:", res.data);
      setSelectedUser(""); // Clear the selected user after accepting
      setSelectedType(""); // Clear the selected type after accepting
      setIncomingRequests((prev) =>
        prev.filter((user) => user._id !== targetUserId)
      ); // Remove the accepted user from incoming requests
      //reload the page to update the friend requests
      window.location.reload();
    } catch (error) {
      console.error("Error accepting friend request:", error);
      setError("Failed to accept friend request");
    }
  };

  //logic to refuse friend request
  const handleRefuse = async (targetUserId) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `http://localhost:5000/api/chat/reject-request`, // Endpoint to refuse friend request
        { targetUserId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Friend request refused successfully");
      console.log("Friend request refused:", res.data);
      setSelectedUser(""); // Clear the selected user after refusing
      setSelectedType(""); // Clear the selected type after refusing
      setIncomingRequests((prev) =>
        prev.filter((user) => user._id !== targetUserId)
      ); // Remove the refused user from incoming requests
      //reload the page to update the friend requests
      window.location.reload();
    } catch (error) {
      console.error("Error refusing friend request:", error);
      setError("Failed to refuse friend request");
    }
  };

  // fetch and display friend requests
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  useEffect(() => {
    const token = localStorage.getItem("token");
    const fetchRequests = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/chat/friend-requests`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setIncomingRequests(res.data.incoming || []);
        setOutgoingRequests(res.data.outgoing || []);
      } catch (error) {
        console.error("error fetching requests:", error);
      }
    };
    fetchRequests();
  }, []);
  //fetch and display friends
  const [friends, setFriends] = useState([]);
  useEffect(() => {
    const token = localStorage.getItem("token");
    const fetchFriends = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/chat/friends`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setFriends(res.data.friends || []);
        console.log("Friends fetched:", res.data.friends);
      } catch (error) {
        console.error("Error fetching friends:", error);
      }
    };
    fetchFriends();
  }, []);

  // Render the chat home component and accept/reject friend requests
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedType, setSelectedType] = useState("");

  return (
    <div className="flex h-screen bg-gray-100 text-gray-800 font-sans">
      {/* Sidebar */}
      <aside className="w-20 bg-black flex flex-col items-center py-6 space-y-8">
        <h1 className="text-3xl font-bold text-white mb-4">M</h1>
        <nav className="flex flex-col items-center space-y-6">
          <SidebarIcon icon={<FaCog />} label="Settings" />
          <SidebarIcon icon={<FaBell />} label="Notifications" />
          <SidebarIcon
            icon={<FaSignOutAlt />}
            label="Logout"
            onClick={handleLogout}
          />
          <SidebarIcon
            icon={<FaPlus />}
            label="New Friends"
            onClick={togglePopup}
          />
        </nav>
      </aside>

      {/* Friend Request Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="relative bg-white p-6 rounded-lg w-96 shadow-xl">
            <button
              onClick={togglePopup}
              className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
            >
              <FaTimes className="text-2xl" />
            </button>
            <div className="flex items-center border border-gray-300 rounded-full overflow-hidden mt-3">
              <input
                name="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search users..."
                className="flex-1 px-4 py-2 outline-none"
              />
              <button
                onClick={fetchUsers}
                className="px-4 py-2 text-purple-600 hover:text-purple-800"
              >
                <FaSearch />
              </button>
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            <ul className="mt-4 max-h-40 overflow-y-auto divide-y">
              {results.length === 0 && !error && (
                <p className="text-gray-500 text-sm text-center">
                  No users found
                </p>
              )}
              {results.map((user) => (
                <li
                  key={user._id}
                  className="flex justify-between items-center px-3 py-2 hover:bg-gray-100"
                >
                  <span>
                    {user.username || user.name} ({user.email})
                  </span>
                  <button
                    onClick={() => handleSendRequest(user._id)}
                    className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs hover:bg-purple-500"
                  >
                    Add
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Chat Sidebar */}
      <aside className="w-72 border-r border-gray-200 bg-white flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Friends */}
          <FriendList
            users={friends}
            label=""
            onClickType="friend"
            setSelectedType={setSelectedType}
            setSelectedUser={setSelectedUser}
          />
          {/* Incoming Requests */}
          <FriendList
            users={incomingRequests}
            label="New Friend"
            onClickType="request"
            setSelectedType={setSelectedType}
            setSelectedUser={setSelectedUser}
          />
          {/* Outgoing Requests */}
          <FriendList
            users={outgoingRequests}
            label="Pending Request"
            onClickType="outgoing"
            setSelectedType={setSelectedType}
            setSelectedUser={setSelectedUser}
          />
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex h-full flex-col">
        <header className="flex items-center justify-between p-4 border-b bg-white">
          <div className="flex items-center space-x-4">
            <FaUserCircle className="text-4xl text-gray-500" />
            <div>
              <h2 className="font-semibold text-gray-800">
                {selectedUser?.email || "No user selected"}
              </h2>
              {selectedUser && (
                <p className="text-sm text-green-500">Active Now</p>
              )}
            </div>
          </div>
        </header>

        {/* Main content */}
        {/* Main chat container (must be h-full or h-screen) */}
        <div className="flex flex-col h-full bg-gray-50">
          {/* Message Area */}
          <div className="flex-1 p-6 overflow-y-auto">
            {!selectedUser ? (
              <p className="text-gray-500">Select a user to start chatting.</p>
            ) : selectedType === "request" ? (
              <div>
                <p>{selectedUser?.name} wants to be your friend!</p>
                <div className="mt-4 space-x-2">
                  <button
                    onClick={() => handleAccept(selectedUser._id)}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleRefuse(selectedUser._id)}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Refuse
                  </button>
                </div>
              </div>
            ) : selectedType === "outgoing" ? (
              <p className="text-gray-500">
                You have sent a friend request to {selectedUser?.email}.
              </p>
            ) : (
              <div>
                <p>Chat with {selectedUser?.email}</p>
                {/* Here you can show messages */}
              </div>
            )}
          </div>

          {/* Input Box (Only show if it's a friend) */}
          {selectedUser && selectedType === "friend" && (
            <div className="p-4 border-t bg-white flex items-center space-x-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="px-4 py-2 border border-purple-500 rounded-2xl w-full"
              />
              <button className="px-4 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600">
                <FaPaperPlane />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ChatHome;
