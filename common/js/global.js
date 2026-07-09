/*

========================================================

じゃんけんゲームRockScissorPaper
Programed by fordforest

global.js


========================================================

-----------------------メモ-----------------------------

    グローバル変数はここで管理する


--------------------------------------------------------

*/
//キャンバスサイズ
const CANVAS_W = 512;
const CANVAS_H = 512;


//手の形
const HANDS = {
    ROCK:0,
    SCISSOR:1,
    PAPER:2,
};

//手のビジュアル
const HANDS_VISUAL = {
    [HANDS.ROCK]:'picture/rock.png',
    [HANDS.SCISSOR]:'picture/scissor.png',
    [HANDS.PAPER]:'picture/paper.png',
};

//勝利パターン
const WIN_PATTERN = [
    {player:HANDS.ROCK,banker:HANDS.SCISSOR},
    {player:HANDS.SCISSOR,banker:HANDS.PAPER},
    {player:HANDS.PAPER,banker:HANDS.ROCK},
];

//プレイヤーの選択した手
let playerHand = null;

//抽選されたBankerの手
let bankerHand = null;

//ゲームの状態（ステート）
const GAME_STATE = {
    SELECT:0,   //選択中
    JUDGE:1,    //勝負の結果表示
    RESULT:2,   //最終結果表示
};

//現在の状態（ステート）
let currentState = GAME_STATE.SELECT;

//勝敗
const BATTLE_JUDGE = {
    WIN:0,  //かち
    LOSE:1, //まけ
    TIE:2,  //あいこ
};

//勝敗のビジュアル
const JUDGE_VISUAL = {
    [BATTLE_JUDGE.WIN]:'picture/win.png',
    [BATTLE_JUDGE.LOSE]:'picture/lose.png',
    [BATTLE_JUDGE.TIE]:'picture/tie.png',
};

//結果
let judgeResult = null;

//勝負回数
const MAX_BATTLE_ROUND = 3;
let currentBattleRound = 0;

//勝敗数カウンタ
let winCounter = 0;
let loseCounter = 0;
let tieCounter = 0;