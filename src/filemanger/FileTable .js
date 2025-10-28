import React, { useEffect, useState } from "react";
import FolderIcon from "@mui/icons-material/Folder";
import { Tabs, Tab, CircularProgress, Box } from "@mui/material";
import { useTheme } from "@emotion/react";
import axios from "axios";
import { toast } from "react-toastify";
import { saveAs } from "file-saver";
import "../filemanger/FileTable.css";
import { useNavigate } from "react-router-dom";

const FileTable = ({ files, onDetailsClick, groupId, handleFolderClick ,userRole ,freeFile,resFile}) => {
  console.log(userRole)
  const [dropdownIndex, setDropdownIndex] = useState(null);
  const [fileIds, setFileIds] = useState([]);
  const [activeTab, setActiveTab] = useState("free");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
const[refilename,setREFileName]=useState("")
const[renamefileid,serenamefileid]=useState(null)
  const [selectedFile, setSelectedFile] = useState(null);
  const [loadingFileAdd, setLoadingFileAdd] = useState(false);
  const [fileName, setFileName] = useState("");
  const navigate = useNavigate();
  const theme = useTheme();

  const token = JSON.parse(localStorage.getItem("token"));
  const user = JSON.parse(localStorage.getItem("userData"));

  const handleReNameFile=()=>{
    axios
    .post(
      `http://127.0.0.1:8000/api/updateFile/${renamefileid}`,
      {"group_id":groupId,
        "name":refilename
      }, // إذا لم يكن هناك Body للطلب
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    .then(() => {
      handleFolderClick(groupId);
      setIsRenameModalOpen(false)
      toast.success('تم تغيير اسم الملف');
    })
    .catch((error) => {
      console.error('Error:', error.response);
      toast.error(error.response?.data?.message ||`حدث خطأ`);
    });


  }

  const handleDelete = (FileId) => {
    console.log('Token:', token); // لطباعة التوكن للتأكد منه
    
    axios
      .delete(
        `http://127.0.0.1:8000/api/deleteFile/${FileId}?group_id=${groupId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(() => {
        handleFolderClick(groupId);
  
        toast.success('تم حذف الملف');
      })
      .catch((error) => {
        console.error('Error:', error.response);
        toast.error(error.response?.data?.message ||`حدث خطأ`);
      });
  };
  

  const handleAccept = (FileId) => {
    console.log('Token:', token); // لطباعة التوكن للتأكد منه
    
    axios
      .post(
        `http://127.0.0.1:8000/api/approveFile/${FileId}?group_id=${groupId}`,
        {}, // إذا لم يكن هناك Body للطلب
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(() => {
        handleFolderClick(groupId);
  
        toast.success('تم قبول الملف');
      })
      .catch((error) => {
        console.error('Error:', error.response);
        toast.error(error.response?.data?.message ||`حدث خطأ`);
      });
  };
  

// دالة لرفض الإشعار
const handleReject = (FileId) => {

    axios
        .post(`http://127.0.0.1:8000/api/rejectFile/${FileId}?group_id=${groupId}`, 
          {}, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => {
          handleFolderClick(groupId);

            toast.success('تم رفض الملف');
        })
        .catch((error) => {
            toast.error(error.response?.data?.error ||`حدث خطأ`);
        });
};


  const handleAddFile = () => {
    if (!fileName || !selectedFile) {
      toast.warning("يرجى إدخال اسم الملف واختيار ملف");
      return;
    }

    setLoadingFileAdd(true);

    const data = new FormData();
    data.append("original_name", fileName);
    data.append("file", selectedFile);
    data.append("group_id", groupId);

    axios
      .post("http://127.0.0.1:8000/api/FileUpload", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setLoadingFileAdd(false);
        toast.success("تم الرفع بنجاح");
        handleFolderClick(groupId)
        setIsModalOpen(false);
        setSelectedFile(null); // إعادة ضبط الملف
        setFileName(""); // إعادة ضبط اسم الملف
      })
      .catch((error) => {
        setLoadingFileAdd(false);
        toast.error("حدث خطأ أثناء رفع الملف");
      });
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
  };


  const toggleFileSelection = (fileId, isChecked) => {
    setFileIds((prev) =>
      isChecked ? [...prev, fileId] : prev.filter((id) => id !== fileId)
    );
  };

  const selectAllFiles = () => {
    if(userRole==="member"){
      if(activeTab==="free"){
        
    const currentFiles = freeFile?.map((file) => file.id) || [];
    setFileIds(currentFiles);
      }else{
        
    const currentFiles = resFile?.map((file) => file.id) || [];
    setFileIds(currentFiles);
      }
    }else{
      
    const currentFiles = files[activeTab]?.map((file) => file.id) || [];
    setFileIds(currentFiles);
    }
  };

  const deselectAllFiles = () => {
    setFileIds([]);
  };

  const resFiles = (fileIds) => {
    axios
      .post(
        `http://127.0.0.1:8000/api/reserveFiles`,
        {
          file_ids: fileIds,
          user_id: user.id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(() => {
        toast.success("تم حجز الملفات بنجاح");
        handleFolderClick(groupId);
      })
      .catch((error) => {
        toast.error(error.response?.data?.error || "حدث خطأ أثناء الحجز");
      });
  };

  const relFiles = (fileIds) => {
    axios
      .post(
        `http://127.0.0.1:8000/api/releaseFiles`,
        { file_ids: fileIds },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(() => {
        toast.success("تم تحرير الملفات بنجاح");
        handleFolderClick(groupId);
      })
      .catch((error) => {
        toast.error(error.response?.data?.error || "حدث خطأ أثناء التحرير");
      });
  };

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
      console.log(error)
      toast.error("حدث خطأ أثناء تحميل الملف!");
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setFileIds([]); // إعادة تعيين التحديد عند تغيير التصنيف
  };
  const reservedFile = (fileId, fileName) => {
    axios.post(`http://127.0.0.1:8000/api/reserveFiles`, {
      "file_ids": [fileId],
      "user_id": user.id
    }, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then((value) => {
      toast.success('تم حجز الملف');

      downloadFile(fileId, fileName)
      handleFolderClick(groupId)

    }).catch((erorr) => {
      toast.error(`${erorr.response.data.error}`);

    })
  }
useEffect((()=>{
  return () => {
    toast.dismiss();
  };
}),[])

  const renderFiles = (files) => {
    return (
      <>
        {files.map((file) => (
          <tr key={file.id}>
            <td >
              <input
                type="checkbox"
                checked={fileIds.includes(file.id)}
                onChange={(e) => toggleFileSelection(file.id, e.target.checked)}
              />
            </td>
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>
              <FolderIcon />
              {file.name}
            </td>
            
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>{file.orginal_name}</td>
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>{file.updated}</td>
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>{file.created}</td>
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>
              <span style={{ fontWeight: "bold" }}>{activeTab}</span>
            </td>
            <td >
              <div className="dropdown-wrapper">
                <button style={{
                  backgroundColor: theme.palette.background.default,
                  color: theme.palette.text.secondary,
                }}
                  className="dropdown-button"
                  onClick={() =>
                    setDropdownIndex(dropdownIndex === file.id ? null : file.id)
                  }
                >
                  ...
                </button>
                {dropdownIndex === file.id && (
                  <ul style={{
                    backgroundColor: theme.palette.background.default,
                    color: theme.palette.text.secondary,
                  }}
                    className="dropdown-menu">
                    {activeTab !== "pending" && (
                      <li onClick={()=>{handleDelete(file.id)}}>Delete</li>

                    )}
                    {activeTab !== "pending" && (
                      <li onClick={() => navigate(`/Backup/${file.id}`)}>Backup verision</li>

                    )}
                    {activeTab !== "pending" && (
                      <li onClick={
                        ()=>{
                          serenamefileid(file.id)
                          setIsRenameModalOpen(true)
                        }
                      }>rename</li>
                    )}
                    {activeTab !== "pending" && (
                      <li onClick={() => onDetailsClick(file)}>Report  </li>

                    )}
                    {activeTab !== "pending" && (
                      <li onClick={() => {
                        if (activeTab === "free" || activeTab === "Free") { reservedFile(file.id, file.name) }
                        else if (activeTab === "reserved") {
                          downloadFile(file.id, file.name)
                        }

                      }}>Download</li>
                    )}
                    {activeTab === "free" && (
                      <li onClick={() => resFiles([file.id])}>Reserve</li>
                    )}
                    {activeTab === "reserved" && (
                      <li onClick={() => relFiles([file.id])}>Release</li>
                    )}
                    {activeTab === "pending" && (
                      <li onClick={() => handleAccept(file.id)}>Accept</li>
                    )}{activeTab === "pending" && (
                      <li onClick={() => handleReject(file.id)}>Reject</li>
                    )}
                  </ul>
                )}
              </div>
            </td>
          </tr>
        ))}
      </>
    );
  };

  const renderformemberFiles = (files) => {
    return (
      <>
        {files.map((file) => (
          <tr key={file.id}>
            <td >
              <input
                type="checkbox"
                checked={fileIds.includes(file.id)}
                onChange={(e) => toggleFileSelection(file.id, e.target.checked)}
              />
            </td>
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>
              <FolderIcon />
              {file.name}
            </td>
            
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>{file.orginal_name}</td>
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>{file.updated}</td>
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>{file.created}</td>
            <td style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>
              <span style={{ fontWeight: "bold" }}>{activeTab}</span>
            </td>
            <td >
              <div className="dropdown-wrapper">
                <button style={{
                  backgroundColor: theme.palette.background.default,
                  color: theme.palette.text.secondary,
                }}
                  className="dropdown-button"
                  onClick={() =>
                    setDropdownIndex(dropdownIndex === file.id ? null : file.id)
                  }
                >
                  ...
                </button>
                {dropdownIndex === file.id && (
                  <ul style={{
                    backgroundColor: theme.palette.background.default,
                    color: theme.palette.text.secondary,
                  }}
                    className="dropdown-menu">

                      <li onClick={() => navigate(`/Backup/${file.id}`)}>Backup verision</li>

                   
                      <li onClick={() => onDetailsClick(file)}>Report  </li>
                      {activeTab !== "pending" && (
                      <li onClick={() => {
                        if (activeTab === "free" || activeTab === "Free") { reservedFile(file.id, file.name) }
                        else if (activeTab === "reserved") {
                          downloadFile(file.id, file.name)
                        }

                      }}>Download</li>
                    )}
                    {activeTab === "free" && (
                      <li onClick={() => resFiles([file.id])}>Reserve</li>
                    )}
                    {activeTab === "reserved" && (
                      <li onClick={() => relFiles([file.id])}>Release</li>
                    )}
                    
                  </ul>
                )}
              </div>
            </td>
          </tr>
        ))}
      </>
    );
  };
  return (
    <div className="files-tables">
      <div className="upload">
        <div className="upload-buttons">
          Files
          <button className="file" onClick={() => setIsModalOpen(true)}>
            Upload File
          </button>
          <button onClick={selectAllFiles}>Select All</button>
          <button onClick={deselectAllFiles}>Deselect All</button>

          
          { fileIds.length > 0 && (
            <button onClick={() => resFiles(fileIds)}>Reserve Selected</button>
          )}
          { fileIds.length > 0 && (
            <button onClick={() => relFiles(fileIds)}>Release Selected</button>
          )}
        </div>
      </div>
{
   userRole !=="member" && ( <Box sx={{ borderBottom: 0, borderColor: "divider" }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Free" value="free" />
          <Tab label="Pending" value="pending" />
          <Tab label="Reserved" value="reserved" />
        </Tabs>
      </Box>)}
      {
   userRole ==="member" && ( <Box sx={{ borderBottom: 0, borderColor: "divider" }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Free" value="free" />
          <Tab label="Reserved" value="reserved" />
        </Tabs>
      </Box>)}

      <table className="file-table">
        <thead>
          <tr>
            <th style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}></th>
            <th style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>Name</th>
            
            <th style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>Original Name</th>
            <th style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>Modified</th>
            <th style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>Created</th>
            <th style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>Status</th>
            <th style={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.secondary,
            }}>Actions</th>
          </tr>
        </thead>
        <tbody>{userRole==="member"?activeTab==="free"? renderformemberFiles(freeFile):renderformemberFiles(resFile):renderFiles(files[activeTab] || [])}</tbody>
      </table>
      {/* مودال رفع الملفات */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ width: "auto" }}>
            <h3>Upload File</h3>
            <input
              type="text"
              placeholder="اسم الملف"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
            />
            <input
              type="file"
              onChange={handleFileSelect}
              style={{ display: "block", marginBottom: "10px" }}
            />
            {selectedFile && (
              <div className="file-preview">
                <h4>Selected File</h4>
                <p>Name: {selectedFile.name}</p>
                <p>Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            )}
            <button onClick={handleAddFile}>
              {loadingFileAdd ? (
                <CircularProgress style={{ color: "#ffffff" }} />
              ) : (
                "Upload"
              )}
            </button>
          </div>
        </div>
      )}
        {isRenameModalOpen && (
                  <div className="modal-overlay" onClick={() => setIsRenameModalOpen(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                      <h3>rename file</h3>
                      <input
                        type="text"
                        placeholder="Enter group name"
                        onChange={(e) => { setREFileName(e.target.value) }}
                      />
                      <button onClick={handleReNameFile} style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
                        {loadingFileAdd ? (
                          <CircularProgress style={{ color: "#ffffff" }} />
                        ) : (
                          "rename"
                        )}
                      </button>
                    </div>
                  </div>
                )}

    </div>
  );
};

export default FileTable;
