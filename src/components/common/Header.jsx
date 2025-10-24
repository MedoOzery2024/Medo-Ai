import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaImage, FaQuestionCircle, FaFilePdf, FaMicrophone, FaRobot, FaBars, FaTimes } from 'react-icons/fa';
import moment from 'moment';
import momentHijri from 'moment-hijri';
import './Header.css';

const Header = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    
    return `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${ampm}`;
  };

  const getGregorianDate = () => {
    return moment(currentTime).format('dddd، DD MMMM YYYY');
  };

  const getHijriDate = () => {
    momentHijri.locale('ar-sa');
    return momentHijri(currentTime).format('iDD iMMMM iYYYY هـ');
  };

  const navItems = [
    { path: '/', icon: <FaHome />, label: 'الرئيسية' },
    { path: '/image-to-pdf', icon: <FaImage />, label: 'صور إلى PDF' },
    { path: '/question-generator', icon: <FaQuestionCircle />, label: 'توليد الأسئلة' },
    { path: '/pdf-reader', icon: <FaFilePdf />, label: 'قارئ PDF' },
    { path: '/voice-to-text', icon: <FaMicrophone />, label: 'صوت إلى نص' },
    { path: '/ai-assistant', icon: <FaRobot />, label: 'المساعد الذكي' },
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-top">
          <div className="logo-section">
            <Link to="/" className="logo">
              <div className="logo-icon">
                <FaRobot />
              </div>
              <span className="logo-text">Medo.AI</span>
            </Link>
          </div>

          <div className="datetime-section">
            <div className="time">{formatTime(currentTime)}</div>
            <div className="date-container">
              <div className="gregorian-date">{getGregorianDate()}</div>
              <div className="hijri-date">{getHijriDate()}</div>
            </div>
          </div>

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;

