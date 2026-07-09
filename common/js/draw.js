/*

========================================================

じゃんけんゲームRockScissorPaper
Programed by fordforest

draw.js


========================================================

-----------------------メモ-----------------------------

    画面描画関係の処理はここでまとめる


--------------------------------------------------------

*/
const picSize = 512;

//画面のリフレッシュ gameLoop()
function refreshScreen(){
    gameCtx.clearRect(0,0,gameCanvas.width,gameCanvas.height);
}

//画像のプリロード gameInit()
const loadedImages = {
    HANDS:{},
    JUDGE:{},
};

function picturePreload(){
    for(const key in HANDS_VISUAL){
        const img = new Image();
        img.src = HANDS_VISUAL[key];
        loadedImages.HANDS[key] = img;
    }
    for(const key in JUDGE_VISUAL){
        const img = new Image();
        img.src = JUDGE_VISUAL[key];
        loadedImages.JUDGE[key] = img;
    }
}

//選択中の待機アニメ（ランダムに手の表示が変わる）[GAME_STATE.SELECT]
function drawIdleAnimation(){
    const randHand = Math.floor(Math.random()*3);
    const img = loadedImages.HANDS[randHand];
    if(img){
        gameCtx.drawImage(img, 0,0, picSize,picSize);
    }
}

//banker（相手）の手を表示[GAME_STATE.JUDGE]
function drawBankerHand(){
    const img = loadedImages.HANDS[bankerHand];
    if(img){
        gameCtx.drawImage(img, 0,0, picSize/2,picSize/2);
    }

}

//勝負の結果を表示[GAME_STATE.JUDGE]
function drawJudgeResult(){
    const img = loadedImages.JUDGE[judgeResult];
    if(img){
        gameCtx.drawImage(img,picSize/2,picSize/2,picSize/2,picSize/2);
    }
}