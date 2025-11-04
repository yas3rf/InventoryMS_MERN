import React, { useEffect, useState } from "react";
import API from "../api/axios.js";

function Profile() {
  const [user, setUser] = useState({});
  const me = localStorage.getItem("user");
  const userId = JSON.parse(me).id;

  const fetchUser = async () => {
    try {
      const response = await API.get(`/users/${userId}`);
      setUser(response.data.user);
    } catch (error) {
      console.error(error);
      alert("Failed to Load User Data");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="bg-gray-100 p-2 h-screen">
      <div className="p-4 m-5 bg-gray-300 w-100 h-80 rounded-xl shadow-xl flex flex-col justify-between">
        <h1 className="text-center p-4 rounded text-blue-700 text-xl mb-2">
          My Profile
        </h1>
        <hr className="text-gray-500" />
        <div className="mt-4">
          <p className="text-gray-900 text-xl">
            Name: <span className=" ml-2  uppercase">{user.name}</span>
          </p>
          <p className="mt-4 text-gray-900 text-xl">
            Email: <span className="ml-2 uppercase">{user.email}</span>
          </p>
          <p className="mt-4 text-gray-900 text-xl ">
            Role: <span className=" ml-2 uppercase">{user.role}</span>
          </p>
        </div>
        <button
          className="bg-blue-500 p-2 text-lg rounded-lg cursor-pointer"
          title="Edit Profile"
        >
          Edit
        </button>
      </div>
    </div>
  );
}

export default Profile;
