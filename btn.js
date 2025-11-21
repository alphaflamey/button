const btn = document.getElementById("btnpoint");
const label = document.getElementById("point");
const pres = document.getElementById("pres");
const btn1 = document.getElementById("+1")
const no = document.getElementsByClassName("no")[0];
const ono = document.getElementsByClassName("ono")[0];
const btn2 = document.getElementById("multiplier")
const you = document.getElementById("why");
const btn3 = document.getElementById("prestige"); 
let count = 0;
let bonus = 1;
let clickcount = 0;
let buycount = 0;
let multiplier = 0;
let needed = 0;
let actual = 0;
btn3.disabled = true;
//functions

btn.onclick = function(){
   actual = (bonus * (1 + multiplier));;
   count += actual
   label.textContent = count; 
}

// button 1

btn1.onclick = function(){
    if(count >= 100){
        count -= 100;
        clickcount ++;
        no.textContent = "SUCCESSFULLY BOUGHT"
        bonus += 1;
           if(clickcount >= 10){
            btn1.disabled = true;
        }
    }
    else{
no.textContent = "NEXT TIME"
    }
}

// btn 2
btn2.onclick = function() {
    if(count >= 0){
        bonus *= 2;
        count -= 0;
        buycount += 1;
        needed += 1;
        ono.textContent = "bought";

        if(buycount >= 5){
             btn3.disabled = false;
        }

    } else {
        ono.textContent = "NOT SOLD BUT ON SALE";
    }
}
//btn 3

btn3.onclick = function(){
    if(needed >= 5){
        multiplier += 2;
        count = 0;
        bonus = 1;
        buycount = 0;
        clickcount = 0;
        you.textContent = "YOU'VE DONE IT"
        actual = 0;
        label.textContent = 0;
        needed = 0;
        btn1.disabled = false;
    }
    else{
        you.textContent = "????"
    }
}
