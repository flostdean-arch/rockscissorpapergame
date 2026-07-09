/*

========================================================

じゃんけんゲームRockScissorPaper
Programed by fordforest

input.js


========================================================

-----------------------メモ-----------------------------

    ボタンの入力関係はここで管理する
    表示するボタンの切り替えもここで管理する

    ＜じゃんけんボタン＞
        GAME_STATE.SELECT
        selectButtons
    ＜つぎへボタン＞
        GAME_STATE.JUDGE
        utilButtons
    ＜もういちどあそぶボタン＞
        GAME_STATE.RESULT
        restartButtons

--------------------------------------------------------

*/
//ボタン群
const selectButtons = document.getElementById("selectButtons");
const utilButtons = document.getElementById("utilButtons");
const restartButtons = document.getElementById("restartButtons");

//各ボタン
const rockButton = document.getElementById("rockButton");
const scissorButton = document.getElementById("scissorButton");
const paperButton = document.getElementById("paperButton");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");

//UI切り替え
function updateUI(){
    switch(currentState){
        case GAME_STATE.SELECT:
            //グーチョキパーのボタンだけ出す
            selectButtons.style.display = "block";
            utilButtons.style.display = "none";
            restartButtons.style.display = "none";
            break;
        case GAME_STATE.JUDGE:
            //つぎへのボタンだけ出す
            selectButtons.style.display = "none";
            utilButtons.style.display = "block";
            restartButtons.style.display = "none";
            break;
        case GAME_STATE.RESULT:
            //もういちどあそぶのボタンだけ出す
            selectButtons.style.display = "none";
            utilButtons.style.display = "none";
            restartButtons.style.display = "block";
            break;
    }
}

//グーのボタン
rockButton.onclick = () => {
    playerHand = HANDS.ROCK;
    currentState = GAME_STATE.JUDGE;
    rockScissorPaper();
    updateUI();
};

//チョキのボタン
scissorButton.onclick = () => {
    playerHand = HANDS.SCISSOR;
    currentState = GAME_STATE.JUDGE;
    rockScissorPaper();
    updateUI();
};

//パーのボタン
paperButton.onclick = () => {
    playerHand = HANDS.PAPER;
    currentState = GAME_STATE.JUDGE;
    rockScissorPaper();
    updateUI();
};

//つぎへのボタン
/* 決着がついた試合が3戦目だったらGAME_STATE.RESULT、そうでないならGAME_STATE.SELECT */
nextButton.onclick = () => {
    if(currentBattleRound >= MAX_BATTLE_ROUND){
        currentState = GAME_STATE.RESULT;
    } else {
        currentState = GAME_STATE.SELECT;
    }
    updateUI();
};

//もういちどあそぶのボタン
restartButton.onclick = () => {
    gameInit();
    //updateUI();   //gameInitにupdateUI();があるから不要
};