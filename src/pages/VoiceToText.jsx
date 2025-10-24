import { useState, useRef } from 'react';
import { FaMicrophone, FaStop, FaFileAlt, FaDownload, FaRobot } from 'react-icons/fa';
import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import pptxgen from 'pptxgenjs';
import { saveAs } from 'file-saver';
import { generateContent } from '../config/gemini';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from 'firebase/firestore';
import { storage, db } from '../config/firebase';
import './VoiceToText.css';

const VoiceToText = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioURL, setAudioURL] = useState('');
  const [transcribedText, setTranscribedText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioURL(URL.createObjectURL(blob));
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('حدث خطأ أثناء بدء التسجيل. تأكد من السماح بالوصول للميكروفون');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const convertToText = async () => {
    if (!audioBlob) {
      alert('الرجاء تسجيل صوت أولاً');
      return;
    }

    setLoading(true);
    try {
      // Note: This is a placeholder. In a real implementation, you would use
      // a speech-to-text API like Google Cloud Speech-to-Text or Web Speech API
      
      // For demonstration, we'll use a simulated conversion
      // In production, replace this with actual API call
      
      const simulatedText = 'هذا نص تجريبي. في التطبيق الفعلي، سيتم استخدام API لتحويل الصوت إلى نص.';
      setTranscribedText(simulatedText);
      
      alert('تم تحويل الصوت إلى نص بنجاح!');
    } catch (error) {
      console.error('Error converting audio to text:', error);
      alert('حدث خطأ أثناء تحويل الصوت إلى نص');
    } finally {
      setLoading(false);
    }
  };

  const summarizeText = async () => {
    if (!transcribedText) {
      alert('الرجاء تحويل الصوت إلى نص أولاً');
      return;
    }

    setLoading(true);
    try {
      const prompt = `قم بتلخيص النص التالي:\n\n${transcribedText}`;
      const result = await generateContent(prompt);
      setSummary(result);
      alert('تم تلخيص النص بنجاح!');
    } catch (error) {
      console.error('Error summarizing text:', error);
      alert('حدث خطأ أثناء تلخيص النص');
    } finally {
      setLoading(false);
    }
  };

  const exportToPDF = () => {
    if (!transcribedText) {
      alert('لا يوجد نص للتصدير');
      return;
    }

    const doc = new jsPDF();
    
    // Add Arabic font support (you may need to add custom font)
    const lines = doc.splitTextToSize(transcribedText, 180);
    doc.text(lines, 15, 15);
    
    doc.save(`${fileName || 'transcription'}.pdf`);
  };

  const exportToWord = async () => {
    if (!transcribedText) {
      alert('لا يوجد نص للتصدير');
      return;
    }

    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: transcribedText,
                size: 24,
              }),
            ],
          }),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${fileName || 'transcription'}.docx`);
  };

  const exportToPPT = () => {
    if (!transcribedText) {
      alert('لا يوجد نص للتصدير');
      return;
    }

    const pptx = new pptxgen();
    const slide = pptx.addSlide();
    
    slide.addText(transcribedText, {
      x: 0.5,
      y: 0.5,
      w: 9,
      h: 5,
      fontSize: 18,
      color: '000000',
      align: 'right',
    });

    pptx.writeFile({ fileName: `${fileName || 'transcription'}.pptx` });
  };

  const exportToText = () => {
    if (!transcribedText) {
      alert('لا يوجد نص للتصدير');
      return;
    }

    const blob = new Blob([transcribedText], { type: 'text/plain;charset=utf-8' });
    saveAs(blob, `${fileName || 'transcription'}.txt`);
  };

  const saveToFirebase = async () => {
    if (!audioBlob || !fileName) {
      alert('الرجاء تسجيل صوت وإدخال اسم للملف');
      return;
    }

    setLoading(true);
    try {
      const storageRef = ref(storage, `audios/${fileName}_${Date.now()}.webm`);
      await uploadBytes(storageRef, audioBlob);
      const downloadURL = await getDownloadURL(storageRef);
      
      await addDoc(collection(db, 'audios'), {
        name: fileName,
        url: downloadURL,
        text: transcribedText,
        createdAt: new Date(),
        duration: 0 // You can calculate actual duration
      });
      
      alert('تم حفظ الملف الصوتي بنجاح!');
      setFileName('');
    } catch (error) {
      console.error('Error saving audio:', error);
      alert('حدث خطأ أثناء حفظ الملف');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="voice-to-text-page">
      <div className="page-header">
        <FaMicrophone className="page-icon" />
        <h1>تحويل الصوت إلى نص</h1>
        <p>سجل صوتك وحوله إلى نص مع إمكانية التصدير لعدة صيغ</p>
      </div>

      <div className="content-grid">
        <div className="recording-section card">
          <h2><FaMicrophone /> التسجيل</h2>
          <div className="recording-controls">
            {!isRecording ? (
              <button onClick={startRecording} className="btn-record">
                <FaMicrophone /> بدء التسجيل
              </button>
            ) : (
              <button onClick={stopRecording} className="btn-stop">
                <FaStop /> إيقاف التسجيل
              </button>
            )}
          </div>
          
          {isRecording && (
            <div className="recording-indicator">
              <div className="pulse"></div>
              <span>جاري التسجيل...</span>
            </div>
          )}

          {audioURL && (
            <div className="audio-player">
              <h3>الملف الصوتي:</h3>
              <audio controls src={audioURL} />
            </div>
          )}

          <input
            type="text"
            placeholder="اسم الملف"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            className="input-field"
          />
        </div>

        <div className="actions-section card">
          <h2><FaFileAlt /> الإجراءات</h2>
          <button
            onClick={convertToText}
            className="btn-primary"
            disabled={loading || !audioBlob}
          >
            {loading ? 'جاري التحويل...' : 'تحويل إلى نص'}
          </button>
          <button
            onClick={summarizeText}
            className="btn-primary"
            disabled={loading || !transcribedText}
          >
            <FaRobot /> تلخيص النص
          </button>
          <button
            onClick={saveToFirebase}
            className="btn-primary"
            disabled={loading || !audioBlob}
          >
            حفظ في قاعدة البيانات
          </button>
        </div>
      </div>

      {transcribedText && (
        <div className="text-section card">
          <h2><FaFileAlt /> النص المحول</h2>
          <textarea
            value={transcribedText}
            onChange={(e) => setTranscribedText(e.target.value)}
            rows="10"
            className="input-field"
          />
        </div>
      )}

      {summary && (
        <div className="summary-section card">
          <h2><FaRobot /> الملخص</h2>
          <div className="summary-content">{summary}</div>
        </div>
      )}

      {transcribedText && (
        <div className="export-section card">
          <h2><FaDownload /> التصدير</h2>
          <div className="export-buttons">
            <button onClick={exportToPDF} className="btn-export">
              تصدير PDF
            </button>
            <button onClick={exportToWord} className="btn-export">
              تصدير Word
            </button>
            <button onClick={exportToPPT} className="btn-export">
              تصدير PowerPoint
            </button>
            <button onClick={exportToText} className="btn-export">
              تصدير Text
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceToText;

