import { useLocation, Outlet, useParams, useNavigate } from "react-router-dom"
import { useEffect, useState, useContext } from "react";
import { CurrentUserContext } from '../App'
import Header from "./Header";

export default function LayoutManagment() {
    const { currentUser } = useContext(CurrentUserContext);
    const navigate = useNavigate();
    const location = useLocation();
    const { userId } = useParams();

    useEffect(() => {
        if (currentUser.role !== "admin" || parseInt(userId) !== currentUser.id) {
            const correctedPath = location.pathname.replace(`/admin/${userId}/`, `/admin/${currentUser.id}`);
            navigate("/unauthorized", { state: { from: correctedPath } });
        }
    }, [userId, currentUser, location, navigate]);

    return (
        <div className="site-wrapper">
            <Header />
            <main>
                <Outlet />
            </main>
        </div>
    )
}