let display = document.getElementById("display");

function append(value) {
  if (display.innerText === "0") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  display.innerText = "0";
}

function deleteLast() {
  display.innerText = display.innerText.slice(0, -1) || "0";
}

function calculate() {
  // INSTANT CRAWLER! ⚡
  if (/[+\-×÷*/]/.test(display.innerText) || /^\d*\.?\d*$/.test(display.innerText)) {
    
    const lyrics = `Hindi na makalaya
     Dinadalaw mo 'ko bawat gabi
      Wala mang nakikita 
       Haplos mo'y ramdam pa rin sa dilim 
        Hindi na nananaginip 
         Hindi na ma-makagising 
          Pasindi na ng ilaw 
          Minumulto na 'ko ng damdamin ko  Ng damdamin ko`;
    
    // IMMEDIATE SHOW - NO DELAY!
    display.innerHTML = `<div class="crawler">${lyrics}${lyrics}</div>`;
    
    return;
  }
  
  display.innerText = "Error";
}