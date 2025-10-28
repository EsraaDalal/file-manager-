import React, { useState, useEffect } from 'react';
import '../invitaition/Invitation.css';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { LinearProgress } from '@mui/material';

const Invitation = () => {
  const parms = useParams();

  const [users, setUsers] = useState([]); 
  const [filteredUsers, setFilteredUsers] = useState([]); 
  const [members, setMembers] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [invitLoading, setInvitLoading] = useState(false);
  const token = JSON.parse(localStorage.getItem('token'));

  useEffect(() => {
    getUsers();
    getMembers();
  }, []);

  const getUsers = () => {
    setLoading(true);
    axios
      .get('http://127.0.0.1:8000/api/getAllUser', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((value) => {
        setUsers(value.data.data);
        setFilteredUsers(value.data.data); 
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        toast.error('حدث خطأ');
      });
  };

  const getMembers = () => {
    axios
      .get(`http://127.0.0.1:8000/api/getMembersByGroup?group_id=${parms.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((value) => {
        setMembers(value.data.data);
      })
      .catch((error) => {
        toast.error('حدث خطأ عند جلب الأعضاء');
      });
  };

  const searchuser = () => {
    if (!userEmail.trim()) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(userEmail.toLowerCase()) ||
        user.email.toLowerCase().includes(userEmail.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  const inviteUser = (userId) => {
    setInvitLoading(true);
    const data = new FormData();
    data.append('group_id', parms.id);
    data.append('invitee_id', userId);

    axios
      .post('http://127.0.0.1:8000/api/sendInvitation', data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        setInvitLoading(false);
        toast.success('تم إرسال الدعوة');
        getMembers(); 
      })
      .catch(() => {
        setInvitLoading(false);
        toast.error('حدث خطأ');
      });
  };

  const removeMember = (userId) => {
    setInvitLoading(true);
    axios
      .delete(`http://127.0.0.1:8000/api/removeMember?group_id=${parms.id}&user_id=${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        setInvitLoading(false);
        toast.success('تمت إزالة العضو');
        getMembers(); 
      })
      .catch(() => {
        setInvitLoading(false);
        toast.error('حدث خطأ عند الإزالة');
      });
  };
useEffect(()=>{
  return () => {
    toast.dismiss();
  };
},[])
  const isMember = (userId) => members.some((member) => member.id === userId);

  return (
    <div>
      {invitLoading && <LinearProgress style={{ color: '#8b6bc7' }} />}
      <div className="headerSearchContainer">
        <input
          className="headerSearch"
          placeholder="search here please....."
          onChange={(e) => setUserEmail(e.target.value)}
        />
        <SearchIcon className="searchIcon" />
        <button className="searchButton" onClick={searchuser}>
          Search
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th></th>
            <th>id</th>
            <th>Name</th>
            <th>email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <AccountCircleIcon />
                </td>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  {isMember(user.id) ? (
                    <button className='members' onClick={() => removeMember(user.id)}>Remove</button>
                  ) : (
                    <button onClick={() => inviteUser(user.id)}>Invite</button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Invitation;
