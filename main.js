// Full JavaScript code from assignment
const fullJS = `// Qeybta 1 — Shopping Discount Calculator
let itemPrice = 50;
let quantity = 3;
let budget = 200;
let totalCost = itemPrice * quantity;
let moneyLeft = budget - totalCost;
let canAfford = totalCost <= budget;
let discountApplied = (quantity >= 3) && (totalCost > 100);
console.log("Total cost: $" + totalCost);
console.log("Money left: $" + moneyLeft);
console.log("Can afford? " + canAfford);
console.log("Discount applied? " + discountApplied);

// Qeybta 2 — Student Pass Check
let math = 40;
let eng = 55;
let average = (math + eng)/2;
let passedMath = math >= 40;
let passedEnglish = eng >= 40;
let overallPass = passedMath && passedEnglish;
console.log("Math: " + math);
console.log("English: " + eng);
console.log("Average: " + average);
console.log("Overall Pass? " + overallPass);

// Qeybta 3 — Fruits Counter
let apple = 5;
let banana = 7;
let orange = 3;
let totalFruits = apple + banana + orange;
console.log("Apples: " + apple);
console.log("Bananas: " + banana);
console.log("Oranges: " + orange);
console.log("Total Fruits: " + totalFruits);

// Qeybta 4 — Fitness Tracker
let steps = 8000;
let goal = 10000;
let calories = 300;
let remaining = goal - steps;
console.log("Steps: " + steps);
console.log("Goal: " + goal);
console.log("Remaining: " + remaining);
console.log("Calories Burned: " + calories);

// Qeybta 5 — Battery Life
let battery = 25;
let afteronehour = battery - 10;
let lowbattery=battery<20;
let needscharging=lowbattery||afteronehour<10;
console.log("Battery: " + battery + "%");
console.log("After 1 Hour: " + afteronehour + "%");
console.log("low battery?: " + lowbattery);
console.log("needs charging?"+needscharging);

// Qeybta 6 — Routine Fudud
let alarms = 3;
let hoursSlept = 6;
console.log("Woke up after " + hoursSlept + " hours.");
let eggs = 2;
let breadSlices = 4;
console.log("Eggs + Bread = " + (eggs + breadSlices));

// Qeybta 7 — Gym Attendance Reward
let visits = 10;
let required = 12;
let missing = required - visits;
let enoughVisits = visits >= required;
let eligibleForReward = enoughVisits || visits >= (required-2);
console.log("Gym Visits: " + visits);
console.log("Visits Missing: " + missing);
console.log("Eligible for Reward? " + eligibleForReward);

// Qeybta 8— Product Price
let price = 100;
let discount = 20;
let tax = 5;
let finalPrice = price - discount + tax;
console.log("Price: " + price);
console.log("Discount: " + discount);
console.log("Tax: " + tax);
console.log("Final Price: " + finalPrice);

// Qeybta 9 — Bus check
let fare = 15;
let money = 20;
let balance = money - fare;
let enoughMoney = money >= fare;
let canTravel = enoughMoney && fare > 0;
console.log("Fare: $" + fare);
console.log("Money: $" + money);
console.log("Balance after paying: $" + balance);
console.log("Can Travel? " + canTravel);

// Qeybta 10 — Age Check
let age = 17;
let oldEnough = age >= 18;
let allowEntry = oldEnough || (age >= 16 && age < 18);
console.log("Age: " + age);
console.log("Old Enough? " + oldEnough);
console.log("Entry Allowed? " + allowEntry);

// Qeybta 11 — Temperature Check
let temperature = 30;
let isHot = temperature > 25;
let isCold = temperature < 15;
let normalWeather = !isHot && !isCold;
console.log("Temperature: " + temperature + "°C");
console.log("Is Hot? " + isHot);
console.log("Is Cold? " + isCold);
console.log("Normal Weather? " + normalWeather);

// Qeybta 12 — Traffic Light
let redLight = false;
let greenLight = true;
let canCross = greenLight && !redLight;
console.log("Can Cross? " + canCross);

// Qeybta 13 — Water Drinking Goal
let glassesDrank = 6;
let goalWater = 8;
let remainingWater = goalWater - glassesDrank;
let goalReached = glassesDrank >= goalWater;
let healthyDay = goalReached || (glassesDrank >= 6);
console.log("Glasses Drank: " + glassesDrank);
console.log("Remaining: " + remainingWater);
console.log("Healthy Day? " + healthyDay);

// Qeybta 14 — Library Book Borrowing
let borrowed = 2;
let limit = 5;
let remainingBooks = limit - borrowed;
let canBorrow = borrowed <= limit && remainingBooks > 0;
console.log("Borrowed Books: " + borrowed);
console.log("Remaining Quota: " + remainingBooks);
console.log("Can Borrow More? " + canBorrow);

// Qeybta 15 — Xisaabinta Shirkada
const shaqaalaha_1 = 160;
const shaqaalaha_2 = 160;
const faaido = 10000;
let total_mushahar = shaqaalaha_1 + shaqaalaha_2;
let faaido_kadib = faaido - total_mushahar;
console.log("Mushaharka guud: " + total_mushahar);
console.log("Faa'idada ka hartay: " + faaido_kadib);

// Qeybta 16 — Tirinta Xoolaha
let ari = prompt("Imisa ari ayaad leedahay?");
let lo = prompt("Imisa lo' ayaad leedahay?");
let xoolo = Number(ari)+Number(lo);
alert("Wadarta xoolahaagu waa " + xoolo);

// Qeybta 17 hubinta saladaha
let salaadaha_laTukado = 5;
let salaadahaMaalinlaha = 6;
let boqolkiibaTukasho = (salaadaha_laTukado/salaadahaMaalinlaha)*100;
console.log("Salaadaha Tukaday: " + salaadaha_laTukado);
console.log("Boqolkiiba: " + boqolkiibaTukasho.toFixed(2)+"%");

// Qeybta 18 — Hawlaha Maalinlaha 
let maalin = prompt("Fadlan geli maalinta maanta (sabti, axad, isniin, talaado, arbaco, qamis, jimco):").toLowerCase();
let hawl = "";
if (maalin === "sabti") hawl = "Jamacada u carar";
if (maalin === "axad") hawl = "Suuqa tag";
if (maalin === "isniin") hawl = "Ku badada ciyaar";
if (maalin === "talaado") hawl = "Dukaanka ka shaqey";
if (maalin === "arbaco") hawl = "Day habeen ledahy";
if (maalin === "qamis") hawl = "Football";
if (maalin === "jimco") hawl = "Qoys la joog";
if (hawl === "") {
    alert("Fadlan geli maalin sax ah sida sabti ilaa jimco!");
} else {
    alert("Hawsha: " + hawl);
}

//qeybta 19 soo geli magaca iyo da'da
let magac = prompt("Fadlan geli magacaaga:");
if (!isNaN(magac)) {
    alert("Magaca sax ah geli ado maahdsan!");
} else {
    let da = Number(prompt("Fadlan geli da'daada:"));
if (isNaN(da)) {
        alert("so gali da'sax ah !");
} else {
let koox = "";

if (da >= 0 && da <= 5) {
    koox = "Ilmo yar";
}
if (da >= 6 && da <= 12) {
    koox = "Carruur";
}
if (da >= 13 && da <= 17) {
    koox = "qaangaarka";
}
if (da >= 18 && da <= 35) {
    koox = "Dhallinyaro";
}
if (da >= 36 && da <= 59) {
    koox = "shaqo ka fadhiiso";
}
if (da >= 60) {
    koox = "Waayeel";
}
if (da < 0) {
    koox = "Da' khaldan laguma aqbali karo";
}
alert(magac + ", waxaad ka tirsan tahay kooxda: " + koox);
console.log(magac + ", waxaad ka tirsan tahay kooxda: " + koox);
}
}

// Qeybta 20 — Hubinta Maalmaha Firaaqada
let maalinta2 = prompt("Fadlan gali maalinta aad rabto inaad hubiso:sida sabti ilaa arbaco").toLowerCase();
let maalmahaFiraaqo = ["qamis","jimco"];
if (maalmahaFiraaqo.includes(maalinta2)) console.log("Maalinta " + maalinta2 + " waa firaaqo!");
else console.log("Maalinta " + maalinta2 + " waa shaqo ama jamacad.");

// Qeybta 21 — xisabinta maadoyinka
let java = Number(prompt("Gali dhibcaha Java 0 ilaa 100:"));
if (!(java >= 0 && java <= 100)) {
    alert("soo gali tiro sax ah 0 ilaa 100!");
}

let computerNetwork = Number(prompt("Gali dhibcaha Computer Network 0 ilaa 100:"));
if (!(computerNetwork >= 0 && computerNetwork <= 100)) {
    alert("soo gali tiro sax ah 0 ilaa 100!");
}

let introduction_toNetwork = Number(prompt("Gali dhibcaha Introduction to Network 0 ilaa 100:"));
if (!(introduction_toNetwork >= 0 && introduction_toNetwork <= 100)) {
    alert("soo gali tiro sax ah 0 ilaa 100!");
}

let english = Number(prompt("Gali dhibcaha English 0 ilaa 100:"));
if (!(english >= 0 && english <= 100)) {
    alert("soo gali tiro sax ah 0 ilaa 100!");
}

let calculus = Number(prompt("Gali dhibcaha Calculus 0 ilaa 100:"));
if (!(calculus >= 0 && calculus <= 100)) {
    alert("soo gali tiro sax ah 0 ilaa 100!");
}

let multimedia = Number(prompt("Gali dhibcaha Multimedia 0 ilaa 100:"));
if (!(multimedia >= 0 && multimedia <= 100)) {
    alert("soo gali tiro sax ah 0 ilaa 100!");
}
let tiradaMaadooyinka = 6;
let iskudar = java + computerNetwork + introduction_toNetwork + english + calculus + multimedia;
let celcelis = iskudar / tiradaMaadooyinka;
let heerka;
if (celcelis >= 90) {
    heerka = "A";
} else if (celcelis >= 80) {
    heerka = "B";
} else if (celcelis >= 70) {
    heerka = "C";
} else if (celcelis >= 60) {
    heerka = "D";
} else {
    heerka = "F - waad dhacdey fadlan ku dadaal mar kale!";
}

console.log("Java: " + java);
console.log("Computer Network: " + computerNetwork);
console.log("Introduction to Network: " + introduction_toNetwork);
console.log("English: " + english);
console.log("Calculus: " + calculus);
console.log("Multimedia: " + multimedia);
console.log("Celceliska guud: " + celcelis.toFixed(2));
console.log("Heerkaaga: " + heerka);

// Qeybta 22 
let waxbarasho = "maku qanacsanthy waxbarashada";
let count1 = 0;
while(count1 < 3){
  document.write(waxbarasho + "<br>");
  count1++;
}

document.write("<hr>");

// 23
let caqabad = "maxaa ka caawiya";
let count2 = 0;
while(count2 < 2){
  document.write(caqabad + "<br>");
  count2++;
}

document.write("<hr>");

// 24
let sual = "ka waran naftaada";
let count3 = 0;
while(count3 < 4){
  document.write(sual + "<br>");
  count3++;
}

document.write("<hr>");

// 25
let wadan = "Somalia waa dhulkeenna hooyo";
let count4 = 0;
while(count4 < 3){
  document.write(wadan + "<br>");
  count4++;
}

document.write("<hr>");

// 26
let aasas = "waxaa jira waxyaabo badan oo la barto";
let count5 = 0;
while(count5 < 2){
  document.write(aasas + "<br>");
  count5++;
}

// for loop

//27
for(let i=0; i<20; i++){
  document.write("maxa ka caawiya<br>");
}

document.write("<hr>");

//28
for(let i=0; i<4; i++){
  document.write("Welcome<br>");
}

document.write("<hr>");

//29
for(let i=0; i<3; i++){
  document.write("Somalia waa dhulkena hooyo<br>");
}

document.write("<hr>");

//30
for(let i=0; i<5; i++){
  document.write("gadaasha fiiri<br>");
}

document.write("<hr>");

//31
for(let i=0; i<10; i++){
  document.write("mustaqbal fican yelo<br>");
}

// Qeybta 32 — Login System
function showLogin() {
  document.getElementById("introPage").classList.add("hidden");
  document.getElementById("loginBox").classList.remove("hidden");
}

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");
  const CORRECT_USERNAME = "ilyaas";
  const CORRECT_PASSWORD = "12345";

  // 3 fursadood
  if (typeof login.attempts === "undefined") login.attempts = 3;

  if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("profilePage").classList.remove("hidden");
    message.textContent = "";
  } else {
    login.attempts--;
    if (login.attempts > 0) {
      message.textContent = "Username ama password waa khaldan! Fursado haray: " + login.attempts;
    } else {
      message.textContent = "Waa lagaa xannibay isku dayga. Dib u furo page-ka.";
      document.querySelector("#loginBox button").disabled = true;
    }
  }
}

function logout() {
  document.getElementById("profilePage").classList.add("hidden");
  document.getElementById("introPage").classList.remove("hidden");
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("message").textContent = "";
  login.attempts = 3;
}`;

function fillChapters() {
  let pos1 = fullJS.indexOf('// Qeybta 9');
  let text1 = fullJS.substring(0, pos1);
  document.getElementById('ch1').textContent = text1.trim();
  
  let pos2 = fullJS.indexOf('// Qeybta 9');
  let pos3 = fullJS.indexOf('// Qeybta 16');
  let text2 = fullJS.substring(pos2, pos3);
  document.getElementById('ch2').textContent = text2.trim();
  
  let pos4 = fullJS.indexOf('// Qeybta 16');
  let pos5 = fullJS.indexOf('// Qeybta 21');
  let text3 = fullJS.substring(pos4, pos5);
  document.getElementById('ch3').textContent = text3.trim();
  
  let pos6 = fullJS.indexOf('// Qeybta 21');
  let text4 = fullJS.substring(pos6);
  document.getElementById('ch4').textContent = text4.trim();
}

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('fullCode').value = fullJS;
  fillChapters();
  
  let yearEl = document.getElementById('year');
  let d = new Date();
  yearEl.textContent = d.getFullYear();
  
  let btn1 = document.getElementById('home');
  let btn2 = document.getElementById('about');
  let btn3 = document.getElementById('chapters');
  let btn4 = document.getElementById('assignment');
  
  let allNavBtns = document.querySelectorAll('.nav-btn');
  for(let i = 0; i < allNavBtns.length; i++) {
    allNavBtns[i].onclick = function() {
      let targetId = allNavBtns[i].getAttribute('data-target');
      showSection(targetId);
    };
  }
  
  let clearBtn = document.getElementById('clearBtn');
  clearBtn.onclick = function() {
    let output = document.getElementById('output');
    output.textContent = '';
  };
  
  let copyBtn = document.getElementById('copyBtn');
  copyBtn.onclick = function() {
    navigator.clipboard.writeText(fullJS);
    alert('Code copied');
  };
  
  let runBtn = document.getElementById('runBtn');
  runBtn.onclick = function() {
    runFullCode();
  };
  
  showSection('home');
});

function showSection(id){
  let homeSec = document.getElementById('home');
  let aboutSec = document.getElementById('about');
  let chaptersSec = document.getElementById('chapters');
  let assignSec = document.getElementById('assignment');
  
  homeSec.style.display = 'none';
  aboutSec.style.display = 'none';
  chaptersSec.style.display = 'none';
  assignSec.style.display = 'none';
  
  if(id === 'home') {
    homeSec.style.display = '';
  }
  if(id === 'about') {
    aboutSec.style.display = '';
  }
  if(id === 'chapters') {
    chaptersSec.style.display = '';
    fillChapters();
  }
  if(id === 'assignment') {
    assignSec.style.display = '';
    document.getElementById('fullCode').value = fullJS;
  }
  
  let btns = document.querySelectorAll('.nav-btn');
  for(let i = 0; i < btns.length; i++) {
    let btnId = btns[i].getAttribute('data-target');
    if(btnId === id) {
      btns[i].classList.add('active');
    } else {
      btns[i].classList.remove('active');
    }
  }
  
  window.scrollTo(0, 0);
}

function runChapter(chapterNum) {
  let codeId = 'ch' + chapterNum;
  let code = document.getElementById(codeId);
  let codeText = code.textContent;
  
  let outId = 'output' + chapterNum;
  let output = document.getElementById(outId);
  output.textContent = '';
  
  let saveLog = console.log;
  let saveAlert = window.alert;
  let savePrompt = window.prompt;
  let saveWrite = document.write;
  
  console.log = function() {
    saveLog.apply(console, arguments);
    let str = '';
    for(let i = 0; i < arguments.length; i++) {
      if(typeof arguments[i] === 'object') {
        str = str + JSON.stringify(arguments[i]);
      } else {
        str = str + String(arguments[i]);
      }
      if(i < arguments.length - 1) {
        str = str + ' ';
      }
    }
    output.textContent = output.textContent + str + '\n';
  };
  
  window.alert = function(msg) {
    saveAlert(msg);
    output.textContent = output.textContent + 'ALERT: ' + msg + '\n';
  };
  
  window.prompt = function(msg) {
    let result = savePrompt(msg);
    output.textContent = output.textContent + 'PROMPT: ' + msg + ' => ' + result + '\n';
    return result;
  };
  
  document.write = function() {
    let txt = '';
    for(let i = 0; i < arguments.length; i++) {
      txt = txt + arguments[i];
    }
    txt = txt.replace(/<br>/gi, '\n');
    txt = txt.replace(/<hr>/gi, '---\n');
    output.textContent = output.textContent + txt;
  };
  
  try {
    eval(codeText);
    output.textContent = output.textContent + '\n--- Execution finished ---';
  } catch(err) {
    output.textContent = output.textContent + 'ERROR: ' + err.message;
  }
  
  console.log = saveLog;
  window.alert = saveAlert;
  window.prompt = savePrompt;
  document.write = saveWrite;
}

function runFullCode() {
  let output = document.getElementById('output');
  output.textContent = '';
  
  let saveLog = console.log;
  let saveAlert = window.alert;
  let savePrompt = window.prompt;
  let saveWrite = document.write;
  
  console.log = function() {
    saveLog.apply(console, arguments);
    let str = '';
    for(let i = 0; i < arguments.length; i++) {
      if(typeof arguments[i] === 'object') {
        str = str + JSON.stringify(arguments[i]);
      } else {
        str = str + String(arguments[i]);
      }
      if(i < arguments.length - 1) {
        str = str + ' ';
      }
    }
    output.textContent = output.textContent + str + '\n';
  };
  
  window.alert = function(msg) {
    saveAlert(msg);
    output.textContent = output.textContent + 'ALERT: ' + msg + '\n';
  };
  
  window.prompt = function(msg) {
    let result = savePrompt(msg);
    output.textContent = output.textContent + 'PROMPT: ' + msg + ' => ' + result + '\n';
    return result;
  };
  
  document.write = function() {
    let txt = '';
    for(let i = 0; i < arguments.length; i++) {
      txt = txt + arguments[i];
    }
    txt = txt.replace(/<br>/gi, '\n');
    txt = txt.replace(/<hr>/gi, '---\n');
    output.textContent = output.textContent + txt;
  };
  
  try {
    eval(fullJS);
    output.textContent = output.textContent + '\n--- Execution finished ---';
  } catch(err) {
    output.textContent = output.textContent + 'ERROR: ' + err.message;
  }
  
  console.log = saveLog;
  window.alert = saveAlert;
  window.prompt = savePrompt;
  document.write = saveWrite;
}


function showLogin() {
  document.getElementById("introPage").classList.add("hidden");
  document.getElementById("introPage").style.display = "none";
  document.getElementById("loginBox").classList.remove("hidden");
  document.getElementById("loginBox").style.display = "block";
}

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");
  const CORRECT_USERNAME = "ilyaas";
  const CORRECT_PASSWORD = "12345";

 
  if (typeof login.attempts === "undefined") login.attempts = 3;

  if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("profilePage").classList.remove("hidden");
    document.getElementById("profilePage").style.display = "block";
    message.textContent = "";
  } else {
    login.attempts--;
    if (login.attempts > 0) {
      message.textContent = "Username ama password waa khaldan! Fursado haray: " + login.attempts;
    } else {
      message.textContent = "Waa lagaa xannibay isku dayga. Dib u furo page-ka.";
      const loginBtn = document.querySelector("#loginBox button");
      if(loginBtn) loginBtn.disabled = true;
    }
  }
}

function logout() {
  document.getElementById("profilePage").classList.add("hidden");
  document.getElementById("profilePage").style.display = "none";
  document.getElementById("introPage").classList.remove("hidden");
  document.getElementById("introPage").style.display = "block";
  
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const message = document.getElementById("message");
  
  if(usernameInput) usernameInput.value = "";
  if(passwordInput) passwordInput.value = "";
  if(message) message.textContent = "";
  
  if (typeof login !== 'undefined') {
    login.attempts = 3;
  }
}
