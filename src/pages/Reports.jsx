// src/pages/Reports.jsx
import React, { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Reports = () => {
  const reportRef = useRef();

  const generatePDF = async () => {
    const input = reportRef.current;
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    const imgWidth = 190;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 10;

    pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save("Maritime_Report.pdf");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Reports</h2>
      <div ref={reportRef} className="bg-white p-6 shadow-lg rounded-lg">
        <h3 className="font-semibold text-lg mb-2">Maritime Security Report</h3>
        <p>Date: {new Date().toLocaleDateString()}</p>
        <p>Time: {new Date().toLocaleTimeString()}</p>
        <p className="mt-4">
          Summary: The AI-based maritime security system analyzed uploaded images
          and detected potential threats with high accuracy.
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>Average PSNR: 29.8</li>
          <li>Average SSIM: 0.89</li>
          <li>Average UIQM: 3.7</li>
        </ul>
      </div>

      <button
        onClick={generatePDF}
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Download PDF
      </button>
    </div>
  );
};

export default Reports;
