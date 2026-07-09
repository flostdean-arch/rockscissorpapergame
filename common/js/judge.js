/*

========================================================

じゃんけんゲームRockScissorPaper
Programed by fordforest

judge.js


========================================================

-----------------------メモ-----------------------------

    勝敗の判定はここで管理する


--------------------------------------------------------

*/

//banker（相手）の手を抽選
function bankerHandRand(){
    return Math.floor(Math.random()*3);
}

//勝敗判定
function rspJudge(player,banker){
    if(player === banker){
        return BATTLE_JUDGE.TIE;
    }
    let winFlg = false;
    for(let i = 0;i < WIN_PATTERN.length;i++){
        if(player === WIN_PATTERN[i].player && banker === WIN_PATTERN[i].banker){
            winFlg = true;
            break;
        }
    }
    if(!winFlg){
        return BATTLE_JUDGE.LOSE;
    } else {
        return BATTLE_JUDGE.WIN;
    }
}

//戦後処理
function battleAfter(judge){
    switch(judge){
        case BATTLE_JUDGE.TIE:
            tieCounter++;
            break;
        case BATTLE_JUDGE.WIN:
            winCounter++;
            currentBattleRound++;
            break;
        case BATTLE_JUDGE.LOSE:
            loseCounter++;
            currentBattleRound++;
            break;
    }
}

//上記をまとめて処理
function rockScissorPaper(){
    bankerHand = bankerHandRand();
    judgeResult = rspJudge(playerHand,bankerHand);
    battleAfter(judgeResult);
}