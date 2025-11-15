import React from "react"
import { Link } from "react-router-dom"
import logoIcon from '../Img/logoIcon.png';
import '../css/MembershipDet.css'
import '../css/General.css'

export default function MembershipDet() {
    return (
        <div id="membershipDet" className="membership-container scroll-anchor">
            <h1>אז מה המסלול המתאים לך ?</h1>
            <div className="membershipTypes-container">
                <Link to="/gymSubscription" state={{ type: "Yearly" }} className="membership-link">
                    <div className="link-content">
                        <img src={logoIcon} alt="logoIcon" />
                        <h3>מנוי שנתי</h3>
                    </div>
                </Link>

                <Link to="/gymSubscription" state={{ type: "Monthly" }} className="membership-link">
                    <div className="link-content">
                        <img src={logoIcon} alt="logoIcon" />
                        <h3>מנוי חודשי</h3>
                    </div>
                </Link>

                <Link to="/gymSubscription" state={{ type: "10-Entry Card" }} className="membership-link">
                    <div className="link-content">
                        <img src={logoIcon} alt="logoIcon" />
                        <h3>כרטיסיה</h3>
                    </div>
                </Link>
            </div>
        </div>
    )
}

