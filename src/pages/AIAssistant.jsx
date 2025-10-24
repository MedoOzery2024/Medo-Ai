import { useState } from 'react';
import { FaRobot, FaImage, FaCode, FaCalculator, FaQuestionCircle, FaPaperPlane } from 'react-icons/fa';
import Tesseract from 'tesseract.js';
import { generateContent } from '../config/gemini';
import './AIAssistant.css';

const AIAssistant = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [code, setCode] = useState('');
  const [mathProblem, setMathProblem] = useState('');
  const [loading, setLoading] = useState(false);
  const [questionDifficulty, setQuestionDifficulty] = useState('medium');
  const [questionTopic, setQuestionTopic] = useState('');

  const tabs = [
    { id: 'chat', label: 'محادثة مباشرة', icon: <FaRobot /> },
    { id: 'image', label: 'تحليل الصور', icon: <FaImage /> },
    { id: 'code', label: 'تصحيح الأكواد', icon: <FaCode /> },
    { id: 'math', label: 'حل المسائل', icon: <FaCalculator /> },
    { id: 'questions', label: 'إنشاء أسئلة', icon: <FaQuestionCircle /> },
  ];

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = { role: 'user', content: inputMessage };
    setMessages([...messages, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await generateContent(inputMessage);
      const aiMessage = { role: 'ai', content: response };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = { role: 'ai', content: 'عذراً، حدث خطأ أثناء معالجة رسالتك' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) {
      alert('الرجاء اختيار صورة أولاً');
      return;
    }

    setLoading(true);
    try {
      const result = await Tesseract.recognize(selectedImage, 'ara+eng');
      const extractedText = result.data.text;
      
      const prompt = `قم بتحليل وشرح المحتوى التالي المستخرج من صورة:\n\n${extractedText}`;
      const analysis = await generateContent(prompt);
      
      const aiMessage = { role: 'ai', content: `تحليل الصورة:\n\n${analysis}` };
      setMessages([...messages, aiMessage]);
    } catch (error) {
      console.error('Error analyzing image:', error);
      alert('حدث خطأ أثناء تحليل الصورة');
    } finally {
      setLoading(false);
    }
  };

  const correctCode = async () => {
    if (!code.trim()) {
      alert('الرجاء إدخال الكود أولاً');
      return;
    }

    setLoading(true);
    try {
      const prompt = `قم بتحليل الكود التالي وتصحيح أي أخطاء وتحسينه:\n\n${code}\n\nقدم:\n1. الأخطاء الموجودة\n2. الكود المصحح\n3. شرح التحسينات`;
      const correction = await generateContent(prompt);
      
      const aiMessage = { role: 'ai', content: correction };
      setMessages([...messages, aiMessage]);
    } catch (error) {
      console.error('Error correcting code:', error);
      alert('حدث خطأ أثناء تصحيح الكود');
    } finally {
      setLoading(false);
    }
  };

  const solveMath = async () => {
    if (!mathProblem.trim()) {
      alert('الرجاء إدخال المسألة أولاً');
      return;
    }

    setLoading(true);
    try {
      const prompt = `قم بحل المسألة التالية مع شرح خطوات الحل بالتفصيل:\n\n${mathProblem}`;
      const solution = await generateContent(prompt);
      
      const aiMessage = { role: 'ai', content: solution };
      setMessages([...messages, aiMessage]);
    } catch (error) {
      console.error('Error solving math:', error);
      alert('حدث خطأ أثناء حل المسألة');
    } finally {
      setLoading(false);
    }
  };

  const createQuestions = async () => {
    if (!questionTopic.trim()) {
      alert('الرجاء إدخال الموضوع أولاً');
      return;
    }

    setLoading(true);
    try {
      const difficultyText = {
        easy: 'سهلة',
        medium: 'متوسطة',
        hard: 'صعبة'
      };

      const prompt = `قم بإنشاء 5 أسئلة ${difficultyText[questionDifficulty]} حول موضوع: ${questionTopic}\n\nكل سؤال يجب أن يحتوي على:\n- السؤال\n- 4 خيارات\n- الإجابة الصحيحة\n- شرح مختصر`;
      const questions = await generateContent(prompt);
      
      const aiMessage = { role: 'ai', content: questions };
      setMessages([...messages, aiMessage]);
    } catch (error) {
      console.error('Error creating questions:', error);
      alert('حدث خطأ أثناء إنشاء الأسئلة');
    } finally {
      setLoading(false);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  return (
    <div className="ai-assistant-page">
      <div className="page-header">
        <FaRobot className="page-icon" />
        <h1>المساعد الذكي المتعدد المهام</h1>
        <p>مساعد ذكي شامل لحل المسائل وتصحيح الأكواد والمزيد</p>
      </div>

      <div className="tabs-container">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="content-container card">
        {activeTab === 'chat' && (
          <div className="chat-section">
            <div className="messages-container">
              {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.role}`}>
                  <div className="message-content">{msg.content}</div>
                </div>
              ))}
              {loading && (
                <div className="message ai">
                  <div className="message-content loading-dots">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              )}
            </div>
            <div className="input-container">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="اكتب رسالتك هنا..."
                className="input-field"
              />
              <button onClick={sendMessage} className="btn-send" disabled={loading}>
                <FaPaperPlane />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'image' && (
          <div className="image-section">
            <h2>تحليل الصور</h2>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="file-input"
              id="image-input-ai"
            />
            <label htmlFor="image-input-ai" className="btn-primary">
              <FaImage /> اختر صورة
            </label>
            {selectedImage && (
              <p className="file-name">الصورة المحددة: {selectedImage.name}</p>
            )}
            <button onClick={analyzeImage} className="btn-primary" disabled={loading || !selectedImage}>
              {loading ? 'جاري التحليل...' : 'تحليل الصورة'}
            </button>
            <div className="messages-container">
              {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.role}`}>
                  <div className="message-content">{msg.content}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="code-section">
            <h2>تصحيح وتحسين الأكواد</h2>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="الصق الكود هنا..."
              rows="15"
              className="input-field code-input"
            />
            <button onClick={correctCode} className="btn-primary" disabled={loading || !code}>
              {loading ? 'جاري التصحيح...' : 'تصحيح الكود'}
            </button>
            <div className="messages-container">
              {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.role}`}>
                  <div className="message-content">{msg.content}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'math' && (
          <div className="math-section">
            <h2>حل المسائل الرياضية والمحاسبية</h2>
            <textarea
              value={mathProblem}
              onChange={(e) => setMathProblem(e.target.value)}
              placeholder="اكتب المسألة هنا..."
              rows="8"
              className="input-field"
            />
            <button onClick={solveMath} className="btn-primary" disabled={loading || !mathProblem}>
              {loading ? 'جاري الحل...' : 'حل المسألة'}
            </button>
            <div className="messages-container">
              {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.role}`}>
                  <div className="message-content">{msg.content}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="questions-section">
            <h2>إنشاء أسئلة بمستويات صعوبة</h2>
            <input
              type="text"
              value={questionTopic}
              onChange={(e) => setQuestionTopic(e.target.value)}
              placeholder="الموضوع..."
              className="input-field"
            />
            <select
              value={questionDifficulty}
              onChange={(e) => setQuestionDifficulty(e.target.value)}
              className="input-field"
            >
              <option value="easy">سهل</option>
              <option value="medium">متوسط</option>
              <option value="hard">صعب</option>
            </select>
            <button onClick={createQuestions} className="btn-primary" disabled={loading || !questionTopic}>
              {loading ? 'جاري الإنشاء...' : 'إنشاء الأسئلة'}
            </button>
            <div className="messages-container">
              {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.role}`}>
                  <div className="message-content">{msg.content}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;

