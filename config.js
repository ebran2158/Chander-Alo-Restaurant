/* ============================================================
   CHANDER ALO CAFE & RESTAURANT — SITE CONFIG
   এই ফাইলে আপনার রেস্টুরেন্টের নিজস্ব তথ্য বসান।
   ============================================================ */

const SITE_CONFIG = {
  // রেস্টুরেন্টের সঠিক লোকেশন (Google Maps-এ পিন ড্রপ করে lat,lng কপি করুন)
  // এখন Haroa টাউনের আনুমানিক কো-অর্ডিনেট বসানো আছে — এটা বদলাতেই হবে
  restaurantLat: 22.634556,
  restaurantLng: 88.683466,

  // অর্ডার করতে হলে কাস্টমারকে রেস্টুরেন্টের কত কিমি-র মধ্যে থাকতে হবে
  maxOrderDistanceKm: 0.5,

  // ফোন নম্বর — অবশ্যই বদলে দিন
  phone: "+91XXXXXXXXXX",

  // UPI ID — অনলাইন পেমেন্টের জন্য (আপনার GPay/PhonePe/Paytm UPI ID)
  upiId: "yourupi@bank",

  // মোট কয়টা টেবিল আছে (ম্যানুয়াল সিলেক্ট করার জন্য, QR না থাকলে)
  totalTables: 12,

  // Firebase কনফিগ (Chander Alo Restaurant প্রজেক্ট থেকে বসানো হয়েছে)
  firebase: {
    apiKey: "AIzaSyDYIvB4jBQDoyo5sIoucVrUuwpQRuqASMQ",
    authDomain: "chander-alo-restaurant.firebaseapp.com",
    projectId: "chander-alo-restaurant",
    storageBucket: "chander-alo-restaurant.firebasestorage.app",
    messagingSenderId: "230355573288",
    appId: "1:230355573288:web:264adb8b9585c45f27331d"
  }
};
