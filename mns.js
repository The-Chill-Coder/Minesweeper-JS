/*2 for loops and 2d array
r= row number 
c= column number*/

// 2D array
var board = [];

//variables
var rows = 8;
var columns = 8;
var minesCount = 5;
var minesLocation = []; //ids (where the mines are)
var tilesClicked = 0; //goal to click all tiles except the ones with bombs
var flagEnabled = false;
var gameOver = false;

//creates the window to start the game
//functions 
window.onload = function(){
    startGame();

}
function setMines(){
   /* minesLocation.push("2-2");
    minesLocation.push("2-3");
    minesLocation.push("5-6");
    minesLocation.push("3-4");
    minesLocation.push("1-1");*/

    let minesLeft = minesCount;
    while (minesLeft > 0) {
        let r = Math.floor(Math.random() * rows);
        let c = Math.floor(Math.random() * columns);
        let id = r.toString() + "-" + c.toString();

        if (!minesLocation.includes(id)){
            minesLocation.push(id);
            minesLeft -= 1;

        } 
    }
}

function startGame() {
    document.getElementById("mines-count").innerText = minesCount;
    document.getElementById("flag-button").addEventListener("click", setFlag)
    setMines();


//populate our board 
//for loops
for (let r=0; r < rows; r++) {
    let row =[];
    for (let c =0; c < columns; c++) {
        //<div></div>
        let tile = document.createElement("div");
        tile.id = r.toString() + "-" + c.toString();
       /* addEventListener() listens when something happens 
       and sends it to the function to make it work */
        tile.addEventListener("click",clickTile);
        document.getElementById("board").append(tile);
        row.push(tile);
    }
    board.push(row);
}

console.log(board);
}

function setFlag() {
    if (flagEnabled) {
        flagEnabled = false;
        document.getElementById("flag-button").style.backgroundColor = "lightgray";
    }
    else {
        flagEnabled = true;
        document.getElementById("flag-button").style.backgroundColor = "darkgray";
    }
}


function clickTile() {
    if (gameOver || this.classList.contains("tile-clicked")){
        return;
    }

    let tile = this;
    if (flagEnabled) {
        if (tile.innerText == "") {
            tile.innerText = "🚩";
        }
        else if (tile.innerText == "🚩"){
            tile.innerText = "";
        }
        return;
    }

    if (minesLocation.includes(tile.id)){
        alert("GAME OVER");
        gameOver = true;
        revealMines()
        return;
    }

    let coords = tile.id.split("-");
    let r = parseInt(coords[0]);
    let c = parseInt(coords[1]);
    checkMine(r, c);

}

function revealMines(){
    for( let r=0; r < rows; r++){
        for (let c =0; c < columns; c++) {
            let tile =  board[r][c];
            if (minesLocation.includes(tile.id)){
                tile.innerText = "💣";
                tile.style.backgroundColor = "red";
            } 
        }
    }
}

function checkMine(r,c) {
    if(r < 0 || r >= rows || c < 0 || c >= columns){
        return;
    }
    if (board[r][c].classList.contains("tile-clicked")){
        return;
    }
    board[r][c].classList.add("tile-clicked");
    tilesClicked += 1;



    let minesFound = 0;

    //top 3 
    minesFound += checkTile(r-1, c-1); //top left
    minesFound += checkTile(r-1, c); //top 
    minesFound += checkTile(r-1, c+1);//top right
 
   //left and right 
   minesFound += checkTile(r, c-1); //left
   minesFound += checkTile(r, c+1); //right
    
   //bottom 3
    minesFound += checkTile(r+1, c-1); //bottom left
    minesFound += checkTile(r+1, c); //bottom
    minesFound += checkTile(r+1, c+1);//bottom right\

    if (minesFound > 0){
       // board[r][c].innerText = ("x" + minesFound.toString());
         const tile = board[r][c];
         tile.innerText = minesFound;           // display 1, 2, 3...
         tile.classList.add(`x${minesFound}`);  // apply color via CSS class  
        }
        else {
            //top 3
            checkMine(r-1, c-1); //top right 
            checkMine(r-1,c); // top
            checkMine(r-1, c+1); // top left

            //left and right
            checkMine(r, c-1); //left
            checkMine(r, c+1); //right

            //bottom3
             checkMine(r+1, c-1); //top right 
            checkMine(r+1,c); // top
            checkMine(r+1, c+1); // top left
        }

        if (tilesClicked == rows * columns - minesCount){
            document.getElementById("mines-count").innerText = "Cleared";
            gameOver = true;
        }
    }


function checkTile(r,c) {
     if(r < 0 || r >= rows || c < 0 || c >= columns){
        return 0;
     }

    if(minesLocation.includes(r.toString() + "-"+ c.toString())){
        return 1;
    }
    return 0;
    
}

