var number = 3; 
if (number > 0) {
    console.log("postive number");
} else if (number < 0) {
    console.log("negative number");
} else {
    console.log("zero");
}

var day = 6;
switch (day) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;        
}

let loop = 1;
for (let i = 1; i <= 5; i++) {
    console.log(loop);
    loop++;
    if (i === 3) {
        break;
    }
}


let i = 1;
while (i <= 5) {
    if (i === 3) {
        i++;        
        continue;   
    }
    console.log(i);
    i++;
}

let j = 1; 
do {
    console.log(j);
    j++;
} while (j <= 5);

let globalVar = "I'm global!"; 
function scopeExample() {
    let localVar = "I'm local!";
    console.log(globalVar);
    console.log(localVar);
}
console.log(scopeExample());