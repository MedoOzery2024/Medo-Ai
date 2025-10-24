import { useState } from 'react';
import { FaFilePdf, FaUpload, FaFileAlt, FaRobot, FaCompress } from 'react-icons/fa';
import * as pdfjsLib from 'pdfjs-dist';
import { PDFDocument } from 'pdf-lib';
import { generateContent } from '../config/gemini';
import './PDFReader.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const PDFReader = () => {
  const [selectedPDF, setSelectedPDF] = useState(null);
  const [pdfText, setPdfText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [pdfPages, setPdfPages] = useState([]);
  const [compressedPDF, setCompressedPDF] = useState(null);

  const handlePDFSelect = async (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== 'application/pdf') {
      alert('الرجاء اختيار ملف PDF');
      return;
    }

    setSelectedPDF(file);
    setLoading(true);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
      let fullText = '';
      const pages = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        fullText += pageText + '\n\n';
        
        // Render page for preview
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        
        await page.render({
          canvasContext: context,
          viewport: viewport
        }).promise;
        
        pages.push({
          number: i,
          image: canvas.toDataURL()
        });
      }

      setPdfText(fullText);
      setPdfPages(pages);
      alert('تم تحميل ملف PDF بنجاح!');
    } catch (error) {
      console.error('Error reading PDF:', error);
      alert('حدث خطأ أثناء قراءة ملف PDF');
    } finally {
      setLoading(false);
    }
  };

  const summarizePDF = async () => {
    if (!pdfText) {
      alert('الرجاء تحميل ملف PDF أولاً');
      return;
    }

    setLoading(true);
    try {
      const prompt = `قم بتلخيص المحتوى التالي بشكل شامل ومفيد:\n\n${pdfText.substring(0, 10000)}`;
      const result = await generateContent(prompt);
      setSummary(result);
      alert('تم تلخيص المحتوى بنجاح!');
    } catch (error) {
      console.error('Error summarizing PDF:', error);
      alert('حدث خطأ أثناء تلخيص المحتوى');
    } finally {
      setLoading(false);
    }
  };

  const compressPDF = async () => {
    if (!selectedPDF) {
      alert('الرجاء تحميل ملف PDF أولاً');
      return;
    }

    setLoading(true);
    try {
      const arrayBuffer = await selectedPDF.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      
      // Basic compression by removing metadata and optimizing
      pdfDoc.setTitle('');
      pdfDoc.setAuthor('');
      pdfDoc.setSubject('');
      pdfDoc.setKeywords([]);
      pdfDoc.setProducer('');
      pdfDoc.setCreator('');

      const compressedBytes = await pdfDoc.save({
        useObjectStreams: true,
        addDefaultPage: false,
      });

      const blob = new Blob([compressedBytes], { type: 'application/pdf' });
      setCompressedPDF(blob);
      
      const originalSize = (selectedPDF.size / 1024).toFixed(2);
      const compressedSize = (blob.size / 1024).toFixed(2);
      const reduction = (((selectedPDF.size - blob.size) / selectedPDF.size) * 100).toFixed(2);
      
      alert(`تم ضغط الملف!\nالحجم الأصلي: ${originalSize} KB\nالحجم المضغوط: ${compressedSize} KB\nنسبة التقليل: ${reduction}%`);
    } catch (error) {
      console.error('Error compressing PDF:', error);
      alert('حدث خطأ أثناء ضغط الملف');
    } finally {
      setLoading(false);
    }
  };

  const downloadCompressedPDF = () => {
    if (!compressedPDF) {
      alert('الرجاء ضغط الملف أولاً');
      return;
    }

    const url = URL.createObjectURL(compressedPDF);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'compressed_' + (selectedPDF?.name || 'document.pdf');
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pdf-reader-page">
      <div className="page-header">
        <FaFilePdf className="page-icon" />
        <h1>قارئ ومحلل PDF</h1>
        <p>اقرأ وحلل ملفات PDF مع استخراج النص وتلخيص المحتوى</p>
      </div>

      <div className="content-grid">
        <div className="upload-section card">
          <h2><FaUpload /> رفع ملف PDF</h2>
          <input
            type="file"
            accept="application/pdf"
            onChange={handlePDFSelect}
            className="file-input"
            id="pdf-input"
          />
          <label htmlFor="pdf-input" className="btn-primary">
            <FaUpload /> اختر ملف PDF
          </label>
          {selectedPDF && (
            <p className="file-name">الملف المحدد: {selectedPDF.name}</p>
          )}
        </div>

        <div className="actions-section card">
          <h2><FaRobot /> الإجراءات</h2>
          <button
            onClick={summarizePDF}
            className="btn-primary"
            disabled={loading || !pdfText}
          >
            {loading ? 'جاري التلخيص...' : 'تلخيص المحتوى'}
          </button>
          <button
            onClick={compressPDF}
            className="btn-primary"
            disabled={loading || !selectedPDF}
          >
            <FaCompress /> ضغط الملف
          </button>
          <button
            onClick={downloadCompressedPDF}
            className="btn-primary"
            disabled={!compressedPDF}
          >
            تنزيل الملف المضغوط
          </button>
        </div>
      </div>

      {pdfPages.length > 0 && (
        <div className="pdf-preview card">
          <h2><FaFilePdf /> معاينة الصفحات</h2>
          <div className="pages-grid">
            {pdfPages.map((page) => (
              <div key={page.number} className="page-item">
                <img src={page.image} alt={`Page ${page.number}`} />
                <p>صفحة {page.number}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {pdfText && (
        <div className="text-section card">
          <h2><FaFileAlt /> النص المستخرج</h2>
          <textarea
            value={pdfText}
            readOnly
            rows="15"
            className="input-field"
          />
        </div>
      )}

      {summary && (
        <div className="summary-section card">
          <h2><FaRobot /> ملخص المحتوى</h2>
          <div className="summary-content">
            {summary}
          </div>
        </div>
      )}
    </div>
  );
};

export default PDFReader;

