import React from "react";
import { Outlet } from "react-router-dom";
import '../css/About.css';
import '../css/General.css'

export default function About() {
    return (
        <>
            <div id="about" className="about-container scroll-anchor">
                <p className="branch-description">
                    הסניף שלנו, ממוקם בקניון הדר, קל ונוח להגיע, מציע אווירה חמימה ומשפחתית עם יחס אישי לכל לקוחה.<br />
                    צוות ותיק ומיומן ילווה אתכם בכל שלב בדרך לשיפור הבריאות והכושר.<br />
                    הצטרפו למועדון שבו כל לקוחה היא חלק מהמשפחה!<br />
                    <br />
                </p>
                <div className="membership-info">
                    <p className="membership-item">מנוי שנתי</p>
                    <p className="membership-item">חניה חינם לחברי המועדון</p>
                    <p className="membership-item">צמוד לתחבורה ציבורית</p>
                    <p className="membership-item">מסלול רשתי</p>
                </div>
            </div>
        </>
    );
}
