import { FaHeart, FaCode } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="developer-info">
          <FaCode className="footer-icon" />
          <p className="developer-name">
            تم التطوير بواسطة: <span className="highlight">محمود محمد محمود أبو الفتوح أحمد العزيري</span>
          </p>
        </div>
        
        <div className="footer-divider"></div>
        
        <div className="copyright">
          <p>
            <FaHeart className="heart-icon" />
            {' '}صُنع بكل حب وإتقان {currentYear} © Medo.AI
          </p>
        </div>
        
        <div className="footer-note">
          <p>منصة ذكاء اصطناعي متكاملة - جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

