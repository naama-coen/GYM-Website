import { useLocation, Outlet, useParams, useNavigate } from "react-router-dom"
import { useEffect, useState, useContext } from "react";
import { CurrentUserContext } from '../App'
import Footer from "./Footer";
import Header from "./Header";

export default function LayoutActive() {
    const { currentUser } = useContext(CurrentUserContext);
    const navigate = useNavigate();

    const location = useLocation();
    const [subscriptionMessage, setSubscriptionMessage] = useState('');
    const { userId } = useParams();

    useEffect(() => {
        if (currentUser && userId && parseInt(userId) !== currentUser.id) {
            const correctedPath = location.pathname.replace(`/user/${userId}/`, `/user/${currentUser.id}`);
            navigate("/unauthorized", { state: { from: correctedPath } });
        }
    }, [userId, currentUser, location, navigate]);

    return (
        <div className="page-wrapper">
           <Header/>
            <main className="main-content">
                <Outlet context={{ subscriptionMessage }} />
            </main>
           <Footer/>
        </div>
    )
}