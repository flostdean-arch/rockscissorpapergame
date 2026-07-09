/*

========================================================

じゃんけんゲームRockScissorPaper
Programed by fordforest

main.js


========================================================

-----------------------メモ-----------------------------




--------------------------------------------------------

*/

//ゲーム初期化
function gameInit(){
    gameCanvas.width = CANVAS_W;
    gameCanvas.height = CANVAS_H;

    playerHand = null;
    bankerHand = null;

    currentState = GAME_STATE.SELECT;

    currentBattleRound = 0;
    winCounter = 0;
    loseCounter = 0;
    tieCounter = 0;

    picturePreload();
    updateUI();
}

//ゲームループ
function gameLoop(){
    refreshScreen();
    switch(currentState){
        case GAME_STATE.SELECT:
            drawIdleAnimation();
            break;
        case GAME_STATE.JUDGE:
            drawBankerHand();
            drawJudgeResult();
            break;
        case GAME_STATE.RESULT:
            finalResult();
            break;
    }
    requestAnimationFrame(gameLoop);
}

//最終結果（3戦の勝負の末）
function finalResult(){
    gameCtx.fillStyle = "#f00";
    gameCtx.font = "20px MSP Gothic";
    gameCtx.fillText(`かち：${winCounter}`,0,(CANVAS_H/2) - 40);
    gameCtx.fillText(`まけ：${loseCounter}`,0,(CANVAS_H/2) - 20);
    gameCtx.fillText(`あいこ：${tieCounter}`,0,CANVAS_H/2);
    let message = "";
    if(winCounter === MAX_BATTLE_ROUND)message="かんぺき！！";
    else if(winCounter>loseCounter)message="きみのかち！";
    else message="まけちゃった……";
    gameCtx.fillText(message,0,(CANVAS_H/2)+20);
}

window.addEventListener('load',()=>{
    gameInit();
    requestAnimationFrame(gameLoop);
});