// Terminal typing animation

const terminalLines = [
"Initializing apology protocol...",
"Loading honesty module...",
"Running self reflection...",
"Error detected: I made Sumu frustrated",
"Fix applied: Saying sorry to Sumu",
"Output: Sorry Sumu"
];

let i = 0;
let lineIndex = 0;

const terminal = document.getElementById("terminalText");

function typeLine(){

if(lineIndex < terminalLines.length){

let line = terminalLines[lineIndex];

if(i < line.length){
terminal.innerHTML += line.charAt(i);
i++;
setTimeout(typeLine,50);
}
else{
terminal.innerHTML += "<br>";
i = 0;
lineIndex++;
setTimeout(typeLine,500);
}

}

}

typeLine();


// Forgive button action

document.getElementById("forgiveBtn").onclick = function(){

document.getElementById("statusText").innerText =
"System status: Happiness restored ❤️";

};


// Floating particles generator

const particles = document.getElementById("particles");

for(let i=0;i<40;i++){

let particle = document.createElement("div");

particle.className="particle";

particle.style.left = Math.random()*100+"%";
particle.style.animationDuration = (5 + Math.random()*5)+"s";
particle.style.opacity = Math.random();

particles.appendChild(particle);

}