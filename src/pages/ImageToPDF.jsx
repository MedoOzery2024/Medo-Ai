import { useState } from 'react';
import { FaImage, FaFilePdf, FaDownload, FaTrash, FaFileAlt, FaRobot } from 'react-icons/fa';
import { jsPDF } from 'jspdf';
import Tesseract from 'tesseract.js';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from '../config/firebase';
import { generateContent } from '../config/gemini';
import './ImageToPDF.css';

const ImageToPDF = () => {
  const [selectedImages, setSelectedImages] = useState([]);
  const [pdfName, setPdfName] = useState('');
  const [loading, setLoading] = useState(false);
  const [extractedText, setExtractedText] = useState('');
  const [summary, setSummary] = useState('');
  const [savedPDFs, setSavedPDFs] = useState([]);
  const [currentPDF, setCurrentPDF] = useState(null);

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    const imageFiles = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name
    }));
    setSelectedImages([...selectedImages, ...imageFiles]);
  };

  const removeImage = (index) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    setSelectedImages(newImages);
  };

  const generatePDF = async () => {
    if (selectedImages.length === 0) {
      alert('الرجاء اختيار صور أولاً');
      return;
    }

    setLoading(true);
    try {
      const pdf = new jsPDF();
      
      for (let i = 0; i < selectedImages.length; i++) {
        const img = selectedImages[i];
        const imgData = await getBase64(img.file);
        
        if (i > 0) {
          pdf.addPage();
        }
        
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }
      
      const pdfBlob = pdf.output('blob');
      setCurrentPDF(pdfBlob);
      
      alert('تم إنشاء ملف PDF بنجاح!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('حدث خطأ أثناء إنشاء ملف PDF');
    } finally {
      setLoading(false);
    }
  };

  const getBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  const savePDFToFirebase = async () => {
    if (!currentPDF || !pdfName) {
      alert('الرجاء إنشاء PDF وإدخال اسم للملف');
      return;
    }

    setLoading(true);
    try {
      const storageRef = ref(storage, `pdfs/${pdfName}_${Date.now()}.pdf`);
      await uploadBytes(storageRef, currentPDF);
      const downloadURL = await getDownloadURL(storageRef);
      
      await addDoc(collection(db, 'pdfs'), {
        name: pdfName,
        url: downloadURL,
        createdAt: new Date(),
        size: currentPDF.size
      });
      
      alert('تم حفظ ملف PDF بنجاح!');
      loadSavedPDFs();
      setPdfName('');
    } catch (error) {
      console.error('Error saving PDF:', error);
      alert('حدث خطأ أثناء حفظ ملف PDF');
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!currentPDF) {
      alert('الرجاء إنشاء PDF أولاً');
      return;
    }

    const url = URL.createObjectURL(currentPDF);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pdfName || 'document'}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const extractTextFromImages = async () => {
    if (selectedImages.length === 0) {
      alert('الرجاء اختيار صور أولاً');
      return;
    }

    setLoading(true);
    setExtractedText('');
    
    try {
      let fullText = '';
      
      for (let i = 0; i < selectedImages.length; i++) {
        const result = await Tesseract.recognize(
          selectedImages[i].file,
          'ara+eng',
          {
            logger: m => console.log(m)
          }
        );
        
        fullText += result.data.text + '\n\n';
      }
      
      setExtractedText(fullText);
      alert('تم استخراج النص بنجاح!');
    } catch (error) {
      console.error('Error extracting text:', error);
      alert('حدث خطأ أثناء استخراج النص');
    } finally {
      setLoading(false);
    }
  };

  const summarizeText = async () => {
    if (!extractedText) {
      alert('الرجاء استخراج النص أولاً');
      return;
    }

    setLoading(true);
    try {
      const prompt = `قم بتلخيص النص التالي بشكل موجز ومفيد:\n\n${extractedText}`;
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

  const loadSavedPDFs = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'pdfs'));
      const pdfs = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setSavedPDFs(pdfs);
    } catch (error) {
      console.error('Error loading PDFs:', error);
    }
  };

  const deletePDF = async (pdfId, pdfUrl) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الملف؟')) {
      return;
    }

    setLoading(true);
    try {
      await deleteDoc(doc(db, 'pdfs', pdfId));
      const storageRef = ref(storage, pdfUrl);
      await deleteObject(storageRef);
      
      alert('تم حذف الملف بنجاح!');
      loadSavedPDFs();
    } catch (error) {
      console.error('Error deleting PDF:', error);
      alert('حدث خطأ أثناء حذف الملف');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="image-to-pdf-page">
      <div className="page-header">
        <FaFilePdf className="page-icon" />
        <h1>تحويل الصور إلى PDF</h1>
        <p>حول صورك إلى ملفات PDF احترافية مع إمكانية استخراج النص وتلخيصه</p>
      </div>

      <div className="content-grid">
        <div className="upload-section card">
          <h2><FaImage /> اختيار الصور</h2>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageSelect}
            className="file-input"
            id="image-input"
          />
          <label htmlFor="image-input" className="btn-primary">
            <FaImage /> اختر صور
          </label>
          
          {selectedImages.length > 0 && (
            <div className="images-preview">
              {selectedImages.map((img, index) => (
                <div key={index} className="image-item">
                  <img src={img.preview} alt={img.name} />
                  <button onClick={() => removeImage(index)} className="remove-btn">
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="actions-section card">
          <h2><FaFilePdf /> إنشاء PDF</h2>
          <input
            type="text"
            placeholder="اسم ملف PDF"
            value={pdfName}
            onChange={(e) => setPdfName(e.target.value)}
            className="input-field"
          />
          <button onClick={generatePDF} className="btn-primary" disabled={loading}>
            {loading ? 'جاري الإنشاء...' : 'إنشاء PDF'}
          </button>
          <button onClick={downloadPDF} className="btn-primary" disabled={!currentPDF}>
            <FaDownload /> تنزيل PDF
          </button>
          <button onClick={savePDFToFirebase} className="btn-primary" disabled={!currentPDF || loading}>
            حفظ في قاعدة البيانات
          </button>
        </div>
      </div>

      <div className="text-section card">
        <h2><FaFileAlt /> استخراج وتلخيص النص</h2>
        <div className="text-actions">
          <button onClick={extractTextFromImages} className="btn-primary" disabled={loading}>
            {loading ? 'جاري الاستخراج...' : 'استخراج النص'}
          </button>
          <button onClick={summarizeText} className="btn-primary" disabled={!extractedText || loading}>
            <FaRobot /> تلخيص النص
          </button>
        </div>
        
        {extractedText && (
          <div className="text-result">
            <h3>النص المستخرج:</h3>
            <textarea value={extractedText} readOnly rows="10" className="input-field" />
          </div>
        )}
        
        {summary && (
          <div className="text-result">
            <h3>الملخص:</h3>
            <textarea value={summary} readOnly rows="6" className="input-field" />
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageToPDF;

