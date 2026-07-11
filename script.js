// ==========================================================================
// PREMIUM USER INTERFACE ANIMATIONS & STYLES INJECTION (PHASE 9 & 10)
// ==========================================================================
(function injectProfessionalStyles() {
    const styleBlock = document.createElement("style");
    styleBlock.innerHTML = `
        /* Phase 10 — Smooth Base Page Transitions & Card Fades */
        .room-card, .appliance-card, .status-card, .summary-card {
            transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
            opacity: 1;
            transform: translateY(0);
        }
        
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .appliance-card {
            animation: fadeInUp 0.45s ease-out both;
        }
        /* Staggered delay assignments for cards */
        .appliance-card:nth-child(1) { animation-delay: 0.05s; }
        .appliance-card:nth-child(2) { animation-delay: 0.1s; }
        .appliance-card:nth-child(3) { animation-delay: 0.15s; }
        .appliance-card:nth-child(4) { animation-delay: 0.2s; }

        /* Phase 10 — Skeleton Shimmer Effect */
        .skeleton {
            position: relative;
            overflow: hidden;
            background: rgba(255, 255, 255, 0.05) !important;
            border-color: transparent !important;
        }
        .skeleton::after {
            content: "";
            position: absolute;
            top: 0; right: 0; bottom: 0; left: 0;
            transform: translateX(-100%);
            background: linear-gradient(90deg, 
                rgba(255, 255, 255, 0) 0%, 
                rgba(255, 255, 255, 0.08) 20%, 
                rgba(255, 255, 255, 0.2) 60%, 
                rgba(255, 255, 255, 0) 100%);
            animation: shimmer 1.5s infinite;
        }
        @keyframes shimmer {
            100% { transform: translateX(100%); }
        }

        /* Phase 10 — Toggle Smooth Scale Elastic Effect */
        .switch input:checked + .slider {
            transform: scale(1.02);
            box-shadow: 0 0 12px var(--accent-glow, rgba(0, 242, 254, 0.4));
        }
        .slider {
            transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55) !important;
        }

        /* Phase 9 — Core Keyframes for Icon Animations */
        @keyframes iconRotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        @keyframes iconPulseGlow {
            0% { filter: drop-shadow(0 0 2px rgba(255, 215, 0, 0.4)); opacity: 0.85; }
            50% { filter: drop-shadow(0 0 14px rgba(255, 215, 0, 0.95)); opacity: 1; }
            100% { filter: drop-shadow(0 0 2px rgba(255, 215, 0, 0.4)); opacity: 0.85; }
        }
        @keyframes bluePulseSnow {
            0% { filter: drop-shadow(0 0 2px rgba(0, 191, 255, 0.4)); transform: scale(1); }
            50% { filter: drop-shadow(0 0 12px rgba(0, 191, 255, 0.9)); transform: scale(1.06); }
            100% { filter: drop-shadow(0 0 2px rgba(0, 191, 255, 0.4)); transform: scale(1); }
        }
        @keyframes tvGlowEffect {
            0% { filter: drop-shadow(0 0 3px rgba(123, 104, 238, 0.5)); color: #7b68ee; }
            50% { filter: drop-shadow(0 0 15px rgba(0, 255, 200, 0.85)); color: #00ffc8; }
            100% { filter: drop-shadow(0 0 3px rgba(123, 104, 238, 0.5)); color: #7b68ee; }
        }
        @keyframes plugGlowEffect {
            0% { filter: drop-shadow(0 0 2px rgba(50, 205, 50, 0.4)); }
            50% { filter: drop-shadow(0 0 12px rgba(50, 205, 50, 0.9)); color: #32cd32; }
            100% { filter: drop-shadow(0 0 2px rgba(50, 205, 50, 0.4)); }
        }
        @keyframes geyserFireEffect {
            0% { filter: drop-shadow(0 0 4px #ff4500); color: #ff4500; }
            50% { filter: drop-shadow(0 0 14px #ff8c00); color: #ff8c00; transform: translateY(-2px); }
            100% { filter: drop-shadow(0 0 4px #ff4500); color: #ff4500; }
        }
        @keyframes fridgePulseEffect {
            0% { opacity: 0.75; filter: drop-shadow(0 0 1px #e0ffff); }
            50% { opacity: 1; filter: drop-shadow(0 0 10px #00ffff); color: #00ffff; }
            100% { opacity: 0.75; filter: drop-shadow(0 0 1px #e0ffff); }
        }

        /* State-driven Class Rule Connections */
        .state-on .fa-lightbulb {
            animation: iconPulseGlow 2s infinite ease-in-out;
            color: #ffd700 !important;
        }
        .state-on .fa-fan {
            animation: iconRotate 1.2s infinite linear;
            color: #00f2fe !important;
        }
        .state-on .fa-wind {
            animation: iconRotate 1.8s infinite linear;
            color: #a1c4fd !important;
        }
        .state-on .fa-tv {
            animation: tvGlowEffect 2.5s infinite ease-in-out;
        }
        .state-on .fa-plug {
            animation: plugGlowEffect 2s infinite ease-in-out;
        }
        .state-on .fa-fire {
            animation: geyserFireEffect 1.5s infinite ease-in-out;
        }
        .state-on .fa-snowflake {
            animation: bluePulseSnow 2.2s infinite ease-in-out;
            color: #00bfff !important;
        }
    `;
    document.head.appendChild(styleBlock);
})();

// ==========================================================================
// MODULE 1 — FIREBASE INITIALIZATION & SYSTEM CONFIG
// ==========================================================================
const firebaseConfig = {
    apiKey: "AIzaSyBEAnbJBkSIX2njVO6BtoPTA--Oc4jDLzc",
    authDomain: "homeautomation-46e65.firebaseapp.com",
    databaseURL: "https://homeautomation-46e65-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "homeautomation-46e65",
    storageBucket: "homeautomation-46e65.firebasestorage.app",
    messagingSenderId: "1040508540505",
    appId: "1:1040508540505:web:bd1929285d2147b1c88348"
};

const APP_CONFIG = {
    HEARTBEAT_TIMEOUT: 12000,       
    HEARTBEAT_CHECK_INTERVAL: 2000,  
    SPLASH_DELAY: 500,              
    TOTAL_RELAYS_PER_ROOM: 4,
    STATIC_ROOMS_COUNT: 4           
};

const ROOM_CONFIG = {
    "ESP32-01": {
        name: "Living Room",
        icon: "🛋",
        devices: [
            { name: "Light", icon: "fa-lightbulb" },
            { name: "Fan", icon: "fa-fan" },
            { name: "Smart TV", icon: "fa-tv" },
            { name: "Socket", icon: "fa-plug" }
        ]
    },
    "ESP32-02": {
        name: "Bedroom",
        icon: "🛏",
        devices: [
            { name: "Light", icon: "fa-lightbulb" },
            { name: "Ceiling Fan", icon: "fa-fan" },
            { name: "Air Conditioner", icon: "fa-snowflake" },
            { name: "Socket", icon: "fa-plug" }
        ]
    },
    "ESP32-03": {
        name: "Kitchen",
        icon: "🍳",
        devices: [
            { name: "Light", icon: "fa-lightbulb" },
            { name: "Refrigerator", icon: "fa-snowflake" }, // Map to snowflake to allow beautiful breathing sync
            { name: "Exhaust Fan", icon: "fa-wind" },
            { name: "Kitchen Socket", icon: "fa-plug" }
        ]
    },
    "ESP32-04": {
        name: "Bathroom",
        icon: "🚿",
        devices: [
            { name: "Light", icon: "fa-lightbulb" },
            { name: "Water Geyser", icon: "fa-fire" },
            { name: "Exhaust Fan", icon: "fa-wind" },
            { name: "Shaver Socket", icon: "fa-plug" }
        ]
    }
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const database = firebase.database();
const auth = firebase.auth();
const devicesRef = database.ref("devices");

let homeDevicesData = {}; 
let globalHeartbeats = {};          
let isSplashHidden = false;         
let isListenerStarted = false;      

let isRoomPageContext = false;
let currentActiveRoomId = "ESP32-01"; 

// ==========================================================================
// MODULE 2 — SPLASH SCREEN CONTROL
// ==========================================================================
function hideSplashScreen() {
    if (isSplashHidden) return; 
    
    const splash = document.getElementById("splashScreen");
    if (splash) {
        isSplashHidden = true;
        splash.style.transition = `opacity ${APP_CONFIG.SPLASH_DELAY}ms ease-out`;
        splash.style.opacity = "0";
        setTimeout(() => {
            splash.style.display = "none";
        }, APP_CONFIG.SPLASH_DELAY);
    }
}

// ==========================================================================
// MODULE 3 — AUTHENTICATION ENGINE
// ==========================================================================
function login() {
    const emailInput = document.getElementById("email")?.value.trim();
    const passwordInput = document.getElementById("password")?.value.trim();
    const loginButton = document.getElementById("loginButton");
    const loginCard = document.querySelector(".login-card");

    if (!emailInput || !passwordInput) {
        triggerShakeError(loginCard);
        showToast("Please fill in all fields."); 
        return;
    }

    if (loginButton) {
        loginButton.disabled = true;
        loginButton.innerHTML = `<div class="loader" style="width:20px;height:20px;border-width:2px;margin:0;"></div> Loading...`;
    }

    auth.signInWithEmailAndPassword(emailInput, passwordInput)
        .catch((error) => {
            console.error("Auth Fail: ", error.message);
            triggerShakeError(loginCard);
            showToast(error.message); 
            resetLoginButton();       
        });
}

function logout() {
    isListenerStarted = false;      
    if (typeof devicesRef !== "undefined") {
        devicesRef.off();
    }
    auth.signOut().then(() => {
        window.location.href = "index.html";
    }).catch((error) => {
        console.error("Logout Error: ", error);
    });
}
window.logout = logout;

function resetLoginButton() {
    const loginButton = document.getElementById("loginButton");
    if (loginButton) {
        loginButton.disabled = false;
        loginButton.innerHTML = `<i class="fas fa-right-to-bracket"></i> Login`;
    }
}

function triggerShakeError(element) {
    if (!element) return;
    element.classList.add("shake");
    setTimeout(() => element.classList.remove("shake"), 400);
}

window.togglePassword = function togglePassword() {
    const passwordField = document.getElementById("password");
    const toggleButtonIcon = document.querySelector("#togglePasswordButton i");
    if (!passwordField || !toggleButtonIcon) return;

    if (passwordField.type === "password") {
        passwordField.type = "text";
        toggleButtonIcon.className = "fas fa-eye-slash";
    } else {
        passwordField.type = "password";
        toggleButtonIcon.className = "fas fa-eye";
    }
}

auth.onAuthStateChanged((user) => {
    const loginPage = document.getElementById("loginPage");
    const homePage = document.getElementById("homePage");
    const roomPage = document.getElementById("roomPage");
    const userNameHeading = document.getElementById("userName");

    isRoomPageContext = (roomPage !== null || window.location.pathname.includes("room.html"));

    if (isRoomPageContext) {
        const urlParams = new URLSearchParams(window.location.search);
        currentActiveRoomId = urlParams.get('id') || "ESP32-01";
    }

    if (user) {
        if (loginPage) loginPage.style.display = "none";
        if (!isRoomPageContext && homePage) homePage.style.display = "block";
        if (isRoomPageContext && roomPage) roomPage.style.display = "block";
        
        resetLoginButton(); 
        if (userNameHeading) {
            userNameHeading.innerText = user.displayName || "Dhanad";
        }
        
        updateGreetingMessage();
        initializeSkeletonLoader();
        startGlobalFirebaseListener();
    } else {
        if (homePage) homePage.style.display = "none";
        if (roomPage) roomPage.style.display = "none";
        
        if (isRoomPageContext) {
            window.location.href = "index.html";
            return;
        }

        if (loginPage) loginPage.style.display = "flex";
        hideSplashScreen();
    }
});

// ==========================================================================
// MODULE 4 — DYNAMIC TIMED GREETING
// ==========================================================================
function updateGreetingMessage() {
    const greetingText = document.getElementById("greetingText");
    if (!greetingText) return;

    const currentHour = new Date().getHours();
    let message = "☀️ Good Morning";

    if (currentHour >= 12 && currentHour < 16) {
        message = "🌤 Good Afternoon";
    } else if (currentHour >= 16 && currentHour < 22) {
        message = "🌆 Good Evening";
    } else if (currentHour >= 22 || currentHour < 5) {
        message = "🌙 Good Night";
    }
    greetingText.innerText = message;
}
setInterval(updateGreetingMessage, 60000);

// ==========================================================================
// MODULE 5 — SIDE MENU IMPLEMENTATION
// ==========================================================================
function openMenu() {
    const sideMenu = document.getElementById("sideMenu");
    const overlay = document.getElementById("menuOverlay");
    if (sideMenu && overlay) {
        sideMenu.classList.add("active");
        overlay.classList.add("active");
    }
}
window.openMenu = openMenu;

function closeMenu() {
    const sideMenu = document.getElementById("sideMenu");
    const overlay = document.getElementById("menuOverlay");
    if (sideMenu && overlay) {
        sideMenu.classList.remove("active");
        overlay.classList.remove("active");
    }
}
window.closeMenu = closeMenu;

// ==========================================================================
// MODULE 6 — ROOM NAVIGATION MANAGEMENT
// ==========================================================================
function openRoom(deviceId) {
    const roomName = ROOM_CONFIG[deviceId]?.name || "Unknown Room";
    window.location.href = `room.html?id=${deviceId}&name=${encodeURIComponent(roomName)}`;
}
window.openRoom = openRoom;

// ==========================================================================
// MODULE 7 — DISTRIBUTED MULTI-NODE FIREBASE LISTENER
// ==========================================================================
function startGlobalFirebaseListener() {
    if (isListenerStarted) return; 
    isListenerStarted = true;

    devicesRef.on("value", (snapshot) => {
        if (snapshot.exists()) {
            homeDevicesData = snapshot.val();
            
            Object.keys(homeDevicesData || {}).forEach((deviceId) => {
                const roomData = homeDevicesData[deviceId];
                
                trackNodeHeartbeat(deviceId, roomData.heartbeat ?? 0, roomData.online ?? false);
                
                if (!isRoomPageContext) {
                    updateRoomCardUI(deviceId, roomData);
                }
            });

            if (!isRoomPageContext) {
                updateHomeSummaryDashboard();
            } else {
                updateSpecificRoomPageUI(currentActiveRoomId, homeDevicesData[currentActiveRoomId]);
            }
            terminateSkeletonLoader();
        }
        hideSplashScreen();
    }, (error) => {
        console.error("Realtime Database Error: ", error);
        showToast("Database sync error occurred.");
        hideSplashScreen();
    });
}

// ==========================================================================
// MODULE 8 — ROOM CARD RENDERING UTILITIES
// ==========================================================================
function updateRoomCardUI(deviceId, roomData) {
    const cardElement = document.getElementById(`room-${deviceId}`);
    const textStatus = document.getElementById(`text-${deviceId}`);
    const deviceCounter = document.getElementById(`devices-${deviceId}`);
    if (!cardElement) return;

    let activeRelaysCount = 0;
    for (let i = 1; i <= APP_CONFIG.TOTAL_RELAYS_PER_ROOM; i++) {
        if (roomData[`relay${i}`] && roomData[`relay${i}`].state == 1) {
            activeRelaysCount++;
        }
    }

    if (deviceCounter) deviceCounter.innerText = activeRelaysCount;

    const timeDelta = Date.now() - (globalHeartbeats[deviceId]?.lastTimestamp || 0);
    const isOnlineNow = timeDelta < APP_CONFIG.HEARTBEAT_TIMEOUT; 

    if (isOnlineNow) {
        cardElement.classList.remove("offline");
        cardElement.classList.add("online");
        if (textStatus) textStatus.innerText = "Online";
    } else {
        cardElement.classList.remove("online");
        cardElement.classList.add("offline");
        if (textStatus) textStatus.innerText = "Offline";
    }

    const cloudOnlineState = roomData.online ?? false;
    const cloudWifiState = roomData.wifi ?? "Disconnected";

    if (isOnlineNow && (!cloudOnlineState || cloudWifiState !== "Connected")) {
        database.ref(`devices/${deviceId}`).update({
            online: true,
            wifi: "Connected"
        }).catch(err => console.error("Cloud tracking error:", err));
    } 
    else if (!isOnlineNow && (cloudOnlineState || cloudWifiState !== "Disconnected")) {
        database.ref(`devices/${deviceId}`).update({
            online: false,
            wifi: "Disconnected"
        }).catch(err => console.error("Cloud tracking error:", err));
    }
}

function trackNodeHeartbeat(deviceId, heartbeatValue, initialOnlineState) {
    if (!globalHeartbeats[deviceId]) {
        globalHeartbeats[deviceId] = { 
            lastValue: heartbeatValue, 
            lastTimestamp: initialOnlineState ? Date.now() : 0 
        };
    } else if (heartbeatValue !== globalHeartbeats[deviceId].lastValue) {
        globalHeartbeats[deviceId].lastValue = heartbeatValue;
        globalHeartbeats[deviceId].lastTimestamp = Date.now();
    } else if (!initialOnlineState) {
        globalHeartbeats[deviceId].lastTimestamp = 0;
    }
}

// ==========================================================================
// MODULE 9 — DASHBOARD AGGREGATED METRICS CALCULATOR
// ==========================================================================
function updateHomeSummaryDashboard() {
    let rawHeartbeatKeysCount = Object.keys(globalHeartbeats).length;
    let computedTotalRooms = rawHeartbeatKeysCount > 0 ? rawHeartbeatKeysCount : APP_CONFIG.STATIC_ROOMS_COUNT;
    
    let computedOnlineRoomsCount = 0;
    let totalDevicesOnCount = 0;
    let calculatedMaxDevicesCount = computedTotalRooms * APP_CONFIG.TOTAL_RELAYS_PER_ROOM;

    Object.keys(globalHeartbeats).forEach((id) => {
        const timeDelta = Date.now() - globalHeartbeats[id].lastTimestamp;
        if (timeDelta < APP_CONFIG.HEARTBEAT_TIMEOUT) { 
            computedOnlineRoomsCount++;
        }
    });

    Object.keys(homeDevicesData || {}).forEach((id) => {
        const deviceNode = homeDevicesData[id];
        for (let i = 1; i <= APP_CONFIG.TOTAL_RELAYS_PER_ROOM; i++) {
            if (deviceNode[`relay${i}`] && deviceNode[`relay${i}`].state == 1) {
                totalDevicesOnCount++;
            }
        }
    });

    const roomsOnlineText = document.getElementById("roomsOnline");
    const devicesOnText = document.getElementById("devicesOn");
    const onlineRoomsSummary = document.getElementById("onlineRooms");
    const totalOnDevicesSummary = document.getElementById("totalOnDevices");
    const totalRoomsSummary = document.getElementById("totalRooms");
    const totalDevicesSummary = document.getElementById("totalDevices");

    if (roomsOnlineText) roomsOnlineText.innerText = computedOnlineRoomsCount;
    if (devicesOnText) devicesOnText.innerText = totalDevicesOnCount;
    if (onlineRoomsSummary) onlineRoomsSummary.innerText = computedOnlineRoomsCount;
    if (totalOnDevicesSummary) totalOnDevicesSummary.innerText = totalDevicesOnCount;
    if (totalRoomsSummary) totalRoomsSummary.innerText = computedTotalRooms;
    if (totalDevicesSummary) totalDevicesSummary.innerText = calculatedMaxDevicesCount;
}

// ==========================================================================
// MODULE 10 — MACRO COMMAND QUICK ACTIONS EXTENSION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("allLightsOff")?.addEventListener("click", () => executeMacroAction("lights", 0));
    document.getElementById("allDevicesOff")?.addEventListener("click", () => executeMacroAction("all", 0));
    document.getElementById("homeMode")?.addEventListener("click", () => executeMacroPreset("home"));
    document.getElementById("awayMode")?.addEventListener("click", () => executeMacroAction("all", 0)); 
    
    initializeNativeRippleEngine();
});

function executeMacroAction(type, targetState) {
    if (!homeDevicesData || Object.keys(homeDevicesData).length === 0) return;
    
    let updates = {};
    Object.keys(homeDevicesData).forEach((deviceId) => {
        for (let i = 1; i <= APP_CONFIG.TOTAL_RELAYS_PER_ROOM; i++) {
            const isLightRelay = (i <= 2); 
            if (type === "all" || (type === "lights" && isLightRelay)) { 
                updates[`/devices/${deviceId}/relay${i}/state`] = targetState;
            }
        }
    });
    
    database.ref().update(updates)
        .then(() => showToast(`Action executed successfully.`))
        .catch(err => console.error("Macro Error: ", err));
}

// ==========================================================================
// MODULE 11 — NATIVE HARDWARE TOUCH RIPPLE ENGINE
// ==========================================================================
function initializeNativeRippleEngine() {
    document.body.addEventListener("click", (e) => {
        const targetElement = e.target.closest(".ripple-target");
        
        if (!targetElement || targetElement.disabled) return;

        const oldRipple = targetElement.querySelector(".ripple");
        if (oldRipple) oldRipple.remove();

        const rippleSpan = document.createElement("span");
        rippleSpan.classList.add("ripple");

        const dimensions = Math.max(targetElement.clientWidth, targetElement.clientHeight);
        rippleSpan.style.width = rippleSpan.style.height = `${dimensions}px`;

        const bounds = targetElement.getBoundingClientRect();
        const absoluteX = e.clientX - bounds.left - dimensions / 2;
        const absoluteY = e.clientY - bounds.top - dimensions / 2;

        rippleSpan.style.left = `${absoluteX}px`;
        rippleSpan.style.top = `${absoluteY}px`;

        targetElement.appendChild(rippleSpan);
        rippleSpan.addEventListener("animationend", () => rippleSpan.remove());
    });
}

function initializeSkeletonLoader() {
    document.querySelectorAll(".room-card, .status-card, .summary-card, .appliance-card").forEach(el => el.classList.add("skeleton"));
}

function showToast(message) {
    let container = document.getElementById("toastContainer");
    if (!container) {
        container = document.createElement("div");
        container.id = "toastContainer";
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;
    container.appendChild(toast);
    
    setTimeout(() => toast.classList.add("show"), 50);
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

function terminateSkeletonLoader() {
    document.querySelectorAll(".skeleton").forEach(el => el.classList.remove("skeleton"));
}

// ==========================================================================
// MODULE 12 — TARGETED ROOM STATUS & APPLIANCE LAYOUT INJECTOR (ANIMATED)
// ==========================================================================
function updateSpecificRoomPageUI(deviceId, roomData) {
    const roomConfig = ROOM_CONFIG[deviceId];
    if (!roomConfig) return;

    const titleHeader = document.getElementById("roomNameTitle");
    if (titleHeader) titleHeader.innerHTML = `${roomConfig.icon} ${roomConfig.name}`;

    const subtitleID = document.getElementById("roomDeviceIdSubtitle");
    if (subtitleID) subtitleID.innerText = deviceId;

    const statusHeading = document.getElementById("roomStatusHeading");
    if (statusHeading) statusHeading.innerHTML = `${roomConfig.icon} ${roomConfig.name} Status`;

    roomConfig.devices.forEach((device, index) => {
        const relayNum = index + 1;
        const cardElement = document.getElementById(`card-relay${relayNum}`);
        
        if (cardElement) {
            const textElement = cardElement.querySelector(".appliance-name");
            if (textElement) textElement.innerText = device.name;

            const iconElement = cardElement.querySelector(".appliance-icon");
            if (iconElement) {
                iconElement.className = `appliance-icon fas ${device.icon}`;
            }
        }
    });

    if (!roomData) return;

    let totalOn = 0;
    let totalOff = 0;

    for (let i = 1; i <= APP_CONFIG.TOTAL_RELAYS_PER_ROOM; i++) {
        const relayObj = roomData[`relay${i}`];
        const relayState = (relayObj && typeof relayObj === 'object') ? relayObj.state : relayObj;

        const cardElement = document.getElementById(`card-relay${i}`);
        const switchElement = document.getElementById(`switch-relay${i}`);
        const statusTextElement = document.getElementById(`status-text-relay${i}`);

        if (relayState == 1) totalOn++; else totalOff++;

        if (switchElement) switchElement.checked = (relayState == 1);
        if (statusTextElement) statusTextElement.innerText = (relayState == 1) ? "ON" : "OFF";

        if (cardElement) {
            if (relayState == 1) {
                cardElement.classList.remove("state-off");
                cardElement.classList.add("state-on"); // Powers CSS status animations
            } else {
                cardElement.classList.remove("state-on");
                cardElement.classList.add("state-off");
            }
        }
    }

    const onCounter = document.getElementById("summaryDevicesOn");
    const offCounter = document.getElementById("summaryDevicesOff");
    if (onCounter) onCounter.innerText = totalOn;
    if (offCounter) offCounter.innerText = totalOff;

    const timeDelta = Date.now() - (globalHeartbeats[deviceId]?.lastTimestamp || 0);
    const isOnline = timeDelta < APP_CONFIG.HEARTBEAT_TIMEOUT;

    // --- ROW 1: PRIMARY HARDWARE STATUS CONTROLS ---
    const mainConnectionText = document.getElementById("roomConnectionStatus");
    const mainIconIndicator = document.getElementById("powerStatusIcon");

    if (mainConnectionText) {
        mainConnectionText.innerText = isOnline ? "Online" : "Offline";
    } else {
        const textElements = document.querySelectorAll("h3, h2, div, span");
        for (let el of textElements) {
            if (el.innerText && (el.innerText.trim() === "Online" || el.innerText.trim() === "Offline")) {
                el.innerText = isOnline ? "Online" : "Offline";
                break;
            }
        }
    }
    if (mainIconIndicator) mainIconIndicator.innerText = isOnline ? "🟢" : "🔴";

    // --- ROW 2: INDEPENDENT WIFI NETWORK STATUS FINDERS ---
    let networkStatusText = document.getElementById("networkStatusText") || 
                            document.querySelector(".network-status-text");
    if (!networkStatusText) {
        const elements = document.querySelectorAll("p, span, div, small, h4, h3");
        for (let el of elements) {
            if (el.innerText && (el.innerText.trim() === "WiFi Connected" || el.innerText.trim() === "Disconnected")) {
                networkStatusText = el;
                break;
            } else if (el.innerText && el.innerText.trim() === "Network Status") {
                networkStatusText = el.parentElement.querySelector("h3, h4, div, span");
                if (networkStatusText !== el) break;
            }
        }
    }

    // --- ROW 3: BOTTOM CORNER SUMMARY STATUS CARD ---
    let roomSummaryStatusText = document.getElementById("roomSummaryStatusText") || 
                                document.getElementById("summaryRoomStatus") ||
                                document.querySelector(".room-summary-status");
    if (!roomSummaryStatusText) {
        const elements = document.querySelectorAll(".summary-card, .card, div");
        for (let el of elements) {
            if (el.innerText && el.innerText.trim().includes("Room Status")) {
                roomSummaryStatusText = el.querySelector("h3, h2, div, span") || el;
                break;
            }
        }
    }

    if (networkStatusText) {
        networkStatusText.innerText = isOnline ? "WiFi Connected" : "Disconnected";
    }
    if (roomSummaryStatusText) {
        roomSummaryStatusText.innerText = isOnline ? "Online" : "Offline";
    }
}

function toggleRoomRelay(relayNumber) {
    const switchElement = document.getElementById(`switch-relay${relayNumber}`);
    if (!switchElement) return;

    const targetState = switchElement.checked ? 1 : 0;
    const path = `/devices/${currentActiveRoomId}/relay${relayNumber}/state`;
    
    database.ref(path).set(targetState)
        .then(() => {
            showToast(`Device state synchronized layout successfully.`);
        })
        .catch((error) => {
            console.error("Relay sync error: ", error);
            switchElement.checked = !switchElement.checked;
            showToast("Hardware network unreachable.");
        });
}

window.toggleRelay = toggleRoomRelay;
window.toggleRoomRelay = toggleRoomRelay;

// ==========================================================================
// CENTRALIZED BACKGROUND MAINTENANCE LOOP
// ==========================================================================
setInterval(() => {
    if (homeDevicesData && Object.keys(homeDevicesData).length > 0) {
        Object.keys(homeDevicesData).forEach((deviceId) => {
            const roomData = homeDevicesData[deviceId];
            updateRoomCardUI(deviceId, roomData);
        });

        if (!isRoomPageContext) {
            updateHomeSummaryDashboard();
        } else {
            updateSpecificRoomPageUI(currentActiveRoomId, homeDevicesData[currentActiveRoomId]);
        }
    }
}, APP_CONFIG.HEARTBEAT_CHECK_INTERVAL);

function goBack() {
    window.location.href = "index.html";
}
window.goBack = goBack;