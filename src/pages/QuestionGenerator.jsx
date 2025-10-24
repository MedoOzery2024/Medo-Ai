import { useState } from 'react';
import { FaQuestionCircle, FaUpload, FaRobot, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import Tesseract from 'tesseract.js';
import * as pdfjsLib from 'pdfjs-dist';
import { generateContent } from '../config/gemini';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import './QuestionGenerator.css';

// Set worker path for PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const QuestionGenerator = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [questions, setQuestions] = useState([]);
  const [questionCount, setQuestionCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [showExplanation, setShowExplanation] = useState({});
  const [quizMode, setQuizMode] = useState('interactive'); // interactive or static

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setLoading(true);

    try {
      let text = '';
      
      if (file.type.startsWith('image/')) {
        const result = await Tesseract.recognize(file, 'ara+eng');
        text = result.data.text;
      } else if (file.type === 'application/pdf') {
        text = await extractTextFromPDF(file);
      }
      
      setExtractedText(text);
      alert('تم استخراج النص بنجاح!');
    } catch (error) {
      console.error('Error extracting text:', error);
      alert('حدث خطأ أثناء استخراج النص');
    } finally {
      setLoading(false);
    }
  };

  const extractTextFromPDF = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map(item => item.str).join(' ');
      fullText += pageText + '\n';
    }

    return fullText;
  };

  const generateQuestions = async () => {
    if (!extractedText) {
      alert('الرجاء رفع ملف واستخراج النص أولاً');
      return;
    }

    setLoading(true);
    try {
      const prompt = `
        بناءً على النص التالي، قم بإنشاء ${questionCount} سؤال اختيار من متعدد.
        كل سؤال يجب أن يحتوي على:
        - السؤال
        - 4 خيارات (A, B, C, D)
        - الإجابة الصحيحة
        - شرح مختصر للإجابة الصحيحة
        
        النص:
        ${extractedText}
        
        قم بإرجاع النتيجة بصيغة JSON كالتالي:
        [
          {
            "question": "السؤال هنا",
            "options": ["الخيار A", "الخيار B", "الخيار C", "الخيار D"],
            "correctAnswer": 0,
            "explanation": "شرح الإجابة"
          }
        ]
      `;

      const result = await generateContent(prompt);
      
      // Extract JSON from the response
      const jsonMatch = result.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const generatedQuestions = JSON.parse(jsonMatch[0]);
        setQuestions(generatedQuestions);
        setCurrentQuestionIndex(0);
        setUserAnswers({});
        setScore(null);
        alert(`تم إنشاء ${generatedQuestions.length} سؤال بنجاح!`);
      } else {
        throw new Error('Failed to parse questions');
      }
    } catch (error) {
      console.error('Error generating questions:', error);
      alert('حدث خطأ أثناء إنشاء الأسئلة');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setUserAnswers({
      ...userAnswers,
      [questionIndex]: answerIndex
    });
  };

  const submitQuiz = () => {
    let correctCount = 0;
    questions.forEach((q, index) => {
      if (userAnswers[index] === q.correctAnswer) {
        correctCount++;
      }
    });
    
    const percentage = (correctCount / questions.length) * 100;
    setScore({
      correct: correctCount,
      total: questions.length,
      percentage: percentage.toFixed(2)
    });
  };

  const toggleExplanation = (index) => {
    setShowExplanation({
      ...showExplanation,
      [index]: !showExplanation[index]
    });
  };

  const saveQuestions = async () => {
    if (questions.length === 0) {
      alert('لا توجد أسئلة لحفظها');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'questions'), {
        questions: questions,
        createdAt: new Date(),
        type: quizMode,
        totalQuestions: questions.length
      });
      
      alert('تم حفظ الأسئلة بنجاح!');
    } catch (error) {
      console.error('Error saving questions:', error);
      alert('حدث خطأ أثناء حفظ الأسئلة');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="question-generator-page">
      <div className="page-header">
        <FaQuestionCircle className="page-icon" />
        <h1>توليد الأسئلة بالذكاء الاصطناعي</h1>
        <p>أنشئ أسئلة تفاعلية من الصور والـPDF باستخدام الذكاء الاصطناعي</p>
      </div>

      <div className="content-section">
        <div className="upload-card card">
          <h2><FaUpload /> رفع الملف</h2>
          <input
            type="file"
            accept="image/*,application/pdf"
            onChange={handleFileSelect}
            className="file-input"
            id="file-input"
          />
          <label htmlFor="file-input" className="btn-primary">
            <FaUpload /> اختر ملف (صورة أو PDF)
          </label>
          {selectedFile && (
            <p className="file-name">الملف المحدد: {selectedFile.name}</p>
          )}
        </div>

        <div className="settings-card card">
          <h2><FaRobot /> إعدادات الأسئلة</h2>
          <div className="settings-group">
            <label>عدد الأسئلة:</label>
            <input
              type="number"
              min="1"
              max="100"
              value={questionCount}
              onChange={(e) => setQuestionCount(parseInt(e.target.value))}
              className="input-field"
            />
          </div>
          
          <div className="settings-group">
            <label>نوع الاختبار:</label>
            <select
              value={quizMode}
              onChange={(e) => setQuizMode(e.target.value)}
              className="input-field"
            >
              <option value="interactive">تفاعلي</option>
              <option value="static">غير تفاعلي</option>
            </select>
          </div>

          <button
            onClick={generateQuestions}
            className="btn-primary"
            disabled={loading || !extractedText}
          >
            {loading ? 'جاري الإنشاء...' : 'إنشاء الأسئلة'}
          </button>

          <button
            onClick={saveQuestions}
            className="btn-primary"
            disabled={loading || questions.length === 0}
          >
            حفظ الأسئلة
          </button>
        </div>
      </div>

      {questions.length > 0 && (
        <div className="quiz-section card">
          <h2>الأسئلة ({questions.length})</h2>
          
          {questions.map((q, qIndex) => (
            <div key={qIndex} className="question-card">
              <h3>السؤال {qIndex + 1}: {q.question}</h3>
              
              <div className="options-list">
                {q.options.map((option, oIndex) => (
                  <div
                    key={oIndex}
                    className={`option-item ${
                      userAnswers[qIndex] === oIndex ? 'selected' : ''
                    } ${
                      score && oIndex === q.correctAnswer ? 'correct' : ''
                    } ${
                      score && userAnswers[qIndex] === oIndex && oIndex !== q.correctAnswer ? 'incorrect' : ''
                    }`}
                    onClick={() => !score && handleAnswerSelect(qIndex, oIndex)}
                  >
                    <span className="option-label">{String.fromCharCode(65 + oIndex)}.</span>
                    <span className="option-text">{option}</span>
                    {score && oIndex === q.correctAnswer && <FaCheckCircle className="icon-correct" />}
                    {score && userAnswers[qIndex] === oIndex && oIndex !== q.correctAnswer && <FaTimesCircle className="icon-incorrect" />}
                  </div>
                ))}
              </div>

              {score && (
                <div className="explanation-section">
                  <button
                    onClick={() => toggleExplanation(qIndex)}
                    className="btn-explanation"
                  >
                    {showExplanation[qIndex] ? 'إخفاء الشرح' : 'عرض الشرح'}
                  </button>
                  {showExplanation[qIndex] && (
                    <div className="explanation-text">
                      {q.explanation}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {!score && (
            <button onClick={submitQuiz} className="btn-primary submit-btn">
              إرسال الإجابات
            </button>
          )}

          {score && (
            <div className="score-card">
              <h2>النتيجة النهائية</h2>
              <div className="score-details">
                <p>الإجابات الصحيحة: {score.correct} من {score.total}</p>
                <p>النسبة المئوية: {score.percentage}%</p>
                <div className="score-bar">
                  <div
                    className="score-fill"
                    style={{ width: `${score.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuestionGenerator;

