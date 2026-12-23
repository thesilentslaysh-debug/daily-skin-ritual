self.addEventListener('notificationclick',event=>{event.notification.close();event.stopImmediatePropagation();event.waitUntil(clients.openWindow(new URL('./',self.location.href).href));});
importScripts('https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey": "AIzaSyCExgaNF_Ev6vjkv2FvFQFGumlWz9J9i5Y", "authDomain": "daily-skin-ritual.firebaseapp.com", "projectId": "daily-skin-ritual", "storageBucket": "daily-skin-ritual.firebasestorage.app", "messagingSenderId": "967346962664", "appId": "1:967346962664:web:b07776189b9e642166895d"});
firebase.messaging();
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
