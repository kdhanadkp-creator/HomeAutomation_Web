// ==========================================
// SmartNest - Firebase Script
// ==========================================

// ---------- Firebase Configuration ----------

const firebaseConfig = {

  apiKey: "AIzaSyBEAnbJBkSIX2njVO6BtoPTA--Oc4jDLzc",

  authDomain: "homeautomation-46e65.firebaseapp.com",

  databaseURL: "https://homeautomation-46e65-default-rtdb.europe-west1.firebasedatabase.app",

  projectId: "homeautomation-46e65",

  storageBucket: "homeautomation-46e65.firebasestorage.app",

  messagingSenderId: "1040508540505",

  appId: "1:1040508540505:web:bd1929285d2147b1c88348"

};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Database
const database = firebase.database();
// ==========================================
// ESP32 Heartbeat Variables
// ==========================================

let lastHeartbeat = 0;

let lastHeartbeatTime = Date.now();

// ==========================================
// LOGIN
// ==========================================

function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    firebase.auth().signInWithEmailAndPassword(email, password)

    .then(() => {

        console.log("Welcome to SmartNest");

    })

    .catch((error) => {

        alert(error.message);

    });

}

// ==========================================
// LOGOUT
// ==========================================

function logout(){

    firebase.auth().signOut();

}

// ==========================================
// CHECK LOGIN
// ==========================================

firebase.auth().onAuthStateChanged(function(user){

    if(user){

        document.getElementById("loginPage").style.display="none";

        document.getElementById("homePage").style.display="block";

        startListener();

    }

    else{

        document.getElementById("loginPage").style.display="flex";

        document.getElementById("homePage").style.display="none";

    }

});

// ==========================================
// TOGGLE RELAY
// ==========================================

function toggleRelay(relay,state){

    database.ref("relay/relay"+relay).set(state ? 1 : 0);

}

// ==========================================
// FIREBASE LISTENER
// ==========================================

function startListener(){

// Relay Listener

database.ref("relay").on("value",function(snapshot){

if(snapshot.exists()){

let data=snapshot.val();

updateCard(1,data.relay1);

updateCard(2,data.relay2);

updateCard(3,data.relay3);

updateCard(4,data.relay4);

}

});


// Heartbeat Listener

database.ref("status/heartbeat").on("value",function(snapshot){

if(snapshot.exists()){

let hb=snapshot.val();

if(hb!=lastHeartbeat){

lastHeartbeat=hb;

lastHeartbeatTime=Date.now();

}

}

});

}


// ==========================================
// UPDATE CARD UI
// ==========================================

function updateCard(relay,value){

let sw=document.getElementById("relay"+relay);

let status=document.getElementById("status"+relay);

let card=document.getElementById("card"+relay);

let icon=document.getElementById("icon"+relay);

if(sw){

sw.checked=(value==1);

}

if(value==1){

status.innerHTML="🟢 ON";

status.classList.remove("off");

status.classList.add("on");

if(card){

card.classList.add("active-card");

}

if(icon){

icon.classList.add("active-icon");

}

}

else{

status.innerHTML="🔴 OFF";

status.classList.remove("on");

status.classList.add("off");

if(card){

card.classList.remove("active-card");

}

if(icon){

icon.classList.remove("active-icon");

}

}

// Update Dashboard
updateDashboard();

}

// ==========================================
// DASHBOARD UPDATE
// ==========================================

function updateDashboard(){

let total = 4;

let on = 0;

for(let i=1;i<=4;i++){

let sw=document.getElementById("relay"+i);

if(sw && sw.checked){

on++;

}

}

document.getElementById("totalDevices").innerHTML = total;

document.getElementById("devicesON").innerHTML = on;

document.getElementById("devicesOFF").innerHTML = total-on;

document.getElementById("espStatus").innerHTML = "🟢 ONLINE";

}
// ==========================================
// ESP32 ONLINE/OFFLINE CHECK
// ==========================================

setInterval(function(){

let diff = Date.now() - lastHeartbeatTime;

let esp = document.getElementById("espStatus");

if(diff < 10000){

esp.innerHTML="🟢 ONLINE";

esp.style.color="#22c55e";

}
else{

esp.innerHTML="🔴 OFFLINE";

esp.style.color="#ef4444";

}

},1000);