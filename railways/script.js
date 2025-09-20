const openPopup = document.querySelector("#leiras");
const closePopup = document.querySelector("#closePopupButton");
const popup = document.querySelector("#popup");

openPopup.addEventListener("click", function(e) {
    popup.style.display = "flex";
});

closePopup.addEventListener("click", function(e) {
    popup.style.display = "none";
});


const inditas = document.querySelector("#submit");
const menu = document.querySelector("#menu");
const nehezsegp = document.querySelector("#nehezseg-p");
const jatekTer = document.querySelector("#jatek");

inditas.addEventListener("click", function(e) {
    const nehezseg = document.querySelector("#nehezseg").value;
    const nev = document.querySelector("#nev").value;
    if(nehezseg == 0 || nev === ''){
        //console.log(nehezseg);
        //console.log(nev);
        nehezsegp.style.color = "red";
        nehezsegp.style.fontWeight = "bold";
        nehezsegp.innerHTML = "Adja meg a nevét és válasszon nehézségi szintet!";
        
    }else{
        menu.classList.add("fade-out");

        setTimeout(() => {
            menu.style.display = "none";

            setTimeout(() => {
                jatekTer.style.display = "block";
                jatekTer.classList.add("fade-in");

                start();
                nevKiiras();
                gameszko();
            }, 100);

        }, 1000);
    }
});

//Óra

let eltelt = 0;
let ora;

function start(){
    ora = setInterval(() => {
        eltelt++;
        updateKiiras(eltelt);
    },1000);
}

function updateKiiras(eltelt){
    const perc = String(Math.floor(eltelt / 60)).padStart(2, '0');
    const mperc = String(eltelt % 60).padStart(2, '0');

    //console.log(`${perc}:${mperc}`);

    document.querySelector("#ido-kijelzo").textContent = `${perc}:${mperc}`;
}

const nevKi = document.querySelector("#nev-span");

function nevKiiras(){
    const jatekosNev = document.querySelector("#nev").value;

    nevKi.textContent = jatekosNev;
}


const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const img = new Image();

function Random(min, max){
    //console.log(Math.floor(Math.random() * (max - min + 1)) + min);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function kepBetoltes(sor, oszlop){
    img.onload = () => {
        const mezoWidth = img.width / sor;
        const mezoHeight = img.height / oszlop;

        canvas.width = img.width;
        canvas.height = img.height;

        for(let aSor = 0; aSor< sor; aSor++){
            for(let aOszlop = 0; aOszlop<oszlop; aOszlop++){
                ctx.drawImage(img, aOszlop*mezoWidth, aSor*mezoHeight, mezoWidth, mezoHeight, aOszlop*mezoWidth, aSor*mezoHeight, mezoWidth, mezoHeight);
            }
        }
    }
}

let szint;

function gameszko(){
    const nehezseg = document.querySelector("#nehezseg").value;

    if(nehezseg == 1){
        switch(Random(1,5)){
            case 1:
                img.src = "./pics/levels/easy/level_e4.png";
                szint = 5;
                //console.log("1");
                break;
            case 2:
                img.src = "./pics/levels/easy/level_e4.png";
                //console.log("2");
                szint = 5;
                break;
            case 3:
                img.src = "./pics/levels/easy/level_e4.png";
                //console.log("3");
                szint = 5;
                break;
            case 4:
                img.src = "./pics/levels/easy/level_e4.png";
                //console.log("4");
                szint = 5;
                break;
            case 5:
                img.src = "./pics/levels/easy/level_e4.png";
                //console.log("5");
                szint = 5;
                break;
        }

        kepBetoltes(5,5);
        kepToArray(szint);


    }else if(nehezseg == 2){
        switch(Random(1,5)){
            case 1:
                img.src = "./pics/levels/hard/level_d5.png";
                szint = 7;
                break;
            case 2:
                img.src = "./pics/levels/hard/level_d5.png";
                szint = 7;
                break;
            case 3:
                img.src = "./pics/levels/hard/level_d5.png";
                szint = 7;
                break;
            case 4:
                img.src = "./pics/levels/hard/level_d5.png";
                szint = 7;
                break;
            case 5:
                img.src = "./pics/levels/hard/level_d5.png";
                szint = 7;
                break;
        }

        kepBetoltes(7,7);
        kepToArray(szint);
    }
}

let palya = [];

function kepToArray(szint){
    const nehezseg = document.querySelector("#nehezseg").value;

    

    /*
        Bal klikk - Elem lerakása / forgatás
        Jobb klikk - Elem törlése / visszaállytása


        Üres mező      ---  0       1- Sín van rajta
        Híd függőleges ---  11      111 --- Sín van rajta
        Híd vízszintes ---  12      121 --- Sín van rajta
        Hegy alapállás ---  21      211 --- Sín van rajta
        Hegy +90 fok   ---  22      221 --- Sín van rajta
        Hegy +180 fok  ---  23      231 --- Sín van rajta
        Hegy +270 fok  ---  24      241 --- Sín van rajta
        Víz mező       ---  3

        Függőleges sín ---  1
        Fenn-jobb sín  ---  4
        Vízszintes sín ---  5
        Jobb-lenn sín  ---  6
        Függőleges2 sín---  7
        Lenn-bal sín   ---  8
        Vízszint2 sín  ---  9
        Bal-fenn sín   ---  10
    */

    if(szint === 5 && nehezseg == 1){
        palya = [
            0,0,0,12,0,
            0,0,0,0,0,
            11,0,22,0,22,
            0,0,0,0,0,
            0,0,3,24,0
        ]
    }else if(szint === 7 && nehezseg == 2){
        palya = [
            0,0,0,0,0,0,0,
            0,0,0,0,0,21,0,
            0,12,12,0,22,0,0,
            0,0,0,0,0,0,0,
            0,0,21,0,3,0,0,
            0,23,0,11,0,0,0,
            0,0,0,0,0,0,0
        ]
    }

    //console.log(palya);
    return palya;
}

canvas.addEventListener("click", function(e) {
    const nehezseg = document.querySelector("#nehezseg").value;
    // Kiszámítjuk a kattintás pozícióját a canvasban
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // mező
    const sor = nehezseg == 1 ? 5 : 7;
    const oszlop = nehezseg == 1 ? 5 : 7;
    const mezoWidth = canvas.width / oszlop;
    const mezoHeight = canvas.height / sor;

    // A kattintott sor és oszlop
    const clickedColumn = Math.floor(x / mezoWidth);
    const clickedRow = Math.floor(y / mezoHeight);

    
    changeImageOnClick(clickedRow, clickedColumn, mezoWidth, mezoHeight);
});

let idg = 0;

function changeImageOnClick(row, column, mezoWidth, mezoHeight) {
    
    const newImg = new Image();
    //console.log(row,column);

    switch((palya[((row*szint) + column)])){
        case 0:
            newImg.src = "./pics/tiles/straight_rail.png";
            palya[((row*szint) + column)] = 1;
            break;
        case 11:
            newImg.src = "./pics/tiles/bridge_rail.png";
            palya[((row*szint) + column)] = 111;
            break;
        case 12:
            newImg.src = "./pics/tiles/bridge_rail.png";
            
            break;
        case 21:
            newImg.src = "./pics/tiles/mountain_rail.png";
            palya[((row*szint) + column)] = 211;
            break;
        case 22:
            newImg.src = "./pics/tiles/mountain_rail.png";
            
            break;
        case 23:
            newImg.src = "./pics/tiles/mountain_rail.png";
            
            break;
        case 24:
            newImg.src = "./pics/tiles/mountain_rail.png";
            
            break;
        case 1:
            newImg.src = "./pics/tiles/curve_rail.png";
            palya[((row*szint) + column)] = 4;
            break;
        case 4:
            newImg.src = "./pics/tiles/straight_rail.png";
            palya[((row*szint) + column)] = 5;
            break;
        case 5:
            newImg.src = "./pics/tiles/curve_rail.png";
            palya[((row*szint) + column)] = 6;
            break;
        case 6:
            newImg.src = "./pics/tiles/straight_rail.png";
            palya[((row*szint) + column)] = 7;
            break;
        case 7:
            newImg.src = "./pics/tiles/curve_rail.png";
            palya[((row*szint) + column)] = 8;
            break;
        case 8:
            newImg.src = "./pics/tiles/straight_rail.png";
            palya[((row*szint) + column)] = 9;
            break;
        case 9:
            newImg.src = "./pics/tiles/curve_rail.png";
            palya[((row*szint) + column)] = 10;
            break;
        case 10:
            newImg.src = "./pics/tiles/empty.png";
            palya[((row*szint) + column)] = 0;
            break;
        //Híd mező léptetés
        case 111:                                   
            newImg.src = "./pics/tiles/bridge.png";
            palya[((row*szint) + column)] = 11;
            break;
        case 121:
            newImg.src = "./pics/tiles/bridge.png";
            palya[((row*szint) + column)] = 12;
                
            break;
    }



    /*
    if((palya[((row*szint) + column)]) == 0){
        //console.log(palya[((row*szint) + column)]);
        newImg.src = "./pics/tiles/straight_rail.png";
    }else{
    }
    */
    

    newImg.onload = () => {
        ctx.clearRect(column * mezoWidth, row * mezoHeight, mezoWidth, mezoHeight);
        
        ctx.save();

        ctx.translate(
            column * mezoWidth + mezoWidth / 2,
            row * mezoHeight + mezoHeight / 2
        );

        
        if (palya[row * szint + column] === 12) {
            ctx.rotate(-Math.PI / 2); // Forgatás -90 fokkal (-180/2)
            palya[((row*szint) + column)] = 121;
            //console.log(1);

        }else if(palya[row * szint + column] === 22){
            ctx.rotate(Math.PI / 2); // Forgatás 90 fokkal (180/2)
            palya[((row*szint) + column)] = 221;
            //console.log(2);

        }else if(palya[row*szint + column] === 23){
            ctx.rotate(Math.PI); // Forgatás 180 fokkal
            palya[((row*szint) + column)] = 231;
            //console.log(3);

        }else if(palya[row*szint + column] === 24){
            ctx.rotate(-Math.PI/2); // Forgatás 270 fokkal
            //console.log(4);
            palya[((row*szint) + column )] = 241;

        }else if(palya[row*szint + column] === 4){ //SÍN MEZŐ FORGATÁSOK
            ctx.rotate(-Math.PI/2);
        }else if(palya[row*szint + column] === 5){
            ctx.rotate(-Math.PI/2);
        }else if (palya[row*szint + column] === 8){
            ctx.rotate(Math.PI/2);
        }else if (palya[row*szint + column] === 9){
            ctx.rotate(-Math.PI/2);
        }else if (palya[row*szint + column] === 10){
            ctx.rotate(Math.PI);
        }

        ctx.drawImage(
            newImg,
            -mezoWidth / 2,
            -mezoHeight / 2,
            mezoWidth,
            mezoHeight
        );

        ctx.restore();
    };
}

//Jobb kattintás = törlés

canvas.addEventListener("contextmenu", function(e) {
    e.preventDefault(); //Kiváltja az alapértlelmezett menüt

    const nehezseg = document.querySelector("#nehezseg").value;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const sor = nehezseg == 1 ? 5 : 7;
    const oszlop = nehezseg == 1 ? 5 : 7;
    const mezoWidth = canvas.width / oszlop;
    const mezoHeight = canvas.height / sor;

    const clickedColumn = Math.floor(x / mezoWidth);
    const clickedRow = Math.floor(y / mezoHeight);


    clearCell(clickedRow, clickedColumn, mezoWidth, mezoHeight);
});

function clearCell(row, column, mezoWidth, mezoHeight) {
    const aktualis = palya[((row * szint) + column)];
    const newImg = new Image();

    if (aktualis === 1 || aktualis === 4 || aktualis === 5 || aktualis === 6 || aktualis === 6 || aktualis === 7 || aktualis === 8 || aktualis === 9 || aktualis === 10) {
        newImg.src = "./pics/tiles/empty.png";
        palya[((row * szint) + column)] = 0;
    } else if (aktualis === 111) {
        newImg.src = "./pics/tiles/bridge.png";
        palya[((row * szint) + column)] = 11;
    } else if (aktualis === 121) {
        newImg.src = "./pics/tiles/bridge.png";
        palya[((row * szint) + column)] = 12;
    } else if (aktualis === 211) {
        newImg.src = "./pics/tiles/mountain.png";
        palya[((row * szint) + column)] = 21;
    } else if (aktualis === 221) {
        newImg.src = "./pics/tiles/mountain.png";
        palya[((row * szint) + column)] = 22;
    } else if (aktualis === 231) {
        newImg.src = "./pics/tiles/mountain.png";
        palya[((row * szint) + column)] = 23;
    } else if (aktualis === 241) {
        newImg.src = "./pics/tiles/mountain.png";
        palya[((row * szint) + column)] = 24;
    }

    newImg.onload = () => {
        ctx.clearRect(column * mezoWidth, row * mezoHeight, mezoWidth, mezoHeight);
        ctx.save();
        ctx.translate(column * mezoWidth + mezoWidth / 2, row * mezoHeight + mezoHeight / 2);

        // Forgatás
        if (aktualis === 221) {
            ctx.rotate(Math.PI / 2);
        } else if (aktualis === 231) {
            ctx.rotate(Math.PI);
        } else if (aktualis === 241) {
            ctx.rotate(-Math.PI / 2);
        } else if (aktualis === 121) {
            ctx.rotate(-Math.PI / 2);
        }

        ctx.drawImage(newImg, -mezoWidth / 2, -mezoHeight / 2, mezoWidth, mezoHeight);
        ctx.restore();
    };
}


//Ellenőrzés

function ellenorizMegoldas2(palya) {
    //Nincsen üres mező
    for (const mezo in palya) {
        if (mezo === 0) {
            return false;
        }else{
            return true;
        }
    }
}

function ellenorizMegoldas(palya) {
    //Minden mező pontosan egyszeri érintésének ellenőrzése
    const erintettMezok = new Set();
    for (let i = 0; i < palya.length; i++) {
        for (let j = 0; j < palya[i].length; j++) {
            if (palya[i][j].erintett) {
                const key = `${i}-${j}`;
                if (erintettMezok.has(key)) {
                    return false;
                }
                erintettMezok.add(key);
            }
        }
    }

    //Körkörös útvonal ellenőrzése
    if (!korbeErUt(palya)) {
        return false;
    }

    //Szomszédos mezők elérhetősége
    if (!mindenSzomszedElert(palya)) {
        return false;
    }

    //Helyes elemek minden mezőn
    if (!mindenElemHelyes(palya)) {
        return false;
    }

    return true;
}

function korbeErUt(palya) {
    
}

function mindenSzomszedElert(palya) {
    
}

function mindenElemHelyes(palya) {
    
}

//Ellenőrzés - Győzelem

const ellenorzesButton = document.querySelector("#ellenorzesButton");
const nyertesDiv = document.querySelector("#nyertes");

ellenorzesButton.addEventListener("click", function() {
    const perc = String(Math.floor(eltelt / 60)).padStart(2, '0');
    const mperc = String(eltelt % 60).padStart(2, '0');
    nyertesDiv.style.display = "flex";
    clearInterval(ora);
    document.querySelector("#finalIdo").textContent = `${perc}:${mperc}`;
    ora = null;

    addScore(document.querySelector("#nev").value, eltelt, nehezsegEldonto());
    //console.log(addScore(document.querySelector("#nev").value, eltelt, document.querySelector("#nehezseg").value === 1 ? "Könnyű" : "Nehéz"));
    //console.log(document.querySelector("#nehezseg").value);
    
    displayToplistOnWin(nehezsegEldonto());

    toplistaMentes();

    console.log(toplista);

    nyertesDiv.classList.add("fade-in");
});

const restartButton = document.querySelector("#restart");
restartButton.addEventListener("click", function() {
    window.location.href = "http://127.0.0.1:5501/";
});

//Toplista

let toplista = [];

function addScore(nev, ido, difficulty) {
    const eredmeny = { nev, ido, difficulty };

    //console.log(eredmeny);
    toplista.push(eredmeny);
    
    //Sorba rendezés
    toplista.sort((a, b) => a.ido - b.ido);
    
}

function displayToplistOnWin(difficulty) {

    if(difficulty == "Hiba"){
        document.querySelector("#toplista-win").style.color = "red";
        document.querySelector("#toplista-win").style.fontWeight = "bold";
        document.querySelector("#toplista-win").innerHTML = `Nem választott nehézségi szintet / Nincsen adat a toplistában!`;
    }else{
        document.querySelector("#toplista-win").style.color = "black";
        //document.querySelector("#toplista-win").style.fontWeight = "bold";
        document.querySelector("#toplista-win").style.textAlign = "center";
        document.querySelector("#toplista-win").style.border = "1px solid black";
        document.querySelector("#toplista-win").innerHTML = (`Toplista (${difficulty} nehézség):`);
        
        const filteredToplist = toplista.filter(valasztott => valasztott.difficulty === difficulty);
        
        filteredToplist.forEach((score) => {
            
            document.querySelector("#toplista-win").innerHTML += `<li>${score.nev} - ${score.ido} másodperc</li>`;
            
            //console.log(`${index + 1}. ${score.nev} - ${score.ido} másodperc`);
        });
    }

    

    document.querySelector("#lista").style.display = "flex";
}

function displayToplist(difficulty) {
    //console.log(`Toplista (${difficulty} nehézség):`);
    toplistaBetoltes();
    if(difficulty == "Hiba"){
        document.querySelector("#toplista-div").style.color = "red";
        document.querySelector("#toplista-div").style.fontWeight = "bold";
        document.querySelector("#toplista-div").innerHTML = `Nem választott nehézségi szintet / Nincsen adat a toplistában!`;
    }else{
        document.querySelector("#toplista-div").style.color = "black";
        //document.querySelector("#toplista-div").style.fontWeight = "bold";
        document.querySelector("#toplista-div").style.textAlign = "center";
        document.querySelector("#toplista-win").style.border = "1px solid black";
        document.querySelector("#toplista-div").innerHTML = (`Toplista (${difficulty} nehézség):`);
        // Szűrés az adott nehézség alapján
        const filteredToplist = toplista.filter(valasztott => valasztott.difficulty === difficulty);
        
        filteredToplist.forEach((score) => {
            
            document.querySelector("#toplista-div").innerHTML += `<li>${score.nev} - ${score.ido} másodperc</li>`;
            
            //console.log(`${index + 1}. ${score.nev} - ${score.ido} másodperc`);
        });
    }

    

    document.querySelector("#lista").style.display = "flex";
}

function nehezsegEldonto(){
    const nehezseg = document.querySelector("#nehezseg").value;
    //console.log("2: "+nehezseg);
    if(nehezseg == 1){
        return "Könnyű";
    } else if(nehezseg == 2){
        return "Nehéz";
    }else{
        return "Hiba";
    }
}


addScore("Lajos", 120, "Könnyű");
addScore("Viktor", 100, "Könnyű");
addScore("Péter", 90, "Nehéz");
addScore("Ferenc", 110, "Könnyű");
addScore("Márta", 150, "Nehéz");

//const displayTopSeged = difficulty == 1 ? "Könnyű" : "Nehéz";

const toplistaGomb = document.querySelector("#toplista");

const megjelenitettLista = document.querySelector("#lista");
toplistaGomb.addEventListener("click", function() {
    //console.log(document.querySelector("#nehezseg").value);
    //console.log(nehezsegEldonto());
    displayToplist(nehezsegEldonto());
});

const closePopup2 = document.querySelector("#closePopupButton2");

closePopup2.addEventListener("click", function(e) {
    megjelenitettLista.style.display = "none";
});

//Toplista mentés LocalStorageba

function toplistaMentes(){
    localStorage.setItem("toplista", JSON.stringify(toplista));
    console.log("mentve");
}

function toplistaBetoltes(){
    const betoltottToplista = localStorage.getItem("toplista");
    if(betoltottToplista != null){
        toplista = JSON.parse(betoltottToplista);
        console.log("betöltve");
        return [betoltottToplista];
    }
}

