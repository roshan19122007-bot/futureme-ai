/* SPLASH SCREEN */

window.onload = function(){

setTimeout(function(){

let splash = document.getElementById("splash");

if(splash){

splash.style.opacity="0";

setTimeout(function(){
splash.style.display="none";
},500);

}

},800);

};



/* SAVE HEALTH DATA */

function saveHealth(){

let gym = Number(document.getElementById("gym").value);

let sleep = Number(document.getElementById("sleep").value);

let calories = document.getElementById("calories").value;

let score = gym + sleep;

localStorage.setItem("healthScore",score);

localStorage.setItem("calories",calories);

alert("Health data saved successfully!");

}



/* SAVE SKILLS DATA */

function saveSkills(){

let learning = Number(document.getElementById("learning").value);

let practice = Number(document.getElementById("practice").value);

let score = learning + practice;

localStorage.setItem("skillScore",score);

alert("Skills data saved successfully!");

}



/* ANALYTICS */

function showAnalytics(){

let health = Number(localStorage.getItem("healthScore")) || 0;

let skills = Number(localStorage.getItem("skillScore")) || 0;

let calories = localStorage.getItem("calories") || "Not logged";

let ctx = document.getElementById("chart");

if(!ctx) return;

new Chart(ctx,{

type:"bar",

data:{

labels:["Health","Skills"],

datasets:[{

label:"Weekly Growth",

data:[health,skills],

backgroundColor:[
"#4CAF50",
"#2196F3"
]

}]

},

options:{
responsive:true,
plugins:{
legend:{
display:false
}
}
}

});



/* FUTURE PREDICTION */

let message="";

if(health>7 && skills>7){

message="🚀 Elite consistency! If you maintain this for 10 years, your future self will be far ahead.";

}

else if(health>4){

message="📈 Good progress! Stay consistent and keep improving.";

}

else{

message="🌱 Small habits today create big futures. Start building momentum.";

}



document.getElementById("prediction").innerHTML=

"Calories Intake: "+calories+"<br><br>"+message;

}