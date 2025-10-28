import React, { useState ,useEffect} from 'react'
import '../invitaition/Invitation.css'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import MembersDetiles from './MembersDetiles';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { LinearProgress } from '@mui/material';

const Members = () => {
  const [selectedMember, setSelectedMember] = useState({});
  const [isModalOpenreport, setIsModalOpenreport] = useState(false);

 
  const parms = useParams();
  const token = JSON.parse(localStorage.getItem('token'));

const [loading,setLoading]=useState(false);
const [member,setMembers]=useState([])
const getMembers = () => {
  setLoading(true)
  axios
    .get(`http://127.0.0.1:8000/api/getMembersByGroup?group_id=${parms.id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((value) => {

      setMembers(value.data.data);
      setLoading(false)
    })
    .catch((error) => {
      console.log(error.data)
      setLoading(false)
      toast.error('حدث خطأ عند جلب الأعضاء');
    });
};
const [removeLoading, setRemoveLoading] = useState(false);

const removeMember = (userId) => {
  setRemoveLoading(true);
  axios
    .delete(`http://127.0.0.1:8000/api/removeMember?group_id=${parms.id}&user_id=${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(() => {
      setRemoveLoading(false);
      toast.success('تمت إزالة العضو');
      getMembers(); 
    })
    .catch(() => {
      setRemoveLoading(false);
      toast.error('حدث خطأ عند الإزالة');
    });
};

useEffect(()=>{
  getMembers()
  return () => {
    toast.dismiss();
  };
},[])


  return (
    <div>
            {removeLoading && <LinearProgress style={{ color: '#8b6bc7' }} />}

      <table>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>email</th>
            <th>role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {member.map((user) => (
            <tr key={user.id}>
              <td>

              </td>
              <td><AccountCircleIcon />{user.name}</td>
              <td>{user.email}</td>
              <td>{user.user_role}</td>
              <td>

                <button onClick={() => {setSelectedMember(user)
                  setIsModalOpenreport(true)
                }

                  
                }>
                  Report
                </button>
                
                {/* <button >
                  Report
                </button> */}

                <button className='members' onClick={()=>{removeMember(user.id)}} >
                  Delete
                </button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <MembersDetiles member={selectedMember} setIsModalclosedreport={()=>{
        setIsModalOpenreport(false)
      }}  isModalOpenreport={isModalOpenreport} groubId={parms.id}/>
    </div>
  )
}

export default Members
