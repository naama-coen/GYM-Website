import { NavLink } from "react-router-dom";
import '../css/Footer.css'
import logo from '../Img/logo.png';
import facebook from '../Img/facebook.png';
import instagram from '../Img/instagram.png';
import youtube from '../Img/youtube.png';
import whatsapp from '../Img/whatsapp.png';
import gmail from '../Img/gmail.png';
import phone from '../Img/phone-hanger.png';
import location from '../Img/google-maps.png';

export default function Footer() {
  const phoneNumber = "0587851455";
  const gmailAddress = "rk2042005@gmail.com";
  const address = "קניון הדר, תלפיות, ירושלים, ישראל "
  return (
    <div className="footer">
      <div className="footer-logo">
        <img src={logo} alt="Logo" />
        <p className="footer-description common-text"> החדר כושר שלך,<br /> מקום שנותן לך כושר, אנרגיה ובריאות כבר מאז 2018,<br /> עם צוות מקצועי ואווירה נעימה שתומכת בך בכל צעד.</p>
        <div className="footer-social-icons">
          <img src={instagram} alt="instagram" />
          <img src={facebook} alt="facebook" />
          <img src={youtube} alt="youtube" />
        </div>
      </div>
      <div className="footer-nav common-text">
        <h2>עמודים</h2>
        <nav>
          <NavLink to="/" className="footer-nav-link">ראשי</NavLink>
          <NavLink to="/homePage#about" className="footer-nav-link">אודות</NavLink>
          <NavLink to="/homePage#courses" className="footer-nav-link">שיעורי הסטודיו</NavLink>
          <NavLink to="/homePage#membershipDet" className="footer-nav-link">רכישת מנוי</NavLink>
        </nav>
      </div>
      <div className="footer-contact common-text">
        <h2>צור קשר</h2>
        <div className="footer-contact-info">
          <img src={phone} alt="phone" />
          <p>02-6234181</p>
        </div>
        <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noopener noreferrer">
          <div className="footer-contact-info">
            <img src={whatsapp} alt="whatsapp" />
            <p>{phoneNumber}</p>
          </div>
        </a>
        <a href={`mailto:${gmailAddress}`} target="_blank" rel="noopener noreferrer">
          <div className="footer-contact-info">
            <img src={gmail} alt="gmail" />
            <p>{gmailAddress}</p>
          </div>
        </a>
        <a href={`https://www.google.com/maps/search/?q=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer">
          <div className="footer-contact-info">
            <img src={location} alt="location" />
            <p>{address}</p>
          </div>
        </a>
      </div>
    </div>
  );
}
