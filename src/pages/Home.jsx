import { Link } from 'react-router-dom';
import { FaImage, FaQuestionCircle, FaFilePdf, FaMicrophone, FaRobot, FaArrowLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Home.css';

const Home = () => {
  const features = [
    {
      id: 1,
      title: 'تحويل الصور إلى PDF',
      description: 'حول صورك إلى ملفات PDF احترافية مع إمكانية استخراج النص وتلخيصه',
      icon: <FaImage />,
      path: '/image-to-pdf',
      color: '#4CAF50'
    },
    {
      id: 2,
      title: 'توليد الأسئلة',
      description: 'أنشئ أسئلة تفاعلية من الصور والـPDF باستخدام الذكاء الاصطناعي',
      icon: <FaQuestionCircle />,
      path: '/question-generator',
      color: '#2196F3'
    },
    {
      id: 3,
      title: 'قارئ PDF',
      description: 'اقرأ وحلل ملفات PDF مع استخراج النص وتلخيص المحتوى',
      icon: <FaFilePdf />,
      path: '/pdf-reader',
      color: '#FF5722'
    },
    {
      id: 4,
      title: 'تحويل الصوت إلى نص',
      description: 'سجل صوتك وحوله إلى نص مع إمكانية التصدير لعدة صيغ',
      icon: <FaMicrophone />,
      path: '/voice-to-text',
      color: '#9C27B0'
    },
    {
      id: 5,
      title: 'المساعد الذكي',
      description: 'مساعد ذكي متعدد المهام لحل المسائل وتصحيح الأكواد والمزيد',
      icon: <FaRobot />,
      path: '/ai-assistant',
      color: '#FF9800'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="home-page">
      <motion.section 
        className="hero-section"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <motion.div 
            className="hero-icon"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            <FaRobot />
          </motion.div>
          
          <h1 className="hero-title">
            مرحباً بك في <span className="highlight">Medo.AI</span>
          </h1>
          
          <p className="hero-subtitle">
            منصة ذكاء اصطناعي متكاملة لمعالجة المستندات والصور والصوت
          </p>
          
          <div className="developer-badge">
            <p>تم التطوير بواسطة</p>
            <h3>محمود محمد محمود أبو الفتوح أحمد العزيري</h3>
          </div>
        </div>
      </motion.section>

      <motion.section 
        className="features-section"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="section-title">الخدمات المتاحة</h2>
        
        <div className="features-grid">
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to={feature.path} className="feature-card">
                <div className="feature-icon" style={{ color: feature.color }}>
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-arrow">
                  <FaArrowLeft />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section 
        className="info-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <div className="info-cards">
          <div className="info-card">
            <h3>🚀 سريع وفعال</h3>
            <p>معالجة فورية باستخدام أحدث تقنيات الذكاء الاصطناعي</p>
          </div>
          
          <div className="info-card">
            <h3>🔒 آمن ومحمي</h3>
            <p>جميع بياناتك محمية ومشفرة بأعلى معايير الأمان</p>
          </div>
          
          <div className="info-card">
            <h3>🌍 دعم جميع اللغات</h3>
            <p>يدعم استخراج وتحليل النصوص بجميع اللغات</p>
          </div>
          
          <div className="info-card">
            <h3>💎 مجاني بالكامل</h3>
            <p>جميع الخدمات متاحة مجاناً باستخدام AI مجاني</p>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;

