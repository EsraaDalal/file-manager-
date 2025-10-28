import React, { useContext, useEffect, useState } from 'react';
import Pusher from 'pusher-js';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
import NotificationsPage from './NotificationsPage';


const Notifications = ({ userId }) => {
   
    useEffect(() => {
       
        if (isNaN(userId)) {
            console.error('Invalid userId after extraction:', userId);
            return;
        }
        Pusher.logToConsole = true;
        
        const pusher = new Pusher('155042ea2a8e094b79c8', {
            cluster: 'us2',
            encrypted: true,
            disableStats: true,
            enabledTransports: ['ws', 'wss'], 
            activityTimeout: 30000,
            pongTimeout: 60000, 
            debug: true,
            forceTLS: true,
        });
        
        pusher.connection.bind('error', (err) => {
            console.error('Pusher connection error:', err);
        });
        pusher.connection.bind('state_change', (state) => {
            console.log(`Connection state changed from ${state.previous} to ${state.current}`);
        });
       
        const channel = pusher.subscribe(`notifications.${userId}`);
        

         const groupChannel = pusher.subscribe('notifications.group');
        console.log('Subscribed to group channel:', 'notifications.group');

console.log('Subscribed to channel:', `notifications.${userId}`);

channel.bind_global((eventName, data) => {
    console.log('Global Event:', eventName, data);
    if (eventName === 'GroupInvitationEvent') {
        console.log('GroupInvitationEvent received with data:', data);
    }
});

        channel.bind('App\\Events\\GroupInvitationEvent', (data) => {
            if (!data) {
                console.error('Received empty data for GroupInvitationEvent');
                return;
            }
            console.log('Received notification:', data);
           
            // عرض الإشعار باستخدام Toast
            toast.info(data.message2, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
               
            });
            
        });
          // التعامل مع إشعار FilesReleaseEvent
          groupChannel.bind('App\\Events\\FilesReleaseEvent', (data) => {
            if (!data) {
                console.error('Received empty data for FilesReleaseEvent');
                return;
            }
            console.log('FilesReleaseEvent received:', data);

            // عرض الإشعار باستخدام Toast
            toast.success(data.message, {
                position: 'top-right',
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        });

        // التعامل مع إشعار FilesReservedEvent
        groupChannel.bind('App\\Events\\FilesReservedEvent', (data) => {
            if (!data) {
                console.error('Received empty data for FilesReservedEvent');
                return;
            }
            console.log('FilesReservedEvent received:', data);

            // عرض الإشعار باستخدام Toast
            toast.warning(data.message, {
                position: 'top-right',
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        });


     
        return () => {
            pusher.unsubscribe(`notifications.${userId}`);
            pusher.unsubscribe(`notifications.group`);
        };
    }, [userId]);

    return null;
};

export default Notifications;
