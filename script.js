// Firebase Configuration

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

const database = firebase.database();

// Relay ON
function relayON(relay)
{
    console.log("Relay", relay, "ON button pressed");

    database.ref("relay/relay" + relay).set(1)
    .then(() => {
        console.log("Relay", relay, "updated to 1");
        alert("Relay " + relay + " ON");
    })
    .catch((error) => {
        console.log(error);
        alert(error);
    });
}

function relayOFF(relay)
{
    console.log("Relay", relay, "OFF button pressed");

    database.ref("relay/relay" + relay).set(0)
    .then(() => {
        console.log("Relay", relay, "updated to 0");
        alert("Relay " + relay + " OFF");
    })
    .catch((error) => {
        console.log(error);
        alert(error);
    });
}

// =========================
// LOGIN FUNCTION
// =========================

function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    firebase.auth().signInWithEmailAndPassword(email, password)
    .then((userCredential) => {

        alert("Login Successful");

        document.getElementById("loginPage").style.display = "none";

        document.getElementById("homePage").style.display = "block";

    })
    .catch((error) => {

        alert(error.message);

    });

}

// =========================
// KEEP USER LOGGED IN
// =========================

firebase.auth().onAuthStateChanged(function(user) {

    if (user) {

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("homePage").style.display = "block";

    } else {

        document.getElementById("loginPage").style.display = "block";
        document.getElementById("homePage").style.display = "none";

    }

});