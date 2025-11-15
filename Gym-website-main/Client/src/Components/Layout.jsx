import { useLocation,Outlet } from "react-router-dom"
import { useEffect, useState } from "react";
import Header from "./Header"
import Footer from "./Footer"

export default function Layout() {
    const location = useLocation();
    const [subscriptionMessage, setSubscriptionMessage] = useState('');

    useEffect(() => {
        if (location.state?.subscriptionMessage) {
            setSubscriptionMessage(location.state.subscriptionMessage);
        }
    }, [location.state]);

    return (
        <div className="site-wrapper">
            <Header />
            <main>
                <Outlet context={{ subscriptionMessage }} />
            </main>
            <Footer />
        </div>
    )
}