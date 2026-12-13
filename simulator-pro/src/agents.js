// ===== スキルの種類 =====
// line: 線で置く  eff: 効果（判定に使う）
const AT={
 smoke:{ja:"スモーク",r:24,dur:15,col:[205,190,230],blocks:1},
 wall:{ja:"壁（視線を遮る）",dur:15,line:1,col:[120,200,255],blocks:1},
 flash:{ja:"フラッシュ",r:32,dur:1.5,col:[255,250,210],eff:"flashed"},
 nearsight:{ja:"視界妨害",r:26,dur:4,col:[150,120,220],eff:"nearsight"},
 molly:{ja:"範囲ダメージ",r:17,dur:7,col:[255,110,40],eff:"burning"},
 stun:{ja:"スタン・脳震盪",r:22,dur:2.5,col:[255,210,60],eff:"stunned"},
 slow:{ja:"スロウ・足止め",r:22,dur:6,col:[110,170,255],eff:"slowed"},
 suppress:{ja:"スキル封じ",r:40,dur:8,col:[180,180,255],eff:"suppressed"},
 recon:{ja:"索敵",r:55,dur:3,col:[255,80,80],eff:"revealed"},
 drone:{ja:"ドローン",r:24,dur:6,col:[255,120,120],eff:"revealed"},
 cam:{ja:"カメラ（監視）",r:70,dur:300,col:[255,255,255],eff:"revealed",needLos:1},
 trap:{ja:"トラップ（感知）",r:26,dur:300,col:[255,255,255],eff:"revealed"},
 trapline:{ja:"ワイヤー（感知）",dur:300,line:1,col:[255,255,255],eff:"revealed",also:"slowed"},
 turret:{ja:"タレット",r:100,dur:300,col:[255,255,255],eff:"revealed",needLos:1}, // 向いている側の半分（180度）だけ見る。その分、届く距離を長くした
 heal:{ja:"回復",r:14,dur:4,col:[90,230,130],eff:"healing",ally:1},
 revive:{ja:"蘇生",r:12,dur:3,col:[90,230,130]},
 move:{ja:"移動・ダッシュ",r:8,dur:2,col:[200,200,200]},
 teleport:{ja:"テレポート",r:8,dur:300,col:[200,200,255]},
 slowtrap:{ja:"スロウトラップ（感知）",r:26,dur:300,col:[110,170,255],eff:"slowed",also:"revealed"},
 anchor:{ja:"テレポートの起点",r:100,dur:300,col:[200,200,255]},
 decoy:{ja:"おとり",r:10,dur:5,col:[255,200,200]},
 buff:{ja:"強化",r:10,dur:8,col:[255,200,120],eff:"buffed",self:1}
};
const TYPE_JA=Object.fromEntries(Object.entries(AT).map(([k,v])=>[k,v.ja]));
const A=(k,n,type,o={})=>{const d=AT[type]; return {k,n,type,r:d.r,dur:d.dur,...(d.line?{shape:"line"}:{}),...o};};
const AGENTS={
 astra:{n:"アストラ",role:"コントローラー",ab:[A("C","グラビティウェル","stun",{r:24,dur:2.5}),A("Q","ノヴァパルス","stun",{r:22,dur:2.5}),A("E","ネビュラ","smoke",{dur:14.25}),A("X","コズミックディバイド","wall",{dur:21})]},
 breach:{n:"ブリーチ",role:"イニシエーター",ab:[A("C","アフターショック","molly",{r:14,dur:2}),A("Q","フラッシュポイント","flash",{dur:2.25}),A("E","フォールトライン","stun",{shape:"line"}),A("X","ローリングサンダー","stun",{shape:"line",dur:4})]},
 brimstone:{n:"ブリムストーン",role:"コントローラー",ab:[A("C","スティムビーコン","buff",{r:20,dur:12}),A("Q","インセンディアリー","molly",{dur:7}),A("E","スカイスモーク","smoke",{r:23,dur:19.25}),A("X","オービタルストライク","molly",{r:30,dur:3})]},
 chamber:{n:"チェンバー",role:"センチネル",ab:[A("C","トレードマーク","slowtrap"),A("Q","ヘッドハンター","buff",{dur:300}),A("E","ランデヴー","anchor"),A("X","ツール・ド・フォース","buff",{dur:15})]},
 clove:{n:"クローヴ",role:"コントローラー",ab:[A("C","ピック・ミー・アップ","buff",{dur:10}),A("Q","メドル","slow",{r:22,dur:5}),A("E","ルース","smoke",{dur:14}),A("X","ノット・デッド・イェット","buff",{dur:10})]},
 cypher:{n:"サイファー",role:"センチネル",ab:[A("C","トラップワイヤー","trapline"),A("Q","サイバーケージ","smoke",{r:18,dur:7.25}),A("E","スパイカメラ","cam"),A("X","ニューラルセフト","recon",{r:999,dur:6})]},
 deadlock:{n:"デッドロック",role:"センチネル",ab:[A("C","グラヴネット","slow",{r:36,dur:3}),A("Q","ソニックセンサー","trap"),A("E","バリアメッシュ","wall",{dur:30,len:10}),A("X","アナイアレーション","stun",{shape:"line",dur:7})]},
 fade:{n:"フェイド",role:"イニシエーター",ab:[A("C","プラウラー","drone",{dur:3}),A("Q","シーズ","stun",{r:26,dur:4.5}),A("E","ホーント","recon",{r:60,dur:1.5}),A("X","ナイトフォール","nearsight",{shape:"line",dur:8})]},
 gekko:{n:"ゲッコー",role:"イニシエーター",ab:[A("C","モッシュピット","molly",{r:24,dur:4}),A("Q","ウィングマン","stun",{r:18,dur:2.5,mv:true}),A("E","ディジー","flash",{r:40,dur:1}),A("X","スラッシュ","stun",{r:24,dur:6})]},
 harbor:{n:"ハーバー",role:"コントローラー",ab:[A("C","ストームサージ","nearsight",{r:20,dur:2}),A("Q","ハイタイド","wall",{dur:15}),A("E","コーヴ","smoke",{dur:19.25}),A("X","レコニング","nearsight",{shape:"line",dur:3})]},
 iso:{n:"アイソ",role:"デュエリスト",ab:[A("C","コンティンジェンシー","wall",{dur:4.6}),A("Q","アンダーカット","suppress",{shape:"line",dur:4}),A("E","ダブルタップ","buff",{dur:12}),A("X","キルコントラクト","buff",{dur:13})]},
 jett:{n:"ジェット",role:"デュエリスト",ab:[A("C","クラウドバースト","smoke",{r:18,dur:2.5}),A("Q","アップドラフト","move"),A("E","テイルウィンド","move"),A("X","ブレードストーム","buff",{dur:12})]},
 kayo:{n:"KAY/O",role:"イニシエーター",ab:[A("C","FRAG/ment","molly",{r:20,dur:4}),A("Q","FLASH/drive","flash",{dur:2.25}),A("E","ZERO/point","suppress",{r:60,dur:8}),A("X","NULL/cmd","suppress",{r:90,dur:12})]},
 killjoy:{n:"キルジョイ",role:"センチネル",ab:[A("C","ナノスウォーム","molly",{r:18,dur:5}),A("Q","アラームボット","trap"),A("E","タレット","turret"),A("X","ロックダウン","slow",{r:110,dur:13})]},
 neon:{n:"ネオン",role:"デュエリスト",ab:[A("C","ファストレーン","wall",{dur:4}),A("Q","リレーボルト","stun",{r:22,dur:2.5}),A("E","ハイギア","move"),A("X","オーバードライブ","buff",{dur:10})]},
 omen:{n:"オーメン",role:"コントローラー",ab:[A("C","シュラウドステップ","move"),A("Q","パラノイア","nearsight",{shape:"line",dur:2}),A("E","ダークカヴァー","smoke",{dur:15}),A("X","フロム・ザ・シャドウズ","move",{dur:4})]},
 phoenix:{n:"フェニックス",role:"デュエリスト",ab:[A("C","ブレイズ","wall",{dur:8}),A("Q","カーブボール","flash",{dur:1.5}),A("E","ホットハンズ","molly",{dur:3.25}),A("X","ランイットバック","buff",{dur:10})]},
 raze:{n:"レイズ",role:"デュエリスト",ab:[A("C","ブームボット","drone",{dur:5}),A("Q","ブラストパック","move"),A("E","ペイントシェル","molly",{r:31,dur:2}),A("X","ショーストッパー","molly",{r:24,dur:1})]},
 reyna:{n:"レイナ",role:"デュエリスト",ab:[A("C","リア","nearsight",{r:30,dur:1.6}),A("Q","デヴァウアー","heal"),A("E","ディスミス","move"),A("X","エンプレス","buff",{dur:30})]},
 sage:{n:"セージ",role:"センチネル",ab:[A("C","バリアオーブ","wall",{dur:40}),A("Q","スローオーブ","slow",{r:26,dur:7}),A("E","ヒーリングオーブ","heal"),A("X","リザレクション","revive")]},
 skye:{n:"スカイ",role:"イニシエーター",ab:[A("C","リグロウス","heal",{r:30,dur:5}),A("Q","トレイルブレイザー","stun",{r:18,dur:3,mv:true}),A("E","ガイディングライト","flash"),A("X","シーカー","recon",{r:999,dur:2})]},
 sova:{n:"ソーヴァ",role:"イニシエーター",ab:[A("C","オウルドローン","drone",{dur:7}),A("Q","ショックダーツ","molly",{r:16,dur:1}),A("E","リコンボルト","recon",{r:60,dur:3}),A("X","ハンターズフューリー","recon",{shape:"line",dur:3})]},
 tejo:{n:"テホ",role:"イニシエーター",ab:[A("C","ステルスドローン","drone"),A("Q","スペシャルデリバリー","stun",{r:20,dur:2.5}),A("E","ガイデッドサルヴォ","molly",{r:16,dur:1.6}),A("X","アルマゲドン","molly",{shape:"line",dur:3})]},
 veto:{n:"ヴィトー",role:"センチネル",ab:[A("C","クロスカット","teleport"),A("Q","チョークホールド","slowtrap"),A("E","インターセプター","suppress",{r:30,dur:9}),A("X","エヴォリューション","buff",{dur:300})]},
 viper:{n:"ヴァイパー",role:"コントローラー",ab:[A("C","スネークバイト","molly",{r:25,dur:6.5}),A("Q","ポイズンクラウド","smoke",{dur:15}),A("E","トキシックスクリーン","wall",{dur:15}),A("X","ヴァイパーズピット","smoke",{r:70,dur:30})]},
 vyse:{n:"ヴァイス",role:"センチネル",ab:[A("C","レイザーヴァイン","slowtrap"),A("Q","シアー","trap"),A("E","アークローズ","flash",{dur:2}),A("X","スチールガーデン","suppress",{r:157,dur:8})]},
 waylay:{n:"ウェイレイ",role:"デュエリスト",ab:[A("C","サチュレート","slow",{r:34,dur:3}),A("Q","ライトスピード","move"),A("E","リフラクト","move",{dur:8}),A("X","コンヴァージェントパス","slow",{shape:"line",dur:6})]},
 yoru:{n:"ヨル",role:"デュエリスト",ab:[A("C","フェイクアウト","decoy",{dur:10}),A("Q","ブラインドサイド","flash",{dur:1.5}),A("E","ゲートクラッシュ","teleport",{dur:20}),A("X","ディメンショナルドリフト","move",{dur:10})]},
 miks:{n:"ミックス",role:"コントローラー",ab:[A("C","Mパルス","stun",{r:22,dur:2}),A("Q","ハーモナイズ","buff",{dur:8}),A("E","ウェーブフォーム","smoke",{dur:16.75}),A("X","ベースクエイク","slow",{shape:"line",dur:8})]},
 hush:{n:"ハッシュ",role:"デュエリスト",ab:[A("C","フロー","move"),A("Q","フラッシュバルブ","flash",{dur:1.5}),A("E","ディスプレイスメント","stun",{r:22,dur:1.4}),A("X","サスペンション","stun",{r:26,dur:4})]}
};
// ティア表の顔(0〜27) → エージェント（初期値。見た目からの推定を含む）
const FACE_DEFAULT=["sova","omen","phoenix","clove","reyna","fade","brimstone","sage","iso","yoru","neon","raze","chamber","cypher","waylay","skye","vyse","tejo","veto","killjoy","jett","gekko","deadlock","viper","astra","breach","harbor","kayo"];
const ROLE_KEYS={"デュエリスト":"duelist","イニシエーター":"initiator","コントローラー":"controller","センチネル":"sentinel"};
const ROLE_LIST=["デュエリスト","イニシエーター","コントローラー","センチネル"];
const LS=(k,v)=>{try{if(v===undefined){const x=localStorage.getItem(k);return x?JSON.parse(x):null;} localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}};
// 顔の対応・自作キャラ・既存キャラの上書き（ブラウザに保存）
const CFG=Object.assign({face:FACE_DEFAULT.slice(),custom:{},ovr:{}},LS("valo-sim-pro-cfg")||{});
if(!Array.isArray(CFG.face)||CFG.face.length!==28) CFG.face=FACE_DEFAULT.slice();
const saveCfg=()=>LS("valo-sim-pro-cfg",CFG);
function agentDef(key){ if(!key) return null; const base=AGENTS[key]||CFG.custom[key]; if(!base) return null; const o=CFG.ovr[key]; return o?{...base,...o}:base; }
const allAgentKeys=()=>[...Object.keys(AGENTS),...Object.keys(CFG.custom)];
const faceOf=key=>{const a=agentDef(key); if(a&&a.img) return {img:a.img}; const i=CFG.face.indexOf(key); return i>=0?{face:i}:null;};
