import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Private = () => {
    const { store, dispatch } = useGlobalReducer();
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!store.token) {
            navigate("/login");
            return;
        }

        const fetchPrivate = async () => {
            try {
                const backendUrl = import.meta.env.VITE_BACKEND_URL;
                const response = await fetch(backendUrl + "/api/private", {
                    headers: { Authorization: "Bearer " + store.token },
                });

                if (response.ok) {
                    const data = await response.json();
                    setUser(data.logged_in_as);
                } else {
                    dispatch({ type: "logout" });
                    navigate("/login");
                }
            } catch (error) {
                console.error("Error:", error);
            }
        };

        fetchPrivate();
    }, []);

    const handleLogout = () => {
        dispatch({ type: "logout" });
        navigate("/login");
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 text-center">
                    <h2 className="mb-4">🔒 Bienvenido a tu vista privada</h2>
                    {user && <p className="lead">Usuario ID: {user}</p>}
                    <button className="btn btn-danger mt-3" onClick={handleLogout}>
                        Cerrar sesión
                    </button>
                </div>
            </div>
        </div>
    );
};
