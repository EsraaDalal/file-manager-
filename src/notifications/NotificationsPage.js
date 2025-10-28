import React, { useContext, useEffect, useState } from "react";

import './NotificationsPage.css';
import { toast } from "react-toastify";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useTheme } from "@emotion/react";
const NotificationsPage = () => {
   const [notifications,setnotificaton]=useState([])
    const token = JSON.parse(localStorage.getItem('token'));
  const [invitLoading, setLoading] = useState(false);
  const invint = localStorage.getItem('invint');
     console.log(invint)
     const theme = useTheme(); 
    // دالة لقبول الإشعار
    
        const getnotifications = () => {
            axios
              .get("http://127.0.0.1:8000/api/getNotifications", {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              })
              .then((value) => {
                setnotificaton(value.data.data);
                console.log(value.data.data)
              })
              .catch((error) => {
                toast.error('حدث خطأ عند جلب الأعضاء');
              });
          };

          useEffect(() => {
            getnotifications()
           }, []);

    const handleAccept = (invitationId) => {
        const data = new FormData();
        data.append('status', 'accepted');
        axios
            .post(`http://127.0.0.1:8000/api/acceptInvitation/${invitationId}`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                toast.success('تم قبول الدعوة');
            })
            .catch(() => {
                toast.error('حدث خطأ');
            });
    };


    // دالة لرفض الإشعار
    const handleReject = (invitationId) => {
        const data = new FormData();
        data.append('status', 'rejected');
        axios
            .post(`http://127.0.0.1:8000/api/rejectInvitation/${invitationId}`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then(() => {
                toast.success('تم رفض الدعوة');
            })
            .catch(() => {
                toast.error('حدث خطأ');
            });
    };

    return (
        <div  style={{
            backgroundColor: theme.palette.background.paper,
            color: theme.palette.text.primary,
          }} className="notifications-page">
            <h1  style={{
                    backgroundColor: theme.palette.background.paper,
                    color: theme.palette.text.primary,
                  }}>Notifications</h1>
            {notifications.length === 0 ? (
                <p>No notifications</p>
            ) : (
                <ul>
    {notifications.map((notification, index) => (
        <li key={index} className="notification-item">
            <span>{notification.message || "No message provided"}</span>

            {notification.type === "invitation" && (
                <div className="notification-actions">
                    <button
                        className="accept-btn"
                        onClick={() => handleAccept(notification.invitation_id)}
                    >
                        Accept
                    </button>
                    <button
                        className="reject-btn"
                        onClick={() => handleReject(notification.invitation_id)}
                    >
                        Reject
                    </button>
                </div>
            )}
        </li>
    ))}
</ul>

            )}
           
        </div>
    );
};

export default NotificationsPage;
