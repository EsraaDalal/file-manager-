import React, { useState, useEffect } from 'react'
import FileTable from './FileTable ';
import FileDetails from './FileDetails';

import '../filemanger/filemang.css'
import file from '../image/file.svg'
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@emotion/react';
import axios from 'axios';
import { toast } from 'react-toastify';
import CircularProgress from '@mui/material/CircularProgress';
import { LinearProgress } from '@mui/material';


const filesData = {
  Documents: [
    { uri: "/files/3.jpg", name: "Sample1.docx", size: "22 KB", modified: "2020-07-02", status: "Block" },
    { uri: "/files/test.pdf", name: "Sample2.docx", size: "15 KB", modified: "2021-05-10", status: "Available" },
  ],
  Documents2: [
    { uri: "/files/3.jpg", name: "Sample1.docx", size: "22 KB", modified: "2020-07-02", status: "Block" },
    { uri: "/files/test.pdf", name: "Sample2.docx", size: "15 KB", modified: "2021-05-10", status: "Available" },
  ],
  Documents3: [
    { uri: "/files/3.jpg", name: "Sample1.docx", size: "22 KB", modified: "2020-07-02", status: "Block" },
    { uri: "/files/test.pdf", name: "Sample2.docx", size: "15 KB", modified: "2021-05-10", status: "Available" },
  ],
  Documents4: [
    { uri: "/files/3.jpg", name: "Sample1.docx", size: "22 KB", modified: "2020-07-02", status: "Block" },
    { uri: "/files/test.pdf", name: "Sample2.docx", size: "15 KB", modified: "2021-05-10", status: "Available" },
  ],
  Documents5: [
    { uri: "/files/3.jpg", name: "Sample1.docx", size: "22 KB", modified: "2020-07-02", status: "Block" },
    { uri: "/files/test.pdf", name: "Sample2.docx", size: "15 KB", modified: "2021-05-10", status: "Available" },
  ],
  Documents50: [
    { uri: "/files/3.jpg", name: "Sample1.docx", size: "22 KB", modified: "2020-07-02", status: "Block" },
    { uri: "/files/test.pdf", name: "Sample2.docx", size: "15 KB", modified: "2021-05-10", status: "Available" },
  ],
  Music: [],
};

const Filemang = () => {
  useEffect(() => {
    getAllGroups();
  }, [])
  const token = JSON.parse(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [groups, setGroups] = useState([]);

  const navigate = useNavigate();

  const [currentFolder, setCurrentFolder] = useState(null);
  const [dropdownIndex, setDropdownIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState({});
  const [fileReportOpen,sefileReportOpen]=useState(false)
  const [isModalOpenreport, setIsModalOpenreport] = useState(false);
  const [isModalOpenRenem, setIsModalOpenRenem] = useState(false);
  const[user_role,setuser_role]=useState("")
  const[freefile,setFreeFile]=useState([])
  const[resFile,setResFile]=useState([])
  const[groupId,steGroupId]=useState(null)
  const toggleDropdown = (folder) => {
    setDropdownIndex(dropdownIndex === folder ? null : folder);
  };
const [loadingGetFolder,setLoadingGetFolder]=useState(false);
const leaveGroub=(leavegroubId)=>{
  setLoadingGetFolder(true)
   console.log("start")
axios.delete(`http://127.0.0.1:8000/api/leaveGroup?group_id=${leavegroubId}`,{headers: {
  Authorization: `Bearer ${token}`,
}},).then((value)=>{
  setLoadingGetFolder(false)
  toast.success("تم مغادرة الغروب")
  getAllGroups();


}).catch((erorr)=>{
  toast.error("حدث خطأ")
  setLoadingGetFolder(false)

})
}
  const handleFolderClick = (folderId ,userRole) => {
    setuser_role(userRole)
    console.log(userRole)
    steGroupId(folderId)
    setLoadingGetFolder(true)
    axios.get(`http://127.0.0.1:8000/api/getFilesForGroup?group_id=${folderId}&status`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((value)=>{
      setCurrentFolder(value.data.data);
      setLoadingGetFolder(false)

    }).catch((error)=>{
      console.log(error)
      toast.error("حدث خطأ")
      setLoadingGetFolder(false)
      setCurrentFolder({});

    })
    if(userRole==="member"){
      console.log(user_role)
      axios.get(`http://127.0.0.1:8000/api/getFilesForGroup?group_id=${folderId}&status=free`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((value)=>{
        console.log(value.data.data)

        setFreeFile(value.data.data);
        setLoadingGetFolder(false)
  
      }).catch((error)=>{
        console.log(error)
        toast.error("حدث خطأ")
        setLoadingGetFolder(false)
        setFreeFile([]);
  
      })
      axios.get(`http://127.0.0.1:8000/api/getFilesForGroup?group_id=${folderId}&status=reserved`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((value)=>{
        console.log(value.data.data)
        setResFile(value.data.data);
        setLoadingGetFolder(false)
  
      }).catch((error)=>{
        console.log(error)
        toast.error("حدث خطأ")
        setLoadingGetFolder(false)
        setResFile([]);
  
      })
    
    }
   // setCurrentFolder(folderId);
  };
  const [groupName, groupNameSet] = useState("");
  const [loadinCreateGroup, SetLoadingCreateGroup] = useState(false);

  const handleAddGroup = () => {
    if (groupName !== "") {
      SetLoadingCreateGroup(true)
      const data = new FormData();
      data.append("group_name", groupName);
      axios.post("http://127.0.0.1:8000/api/createGroup", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((value) => {
        SetLoadingCreateGroup(false)

        console.log(value.data)
        getAllGroups();
        toast.success(
          "تم الانشاء بنجاح"
        );
        setIsModalOpen(false);
      }).catch((error) => {
        SetLoadingCreateGroup(false)

        toast.error(
          "حدث خطأ"
        );
      })

    } else {
      SetLoadingCreateGroup(false)

      toast.warning(
        "ادخل الحقل"

      )
    }
  };

  const handleReportGroup = () => {
    setIsModalOpenreport(false);
  };
  const [renameGroupName, renameGroupNameSet] = useState("");
  const [loadinrenameGroup, SetLoadingrenameGroup] = useState(false);

  const handleRenemGroup = (id) => {
    if (renameGroupName !== "") {
      SetLoadingrenameGroup(true)
      const data = new FormData();
      data.append("group_name", renameGroupName);
      axios.post(`http://127.0.0.1:8000/api/updateGroup/${id}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((value) => {
        SetLoadingrenameGroup(false)

        console.log(value.data)
        getAllGroups();
        toast.success(
          "تم تغيير بنجاح"
        );
        setIsModalOpenRenem(false);
      }).catch((error) => {
        SetLoadingrenameGroup(false);

        toast.error(
          "حدث خطأ"
        );
      })

    } else {
      SetLoadingrenameGroup(false);

      toast.warning(
        "ادخل الحقل"

      )
    }
  };

  const getAllGroups = () => {
    setLoading(true);
    axios
      .get('http://127.0.0.1:8000/api/getMyGroups', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log(response.data.data)
        console.log(token)
        setGroups(response.data.data);
        setLoading(false);
        // console.log("hhh")
      })
      .catch((error) => {
        setLoading(false);
        setGroups([]);
        toast.error('حدث خطأ تأكد من الاتصال');
      });
  };
  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);
  const [isDeleteLoading, setDeleteLoading] = useState(false);

  const handleDelete = (id) => {
    setDeleteLoading(true)
    axios.delete(`http://127.0.0.1:8000/api/deleteGroup/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((value) => {
      setDeleteLoading(false)

      console.log(value.data)
      getAllGroups();
      toast.success(
        "تم الحذف بنجاح"
      );
      setIsModalDeleteOpen(false);
    }).catch((error) => {
      setDeleteLoading(false);

      toast.error(
        "حدث خطأ"
      );
    })

  }

  // تشغيل جلب البيانات عند تحميل الصفحة
  useEffect(() => {
    getAllGroups();
    return () => {
      toast.dismiss();
    };
  }, []);

  const theme = useTheme(); // الوصول إلى الثيم
  return (
    <div className="file">
      {loadingGetFolder && <LinearProgress style={{ color: '#8b6bc7' }} />}

      {!currentFolder ? (
        <div className="folders-view">
          <span style={{ color: theme.palette.secondary.main }}>Groups</span>
          {/* زر الإضافة */}
          <button className="add " onClick={() => setIsModalOpen(true)}>
            <CloudUploadIcon />
            Add Group
          </button>
          {isModalOpen && (
            <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h3>Add New Group</h3>
                <input
                  type="text"
                  placeholder="Enter group name"
                  onChange={(e) => { groupNameSet(e.target.value) }}
                />
                <button onClick={handleAddGroup} style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
                  {loadinCreateGroup ? (
                    <CircularProgress style={{ color: "#ffffff" }} />
                  ) : (
                    "Add"
                  )}
                </button>
              </div>
            </div>
          )}

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
              <CircularProgress />
            </div>
          ) : groups.length === 0 ? ( // شرط في حال عدم وجود مجموعات
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <p>لا يوجد مجموعات لعرضها</p>
            </div>
          ) : (

            <div className="folders-container">
              {groups.map((folder) => (
                <div key={folder.id} className="folder"
                  style={{
                    backgroundColor: theme.palette.background.paper,
                    color: theme.palette.text.primary,
                  }}
                >
                  <img
                    src={file}
                    alt="folder icon"
                    className="folder-icon"
                    onClick={() => {
                      setuser_role(folder.user_role)
                      console.log(folder.user_role)
                      handleFolderClick(folder.id,folder.user_role)
}
                    }
                  />
                  <div className="dropdown-wrapper-group">
                    <button
                      className="dropdown-button-group"
                      style={{
                        backgroundColor: theme.palette.background.paper,
                        color: theme.palette.text.secondary,
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleDropdown(folder);
                      }}
                    >
                      ...
                    </button>
                    {dropdownIndex === folder && (
                      <ul className="dropdown-menu-group"
                        style={{
                          backgroundColor: theme.palette.background.default,
                          color: theme.palette.text.secondary,
                        }}
                      >

  {                      folder.user_role==="owner"&&(<li onClick={() => setIsModalOpenRenem(true)}>Rename</li>
) }                       {isModalOpenRenem && (
                          <div className="modal-overlay" onClick={() => setIsModalOpenRenem(false)}>
                            <div className="modal" onClick={(e) => e.stopPropagation()}>
                              <h3>Rename The Group</h3>
                              <input
                                type="text"
                                placeholder="Enter group name"
                                onChange={(e) => { renameGroupNameSet(e.target.value) }}
                              />
                              <button onClick={() => { handleRenemGroup(folder.id) }} style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
                                {loadinrenameGroup ? (
                                  <CircularProgress style={{ color: "#ffffff" }} />
                                ) : (
                                  "Rename"
                                )}</button>
                            </div>
                          </div>
                        )}
                       {folder.user_role==="owner"&& (<li onClick={()=>{setIsModalDeleteOpen(true)}}>Delete</li>)}
                        {isModalDeleteOpen && (
                          <div className="modal-overlay" onClick={() => setIsModalDeleteOpen(false)}>
                            <div className="modal" onClick={(e) => e.stopPropagation()}>
                              <h3>Delete The Group</h3>
                              <div>are you sure you want to delete</div>
                              <button onClick={() => { handleDelete(folder.id) }} style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
                                {isDeleteLoading ? (
                                  <CircularProgress style={{ color: "#ffffff" }} />
                                ) : (
                                  "delete"
                                )}</button>
                            </div>
                          </div>
                        )}
                        {folder.user_role==="owner"&&(<li onClick={() => navigate(`/members/${folder.id}`)}>Members</li>)}
                        {folder.user_role==="owner"&&(<li onClick={() => navigate(`/invitation/${folder.id}`)}>Invitation</li>)}
                        <li onClick={()=>{leaveGroub(folder.id)}}>leave</li>
                      </ul>
                    )}
                  </div>

                  <h4>{folder.name}</h4>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div >
          <button className="back-button" onClick={() => setCurrentFolder(null)}>
            Back to Folders
          </button>

          <div className="files-view">
            <FileTable
            handleFolderClick={()=>{handleFolderClick(groupId,user_role)}}
              files={currentFolder}
              onDetailsClick={(file) => {setSelectedFile(file)
                sefileReportOpen(true)
              }}
              groupId={groupId}
              userRole={user_role}
              freeFile={freefile}
              resFile={resFile}
            />

           { <FileDetails file={selectedFile} fileReportOpen={fileReportOpen}  fileReportClose={()=>{
                            sefileReportOpen(false)

           }}/>}

          </div>
        </div>

      )}


    </div>
  );

};

export default Filemang;
