import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { jsPDF } from "jspdf";
import '../filemanger/FileDetails.css'
import '../filemanger/filemang.css'
import { CircularProgress } from "@mui/material";
const FileDetails = ({ file ,fileReportOpen,fileReportClose}) => {

  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = JSON.parse(localStorage.getItem("token"));

  // جلب التقرير من الـ API
  const fetchReport = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/getFileOperationsReport/${file.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setReportData(response.data.report);
      console.log(file.id)
      toast.success("تم جلب التقرير بنجاح!");
      console.log(response.data)
    } catch (error) {
      console.error(error);
      toast.error("حدث خطأ أثناء جلب التقرير!");
    }
    setLoading(false);
  };

  // تصدير التقرير كملف PDF
  const downloadPDF = () => {
    if (reportData.length === 0) {
      toast.warning("لا يوجد تقرير لتحميله!");
      return;
    }

    const doc = new jsPDF();
    let y = 10; // المسافة الرأسية

    doc.setFontSize(16);
    doc.text("Report", 10, y);
    y += 10;

    reportData.forEach((item, index) => {
      doc.setFontSize(12);
     // doc.text(`Report ID: ${item.id}`, 10, y);
      doc.text(`User: ${item.user}`, 10, y + 5);
      doc.text(`action: ${item.action}`, 10, y + 10);
      doc.text(
        `timestamp: ${item.timestamp || "N/A"}`,
        10,
        y + 15
      );
      // doc.text(`Checkin Time: ${item.checkin_time || "N/A"}`, 10, y + 20);
      y += 30;

      if (y > 270) {
        doc.addPage();
        y = 10;
      }
    });

    doc.save("report.pdf");
  };
  useEffect(()=>{
    if (fileReportOpen){
      fetchReport()
    }
    return () => {
      toast.dismiss();
    };
    
  },[fileReportOpen])
  if (!fileReportOpen ) return null;
 
  return (
    <div >
      

      <div className="modal-overlay" onClick={fileReportClose}>
        <div className="modal" style={{ width: "600px", textAlign: "start" }} onClick={(e) => e.stopPropagation()}>
          <h3>The report for group {file.name}</h3>
          {loading &&(
            <CircularProgress></CircularProgress>
          )}
      {/* عرض التقرير في جدول */}
      {reportData.length > 0 &&(
        <table border="1" style={{ marginTop: "20px", width: "100%",marginLeft:"0px",marginBottom:"20px" }}>
          <thead>
            <tr>
              
              <th>User</th>
              <th>action</th>
              <th>timestamp</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((item,index) => (
              <tr key={index}>
                <td>{item.user}</td>
                <td>{item.action}</td>
                <td>{item.timestamp || "N/A"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
          <button onClick={downloadPDF} >Download</button>
        </div>
      </div>


    </div>
  );
};

export default FileDetails;
