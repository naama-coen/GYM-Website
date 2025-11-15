import { useLocation, Outlet, useParams, useNavigate } from "react-router-dom"
import { useEffect, useState, useContext } from "react";
import { CurrentUserContext } from '../App'
import Header from "./Header";

export default function LayoutTrainer() {
    const { currentUser } = useContext(CurrentUserContext);
    const navigate = useNavigate();
    const location = useLocation();
    const { userId } = useParams();

    useEffect(() => {
        if (currentUser.role !== "trainer" || parseInt(userId) !== currentUser.id) {
            const correctedPath = location.pathname.replace(`/trainer/${userId}/`, `/trainer/${currentUser.id}`);
            navigate("/unauthorized", { state: { from: correctedPath } });
        }
    }, [userId, currentUser, location, navigate]);

    useEffect(() => {
        if (location.hash) {
            const id = location.hash.replace('#', '');
            setTimeout(() => {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    }, [location]);

    useEffect(() => {
        if (!location.hash) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [location]);

    return (
        <div className="site-wrapper">
            <Header />
            <main>
                <Outlet />
            </main>
        </div>
    )
}