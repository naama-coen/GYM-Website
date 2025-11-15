import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
//import './css/Page404.css';

export default function Page404() {
    const navigate = useNavigate();
    const location = useLocation();

    const prevPath = location.state?.from || "/";

    return (
        <>
        <Helmet>
                <title>404 | FitLine</title>
            </Helmet>
            <div className="page404-container">
                <div className="page404-content">
                    <h1 className="page404-title">404 - Page Not Found</h1>
                    <p className="page404-description">
                        Oops! The page you're looking for doesn't exist.
                    </p>
                    {/* <img
                    src={Img404}
                    alt="404 error illustration"
                    className="page404-image"
                /> */}
                    <button
                        className="page404-button"
                        onClick={() => navigate(prevPath)}
                    >
                        Go Back
                    </button>
                </div>
            </div>
        </>
    );
}
