import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { jsPDF } from "jspdf";
import { CircularProgress } from "@mui/material";
import '../filemanger/filemang.css'
const MembersDetiles = ({ member ,isModalOpenreport,setIsModalclosedreport,groubId}) => {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = JSON.parse(localStorage.getItem("token"));

  // جلب التقرير من الـ API
  const fetchReport = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/getUserReport/${member.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setReportData(response.data.report);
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
    doc.text(`user Name:${member.name}`, 10, y);
    y += 10;

    reportData.forEach((item, index) => {
      doc.setFontSize(12);
      doc.text(`file: ${item.file_name}`, 10, y);
      doc.text(`action: ${item.action  }`, 10, y + 5);
      doc.text(`timestamp: ${item.timestamp ||"N/A"}`, 10, y + 10);
      
      y += 30;

      if (y > 270) {
        doc.addPage();
        y = 10;
      }
    });

    doc.save("report.pdf");
  };
  useEffect(()=>{
    if (isModalOpenreport){
      fetchReport()
    }
    return () => {
      toast.dismiss();
    };
    
  },[isModalOpenreport])
    if (!isModalOpenreport) {
      return null;
    }
  
    return (
      
    <div >
    {/* <h4>The report for the {file.name}</h4>
    <p>lorean lorean lorean lorean loreanloreanlorean lorean lorean loreanlorean lorean lorean lorean
          lorean lorean lorean lorean loreanloreanlorean lorean lorean loreanlorean lorean lorean lorean
          lorean lorean lorean lorean loreanloreanlorean lorean lorean loreanlorean lorean lorean lorean
          lorean lorean lorean lorean loreanloreanlorean lorean lorean loreanlorean lorean lorean lorean
       
          </p>
<button >Download</button> */}

    <div className="modal-overlay" onClick={setIsModalclosedreport}>
      <div className="modal" style={{ width: "600px", textAlign: "start" }} onClick={(e) => e.stopPropagation()}>
        <h3>The report for member {member.name}</h3>
        {loading &&(
          <CircularProgress></CircularProgress>
        )}
    {/* عرض التقرير في جدول */}
    {reportData.length > 0 &&(
      <table border="1" style={{ marginTop: "20px", width: "100%",marginLeft:"0px",marginBottom:"20px" }}>
        <thead>
          <tr>
            <th>file Name</th>
            <th>action</th>
            <th>timestamp</th>
          </tr>
        </thead>
        <tbody>
          {reportData.map((item,index) => (
            <tr key={index}>
              <td>{item.file_name}</td>
              <td>{item.action }</td>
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
  
  export default MembersDetiles;

