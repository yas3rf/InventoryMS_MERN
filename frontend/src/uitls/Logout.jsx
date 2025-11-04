import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

function Logout() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const hasLoggedOut = useRef(false); // prevent double-run

  useEffect(() => {
    if (hasLoggedOut.current) return; // stop repeated prompt

    hasLoggedOut.current = true;

    const confirmed = window.confirm("Are you sure you want to log out?");
    if (confirmed) {
      logout();
      navigate("/login");
    } else {
      navigate(-1);
    }
  }, [logout, navigate]);

  return null;
}

export default Logout;
