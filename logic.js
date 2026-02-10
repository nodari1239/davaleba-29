 let body = document.body; 
    let btn = document.getElementById("colorbtn"); 
    btn.addEventListener("click", function() { 
       let r = Math.floor(Math.random()*255);  
       let g = Math.floor(Math.random()*255);  
       let b = Math.floor(Math.random()*255);  
       body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }); 



    let hehe = document.getElementById("text"); 
    let num = document.getElementById("num"); 
    hehe.addEventListener("input", function() { 
         num.textContent = hehe.value.length;  
         if(hehe.value.length > 50) { 
          document.getElementById("change").style.color = "red";   
         } else{ 
            document.getElementById("change").style.color = "black";
         }
    }); 
     
     
    let submitbtn = document.getElementById("submitbtn"); 
    let txt2 = document.getElementById("txt2"); 
    submitbtn.addEventListener("click", function() { 
     if(txt2.value == "") { 
        alert("Please enter some text!"); 
     
    }else{ 
             let li = document.createElement("li"); 
         li.textContent = txt2.value; 
            document.getElementById("baba").appendChild(li);  
    }
    });
     
     
    let dice1 = document.getElementById("dice1"); 
    let dice2 = document.getElementById("dice2"); 
    let dice3 = document.getElementById("dice3");
    let dice4 = document.getElementById("dice4");
    let dice5 = document.getElementById("dice5");
    let dice6 = document.getElementById("dice6");
    let title = document.getElementById("title"); 
     
    window.addEventListener("load", function() { 
       let random = Math.floor(Math.random()*6) + 1; 
       let random2 = Math.floor(Math.random()*6) + 1; 
         if(random == 1) { 
            dice1.style.display = "block";
        } else if(random == 2) { 
            dice2.style.display = "block";
        } else if(random == 3) { 
            dice3.style.display = "block";
        } else if(random == 4) { 
             dice4.style.display = "block";  
        } else if(random == 5) {  
             dice5.style.display = "block";     
        } else if(random == 6) { 
              dice6.style.display = "block";   
        } 
            if(random2 == 1) {  
            dice1.style.display = "block";
            } else if(random2 == 2) { 
            dice2.style.display = "block";
            } else if(random2 == 3) { 
            dice3.style.display = "block";
            } else if(random2 == 4) { 
             dice4.style.display = "block";  
            } else if(random2 == 5) {  
             dice5.style.display = "block";     
            } else if(random2 == 6) { 
              dice6.style.display = "block";   
            } 
            if(random > random2) { 
                title.textContent = "Player 2 wins!"; 
            } else if(random < random2) { 
                title.textContent = "Player 1 wins!";  
              }  else {
        title.textContent = "It's a Draw!";
            }
    });