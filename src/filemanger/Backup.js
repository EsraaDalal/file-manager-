import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import '../filemanger/Backup.css'
import { saveAs } from "file-saver";

import React, { useState, useEffect } from 'react';
import '../invitaition/Invitation.css';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { CircularProgress, LinearProgress } from '@mui/material';

const Backup = () => {
  const token = JSON.parse(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [files, setFile] = useState([]);
  const parms = useParams();

  const downloadFile = async (fileId, fileName) => {
    console.log(fileId)
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/downloadFile/${fileId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          responseType: "blob",
        }
      );

      const contentType = response.headers["content-type"];
      const contentDisposition = response.headers["content-disposition"];
      // let fileName = "downloaded-file";
      // if (contentDisposition) {
      //   const fileNameMatch = contentDisposition.match(/filename="?(.+)"?/);
      //   if (fileNameMatch?.[1]) {
      //     fileName = decodeURIComponent(fileNameMatch[1]);
      //   }
      // }

      const blob = new Blob([response.data], { type: contentType });
      saveAs(blob, fileName);

      toast.success("تم تحميل الملف بنجاح!");
    } catch (error) {
      toast.error("حدث خطأ أثناء تحميل الملف!");
    }
  };
  const getBackup=()=>{
    console.log(parms.id)
    setLoading(true);
    axios
      .get(`http://127.0.0.1:8000/api/getBackups/${parms.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log(response.data.data)
        console.log(token)
        setFile(response.data.backups);
        setLoading(false);
        // console.log("hhh")
      })
      .catch((error) => {
        console.log(error)
        setLoading(false);
        setFile([]);
        toast.error(error.response?.data?.message ||'حدث خطأ تأكد من الاتصال');
      });

  }
  useEffect(()=>{getBackup()

    return () => {
      toast.dismiss();
    };
  },[])

  return (
    <div>
      {loading?<CircularProgress></CircularProgress>:
        <table>
        <thead>
          <tr>
            
            <th>Name</th>
            <th>created_at</th>
            <th>updated_at</th>
            <th>action</th>
          </tr>
        </thead>
        <tbody>
            {
              files.map((file)=>(
                <tr key={file.id}>
              <td><InsertDriveFileIcon />{file.name}</td>
              <td>{file.created_at}</td>
              <td>{file.updated_at}</td>
              <td>
                <button onClick={()=>{downloadFile(file.file_id,file.name)}} >
                  Download
                </button>

              </td>
            </tr>
              ))
            }
        
        </tbody>
      </table>}
    </div>
  )
}

export default Backup
