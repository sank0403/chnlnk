var gameOver = false;

function removeblink() {
    if (!gameOver) {
        document.getElementById("lives").classList.remove("blink");
        //document.getElementById("answer").innerText = "";
    }
}

//Final Clue Text Attenion 
function FinalClue() {
    document.getElementById("answer").classList.add("popanswer");
}

function triggerVibration(pattern = [75]) {
    if ("vibrate" in navigator) {
        navigator.vibrate(pattern);
    }
}

// REDESIGN v103 (Sankar): the landing message IS the old legend line,
// in the legend's format — the same helper as the main game (see
// chnlnk.js). The legend row is removed from this page too; the line
// now opens the game from the feedback strip, with a trailing period
// the legend never had. Classified fb-locked (yellow highlight pulse).
// v104 (Sankar): the yellow sentence is his shorter "Vowels unlock
// once all consonants are found." — the classifier below matches it.
function rdLandingMessage() {
    return '<span class="rd-landing"><span class="legend-icon"></span><span class="legend-label">Locked vowel</span><span class="legend-text">Vowels unlock once all consonants are found.</span></span>';
}

function updateAnswer(text) {
    const el = document.getElementById("answer");

    el.innerHTML = `
        ${text}
		<div class="border-seg border-top"></div>
		<div class="border-seg border-right"></div>
		<div class="border-seg border-bottom"></div>
		<div class="border-seg border-left"></div>
    `;

    el.hidden = false;

    el.classList.remove("run-border");
    void el.offsetWidth;
    el.classList.add("run-border");
    // REDESIGN v59: the main game's feedback classifier, ported verbatim —
    // CSS owns the strip's colours + pulse from the text alone. Three modes
    // only: green = correct, red = wrong / life lost / game over, yellow =
    // everything else. Presentation only; the texts are mapped to the main
    // game's at their construction sites (see the v59 CHANGELOG table).
    const fbText = text.replace(/<[^>]*>/g, " ").toLowerCase();
    let fbKind = "fb-info";
    if (/great going|you won/.test(fbText)) fbKind = "fb-win";
    else if (/isn't in the chain|out of lives|life lost|last life alert/.test(fbText)) fbKind = "fb-wrong";
    else if (/^correct/.test(fbText)) fbKind = "fb-correct";
    else if (/vowels are now unlocked|vowels stay locked|vowels unlock once all consonants are found/.test(fbText)) fbKind = "fb-locked";
    el.classList.remove("fb-correct", "fb-wrong", "fb-locked", "fb-win", "fb-info");
    el.classList.add(fbKind);
}
/* window.localStorage;
if (!localStorage.totalclplayed){
localStorage.setItem("totalclplayed",0);
localStorage.setItem("totalclwins",0);
localStorage.setItem("totalclstreak",0);
localStorage.setItem("totalclstars",0);
localStorage.setItem("gameclwon", 0);
localStorage.setItem("starcl0count", 0);
localStorage.setItem("starcl1count", 0);
localStorage.setItem("starcl2count", 0);
localStorage.setItem("starcl3count", 0);
localStorage.setItem("starcl4count", 0);
localStorage.setItem("starcl5count", 0);
localStorage.setItem("starclxcount", 0);
localStorage.setItem("clshowalert",0);
setTimeout(OpenRules, 1100);
} */

// Baseline Date (Jan 9, 2026 at local midnight)
const start = new Date(2026, 0, 9);
start.setHours(0, 0, 0, 0);

// Convert a date to a stable LOCAL day number (DST-proof, leap-year-proof)
function toLocalDayNumber(date) {
    // Clone and normalize to local midnight
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);

    // Convert local midnight to a UTC-aligned timestamp
    // This removes timezone and DST offsets entirely
    const localMidnightUTC = d.getTime() - (d.getTimezoneOffset() * 60000);

    // Convert to day index
    return Math.floor(localMidnightUTC / 86400000);
}

// Compute today's puzzle index (increments exactly at local midnight)
const today = new Date();
const maxdays = toLocalDayNumber(today) - toLocalDayNumber(start);



/* if (localStorage.getItem('gameovercl' + days) != 0 && localStorage.getItem('gameovercl' + days) != 1) {
	localStorage['gameovercl' + days] = 0;
	localStorage.setItem("cllives","⚪⚪⚪⚪⚪");
	localStorage.setItem("clcorrect"," ");
	localStorage.setItem("vowelcount",0);
    localStorage.setItem("consocount",0);
	localStorage.setItem("vowelactive",0);
	localStorage.setItem("cllivescnt",0);
	localStorage.setItem("clstarscnt",0);
	localStorage.setItem("clwordone","");
	localStorage.setItem("clwordtwo","");
	localStorage.setItem("clwordthree","");	
	localStorage.setItem("clwordfour","");	
	localStorage.setItem("clwordfive","");	
	localStorage.setItem("clwordsix","");	
	localStorage.setItem("clwordlast","");
	localStorage.setItem("cldisabledkey", JSON.stringify(""));
	localStorage.setItem("clgamecnt",0);
}
 */



const params = new URLSearchParams(window.location.search);
var days = params.get("q");
if (days >= maxdays) {
    days = maxdays - 1;
}
if (days <= 0) {
    days = 1;
}

function disablevowels() {
    document.getElementById("KeyA").classList.add("disabled");
    document.getElementById("KeyE").classList.add("disabled");
    document.getElementById("KeyI").classList.add("disabled");
    document.getElementById("KeyO").classList.add("disabled");
    document.getElementById("KeyU").classList.add("disabled");
}


function disableconsos() {
    document.getElementById("KeyB").classList.add("disabled");
    document.getElementById("KeyC").classList.add("disabled");
    document.getElementById("KeyD").classList.add("disabled");
    document.getElementById("KeyF").classList.add("disabled");
    document.getElementById("KeyG").classList.add("disabled");
    document.getElementById("KeyH").classList.add("disabled");
    document.getElementById("KeyJ").classList.add("disabled");
    document.getElementById("KeyK").classList.add("disabled");
    document.getElementById("KeyL").classList.add("disabled");
    document.getElementById("KeyM").classList.add("disabled");
    document.getElementById("KeyN").classList.add("disabled");
    document.getElementById("KeyP").classList.add("disabled");
    document.getElementById("KeyQ").classList.add("disabled");
    document.getElementById("KeyR").classList.add("disabled");
    document.getElementById("KeyS").classList.add("disabled");
    document.getElementById("KeyT").classList.add("disabled");
    document.getElementById("KeyV").classList.add("disabled");
    document.getElementById("KeyW").classList.add("disabled");
    document.getElementById("KeyX").classList.add("disabled");
    document.getElementById("KeyY").classList.add("disabled");
    document.getElementById("KeyZ").classList.add("disabled");
}


function modalhide() {
    document.getElementById("boardfirst").style.visibility = "hidden";
    document.getElementById("boardsecond").style.visibility = "hidden";
    document.getElementById("boardthird").style.visibility = "hidden";
    document.getElementById("boardforth").style.visibility = "hidden";
    document.getElementById("boardfifth").style.visibility = "hidden";
    document.getElementById("boardsixth").style.visibility = "hidden";
    document.getElementById("boardlast").style.visibility = "hidden";
    const rows = document.getElementsByClassName("keyboard-row");
    for (let row of rows) {
        row.style.visibility = "hidden";
    }
    const connector = document.getElementsByClassName("vertical-glow");
    for (let row of connector) {
        row.style.visibility = "hidden";
    }
    document.getElementById("answer").style.visibility = "hidden";
}


function modalshow() {
    document.getElementById("boardfirst").style.visibility = "visible";
    document.getElementById("boardsecond").style.visibility = "visible";
    document.getElementById("boardthird").style.visibility = "visible";
    document.getElementById("boardforth").style.visibility = "visible";
    document.getElementById("boardfifth").style.visibility = "visible";
    document.getElementById("boardsixth").style.visibility = "visible";
    document.getElementById("boardlast").style.visibility = "visible";
    const rows = document.getElementsByClassName("keyboard-row");
    for (let row of rows) {
        row.style.visibility = "visible";
    }
    const connector = document.getElementsByClassName("vertical-glow");
    for (let row of connector) {
        row.style.visibility = "visible";
    }
    document.getElementById("answer").style.visibility = "visible";
}
const openModalButtons = document.querySelectorAll('[data-modal-target]')
const closeModalButtons = document.querySelectorAll('[data-close-button]')
const overlay = document.getElementById('overlay')
openModalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = document.querySelector(button.dataset.modalTarget)
        openModal(modal)
        modalhide();
    })
})



overlay.addEventListener('click', () => {
    const modals = document.querySelectorAll('.modal.active')
    modals.forEach(modal => {
        closeModal(modal)
        modalshow();
    })
})

closeModalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal')
        closeModal(modal)
        modalshow();
    })
})

function openModal(modal) {
    if (modal == null) return
    modal.classList.add('active')
    overlay.classList.add('active')
}

function closeModal(modal) {
    if (modal == null) return
    modal.classList.remove('active')
    overlay.classList.remove('active')
}


// function FBFunction() {
// 	myFunction();
// 	setTimeout(myFunctionOpenFB, 100);
// }

// function myFunctionOpenFB() {
// 	window.open("https://www.facebook.com/groups/329553752723826/?ref=share", "_blank");
// }

// function TwitterFunction() {
// 	myFunction();
// 	setTimeout(myTwitterOpenFB, 100);
// }

// function myTwitterOpenFB() {
// 	window.open("https://twitter.com/GeordleGame", "_blank");
// }

// function WAFunction() {
// 	myFunction();
// 	setTimeout(myFunctionOpenWA, 100);
// }

// function myFunctionOpenWA() {
// 	/* window.open("https://wa.me/?text=urlencodedtext", "_blank"); */
// 	/* var linktext = "Paste Stats and Share!"; */
// 	/* var walink = "https://wa.me/?text=" + linktext; */
// 	/* window.open(walink); */
// 	window.open("https://wa.me/", "_blank");
// }

//Open Rules the very first time
// function OpenRules() {
// document.getElementById("rulesbutton").click();
// }

//Clipboard Code
// function myFunction() {
// if (localStorage.clgamecnt == 6){
// var cluehdr = "X/5";
// }
// else {
// cluehdr = localStorage.clgamecnt + "/5";
// }
// switch (Number(localStorage.clgamecnt)) {
// case 0: var clueicon = "⚪ ⚪ ⚪ ⚪ ⚪"
// break;
// case 1: var clueicon = "⚪ ⚪ ⚪ ⚪ ⭐"
// break;	
// case 2: var clueicon = "⚪ ⚪ ⚪ ⭐ ⭐"
// break;				
// case 3: var clueicon = "⚪ ⚪ ⭐ ⭐ ⭐"
// break;	
// case 4: var clueicon = "⚪ ⭐ ⭐ ⭐ ⭐"
// break;	
// case 5: var clueicon = "⭐ ⭐ ⭐ ⭐ ⭐"
// break;
// case 6: var clueicon = "❌❌❌❌❌"
// break;					
// }

// if (tierlevel == ""){
// var copyText = "🔗 CHN LNK # " + days + " 🧩 \n\n" + cluehdr + " - " + clueicon + "\n🔥 Streak: " + localStorage.totalclstreak + " | ⭐ Stars: " + localStorage.totalclstars + "\n\nhttps://sank0403.github.io/chnlnk/";
// }
// else {
// var copyText = "🔗 CHN LNK # " + days + " 🧩 \n\n" + cluehdr + " - " + clueicon + "\n🔥 Streak: " + localStorage.totalclstreak + " | ⭐ Stars: " + localStorage.totalclstars + "\n" + tiericon +  " Tier: " + tierlevel + "\n\nhttps://sank0403.github.io/chnlnk/";
// }


/* Copy the text inside the text field */
// navigator.clipboard.writeText(copyText);

//Button Text
// let HTMLButton = document.getElementById("HTMLButton");
// HTMLButton.innerText = "COPIED"
// setTimeout(ResetButton, 1000);
// }

// var firstwordlist =  ["river",			"garden",						"coffee",						"market",						"harbor",						"winter",						"silver",						"forest",						"party",						"black",						"cotton",						"yellow",						"ocean",						"music",						"desert",						"morning",						"traffic",						"crystal",						"thunder",						"island",						"candle",						"rocket",						"family",						"summer",						"cotton",						"marble",						"dragon",						"pepper",						"harbor",						"riverbank",						"meadow",						"lantern",						"timber",						"coral",						"velvet",						"canyon",						"orchard",						"glacier",						"prairie",						"summit",						"harborfront",						"compass",						"lantern",						"canyon",						"meadow",						"timber",						"coral",						"velvet",						"glacier",			"prairie",			"summit",			"compass",			"lantern",			"canyon",			"harbor",			"maple",			"copper",			"puzzle",			"shadow",			"signal",			"berry",			"iron",			"canyon",			"harbor",			"falcon",			"marble",			"timber",			"lantern",			"meadow",			"glacier",			"prairie",			"summit",			"compass",			"coral",			"velvet",			"harborfront",			"riverbed",			"gardenia",			"coffee",			"market",			"winter",			"silver",			"forest",			"ocean",			"music",			"desert",			"morning",			"traffic",			"crystal",			"thunder",			"island",			"candle",			"rocket",			"family",			"summer",			"cotton",			"marble",			"dragon",			"pepper",			"lantern",			"canyon",			"meadow",			"timber",			"coral",			"harbor",			"maple",			"copper",			"puzzle",			"shadow",			"signal",			"berry",			"iron",			"canyon",			"harbor",			"falcon",			"marble",			"timber",			"lantern",			"meadow",			"glacier",			"prairie",			"summit",			"compass",			"coral",			"velvet",			"harborfront",			"riverbed",			"gardenia",			"coffee",			"market",			"winter",			"silver",			"forest",			"ocean",			"music",			"desert",			"morning",			"traffic",			"crystal",			"thunder",			"island",			"candle",			"rocket",			"family",			"summer",			"cotton",			"marble",			"dragon",			"pepper",			"lantern",			"canyon",			"meadow",			"timber",			"coral",			"harbor",			"maple",			"copper",			"puzzle",			"shadow",			"signal",			"berry",			"iron",			"canyon",			"harbor",			"falcon",			"marble",			"timber",			"lantern",			"meadow",			"glacier",			"prairie",			"summit",			"compass",			"coral",			"velvet",			"harborfront",			"riverbed",			"gardenia",			"coffee",			"market",			"winter",			"silver",			"forest",			"ocean",			"music",			"desert",			"morning",			"traffic",			"crystal",			"thunder",			"island",			"candle",			"rocket",			"family",			"summer",			"cotton",			"marble",			"dragon",			"pepper",			"lantern",			"canyon",			"meadow",			"timber",			"coral",			"harbor",			"maple",			"copper",			"puzzle",			"shadow",			"signal",			"berry",			"iron",			"canyon",			"harbor",			"falcon",			"marble",			"timber",			"lantern",			"meadow",			"glacier",			"prairie",			"summit",			"compass",			"coral",			"velvet",			"harborfront",			"riverbed",			"gardenia",			"coffee",			"market",			"winter",			"silver",			"forest",			"ocean",			"music",			"desert",			"morning",			"traffic",			"crystal",			"thunder",			"island",			"candle",			"rocket",			"family",			"summer",			"cotton",			"marble",			"dragon",			"pepper",			"lantern",			"canyon",			"meadow",			"timber",			"coral"];
// var secondwordlist = ["stone",						"path",						"break",						"share",						"dock",						"storm",						"spoon",						"trail",						"animal",						"box",						"candy",						"banana",						"tide",						"sheet",						"wind",						"dew",						"light",						"clear",						"clap",						"nation",						"flame",						"fuel",						"bond",						"heat",						"thread",						"statue",						"scale",						"mill",						"seal",						"erosion",						"lark",						"light",						"wolf",						"reef",						"rope",						"wall",						"apple",						"melt",						"dog",						"peak",						"market",						"rose",						"glow",						"echo",						"grass",						"frame",						"sand",						"curtain",			"ice",			"fire",			"meeting",			"point",			"festival",			"rim",			"light",			"leaf",			"wire",			"piece",			"cast",			"tower",			"patch",			"forge",			"floor",			"mist",			"wing",			"floor",			"yard",			"post",			"bloom",			"runoff",			"trail",			"ridge",			"needle",			"bloom",			"touch",			"pier",			"clay",			"bloom",			"roast",			"stall",			"coat",			"lining",			"edge",			"spray",			"box",			"sand",			"star",			"jam",			"ball",			"roll",			"breeze",			"wax",			"launch",			"tree",			"camp",			"candy",			"arch",			"fire",			"spray",			"glow",			"trail",			"grassland",			"log",			"stone",			"crane",			"syrup",			"mine",			"lock",			"line",			"flare",			"smoothie",			"nail",			"ridge",			"crane",			"crest",			"quarry",			"beam",			"hook",			"stream",			"drift",			"wind",			"trailhead",			"bearing",			"cove",			"ribbon",			"cafe",			"silt",			"scent",			"bean",			"trend",			"frost",			"ore",			"canopy",			"current",			"scale",			"mirage",			"routine",			"circle",			"shard",			"burst",			"reef",			"holder",			"booster",			"album",			"breeze",			"thread",			"step",			"wing",			"grinder",			"shade",			"echo",			"larkspur",			"wolfhound",			"bloomfield",			"rope",			"grove",			"plate",			"board",			"puppet",			"jammer",			"tart",			"grip",			"bend",			"watch",			"dive",			"tile",			"cut",			"flame",			"brook",			"crust",			"field",			"crest",			"card",			"branch",			"fabric",			"rail",			"stonework",			"petal",			"mug",			"basket",			"chill",			"chain",			"fire",			"floor",			"note",			"bloom",			"glory",			"lane",			"cave",			"stormfront",			"dockside",			"smoke",			"stage",			"crest",			"solstice",			"bale",			"column",			"crest",			"seed",			"hook",			"rimstone",			"grasshopper",			"sawdust",			"lagoon",			"pilot",			"timberline",			"circuit",			"master",			"ridge",			"pulse",			"harvest",			"alloy",			"switchback",			"jetty",			"crestline",			"quarryman",			"ridgepole",			"wick",			"clover",			"icefall",			"homestead",			"outlook",			"heading",			"shoal",			"drapery",			"pavilion",			"gravel",			"blossom",			"grinder",			"forecast",			"icicle",			"pendant",			"understory",			"breaker",			"harmony",			"outpost",			"routine",			"merge",			"prism",			"rumble",			"ferry",			"lantern",			"nozzle",			"reunion",			"monsoon",			"textile",			"mosaic",			"crestfall",			"kernel",			"signal",			"overlook",			"pasture",			"outbuilding",			"tidepool"];
// var thirdwordlist = [	"cold",		"finder",	"room",		"price",	"worker",	"drain",	"rest",		"mix",		"cracker",	"office",	"bar",		"split",		"pool",		"metal",	"mill",		"drop",			"speed","view","back","state","thrower","tank","paper","wave","count","garden","model","worker","team","control","song","house","pack","shark","swing","flower","core","water","house","hour","stall","garden","stick","chamber","roots","house","bar","call","sheet","drill","room","guard","season","shot","beam","spring","brush","work","iron","bridge","work","ahead","plan","cloud","span","lamp","sale","office","field","stream","marker","line","point","season","screen","walk","pot","cycle","level","holder","rack","fabric","case","bottle","office","bar","light","session","room","call","block","seal","pad","house","fire","strip","support","pit","paint","worm","mix","zone","cabin","path","lift","bottle","shaft","pick","cook","gun","maker","polish","trail","operator","hill","stone","balance","shot","flow","wood","break","sign","wall","beach","cut","table","layer","candle","counter","line","bite","deposit","cover","event","model","image","check","drive","edge","pipe","shark","ring","seat","cover","block","mill","ladder","span","wheel","tree","sound","bloom","pack","road","knot","street","rack","game","show","code","shell","strength","road","tower","bomb","floor","line","thrower","trout","layer","mouse","badge","trick","line","softener","car","wall","softener","holder","case","factor","store","break","lamp","pad","season","vine","marker","painting","line","market","alarm","name","hill","light","weight","base","hill","packet","shot","pool","field","trail","shore","boat","ridge","board","key","line","rate","season","wheel","road","stone","drive","tool","beam","holder","patch","route","act","point","change","water","rod","stage","pit","trail","wheel","model","drop","chain","layer","bar","line","guard","task","lane","light","strip","dock","post","flame","photo","rain","mill","tile","ridge","grinder","tower","deck","fence","frame","life"];
// var forthwordlist = [	"front",	"fee",		"key",		"tag",		"bee",		"pipe",		"stop",		"tape",		"jack",		"space",	"graph",	"personality",	"table",	"plate",	"stone",	"zone",			"trap","point","pack","fair","squad","top","cut","form","down","party","train","strike","captain","panel","bird","key","ice","tank","dance","bed","value","bottle","plant","glass","holder","tool","figure","music","rock","party","stool","sign","music","bit","service","duty","ticket","put","balance","water","fire","bench","gate","deck","flow","start","ahead","cover","class","shade","price","hours","test","flow","stone","dance","blank","ticket","saver","through","holder","path","ground","ring","mount","softener","study","cap","chair","code","house","player","service","center","party","team","lock","party","pit","mall","beam","crew","brush","hole","match","defense","fever","finder","ticket","cap","light","pocket","stove","metal","space","remover","mix","badge","station","path","scale","caller","chart","carving","point","post","clock","house","line","runner","cake","wax","offer","graph","mark","slip","charge","planner","train","search","list","time","case","cleaner","bite","tone","belt","charge","letter","worker","rail","class","house","bark","wave","season","leader","map","work","light","mount","piece","time","word","shock","test","map","bell","squad","plan","cook","squad","line","cake","trap","number","shot","graph","sheet","wash","clock","sheet","ring","study","test","room","point","shade","lock","ticket","leaf","stone","brush","graph","stall","clock","tag","station","house","limit","line","climb","stamp","caller","table","test","mix","leave","ramp","trail","game","chain","graph","limit","ticket","house","map","wall","time","box","balance","ring","work","map","break","guard","order","wheel","holder","name","crew","mix","hub","train","zone","reaction","cake","stool","cook","duty","force","marker","house","mall","worker","office","thrower","frame","storm","worker","floor","trail","wheel","bell","chair","line","shop","jacket"];
// var fifthwordlist = [	"line",		"schedule",	"chain",	"team",		"sting",	"cleaner",	"sign",		"measure",	"hammer",	"bar",		"paper",	"test",			"cloth",	"number",	"age",		"defense",		"door","guard","leader","trade","goal","shelf","line","letter","town","favor","track","zone","chair","show","cage","note","cube","top","card","frame","chain","cap","food","ceiling","ring","box","eight","hall","slide","trick","sample","post","stand","rate","charge","station","booth","away","scale","wheel","drill","press","keeper","chair","chart","line","time","charge","room","tree","point","long","drive","rate","wall","floor","page","price","mode","gate","ring","finder","floor","tone","point","sheet","group","lock","lift","word","key","card","charge","stage","favor","spirit","step","trick","stop","walk","balance","chief","stroke","punch","point","line","pitch","fee","booth","lock","beam","watch","pipe","shop","bar","tool","tape","number","master","marker","reading","id","top","knife","guard","office","tower","party","cook","up","stand","seal","letter","paper","sheet","knot","rate","pad","station","party","price","keeper","study","spray","mark","shift","loop","card","head","strike","car","act","rules","chip","form","ticket","board","maker","flow","beam","point","work","keeper","search","wave","drive","maker","rope","leader","layout","book","car","dance","stand","door","plate","caller","paper","metal","station","tower","music","tone","group","drive","service","guard","tree","step","booth","pile","path","stroke","paper","holder","tower","line","master","key","line","cook","rate","duty","name","runner","score","match","form","access","marker","piece","store","paper","line","booth","rules","maker","clock","keeper","cutter","board","tone","bench","maker","room","duty","form","house","badge","tag","chief","match","cap","station","marker","time","stand","sample","booklet","station","field","stone","key","walk","strike","chair","squad","shop","drain","badge","lamp","mix","house","rope","lift","cook","keeper","pocket"];
// var sixthwordlist = [	"cook",		"change",	"link",		"spirit",	"operation","spray",	"language",	"step",		"toe",		"chart",	"bag",		"pilot",		"pattern",	"crunch",	"limit",	"system",		"frame","rail","board","route","keeper","life","dance","carrier","square","box","record","call","lift","time","match","pad","tray","hat","trick","shop","reaction","stone","chain","fan","tone","cutter","ball","pass","show","shot","size","office","alone","limit","card","master","worker","game","model","house","sergeant","release","role","lift","top","cook","zone","card","service","house","guard","shot","train","card","clock","plan","number","match","shift","code","leader","tool","lamp","shift","guard","metal","leader","step","ticket","search","chain","table","rate","name","bag","level","count","shot","sign","through","board","officer","count","line","guard","cook","perfect","schedule","worker","step","balance","tower","wrench","keeper","code","box","measure","plate","key","line","room","card","shelf","edge","rail","chair","bell","favor","book","hill","alone","stamp","carrier","plane","music","work","limit","lock","master","trick","match","net","group","bottle","sheet","worker","hole","reader","shot","zone","wash","break","committee","bag","letter","booth","game","space","chart","split","guard","bench","net","party","form","train","space","swing","board","grid","stand","wash","floor","mixer","frame","rack","id","plane","shop","master","guard","stand","shift","leader","time","charge","duty","bark","ladder","worker","driver","finder","count","weight","badge","bell","cook","code","chain","dance","booklet","limit","officer","plate","up","card","point","letter","code","stone","work","room","weight","dance","worker","committee","space","tower","net","blade","meeting","shift","press","space","service","station","letter","party","number","line","officer","point","lock","master","line","keeper","mixer","size","cover","master","test","path","chain","through","zone","lift","leader","keeper","pipe","number","shade","tape","party","swing","ticket","stove","badge","watch"];
// var lastwordlist = [	"book",		"order",	"cable",	"level",	"manual",	"bottle",	"barrier",	"ladder",	"ring",		"patterns",	"drop",		"episode",		"maker",	"time",		"line",		"check",		"shop","car","game","map","net","jacket","floor","bag","root","office","holder","center","ticket","keeper","point","lock","table","trick","shot","keeper","time","path","link","club","shift","blade","room","code","case","clock","chart","chair","complex","line","holder","key","shift","plan","citizen","party","major","valve","player","shaft","score","stove","marker","reader","counter","rules","duty","caller","station","trick","tower","layout","crunch","point","key","word","board","kit","light","worker","rail","shop","role","ladder","booth","party","store","runner","limit","tag","holder","ground","down","caller","maker","lane","game","badge","down","cutter","duty","booklet","score","board","shift","count","board","guard","set","role","word","cutter","step","rack","chain","dance","service","reader","life","case","car","lift","rope","box","stand","climb","complex","duty","bag","crash","stand","flow","line","step","key","shot","point","weight","leader","rack","metal","badge","punch","dock","caller","marker","station","room","chair","holder","carrier","worker","piece","bar","top","level","rail","press","weight","trick","letter","station","bar","dance","meeting","line","alone","station","plan","bowl","shop","mount","number","crash","keeper","key","duty","light","worker","role","keeper","rate","station","chip","rail","shift","seat","tool","down","scale","number","rope","stove","word","store","floor","cover","line","badge","rack","hill","reader","guard","head","word","path","flow","service","scale","floor","badge","chair","bar","bell","weight","edge","room","worker","release","bar","counter","master","head","favor","plate","cook","badge","guard","step","code","cook","net","bowl","chart","charge","key","score","finder","store","lane","marker","ticket","role","role","cleaner","plate","tree","measure","favor","dance","booth","pipe","number","tower"];
// var submitterlist = [	"","","","","","","","","Divya","Vidya","Kanishk","Div","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",];

var masterwordlist = [
	["river","stone","cold","front","line","cook","book",""],
	["garden","path","finder","fee","schedule","change","order",""],
	["coffee","break","room","key","chain","link","cable",""],
	["market","share","price","tag","team","spirit","level",""],
	["harbor","dock","worker","bee","sting","operation","manual",""],
	["winter","storm","drain","pipe","cleaner","spray","bottle",""],
	["silver","spoon","rest","stop","sign","language","barrier",""],
	["forest","trail","mix","tape","measure","step","ladder",""],
	["party","animal","cracker","jack","hammer","toe","ring","Divya"],
	["black","box","office","space","bar","chart","patterns","Vidya"],
	["cotton","candy","bar","graph","paper","bag","drop","Kanishk"],
	["yellow","banana","split","personality","test","pilot","episode","Divya"],
	["ocean","tide","pool","table","cloth","pattern","maker",""],
	["music","sheet","metal","plate","number","crunch","time",""],
	["lucky","stone","cold","blood","group","photo","finish","k.achu"],
	["light","weight","lifting","gear","change","over","time","gouri"],
	["coffee","table","tennis","match","point","break","room","h_ll"],
	["desert","wind","mill","stone","age","limit","line",""],
	["morning","dew","drop","zone","defense","system","check",""],
	["fire","dance","party","popper","bottle","neck","collar","gouri"],
	["traffic","light","speed","trap","door","frame","shop",""],
	["crystal","clear","view","point","guard","rail","car",""],
	["thunder","clap","back","pack","leader","board","game",""],
	["shadow","boxing","glove","puppet","master","mind","control","Kanishk"],
	["island","nation","state","fair","trade","route","map",""],
	["hydro","power","play","curling","rock","maple","syrup",""],
	["screen","shot","glass","window","frame","work","station","Vidya"],	
	["candle","flame","thrower","squad","goal","keeper","net",""],
	["rocket","fuel","tank","top","shelf","life","jacket",""],
	["family","bond","paper","cut","line","dance","floor",""],
	["gingerbread","house","agent","general","science","fiction","writer","Kanishk"],
	["sun","baked","good","evening","news","paper","clip","adailysliceoforange"],
	["soda","pop","quiz","master","switch","board","walk","kevin"],
	["train","station","wagon","wheel","well","deserved","fate","ilost"],
	["summer","heat","wave","form","letter","carrier","bag",""],
	["cotton","thread","count","down","town","square","root",""],
	["marble","statue","garden","party","favor","box","office",""],
	["code","red","cross","country","club","sandwich","bag","Div"],
	["merry","christmas","tree","house","break","fast","back","Anirudh"],	
	["dragon","scale","model","train","track","record","holder",""],
	["pepper","mill","worker","strike","zone","call","center",""],
	["harbor","seal","team","captain","chair","lift","ticket",""],
	["riverbank","erosion","control","panel","show","time","keeper",""],
	["sleep","walking","pole","jumping","jack","rabbit","hutch","elysia"],
	["meadow","lark","song","bird","cage","match","point",""],
	["lantern","light","house","key","note","pad","lock",""],
	["timber","wolf","pack","ice","cube","tray","table",""],
	["coral","reef","shark","tank","top","hat","trick",""],
	["velvet","rope","swing","dance","card","trick","shot",""],
	["canyon","wall","flower","bed","frame","shop","keeper",""],
	["orchard","apple","core","value","chain","reaction","time",""],
	["glacier","melt","water","bottle","cap","stone","path",""],
	["prairie","dog","house","plant","food","chain","link",""],
	["summit","peak","hour","glass","ceiling","fan","club",""],
	["harborfront","market","stall","holder","ring","tone","shift",""],
	["compass","rose","garden","tool","box","cutter","blade",""],
	["lantern","glow","stick","figure","eight","ball","room",""],
	["shutter","speed","tracking","device","control","panel","board","Vidya"],
	["canyon","echo","chamber","music","hall","pass","code",""],
	["meadow","grass","roots","rock","slide","show","case",""],
	["timber","frame","house","party","trick","shot","clock",""],
	["coral","sand","bar","stool","sample","size","chart",""],
	["velvet","curtain","call","sign","post","office","chair",""],
	["glacier","ice","sheet","music","stand","alone","complex",""],
	["prairie","fire","drill","bit","rate","limit","line",""],
	["summit","meeting","room","service","charge","card","holder",""],
	["compass","point","guard","duty","station","master","key",""],
	["lantern","festival","season","ticket","booth","worker","shift",""],
	["canyon","rim","shot","put","away","game","plan",""],
	["harbor","light","beam","balance","scale","model","citizen",""],
	["maple","leaf","spring","water","wheel","house","party",""],
	["copper","wire","brush","fire","drill","sergeant","major",""],
	["puzzle","piece","work","bench","press","release","valve",""],
	["race","car","alarm","clock","face","mask","out","alski"],
	["shadow","cast","iron","gate","keeper","role","player",""],
	["signal","tower","bridge","deck","chair","lift","shaft",""],
	["berry","patch","work","flow","chart","top","score",""],
	["iron","forge","ahead","start","line","cook","stove",""],
	["canyon","floor","plan","ahead","time","zone","marker",""],
	["harbor","mist","cloud","cover","charge","card","reader",""],
	["falcon","wing","span","class","room","service","counter",""],
	["marble","floor","lamp","shade","tree","house","rules",""],
	["timber","yard","sale","price","point","guard","duty",""],
	["lantern","post","office","hours","long","shot","caller",""],
	["meadow","bloom","field","test","drive","train","station",""],
	["glacier","runoff","stream","flow","rate","card","trick",""],
	["prairie","trail","marker","stone","wall","clock","tower",""],
	["summit","ridge","line","dance","floor","plan","layout",""],
	["compass","needle","point","blank","page","number","crunch",""],
	["coral","bloom","season","ticket","price","match","point",""],
	["velvet","touch","screen","saver","mode","shift","key",""],
	["harborfront","pier","walk","through","gate","code","word",""],
	["riverbed","clay","pot","holder","ring","leader","board",""],
	["gardenia","bloom","cycle","path","finder","tool","kit",""],
	["coffee","roast","level","ground","floor","lamp","light",""],
	["market","stall","holder","ring","tone","shift","worker",""],
	["winter","coat","rack","mount","point","guard","rail",""],
	["silver","lining","fabric","softener","sheet","metal","shop",""],
	["forest","edge","case","study","group","leader","role",""],
	["ocean","spray","bottle","cap","lock","step","ladder",""],
	["music","box","office","chair","lift","ticket","booth",""],
	["desert","sand","bar","code","word","search","party",""],
	["morning","star","light","house","key","chain","store",""],
	["traffic","jam","session","player","card","table","runner",""],
	["crystal","ball","room","service","charge","rate","limit",""],
	["thunder","roll","call","center","stage","name","tag",""],
	["island","breeze","block","party","favor","bag","holder",""],
	["candle","wax","seal","team","spirit","level","ground",""],
	["rocket","launch","pad","lock","step","count","down",""],
	["family","tree","house","party","trick","shot","caller",""],
	["summer","camp","fire","pit","stop","sign","maker",""],
	["cotton","candy","strip","mall","walk","through","lane",""],
	["marble","arch","support","beam","balance","board","game",""],
	["dragon","fire","pit","crew","chief","officer","badge",""],
	["pepper","spray","paint","brush","stroke","count","down",""],
	["lantern","glow","worm","hole","punch","line","cutter",""],
	["canyon","trail","mix","match","point","guard","duty",""],
	["meadow","grassland","zone","defense","line","cook","booklet",""],
	["timber","log","cabin","fever","pitch","perfect","score",""],
	["coral","stone","path","finder","fee","schedule","board",""],
	["harbor","crane","lift","ticket","booth","worker","shift",""],
	["maple","syrup","bottle","cap","lock","step","count",""],
	["copper","mine","shaft","light","beam","balance","board",""],
	["puzzle","lock","pick","pocket","watch","tower","guard",""],
	["shadow","line","cook","stove","pipe","wrench","set",""],
	["signal","flare","gun","metal","shop","keeper","role",""],
	["berry","smoothie","maker","space","bar","code","word",""],
	["iron","nail","polish","remover","tool","box","cutter",""],
	["canyon","ridge","trail","mix","tape","measure","step",""],
	["harbor","crane","operator","badge","number","plate","rack",""],
	["falcon","crest","hill","station","master","key","chain",""],
	["marble","quarry","stone","path","marker","line","dance",""],
	["timber","beam","balance","scale","reading","room","service",""],
	["lantern","hook","shot","caller","id","card","reader",""],
	["meadow","stream","flow","chart","top","shelf","life",""],
	["glacier","drift","wood","carving","knife","edge","case",""],
	["prairie","wind","break","point","guard","rail","car",""],
	["summit","trailhead","sign","post","office","chair","lift",""],
	["compass","bearing","wall","clock","tower","bell","rope",""],
	["coral","cove","beach","house","party","favor","box",""],
	["velvet","ribbon","cut","line","cook","book","stand",""],
	["harborfront","cafe","table","runner","up","hill","climb",""],
	["riverbed","silt","layer","cake","stand","alone","complex",""],
	["gardenia","scent","candle","wax","seal","stamp","duty",""],
	["coffee","bean","counter","offer","letter","carrier","bag",""],
	["market","trend","line","graph","paper","plane","crash",""],
	["winter","frost","bite","mark","sheet","music","stand",""],
	["silver","ore","deposit","slip","knot","work","flow",""],
	["forest","canopy","cover","charge","rate","limit","line",""],
	["ocean","current","event","planner","pad","lock","step",""],
	["music","scale","model","train","station","master","key",""],
	["desert","mirage","image","search","party","trick","shot",""],
	["morning","routine","check","list","price","match","point",""],
	["traffic","circle","drive","time","keeper","net","weight",""],
	["crystal","shard","edge","case","study","group","leader",""],
	["thunder","burst","pipe","cleaner","spray","bottle","rack",""],
	["island","reef","shark","bite","mark","sheet","metal",""],
	["candle","holder","ring","tone","shift","worker","badge",""],
	["rocket","booster","seat","belt","loop","hole","punch",""],
	["family","album","cover","charge","card","reader","dock",""],
	["summer","breeze","block","letter","head","shot","caller",""],
	["cotton","thread","mill","worker","strike","zone","marker",""],
	["marble","step","ladder","rail","car","wash","station",""],
	["dragon","wing","span","class","act","break","room",""],
	["pepper","grinder","wheel","house","rules","committee","chair",""],
	["lantern","shade","tree","bark","chip","bag","holder",""],
	["canyon","echo","sound","wave","form","letter","carrier",""],
	["meadow","larkspur","bloom","season","ticket","booth","worker",""],
	["timber","wolfhound","pack","leader","board","game","piece",""],
	["coral","bloomfield","road","map","maker","space","bar",""],
	["harbor","rope","knot","work","flow","chart","top",""],
	["maple","grove","street","light","beam","split","level",""],
	["copper","plate","rack","mount","point","guard","rail",""],
	["puzzle","board","game","piece","work","bench","press",""],
	["shadow","puppet","show","time","keeper","net","weight",""],
	["signal","jammer","code","word","search","party","trick",""],
	["berry","tart","shell","shock","wave","form","letter",""],
	["iron","grip","strength","test","drive","train","station",""],
	["canyon","bend","road","map","maker","space","bar",""],
	["harbor","watch","tower","bell","rope","swing","dance",""],
	["falcon","dive","bomb","squad","leader","board","meeting",""],
	["marble","tile","floor","plan","layout","grid","line",""],
	["timber","cut","line","cook","book","stand","alone",""],
	["lantern","flame","thrower","squad","car","wash","station",""],
	["meadow","brook","trout","line","dance","floor","plan",""],
	["glacier","crust","layer","cake","stand","mixer","bowl",""],
	["prairie","field","mouse","trap","door","frame","shop",""],
	["summit","crest","badge","number","plate","rack","mount",""],
	["compass","card","trick","shot","caller","id","number",""],
	["coral","branch","line","graph","paper","plane","crash",""],
	["velvet","fabric","softener","sheet","metal","shop","keeper",""],
	["harborfront","rail","car","wash","station","master","key",""],
	["riverbed","stonework","wall","clock","tower","guard","duty",""],
	["gardenia","petal","softener","sheet","music","stand","light",""],
	["coffee","mug","holder","ring","tone","shift","worker",""],
	["market","basket","case","study","group","leader","role",""],
	["winter","chill","factor","test","drive","time","keeper",""],
	["silver","chain","store","room","service","charge","rate",""],
	["forest","fire","break","point","guard","duty","station",""],
	["ocean","floor","lamp","shade","tree","bark","chip",""],
	["music","note","pad","lock","step","ladder","rail",""],
	["desert","bloom","season","ticket","booth","worker","shift",""],
	["morning","glory","vine","leaf","pile","driver","seat",""],
	["traffic","lane","marker","stone","path","finder","tool",""],
	["crystal","cave","painting","brush","stroke","count","down",""],
	["thunder","stormfront","line","graph","paper","weight","scale",""],
	["island","dockside","market","stall","holder","badge","number",""],
	["candle","smoke","alarm","clock","tower","bell","rope",""],
	["rocket","stage","name","tag","line","cook","stove",""],
	["family","crest","hill","station","master","code","word",""],
	["summer","solstice","light","house","key","chain","store",""],
	["cotton","bale","weight","limit","line","dance","floor",""],
	["marble","column","base","line","cook","booklet","cover",""],
	["student","council","tax","return","gift","basket","weaving","Vidya"],
	["dragon","crest","hill","climb","rate","limit","line",""],
	["pepper","seed","packet","stamp","duty","officer","badge",""],
	["lantern","hook","shot","caller","name","plate","rack",""],
	["canyon","rimstone","pool","table","runner","up","hill",""],
	["meadow","grasshopper","field","test","score","card","reader",""],
	["timber","sawdust","trail","mix","match","point","guard",""],
	["coral","lagoon","shore","leave","form","letter","head",""],
	["harbor","pilot","boat","ramp","access","code","word",""],
	["maple","timberline","ridge","trail","marker","stone","path",""],
	["copper","circuit","board","game","piece","work","flow",""],
	["puzzle","master","key","chain","store","room","service",""],
	["shadow","ridge","line","graph","paper","weight","scale",""],
	["signal","pulse","rate","limit","line","dance","floor",""],
	["berry","harvest","season","ticket","booth","worker","badge",""],
	["iron","alloy","wheel","house","rules","committee","chair",""],
	["canyon","switchback","road","map","maker","space","bar",""],
	["harbor","jetty","stone","wall","clock","tower","bell",""],
	["falcon","crestline","drive","time","keeper","net","weight",""],
	["marble","quarryman","tool","box","cutter","blade","edge",""],
	["timber","ridgepole","beam","balance","board","meeting","room",""],
	["lantern","wick","holder","ring","tone","shift","worker",""],
	["meadow","clover","patch","work","bench","press","release",""],
	["glacier","icefall","route","map","maker","space","bar",""],
	["prairie","homestead","act","break","room","service","counter",""],
	["summit","outlook","point","guard","duty","station","master",""],
	["compass","heading","change","order","form","letter","head",""],
	["coral","shoal","water","wheel","house","party","favor",""],
	["velvet","drapery","rod","holder","badge","number","plate",""],
	["harborfront","pavilion","stage","name","tag","line","cook",""],
	["riverbed","gravel","pit","crew","chief","officer","badge",""],
	["gardenia","blossom","trail","mix","match","point","guard",""],
	["coffee","grinder","wheel","hub","cap","lock","step",""],
	["market","forecast","model","train","station","master","code",""],
	["winter","icicle","drop","zone","marker","line","cook",""],
	["silver","pendant","chain","reaction","time","keeper","net",""],
	["forest","understory","layer","cake","stand","mixer","bowl",""],
	["ocean","breaker","bar","stool","sample","size","chart",""],
	["music","harmony","line","cook","booklet","cover","charge",""],
	["desert","outpost","guard","duty","station","master","key",""],
	["morning","routine","task","force","field","test","score",""],
	["traffic","merge","lane","marker","stone","path","finder",""],
	["crystal","prism","light","house","key","chain","store",""],
	["thunder","rumble","strip","mall","walk","through","lane",""],
	["island","ferry","dock","worker","strike","zone","marker",""],
	["candle","lantern","post","office","chair","lift","ticket",""],
	["rocket","nozzle","flame","thrower","squad","leader","role",""],
	["family","reunion","photo","frame","shop","keeper","role",""],
	["summer","monsoon","rain","storm","drain","pipe","cleaner",""],
	["cotton","textile","mill","worker","badge","number","plate",""],
	["marble","mosaic","tile","floor","lamp","shade","tree",""],
	["dragon","crestfall","ridge","trail","mix","tape","measure",""],
	["pepper","kernel","grinder","wheel","house","party","favor",""],
	["lantern","signal","tower","bell","rope","swing","dance",""],
	["canyon","overlook","deck","chair","lift","ticket","booth",""],
	["meadow","pasture","fence","line","cook","stove","pipe",""],
	["timber","outbuilding","frame","shop","keeper","badge","number",""],
	["coral","tidepool","life","jacket","pocket","watch","tower",""],
	["slow","baked","potato","salad","dressing","room","divider",""],
	["wind","mill","stone","wall","paper","cut","throat",""],
	["garlic","press","box","lunch","time","machine","washable",""],
	["fine","dining","table","tennis","racquet","ball","gown",""],
	["snow","cone","head","first","class","act","fast",""],
	["recycled","plastic","surgeon","general","admission","ticket","booth",""],
	["knee","deep","sleep","over","easy","access","denied",""],
	["still","water","melon","head","count","down","pour",""],
	["iron","man","cave","drawing","room","number","line",""],
	["dart","board","walk","back","ground","ball","bearing",""],
	["spring","board","walk","way","back","pack","rat",""],
	["jazz","band","wagon","wheel","house","hold","tight",""],
	["puppy","love","letter","carrier","pigeon","hole","punch",""],
	["net","gain","weight","loss","leader","board","member",""],
	["periodic","table","saw","horse","race","track","record",""],
	["heavenly","body","double","space","walk","around","town",""],
	["movie","night","light","switch","blade","runner","up",""],
	["move","over","head","first","step","forward","thinking",""],
	["chill","out","side","kick","start","fresh","air",""],
	["grand","baby","swiss","bank","loan","shark","tank",""],
	["olive","oil","lamp","post","office","building","permit",""],
	["top","hat","trick","shot","glass","door","bell",""],
	["tool","box","spring","roll","call","sign","post",""],
	["remote","start","over","kill","joy","ride","share",""],
	["walnut","bread","pudding","pop","tart","cherry","pie",""],
	["side","kick","ball","joint","venture","capital","city",""],
	["wild","card","stock","photo","bomb","shell","game",""],
	["double","rainbow","road","block","party","balloon","animal",""],
	["dungeon","master","mind","blown","away","game","plan",""],
	["japanese","garden","state","bird","food","fight","club",""],
	["wafer","thin","ice","skate","ramp","up","town",""],
	["sit","down","south","pacific","ocean","water","vapor",""],
	["love","language","school","district","attorney","general","store",""],
	["smelly","fish","stick","around","town","square","foot",""],
	["tick","off","balance","sheet","rock","face","time",""],
	["rain","drop","dead","head","over","kill","time",""],
	["purple","rain","shower","head","cold","sore","loser",""],
	["secret","agent","orange","tree","branch","out","reach",""],
	["master","key","ring","leader","board","room","service",""],
	["heart","break","dance","floor","board","game","plan",""],
	["turkey","dinner","roll","call","center","field","day",""],
	["oil","lamp","shade","tree","house","guest","book",""],
	["traffic","circle","back","down","time","machine","wash",""],
	["ice","box","office","supply","chain","store","credit",""],
	["mean","time","slot","machine","gun","shot","glass",""],
	["part","time","honored","guest","towel","rack","railway",""],
	["monkey","bread","basket","case","closed","border","patrol",""],
	["glee","club","soda","water","aerobics","class","dismissed",""],
	["blue","grass","root","beer","belly","button","down",""],
	["jewel","heist","movie","trailer","park","ranger","station",""],
	["sleep","walk","way","out","smart","cookie","cutter",""],
	["coffee","break","up","start","trouble","shoot","hoops",""],
	["easter","parade","ground","round","about","nothing","else",""],
	["nail","polish","silver","spoon","rest","area","rug",""],
	["animated","movie","theater","balcony","seating","chart","topping",""],
	["landing","pad","lock","box","spring","roll","call",""],
	["hat","trick","pony","express","mail","service","charge",""],
	["easy","target","practice","round","number","one","time",""],
	["blood","bank","roll","call","back","fire","truck",""],
	["duty","free","country","kitchen","table","salt","shaker",""],
	["pry","open","mind","game","show","business","partner",""],
	["silver","spoon","fed","up","front","desk","job",""],
	["ugly","sweater","weather","proof","positive","feedback","loop",""],
	["champagne","bottle","cap","stone","cold","war","machine",""],
	["home","base","camp","fire","fighter","jet","black",""],
	["hidden","talent","scout","leader","board","meeting","place",""],
	["street","light","house","work","force","field","trip",""],
	["green","light","show","boat","house","cat","nip",""],
	["red","sea","horse","back","flip","phone","booth",""],
	["last","minute","hand","print","media","outlet","mall",""],
	["stranger","danger","zone","defense","strategy","game","night",""],
	["theater","kid","rock","show","pony","express","lane",""],
	["take","charge","account","balance","board","meeting","place",""],
	["tennis","ball","park","ranger","station","wagon","wheel",""],
	["fast","lane","change","order","form","field","test",""],
	["bank","note","card","game","day","bed","frame",""],
	["green","onion","powder","puff","pastry","cloth","napkin",""],
	["light","switch","side","job","market","trend","setter",""],
	["dry","clean","cut","short","story","book","fair",""],
	["credit","check","please","hold","fast","food","fight",""],
	["umbrella","stand","tall","order","out","come","clean",""],
	["sorry","sight","line","up","town","center","stage",""],
	["fortune","cookie","dough","boy","scout","master","plan",""],
	["marble","run","away","game","bird","watching","tv",""],
	["smoke","free","play","house","special","event","planning",""],
	["brain","storm","drain","cover","story","book","mark",""],
	["rubber","duck","pond","fish","stick","figure","skating",""],
	["music","note","book","shelf","life","time","off",""],
	["vibrant","color","blind","side","dish","towel","rack",""],
	["burning","rubber","band","together","forever","young","crowd",""],
	["brass","ring","size","down","under","pressure","cooker",""],
	["safety","pin","drop","box","car","wash","cloth",""],
	["candy","cane","sugar","rush","hour","glass","ceiling",""],
	["candy","cane","sugar","plum","tree","house","warming",""],
	["black","hole","punch","line","dance","hall","monitor",""],
	["safety","first","lady","finger","food","truck","stop",""],
	["art","school","bus","stop","sign","language","barrier",""],
	["red","carpet","burn","in","flight","deck","hand",""],
	["razor","sharp","cheddar","cheese","cracker","jack","hammer",""],
	["high","rise","above","ground","level","off","white",""],
	["entrance","exam","room","access","road","trip","advisor",""],
	["crack","open","sesame","street","smart","cookie","monster",""],
	["tooth","pick","pocket","watch","dog","house","guest",""],
	["french","toast","master","mind","game","night","shift",""],
	["smooth","sailing","club","sandwich","bread","crumb","cake",""],
	["haunted","house","party","animal","rescue","mission","control",""],
	["lamp","shade","tree","branch","out","last","call",""],
	["movie","plot","twist","tie","rack","up","stairs",""],
	["fried","fish","stick","shift","key","nutrient","dense",""],
	["picture","perfect","match","game","ready","made","man",""],
	["boxing","gym","rat","race","car","door","hinge",""],
	["budget","cut","loose","tooth","pick","clean","room",""],
	["chestnut","brown","sugar","free","trial","run","around",""],
	["cloud","cover","song","list","price","check","mark",""],
	["game","show","time","out","smart","phone","call",""],
	["great","white","elephant","trunk","hatch","door","bell",""],
	["green","house","party","animal","kingdom","come","back",""],
	["stinger","scorpion","tail","back","track","event","planner",""],
	["egg","white","lie","flat","tire","pressure","cooker",""],
	["fur","baby","shower","cap","size","chart","topper",""],
	["swedish","fish","pond","lily","pad","lock","up",""],
	["fast","internet","troll","doll","house","music","video",""],
	["horse","race","car","pool","party","trick","question",""],
	["stainless","steel","wool","sweater","dress","rehearsal","dinner",""],
	["food","fight","club","music","box","score","keeper",""],
	["chocolate","cake","plate","glass","eye","ball","bearing",""],
	["color","purple","rain","storm","drain","board","room",""],
	["lay","flat","tire","pressure","cook","out","cold",""],
	["pirate","flag","ship","shape","shift","manager","approval",""],
	["bunny","rabbit","foot","loose","lip","stick","up",""],
	["power","trip","wire","tap","dance","music","festival",""],
	["birthday","gift","horse","race","car","wash","tub",""],
	["fire","truck","stop","sign","language","barrier","reef",""],
	["ever","green","pepper","spray","paint","brush","fire",""],
	["pencil","drawing","board","walk","through","put","off",""],
	["bridge","tower","control","group","therapy","dog","fight",""],
	["reality","star","struck","gold","brick","work","out",""],
	["just","born","free","checking","account","balance","beam",""],
	["cyber","space","travel","guide","book","fair","deal",""],
	["iron","man","cave","drawing","board","game","show",""],
	["white","flag","pole","vault","door","stop","sign",""],
	["highway","exit","sign","post","season","ticket","counter",""],
	["balloon","animal","farm","house","cleaning","service","call",""],
	["pet","rock","show","room","service","animal","lover",""],
	["cold","case","study","guide","dog","house","party",""],
	["paper","bag","pipe","dream","job","title","page",""],
	["poison","oak","tree","lined","paper","tiger","cub",""],
	["scary","movie","ticket","counter","culture","shock","absorber",""],
	["leopard","shark","tank","top","secret","ballot","box",""],
	["garbage","truck","stop","watch","tower","bridge","loan",""],
	["mountain","peak","season","pass","word","play","ground",""],
	["greek","salad","bar","tender","care","free","range",""],
	["steel","drum","roll","call","girl","power","ranger",""],
	["immediate","family","style","guide","post","card","board",""],
	["hot","mess","around","town","square","dance","floor",""],
	["grip","strength","training","camp","fire","escape","room",""],
	["swan","lake","bed","bug","spray","paint","brush",""],
	["empire","state","flag","pole","dance","off","topic",""],
	["toss","salad","dressing","room","service","animal","house",""],
	["council","chamber","music","school","spirit","guide","dog",""],
	["give","credit","card","game","face","lift","off",""],
	["under","cover","song","bird","watch","tower","defense",""],
	["bi","polar","bear","cub","scout","leader","board",""],
	["magic","spell","check","twice","daily","grind","out",""],
	["paper","back","door","frame","work","shop","keeper",""],
	["bicycle","chain","link","fence","post","war","zone",""],
	["quarter","back","scratch","off","hand","wave","breaker",""],
	["spell","book","worm","wood","worker","bee","hive",""],
	["navy","blue","cheese","cloth","napkin","ring","toss",""],
	["apple","sauce","pan","handle","bar","code","word",""],
	["pay","phone","book","store","front","desk","job",""],
	["bed","head","space","station","break","down","under",""],
	["work","hard","rock","solid","gold","leaf","blower",""],
	["chain","reaction","time","travel","channel","guide","dog",""],
	["sun","flower","power","line","dance","floor","plan",""],
	["test","question","mark","down","payment","method","actor",""],
	["photo","shoot","out","house","guest","room","service",""],
	["diamond","ring","toss","up","north","star","gaze",""],
	["ever","after","thought","bubble","tea","leaf","blower",""],
	["good","morning","breath","taking","over","easy","going",""],
	["branch","off","center","stage","coach","bag","pipe",""],
	["nothing","doing","fine","print","run","wild","flower",""],
	["milk","chocolate","factory","outlet","mall","cop","out",""],
	["new","year","book","case","study","group","think",""],
	["pumpkin","patch","work","smart","phone","call","center",""],
	["bad","dream","team","player","piano","man","eater",""],
	["complete","opposite","side","eye","ball","game","show",""],
	["family","tree","house","hold","over","night","fall",""],
	["repair","man","up","town","house","guest","room",""],
	["ice","pack","animal","print","shop","local","time",""],
	["catch","fire","truck","stop","sign","out","loud",""],
	["ripe","avocado","pit","bull","frog","prince","charles",""],
	["classical","jazz","club","soda","fountain","pen","pal",""],
	["thus","far","gone","away","game","cock","fight",""],
	["diamond","ring","toss","out","look","back","pain",""],
	["broken","record","store","front","row","boat","yard",""],
	["base","hit","job","title","fight","club","sandwich",""],
	["king","pin","board","walk","way","back","track",""],
	["pop","corn","dog","house","guest","pass","over",""],
	["gray","area","code","breaker","box","office","space",""],
	["hairy","situation","room","key","word","game","show",""],
	["early","morning","coffee","bean","sprout","up","start",""],
	["quick","sand","storm","drain","pipe","dream","catcher",""],
	["silly","goose","egg","white","flag","pole","vault",""],
	["tailgate","party","foul","mouth","guard","dog","pound",""],
	["closer","look","up","town","house","hunting","ground",""],
	["safe","keeping","clean","shaven","head","hunting","lodge",""],
	["wasp","nest","egg","plant","food","court","martial",""],
	["shower","curtain","call","girl","talk","back","bone",""],
	["super","star","fish","stick","figure","eight","ball",""],
	["hawaiian","punch","drunk","tank","top","banana","pudding",""],
	["steam","engine","oil","change","purse","strings","attached",""],
	["record","breaking","news","paper","napkin","ring","finger",""],
	["glue","stick","around","town","square","meal","prep",""],
	["great","job","offer","letter","head","way","out",""],
	["finger","bone","head","start","over","weight","limit",""],
	["lone","star","struck","down","town","square","peg",""],
	["pirate","treasure","chest","cold","call","center","field",""],
	["outer","space","station","wagon","wheel","chair","cushion",""],
	["granola","bar","bell","curve","ball","field","mouse",""],
	["gang","sign","language","barrier","wall","clock","hand",""],
	["guitar","solo","mission","control","freak","show","dog",""],
	["space","shuttle","bus","pass","judgement","day","job",""],
	["white","noise","maker","space","walk","tall","tale",""],
	["summer","camp","fire","alarm","clock","tower","defense",""],
	["pumpkin","spice","market","price","out","loud","mouth",""],
	["generous","offer","up","side","table","saw","dust",""],
	["turtle","wax","museum","glass","case","study","hall",""],
	["group","photo","album","cover","girl","friend","request",""],
	["pack","animal","kingdom","come","home","run","wild",""],
	["corner","store","credit","union","jack","frost","bite",""],
	["lightning","flash","light","touch","screen","share","price",""],
	["heat","lamp","shade","tree","farm","land","line",""],
	["bust","open","road","work","bench","warmer","weather",""],
	["veronica","mars","bar","stool","sample","size","matters",""],
	["ice","cream","cheese","cake","mix","tape","worm",""],
	["social","work","place","card","table","tennis","bracelet",""],
	["time","machine","learning","curve","ball","game","night",""],
	["comedy","club","sandwich","shop","talk","trash","bin",""],
	["school","bus","stop","sign","language","barrier","reef",""],
	["lead","pencil","pusher","pin","head","room","service",""],
	["bake","sale","price","check","mark","up","lift",""],
	["sugar","cube","root","beer","pong","table","cloth",""],
	["beat","down","town","house","rental","property","value",""],
	["house","party","animal","cracker","jack","hammer","head",""],
	["long","lost","world","cup","size","zero","gravity",""],
	["rap","sheet","music","video","call","sign","off",""],
	["reflex","action","star","power","plant","life","line",""],
	["call","out","cold","winter","coat","tail","number",""],
	["drift","wood","stock","exchange","student","driver","license",""],
	["red","eye","candy","cane","sugar","daddy","daycare",""],
	["silent","night","stand","point","break","fast","forward",""],
	["poll","worker","bee","sting","ray","gun","belt",""],
	["birthday","candle","light","switch","blade","runner","up",""],
	["group","photo","finish","strong","arm","chair","lift",""],
	["thunder","storm","cloud","cover","letter","head","start",""],
	["black","belt","buckle","up","high","quality","time",""],
	["puzzle","piece","meal","plan","prep","school","bell",""],
	["gold","mine","field","day","dream","boat","ride",""],
	["chili","powder","puff","piece","meal","time","stamp",""],
	["model","train","track","record","label","price","tag",""],
	["navel","orange","juice","bar","tab","key","fob",""],
	["sand","paper","weight","loss","leader","ship","yard",""],
	["grape","fruit","juice","press","release","date","line",""],
	["nesting","doll","face","lift","ticket","agent","orange",""],
	["glasses","case","closed","door","bell","curve","ball",""],
	["serial","killer","whale","bone","dry","creek","bed",""],
	["barrier","reef","shark","week","long","hair","piece",""],
	["silky","smooth","surface","tension","headache","relief","pitcher",""],
	["creative","thinking","back","bend","over","time","warp",""],
	["wireless","speaker","phone","book","burning","love","life",""],
	["pizza","party","time","zone","out","cast","iron",""],
	["neck","pillow","fight","fair","trade","school","bus",""],
	["credit","card","table","spoon","feed","back","home",""],
	["family","tree","branch","office","party","hat","trick",""],
	["locker","room","service","call","center","court","case",""],
	["turnpike","exit","door","prize","winning","ticket","broker",""],
	["sweet","potato","head","first","cut","off","broadway",""],
	["drum","stick","figure","head","stone","cold","weather",""],
	["brief","case","study","guide","book","end","game",""],
	["arm","chair","lift","off","key","stone","mason",""],
	["simple","truth","bomb","threat","level","headed","home",""],
	["gut","feeling","good","day","off","shore","line",""],
	["skate","ramp","up","wind","fall","fashion","sense",""],
	["sharp","knife","edge","case","study","guide","line",""],
	["early","bird","call","center","piece","meal","plan",""],
	["salad","fork","over","pass","time","travel","light",""],
	["ice","cream","soda","pop","star","power","couple",""],
	["lemon","lime","light","house","cat","walk","way",""],
	["bone","dry","land","mass","media","circus","clown",""],
	["blue","blood","hound","dog","tag","along","side",""],
	["code","name","drop","dead","heat","wave","pool",""],
	["world","fair","game","point","blank","paper","cup",""],
	["private","eye","candy","apple","pie","chart","topper",""],
	["outer","space","junk","food","chain","reaction","time",""],
	["wedding","ring","tone","deaf","ear","plug","in",""],
	["grand","jury","box","seat","cushion","cover","charge",""],
	["jet","black","coffee","shop","talk","show","down",""],
	["steam","train","car","race","track","team","sport",""],
	["arm","rest","stop","light","year","book","case",""],
	["key","lime","green","screen","door","prize","money",""],
	["banana","split","second","nature","trail","mix","tape",""],
	["couch","potato","skin","deep","dish","soap","opera",""],
	["close","second","class","photo","album","art","museum",""],
	["second","wind","sock","puppet","master","key","chain",""],
	["gummy","bear","market","research","paper","bag","pipes",""],
	["silver","screen","door","bell","curve","ball","point",""],
	["chemical","reaction","time","sheet","cake","pop","tart",""],
	["romantic","comedy","tour","bus","ticket","office","cubicle",""],
	["daily","double","time","share","price","check","engine",""],
	["late","night","sky","light","year","round","trip",""],
	["cup","cake","walk","off","duty","free","throw",""],
	["inside","job","fair","trade","secret","identity","crisis",""],
	["champagne","cork","screw","loose","end","table","salt",""],
	["prune","juice","glass","ceiling","fan","base","coat",""],
	["smoke","screen","test","pilot","light","show","off",""],
	["grand","mother","goose","egg","shell","fish","tank",""],
	["exhaust","pipe","bomb","shell","game","over","time",""],
	["flash","mob","boss","battle","scar","tissue","paper",""],
	["high","tide","pool","table","cloth","diaper","bag",""],
	["garbage","truck","bed","room","number","pad","lock",""],
	["mission","critical","hit","single","ladies","first","responder",""],
	["reality","tv","show","host","family","business","owner",""],
	["power","nap","time","bomb","squad","car","seat",""],
	["rain","forest","fire","fly","trap","door","mat",""],
	["salt","water","fall","back","drop","dead","pan",""],
	["garden","hose","down","pour","over","time","out",""],
	["magazine","cover","letter","head","cold","water","slide",""],	
	["science","fair","weather","report","card","table","manners",""],
	["full","moon","dust","storm","front","page","turner",""],
	["spring","water","supply","closet","space","bar","tab",""],
	["lunch","box","car","pool","noodle","soup","kitchen",""],	
	["magic","kingdom","come","true","love","story","book",""],
	["home","school","bell","bottom","dollar","sign","off",""],
	["fighter","jet","ski","jump","rope","swing","set",""],
	["sword","fish","eye","brow","beat","box","car",""],
	["hard","rock","band","camp","ground","beef","stew",""],
	["pretty","please","hold","steady","hand","cream","cheese",""],
	["artichoke","heart","beat","up","lift","off","spring",""],
	["nature","lover","boy","wonder","drug","store","hours",""],
	["cap","gun","powder","room","service","road","trip",""],
	["wind","tunnel","vision","test","kitchen","counter","offer",""],
	["deep","freeze","dry","mouth","watering","can","opener",""],
	["coffee","table","tennis","elbow","grease","monkey","bread",""],
	["guitar","hero","sandwich","board","walk","man","cave",""],
	["hawk","eye","contact","lens","cap","stone","wall",""],
	["cheap","trick","play","fair","game","face","value",""],
	["best","friends","forever","young","love","song","bird",""],
	["ketchup","bottle","neck","deep","dive","bar","mitzvah",""],
	["auto","pay","day","care","free","trade","show",""],
	["grand","slam","poetry","reading","room","key","card",""],
	["main","squeeze","bottle","rocket","science","fair","game",""],
	["studio","apartment","building","block","party","time","capsule",""],
	["stage","right","hand","shake","up","grade","school",""],
	["serving","spoon","feed","back","talk","radio","station",""],
	["arctic","ocean","front","cover","girl","scout","master",""],
	["green","thumb","war","paint","ball","pit","stop",""],
	["ghost","story","line","cook","book","fair","fight",""],
	["snow","flake","out","cold","shoulder","pad","lock",""],
	["sugar","free","lunch","lady","bug","spray","tan",""],
	["cow","boy","band","stand","still","life","style",""],
	["maple","sugar","high","fashion","show","room","divider",""],
	["easy","street","food","chain","saw","dust","buster",""],
	["ground","floor","model","home","sick","leave","out",""],
	["news","flash","flood","warning","sign","language","arts",""],
	["air","pocket","money","pit","bull","market","share",""],
	["beaded","curtain","call","off","hand","ball","drop",""],
	["freezing","rain","fall","fashion","model","student","loan",""],
	["sure","fire","drill","sergeant","major","general","store",""],
	["giant","squid","ink","jet","black","top","heavy",""],
	["swan","song","bird","bath","water","proof","read",""],
	["happy","meal","ticket","window","seat","belt","buckle",""],
	["open","house","fire","sale","price","point","blank",""],
	["double","take","cover","story","time","warp","speed",""],
	["world","class","clown","car","pool","side","walk",""],
	["jelly","fish","tank","top","bunk","bed","bug",""],
	["flea","market","square","root","word","search","party",""],
	["hornet","nest","egg","salad","bowl","cut","loose",""],
	["traffic","jam","packed","lunch","break","point","guard",""],
	["sea","turtle","neck","pillow","top","dog","house",""],
	["taste","test","tube","top","heavy","weight","room",""],
	["graph","paper","towel","dry","spell","check","mate",""],
	["answering","machine","wash","board","game","night","owl",""],
	["immediate","family","vacation","home","state","house","work",""],
	["straight","razor","burn","rubber","chicken","soup","can",""],
	["pop","quiz","show","business","card","shark","bait",""],
	["finger","tip","toe","nail","file","cabinet","member",""],
	["field","day","care","package","deal","breaker","box",""],
	["red","hot","dog","pound","cake","pop","culture",""],
	["prom","dress","code","red","pepper","jack","hammer",""],
	["loose","change","maker","space","race","track","meet",""],
	["peanut","butter","knife","fight","song","bird","seed",""],
	["sinking","ship","yard","stick","figure","skate","board",""],
	["straight","face","value","pack","rat","race","horse",""],
	["cabin","fever","dream","job","market","crash","course",""],
	["movie","star","fish","bowl","cut","off","guard",""],
	["smooth","jazz","hands","free","throw","pillow","talk",""],
	["sweet","tooth","pick","pocket","watch","face","first",""],
	["coffee","mug","shot","clock","radio","wave","pool",""],
	["mission","control","freak","accident","report","back","draft",""],
	["sales","pitch","black","ice","age","old","school",""],
	["wrist","watch","dog","tag","team","work","book",""],
	["busy","bee","line","dance","party","game","show",""],
	["magnet","school","lunch","counter","strike","gold","mine",""],
	["dumb","bell","hop","scotch","tape","measure","up",""],
	["boot","camp","fire","wood","work","shop","class",""],
	["smart","phone","call","sheet","music","box","office",""],
	["paper","thin","ice","pick","up","hill","top",""],
	["cold","feet","first","place","card","trick","play",""],
	["top","speed","dating","profile","picture","perfect","storm",""],
	["power","strip","mall","cop","car","alarm","clock",""],
	["alphabet","soup","kitchen","sink","hole","punch","card",""],
	["history","channel","surf","board","game","face","lift",""],
	["friendly","fire","hazard","pay","grade","school","night",""],
	["broken","record","player","piano","bar","stool","pigeon",""],
	["heavenly","body","part","time","table","top","soil",""],
	["full","moon","rock","solid","state","wide","awake",""],
	["flag","football","field","goal","post","card","game",""],
	["wicked","witch","hunt","down","town","hall","pass",""],
	["swear","word","cloud","storage","shed","light","jacket",""],
	["honey","comb","over","hang","tight","space","force",""],
	["copy","cat","walk","about","face","palm","tree",""],
	["bumper","sticker","shock","therapy","dog","park","ranger",""],
	["rocking","horse","shoe","string","bean","counter","top",""],
	["beauty","sleep","tight","end","user","manual","override",""],
	["hot","flash","frozen","dinner","date","night","shift",""],
	["cotton","candy","bar","soap","bubble","gum","drop",""],
	["powder","keg","party","size","up","stream","line",""],
	["drug","store","credit","check","mark","off","road",""],
	["wisdom","tooth","fairy","dust","storm","cloud","nine",""],
	["crystal","clear","cut","down","side","line","backer",""],
	["fist","fight","dirty","laundry","list","price","cut",""],
	["flying","high","road","house","sitting","room","mate",""],
	["bald","eagle","eye","witness","stand","up","tight",""],
	["diamond","ring","finger","food","fight","club","sandwich",""],
	["skin","deep","sea","food","bank","account","balance",""],
	["ginger","snap","pea","pod","cast","member","ship",""],
	["problem","free","will","power","tool","box","cutter",""],
	["brain","freeze","tag","sale","price","match","point",""],
	["grass","fed","up","hill","side","kick","start",""],
	["spare","rib","eye","shadow","puppet","show","time",""],
	["mystery","guest","star","power","play","book","club",""],
	["hula","hoop","skirt","steak","house","party","favor",""],
	["popsicle","stick","around","town","car","jack","rabbit",""],
	["boarding","pass","gas","grill","master","class","work",""],
	["wrecking","ball","point","guard","rail","road","block",""],
	["sugar","rush","hour","long","face","cream","puff",""],
	["surround","sound","track","record","high","school","house",""],
	["warm","welcome","center","stage","hand","made","up",""],
	["crawl","space","suit","case","study","hall","way",""],
	["bitter","sweet","spot","check","list","price","tag",""],
	["lemon","drop","kick","stand","alone","time","crunch",""],
	["fourth","wall","street","lamp","post","man","hole",""],
	["wet","paint","job","security","blanket","statement","piece",""],
	["parking","meter","maid","service","dog","park","bench",""],
	["school","yard","sale","price","tag","team","spirit",""],
	["desert","island","chain","store","front","porch","swing",""],
	["log","cabin","fever","pitch","black","olive","branch",""],
	["smooth","move","over","night","watch","dog","house",""],
	["pretty","boy","wonder","land","slide","show","girl",""],
	["loose","cannon","ball","park","bench","press","pass",""],
	["food","coloring","book","smart","watch","party","crasher",""],
	["flip","side","street","fair","play","money","chip",""],
	["free","speech","bubble","bath","toy","train","conductor",""],
	["guilt","trip","wire","tap","water","bottle","cap",""],
	["squeaky","clean","break","free","kick","back","pocket",""],
	["white","hot","potato","salad","bar","fight","night",""],
	["crystal","ball","park","bench","press","play","list",""],
	["true","north","wind","farm","animal","crossing","guard",""],
	["small","world","power","walk","away","team","up",""],
	["facial","hair","spray","tan","line","dance","floor",""],
	["marble","run","dry","clean","house","hunting","lodge",""],
	["sterling","silver","dollar","store","brand","name","tag",""],
	["root","beer","garden","variety","pack","animal","control",""],
	["common","good","night","school","dance","studio","audience",""],
	["wide","open","air","guitar","string","cheese","puff",""],
	["user","friendly","fire","alarm","bell","pepper","spray",""],
	["hermit","crab","apple","juice","box","set","piece",""],
	["bubble","tea","kettle","corn","maze","runner","up",""],
	["home","video","game","time","off","white","elephant",""],
	["tube","sock","monkey","business","class","ring","bearer",""],
	["candle","wax","paper","trail","mix","tape","recorder",""],
	["second","home","front","seat","cover","art","studio",""],
	["slumber","party","dress","shirt","pocket","square","one",""],
	["gold","rush","job","opening","night","life","coach",""],
	["hot","chocolate","cake","batter","up","north","pole",""],
	["look","sharp","turn","back","road","test","flight",""],
	["common","cold","fish","oil","paint","roller","skating",""],
	["punk","rock","candy","cane","sugar","high","five",""],
	["street","corner","office","romance","novel","idea","man",""],
	["knee","high","pitch","dark","chocolate","milk","mustache",""],
	["grand","prize","fighter","jet","fuel","tank","top",""],
	["instant","classic","rock","hard","candy","corn","syrup",""],
	["stained","glass","ceiling","fan","mail","box","office",""],
	["electric","guitar","solo","career","day","dream","team",""],
	["happy","birthday","girl","power","line","drawing","room",""],
	["root","vegetable","oil","drum","set","free","spirit",""],
	["hot","spring","chicken","dinner","party","line","item",""],
	["open","house","guest","list","price","war","chest",""],
	["forbidden","fruit","cocktail","party","foul","ball","game",""],
	["spare","tire","swing","set","point","blank","canvas",""],
	["comfort","food","court","martial","law","school","bus",""],
	["trigger","warning","shot","glass","house","arrest","warrant",""],
	["mobile","home","free","time","trial","period","piece",""],
	["maiden","name","brand","new","moon","landing","strip",""],
	["bad","dream","big","picture","day","camp","counselor",""],
	["queen","bee","hive","mind","control","freak","show",""],
	["creature","comfort","zone","out","cold","turkey","trot",""],
	["dig","deep","fried","chicken","dance","recital","hall",""],
	["early","bird","brain","freeze","frame","rate","hike",""],
	["olive","green","tea","party","bus","tour","guide",""],
	["bone","dry","ice","cold","front","line","drive",""],
	["hot","water","main","street","art","class","reunion",""],	
	["feeling","good","morning","coffee","break","open","wide",""],
	["cruel","world","record","breaking","bread","stick","shift",""],
	["stay","strong","stomach","acid","rain","cloud","cover",""],
	["treasure","map","key","chain","reaction","time","zone",""],
	["mighty","fine","dining","hall","pass","through","line",""],
	["spread","thin","air","ball","hog","wild","west",""],
	["turn","red","flag","down","fall","over","throw",""],
	["hot","water","bottle","service","dog","park","bench",""],
	["knee","deep","space","opera","house","call","button",""],
	["go","long","standing","water","spout","off","topic",""],
	["fur","baby","fat","chance","meeting","place","setting",""],
	["tire","track","meet","halfway","point","out","loud",""],
	["college","graduate","school","play","nice","going","mad",""],
	["haunted","house","cat","fight","dirty","trick","shot",""],
	["life","long","gone","wild","child","star","dust",""],
	["snow","day","dream","team","work","shop","local",""],
	["crushed","ice","water","bed","rest","easy","access",""],
	["tummy","tuck","in","fashion","police","chase","rainbows",""],
	["bowling","lane","change","hands","off","course","correct",""],
	["fragrance","free","fall","down","low","flying","saucer",""],
	["social","security","deposit","slip","on","time","flies",""],
	["kindred","spirit","animal","planet","earth","day","job",""],
	["members","only","human","nature","walk","back","home",""],
	["honey","moon","light","show","time","machine","learning",""],
	["fruit","fly","solo","act","tough","cookie","jar",""],
	["black","friday","night","club","house","music","video",""],
	["first","date","night","shift","work","week","end",""],
	["sit","tight","spot","on","point","break","ground",""],
	["limber","up","next","step","down","south","pole",""],
	["twin","bed","rock","bottom","heavy","rain","dance",""],
	["tickled","pink","lemonade","stand","back","pay","attention",""],
	["garden","party","dress","code","name","brand","deal",""],
	["go","big","news","cast","iron","will","do",""],
	["desert","flower","power","drill","down","under","review",""],
	["club","soda","pop","music","video","camera","shy",""],
	["tough","love","sick","pay","cut","back","burner",""],
	["throw","open","mic","drop","off","base","camp",""],
	["dinner","cruise","control","center","piece","together","forever",""],
	["chip","away","game","face","palm","beach","weather",""],
	["rush","hour","glass","ceiling","fan","club","sandwich",""],
	["square","foot","traffic","light","reading","material","gain",""],
	["look","after","dark","side","job","hunting","license",""],
	["lip","service","call","off","switch","side","dish",""],
	["spit","take","aim","high","tech","support","system",""],
	["birthday","cake","walk","out","loud","mouth","wash",""],
	["straight","talk","shop","online","class","pet","peeve",""],
	["movie","night","market","crash","course","work","load",""],
	["blazing","hot","air","traffic","stop","cold","snap",""],
	["wave","pool","party","hard","work","smart","cookie",""],
	["dirty","word","play","hard","hat","trick","question",""],
	["storage","space","out","last","minute","man","overboard",""],
	["remain","silent","night","fall","risk","free","delivery",""],
	["magic","spell","book","tour","bus","stop","short",""],
	["garden","salad","dressing","room","service","charge","card",""],
	["summer","camp","fire","drill","team","player","piano",""],
	["extended","family","business","expense","account","balance","due",""],
	["drama","queen","size","up","town","car","insurance",""],
	["honored","guest","speaker","phone","tag","sale","pending",""],
	["rapid","fire","fighter","pilot","light","rail","yard",""],
	["water","park","bench","press","release","date","night",""],
	["rolling","stone","cold","water","pump","iron","out",""],
	["beach","house","boat","race","track","record","player",""],
	["movie","star","fish","tank","top","secret","agent",""],
	["hot","dog","house","party","trick","shot","clock",""],
	["apple","sauce","pan","cake","mix","tape","measure",""],
	["mountain","lion","king","size","bed","room","mate",""],
	["chock","full","speed","walk","off","road","map",""],
	["better","half","empty","nest","egg","hunt","down",""],
	["birch","tree","branch","off","duty","bound","together",""],
	["wedding","ring","tone","deaf","ear","wax","paper",""],
	["honey","mustard","seed","money","tree","house","party",""],
	["fix","dinner","table","top","floor","plan","ahead",""],
	["black","pepper","spray","paint","brush","fire","alarm",""],
	["broadway","play","fair","deal","in","stock","photo",""],
	["navel","orange","chicken","tender","heart","beat","down",""],
	["dungeon","master","bedroom","community","service","entrance","exam",""],
	["wing","it","girl","talk","turkey","sandwich","bread",""],
	["rain","coat","check","point","blank","page","turner",""],
	["signing","bonus","round","about","face","paint","thinner",""],
	["please","hold","tight","space","case","closed","captions",""],
	["library","book","club","soda","pop","star","fish",""],
	["grunt","work","hard","pass","judgment","day","off",""],
	["dry","run","low","blow","smoke","free","range",""],
	["capital","letter","grade","school","bell","tower","above",""],
	["saw","dust","bowl","over","budget","cut","costs",""],
	["bank","holiday","movie","ticket","office","building","blocks",""],
	["birthday","party","animal","control","room","service","dog",""],
	["book","club","house","key","chain","reaction","time",""],
	["chicken","soup","kitchen","sink","hole","punch","line",""],
	["jump","start","over","under","pressure","point","taken",""],
	["ice","cream","cheese","cake","pop","music","video",""],
	["peanut","butter","knife","fight","club","soda","fountain",""],
	["code","red","meat","market","price","check","twice",""],
	["holding","hands","on","strike","gold","watch","closely",""],
	["powdered","sugar","rush","delivery","date","night","owl",""],
	["breathe","easy","going","steady","hand","wave","goodbye",""],
	["right","away","message","board","certified","organic","food",""],
	["shaved","ice","hockey","stick","man","cave","in",""],
	["sun","flower","power","plant","food","chain","link",""],
	["morning","coffee","mug","shot","glass","ceiling","fan",""],
	["brown","bear","fruit","punch","out","house","rules",""],
	["alternate","reality","tv","channel","surfing","lesson","learned",""],
	["electric","guitar","string","theory","class","room","mate",""],
	["swimming","pool","party","trick","shot","clock","tower",""],
	["birthday","cake","pop","star","light","house","key",""],
	["tennis","court","house","music","video","game","night",""],
	["winter","storm","warning","sign","post","office","party",""],
	["grocery","store","front","door","bell","tower","clock",""],
	["peanut","allergy","season","ticket","price","tag","sale",""],
	["football","field","goal","post","card","game","night",""],
	["library","card","game","show","time","slot","machine",""],
	["fire","truck","stop","watch","dog","park","bench",""],
	["movie","poster","child","safety","seat","belt","loop",""],
	["kitchen","timer","switch","plate","glass","door","bell",""],
	["airport","security","guard","dog","park","bench","press",""],
	["garden","party","hat","trick","shot","glass","house",""],
];

// if (days%firstwordlist.length > 0){
// var offset = Math.floor(days/firstwordlist.length);
// }
// else{
// var offset = (days/firstwordlist.length) - 1;
// }
// if (days > firstwordlist.length){
// var index  = days - 1 - (offset * firstwordlist.length);
// }
// else {
// var index = days - 1;
// }
var index = days - 1;
var wordone = masterwordlist[index][0].toUpperCase();
var wordtwo = masterwordlist[index][1].toUpperCase();
var wordthree = masterwordlist[index][2].toUpperCase();
var wordfour = masterwordlist[index][3].toUpperCase();
var wordfive = masterwordlist[index][4].toUpperCase();
var wordsix = masterwordlist[index][5].toUpperCase();
var wordlast = masterwordlist[index][6].toUpperCase();
// if (wordone.length > 8 || wordtwo.length > 8 || wordthree.length > 8 || wordfour.length > 8 || wordfive.length > 8 || wordsix.length > 8 || wordlast.length > 8) {
    // const box1 = document.getElementById("boardfirst");
    // box1.style.setProperty("padding-left", "10px");
	// box1.style.setProperty("padding-top", "10px");	
	// box1.style.setProperty("padding-bottom", "4px");	
    // const box2 = document.getElementById("boardsecond");
    // box2.style.setProperty("padding-left", "10px");
	// box2.style.setProperty("padding-top", "4px");	
	// box2.style.setProperty("padding-bottom", "4px");	
    // const box3 = document.getElementById("boardthird");
    // box3.style.setProperty("padding-left", "10px");
	// box3.style.setProperty("padding-top", "4px");	
	// box3.style.setProperty("padding-bottom", "4px");	
    // const box4 = document.getElementById("boardforth");
    // box4.style.setProperty("padding-left", "10px");
	// box4.style.setProperty("padding-top", "4px");	
	// box4.style.setProperty("padding-bottom", "4px");	
    // const box5 = document.getElementById("boardfifth");
    // box5.style.setProperty("padding-left", "10px");
	// box5.style.setProperty("padding-top", "4px");	
	// box5.style.setProperty("padding-bottom", "4px");	
    // const box6 = document.getElementById("boardsixth");
    // box6.style.setProperty("padding-left", "10px");
	// box6.style.setProperty("padding-top", "4px");	
	// box6.style.setProperty("padding-bottom", "4px");	
    // const box7 = document.getElementById("boardlast");
    // box7.style.setProperty("padding-left", "10px");
	// box7.style.setProperty("padding-top", "4px");
	// const boxes = document.querySelectorAll(".vertical-glow"); boxes.forEach(box => { box.style.setProperty("margin-left", "18px"); });	
// }

var word = (wordone + wordtwo + wordthree + wordfour + wordfive + wordsix + wordlast).toUpperCase();
var solveword = (wordtwo + wordthree + wordfour + wordfive + wordsix).toUpperCase();
var vowelcount = 0;
var consocount = 0;
var correct = 0;
var livescnt = 0;
var lives = "⚪⚪⚪⚪⚪";
if (vowelcount == 0) {
    for (let i = 0; i < solveword.length; i++) {
        if (solveword[i] == "A" || solveword[i] == "E" || solveword[i] == "I" || solveword[i] == "O" || solveword[i] == "U") {
            vowelcount = vowelcount + 1;
        }
    }
}
var wordonewidth = wordone.length;
var wordtwowidth = wordtwo.length;
var wordthreewidth = wordthree.length;
var wordfourwidth = wordfour.length;
var wordfivewidth = wordfive.length;
var wordsixwidth = wordsix.length;
var wordlastwidth = wordlast.length;
var disabledkeyarr = [];
var vowelactive = 0;
if (vowelactive != 1) {
    document.getElementById("answer").style.color = "lightgray";
    // document.getElementById("answer").innerText = "VOWELS ARE DISABLED TILL ALL OTHER LETTERS ARE FOUND";
	updateAnswer(rdLandingMessage()); // REDESIGN v103: the legend line as the landing message (v59-v102 posted the main game's old intro sentence here)
}
window.onload = function() {
    intialize();
}


function intialize() {
    if (correct == 0) {
        correct = wordonewidth + wordlastwidth;
    }
    let ele = document.getElementById("daycount");
    ele.innerHTML += days;
    if (masterwordlist[index][7] != "") {
        let ele1 = document.getElementById("submitter");
        ele1.innerHTML += "By " + masterwordlist[index][7];
        // ele1.classList.add("flash2");
    }
	
    if(days == 26){
		let ele1 = document.getElementById("submitter");
		ele1.innerHTML = '<a href="https://www.canucklegame.ca/" target="_blank"><strong style="color:white; font-size:18px;">🍁CANUCKLE</strong><strong style="color:white; font-size:18px;"> EDITION🍁</strong></a>';		
		// ele1.classList.add("flash2");
    }	
	
    if (localStorage.getItem('archovercl' + days) != 0 && localStorage.getItem('archovercl' + days) != 1) {
        localStorage['archovercl' + days] = 0;
        localStorage['archstatcl' + days] = 0;
    }
	
	if (localStorage.getItem('gameovercl' + days) == 1) {
		localStorage['archovercl' + days] = 1;
		if ((localStorage.getItem('gamestatcl' + days) == "1")) {
			localStorage['archstatcl' + days] = 1;
		} else if ((localStorage.getItem('gamestatcl' + days) == "0")){
			localStorage['archstatcl' + days] = 0;
		} else if ((localStorage.getItem('gamestatcl' + days) === null)){
			localStorage['archstatcl' + days] = 1;
		}
	} 
    /* 	document.getElementById("pzlhdr").style.display = "none";
    	document.getElementById("pzl").style.display = "none"; */
    // document.getElementById("bbhdr").style.display = "none";
    // document.getElementById("bb").style.display = "none";
    // document.getElementById("HTMLButton").style.display = "none";
    // document.getElementById("Rafflebutton").style.display = "none";
    // document.getElementById("CoffeButton").style.display = "block";
    // document.getElementById("FBButton").style.display = "none";
    // document.getElementById("TwitterButton").style.display = "none";
    /* document.getElementById("WAButton").style.display = "none"; */
    // document.getElementById("ffhdr").style.display = "none";
    // document.getElementById("ffdtl").style.display = "none";
    document.getElementById("lives").innerText = lives;
    // Create the game board
    var element = document.getElementById("boardfirst");
    //element.style.width = boardWidth;
    for (let c = 0; c < wordonewidth; c++) {
        // <span id="0-0" class="tile">P</span>
        let tile = document.createElement("span");
        tile.id = "1" + "-" + c.toString();
        if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
            tile.classList.add("tilesmall");
        } else {
            tile.classList.add("tile");
        }
        document.getElementById("boardfirst").appendChild(tile);

    }
    for (let i = 0; i < wordonewidth; i++) {
        let currTile = document.getElementById("1" + '-' + i);
        currTile.innerText = wordone[i];
        currTile.classList.remove("poptile");
        currTile.classList.add("starting");
    }

    var element = document.getElementById("boardsecond");
    //element.style.width = boardWidth;
    for (let c = 0; c < wordtwowidth; c++) {
        // <span id="0-0" class="tile">P</span>
        let tile = document.createElement("span");
        tile.id = "2" + "-" + c.toString();
        // tile.classList.add("tile");
        if (wordtwo[c] == "A" || wordtwo[c] == "E" || wordtwo[c] == "I" || wordtwo[c] == "O" || wordtwo[c] == "U") {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("voweltilesmall", "disabled");
            } else {
                tile.classList.add("voweltile", "disabled");
            }
            // tile.innerText = "🔒";
        } else {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("tilesmall");
            } else {
                tile.classList.add("tile");
            }
        }

        tile.innerText = "";
        document.getElementById("boardsecond").appendChild(tile);
    }

    var element = document.getElementById("boardthird");
    //element.style.width = boardWidth;
    for (let c = 0; c < wordthreewidth; c++) {
        // <span id="0-0" class="tile">P</span>
        let tile = document.createElement("span");
        tile.id = "3" + "-" + c.toString();
        // tile.classList.add("tile");
        if (wordthree[c] == "A" || wordthree[c] == "E" || wordthree[c] == "I" || wordthree[c] == "O" || wordthree[c] == "U") {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("voweltilesmall", "disabled");
            } else {
                tile.classList.add("voweltile", "disabled");
            }
            // tile.innerText = "🔒";
        } else {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("tilesmall");
            } else {
                tile.classList.add("tile");
            }
        }
        tile.innerText = "";
        document.getElementById("boardthird").appendChild(tile);
    }

    var element = document.getElementById("boardforth");
    //element.style.width = boardWidth;
    for (let c = 0; c < wordfourwidth; c++) {
        // <span id="0-0" class="tile">P</span>
        let tile = document.createElement("span");
        tile.id = "4" + "-" + c.toString();
        // tile.classList.add("tile");
        if (wordfour[c] == "A" || wordfour[c] == "E" || wordfour[c] == "I" || wordfour[c] == "O" || wordfour[c] == "U") {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("voweltilesmall", "disabled");
            } else {
                tile.classList.add("voweltile", "disabled");
            }
            // tile.innerText = "🔒";
        } else {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("tilesmall");
            } else {
                tile.classList.add("tile");
            }
        }
        tile.innerText = "";
        document.getElementById("boardforth").appendChild(tile);
    }

    var element = document.getElementById("boardfifth");
    //element.style.width = boardWidth;
    for (let c = 0; c < wordfivewidth; c++) {
        // <span id="0-0" class="tile">P</span>
        let tile = document.createElement("span");
        tile.id = "5" + "-" + c.toString();
        // tile.classList.add("tile");
        if (wordfive[c] == "A" || wordfive[c] == "E" || wordfive[c] == "I" || wordfive[c] == "O" || wordfive[c] == "U") {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("voweltilesmall", "disabled");
            } else {
                tile.classList.add("voweltile", "disabled");
            }
            // tile.innerText = "🔒";
        } else {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("tilesmall");
            } else {
                tile.classList.add("tile");
            }
        }
        tile.innerText = "";
        document.getElementById("boardfifth").appendChild(tile);
    }

    var element = document.getElementById("boardsixth");
    //element.style.width = boardWidth;
    for (let c = 0; c < wordsixwidth; c++) {
        // <span id="0-0" class="tile">P</span>
        let tile = document.createElement("span");
        tile.id = "6" + "-" + c.toString();
        // tile.classList.add("tile");
        if (wordsix[c] == "A" || wordsix[c] == "E" || wordsix[c] == "I" || wordsix[c] == "O" || wordsix[c] == "U") {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("voweltilesmall", "disabled");
            } else {
                tile.classList.add("voweltile", "disabled");
            }
            // tile.innerText = "🔒";
        } else {
            if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
                tile.classList.add("tilesmall");
            } else {
                tile.classList.add("tile");
            }
        }
        tile.innerText = "";
        document.getElementById("boardsixth").appendChild(tile);
    }

    var element = document.getElementById("boardlast");
    //element.style.width = boardWidth;
    for (let c = 0; c < wordlastwidth; c++) {
        // <span id="0-0" class="tile">P</span>
        let tile = document.createElement("span");
        tile.id = "7" + "-" + c.toString();
        if (wordone.length > 9 || wordtwo.length > 9 || wordthree.length > 9 || wordfour.length > 9 || wordfive.length > 9 || wordsix.length > 9 || wordlast.length > 9) {
            tile.classList.add("tilesmall");
        } else {
            tile.classList.add("tile");
        }
        tile.innerText = "";
        document.getElementById("boardlast").appendChild(tile);
    }

    for (let i = 0; i < wordlastwidth; i++) {
        let currTile = document.getElementById("7" + '-' + i);
        currTile.innerText = wordlast[i];
        currTile.classList.remove("poptile");
        currTile.classList.add("starting");
    }
    if (localStorage.getItem('archovercl' + days) == "1") {
        document.querySelectorAll('span[id*="-"].disabled').forEach(tile => {
            tile.classList.remove('disabled');
        });
    }

    // Create the key board
    let keyboard = [
        ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
        ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
        ["Z", "X", "C", "V", "B", "N", "M"]
    ]

    /* 	    let keyboard = [
            ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
            ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
            ["⏎", "Z", "X", "C", "V", "B", "N", "M", "⌫" ]
        ] */

    /*     let keyboard = [
            ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
            ["A", "S", "D", "F", "G", "H", "J", "K", "L", " "],
            ["Enter", "Z", "X", "C", "V", "B", "N", "M", "⌫" ]
        ]	 */

    for (let i = 0; i < keyboard.length; i++) {
        let currRow = keyboard[i];
        let keyboardRow = document.createElement("div");
        keyboardRow.classList.add("keyboard-row");

        for (let j = 0; j < currRow.length; j++) {
            let keyTile = document.createElement("div");

            let key = currRow[j];
            keyTile.innerText = key;
            if (key == "⏎") {
                keyTile.id = "Enter";
            } else if (key == "⌫") {
                keyTile.id = "Backspace";
            } else if ("A" <= key && key <= "Z") {
                keyTile.id = "Key" + key; // "Key" + "A";
            }

            keyTile.addEventListener("click", processKey);

            if (key == "⏎" || key == "⌫") {
                keyTile.classList.add("enter-key-tile");
            } else {
                keyTile.classList.add("key-tile");
            }
            keyboardRow.appendChild(keyTile);
        }
        document.body.appendChild(keyboardRow);
    }
    if (vowelactive == 0) {
        document.getElementById("KeyA").classList.add("disabled", "key-tile-disabled");
        document.getElementById("KeyE").classList.add("disabled", "key-tile-disabled");
        document.getElementById("KeyI").classList.add("disabled", "key-tile-disabled");
        document.getElementById("KeyO").classList.add("disabled", "key-tile-disabled");
        document.getElementById("KeyU").classList.add("disabled", "key-tile-disabled");
    }
    // Listen for Key Press

    if ((localStorage.getItem('archovercl' + days) == "1")) {
        for (let i = 0; i < wordonewidth; i++) {
            let currTile = document.getElementById("1" + '-' + i);
            currTile.innerText = wordone[i];
            currTile.classList.remove("poptile");
            currTile.classList.add("starting");
        }
        for (let i = 0; i < wordtwowidth; i++) {
            let currTile = document.getElementById("2" + '-' + i);
            currTile.innerText = wordtwo[i];
            currTile.classList.remove("poptile");
            if ((localStorage.getItem('archstatcl' + days) == "1")) {
                currTile.classList.add("animated", "correct");
            } else {
                currTile.classList.add("animated", "failed");
            }
        }
        for (let i = 0; i < wordthreewidth; i++) {
            let currTile = document.getElementById("3" + '-' + i);
            currTile.innerText = wordthree[i];
            currTile.classList.remove("poptile");
            if ((localStorage.getItem('archstatcl' + days) == "1")) {
                currTile.classList.add("animated", "correct");
            } else {
                currTile.classList.add("animated", "failed");
            }
        }
        for (let i = 0; i < wordfourwidth; i++) {
            let currTile = document.getElementById("4" + '-' + i);
            currTile.innerText = wordfour[i];
            currTile.classList.remove("poptile");
            if ((localStorage.getItem('archstatcl' + days) == "1")) {
                currTile.classList.add("animated", "correct");
            } else {
                currTile.classList.add("animated", "failed");
            }
        }
        for (let i = 0; i < wordfivewidth; i++) {
            let currTile = document.getElementById("5" + '-' + i);
            currTile.innerText = wordfive[i];
            currTile.classList.remove("poptile");
            if ((localStorage.getItem('archstatcl' + days) == "1")) {
                currTile.classList.add("animated", "correct");
            } else {
                currTile.classList.add("animated", "failed");
            }
        }
        for (let i = 0; i < wordsixwidth; i++) {
            let currTile = document.getElementById("6" + '-' + i);
            currTile.innerText = wordsix[i];
            currTile.classList.remove("poptile");
            if ((localStorage.getItem('archstatcl' + days) == "1")) {
                currTile.classList.add("animated", "correct");
            } else {
                currTile.classList.add("animated", "failed");
            }
        }
        for (let i = 0; i < wordlastwidth; i++) {
            let currTile = document.getElementById("7" + '-' + i);
            currTile.innerText = wordlast[i];
            currTile.classList.remove("poptile");
            currTile.classList.add("starting");
        }
        document.getElementById("answer").style.color = "lightgray";
        updateAnswer("You have already played this chain!<br>Go Back for more Archives.");
        disableconsos();
        disablevowels();
    } else {
        document.addEventListener("keyup", (e) => {
            if ("KeyA" <= e.code && e.code <= "KeyZ") {
                if (!document.getElementById(e.code).classList.contains("disabled")) {
                    processInput(e);
                }
            }
        })
    }
    // REDESIGN v65: the main game's showGame() moment, ported. The
    // #loader overlay (archive.html) has covered the page from first
    // paint while everything above built; clear it now that
    // construction is finished — on every load (fresh start or
    // already-played), exactly as in main, where showGame() runs at
    // the end of setup for every load. The archive has no #game
    // wrapper; the fixed opaque overlay is the cover, so clearing
    // it is the whole dismissal. No wheel in the archive: the board
    // simply appears when the loader clears, as it did before.
    var loaderEl = document.getElementById("loader");
    if (loaderEl) loaderEl.style.display = "none";
    // SetTier();
    // var winpct = Math.round(localStorage.totalclwins / localStorage.totalclplayed * 100);
    // document.getElementById(11).innerText = "PLAYED: " + localStorage.totalclplayed;
    // document.getElementById(12).innerText = "WIN %: " + winpct;
    // document.getElementById(13).innerText = "STREAK: " + localStorage.totalclstreak + tiericon;
    // document.getElementById(14).innerText = "STARS: " + localStorage.totalclstars;

    //Current Day Game Over
    // if (localStorage.getItem('gameovercl' + days) == "1") {
    // if (localStorage.gameclwon == 1) {
    // switch (Number(localStorage.clstarscnt)) {
    // case 0: color0 = "green";
    // break;
    // case 1: color1 = "green";
    // break;
    // case 2: color2 = "green";
    // break;
    // case 3: color3 = "green";
    // break;
    // case 4: color4 = "green";
    // break;
    // case 5: color5 = "green";
    // break;
    // }			
    // for (let i = 0; i < wordonewidth; i++) {
    // let currTile = document.getElementById("1" + '-' + i);
    // currTile.innerText = wordone[i];
    // currTile.classList.remove("poptile");
    // currTile.classList.add("animated","correct");
    // }	
    // for (let i = 0; i < wordtwowidth; i++) {
    // let currTile = document.getElementById("2" + '-' + i);
    // currTile.innerText = wordtwo[i];
    // currTile.classList.remove("poptile");
    // currTile.classList.add("animated","correct");
    // }		
    // for (let i = 0; i < wordthreewidth; i++) {
    // let currTile = document.getElementById("3" + '-' + i);
    // currTile.innerText = wordthree[i];
    // currTile.classList.remove("poptile");
    // currTile.classList.add("animated","correct");
    // }				
    // for (let i = 0; i < wordfourwidth; i++) {
    // let currTile = document.getElementById("4" + '-' + i);
    // currTile.innerText = wordfour[i];
    // currTile.classList.remove("poptile");
    // currTile.classList.add("animated","correct");
    // }			
    // for (let i = 0; i < wordfivewidth; i++) {
    // let currTile = document.getElementById("5" + '-' + i);
    // currTile.innerText = wordfive[i];
    // currTile.classList.remove("poptile");
    // currTile.classList.add("animated","correct");
    // }			
    // for (let i = 0; i < wordsixwidth; i++) {
    // let currTile = document.getElementById("6" + '-' + i);
    // currTile.innerText = wordsix[i];
    // currTile.classList.remove("poptile");
    // currTile.classList.add("animated","correct");
    // }			
    // for (let i = 0; i < wordlastwidth; i++) {
    // let currTile = document.getElementById("7" + '-' + i);
    // currTile.innerText = wordlast[i];
    // currTile.classList.remove("poptile");
    // currTile.classList.add("animated","correct");
    // }		
    // document.getElementById("answer").style.color = "lightgray";
    // if (Number(localStorage.clstarscnt) == 0){
    // document.getElementById("answer").innerText = "STREAK INTACT. THOUGH, NO STARS WON!";
    // }
    // else if (Number(localStorage.clstarscnt) > 0){
    // if (localStorage.clstarscnt == 1){
    // document.getElementById("answer").innerText = "GREAT GOING! YOU WON " + localStorage.clstarscnt +" STAR TODAY.";
    // }
    // else {
    // document.getElementById("answer").innerText = "GREAT GOING! YOU WON " + localStorage.clstarscnt +" STARS TODAY.";
    // }					
    /* 					for (let s = 0; s < localStorage.clstarscnt; s++){
    						document.getElementById("answerstar").innerText += "⭐";
    					} */
    // var templives = "";
    // templives = document.getElementById("lives").innerText;
    // for (i=0; i<5; i++){
    // templives = templives.replace("⚪", "⭐");
    // }	
    // document.getElementById("lives").innerText = templives;
    // if (Number (localStorage.clstarscnt) != 0){
    // document.getElementById("lives").classList.add("animated");
    // }				
    // }
    // }
    // else {
    // colorx = "green";
    // for (let i = 0; i < wordonewidth; i++) {
    // let currTile = document.getElementById("1" + '-' + i);
    // currTile.innerText = wordone[i];
    // currTile.classList.remove("poptile","correct");
    // currTile.classList.add("failed", "animated");
    // }	
    // for (let i = 0; i < wordtwowidth; i++) {
    // let currTile = document.getElementById("2" + '-' + i);
    // currTile.innerText = wordtwo[i];
    // currTile.classList.remove("poptile","correct");
    // currTile.classList.add("failed", "animated");
    // }				
    // for (let i = 0; i < wordthreewidth; i++) {
    // let currTile = document.getElementById("3" + '-' + i);
    // currTile.innerText = wordthree[i];
    // currTile.classList.remove("poptile","correct");
    // currTile.classList.add("failed", "animated");
    // }				
    // for (let i = 0; i < wordfourwidth; i++) {
    // let currTile = document.getElementById("4" + '-' + i);
    // currTile.innerText = wordfour[i];
    // currTile.classList.remove("poptile","correct");
    // currTile.classList.add("failed", "animated");
    // }				
    // for (let i = 0; i < wordfivewidth; i++) {
    // let currTile = document.getElementById("5" + '-' + i);
    // currTile.innerText = wordfive[i];
    // currTile.classList.remove("poptile","correct");
    // currTile.classList.add("failed", "animated");
    // }				
    // for (let i = 0; i < wordsixwidth; i++) {
    // let currTile = document.getElementById("6" + '-' + i);
    // currTile.innerText = wordsix[i];
    // currTile.classList.remove("poptile","correct");
    // currTile.classList.add("failed", "animated");
    // }				
    // for (let i = 0; i < wordlastwidth; i++) {
    // let currTile = document.getElementById("7" + '-' + i);
    // currTile.innerText = wordlast[i];
    // currTile.classList.remove("poptile","correct");
    // currTile.classList.add("failed", "animated");
    // }		
    // document.getElementById("answer").style.color = "red";
    // document.getElementById("answer").innerText = "GAME OVER! OUT OF LIVES.";
    // }
    // gameOver = true;
    // document.getElementById("KeyA").classList.add("key-tile-disabled");
    // document.getElementById("KeyE").classList.add("key-tile-disabled");
    // document.getElementById("KeyI").classList.add("key-tile-disabled");
    // document.getElementById("KeyO").classList.add("key-tile-disabled");
    // document.getElementById("KeyU").classList.add("key-tile-disabled");		
    // disableconsos();
    // disablevowels();
    // setTimeout(OpenStats, 1100);
    // displayFooter();		
    // }
    // Default Path
    // else {
    // if(localStorage.vowelactive == 1){
    // disableconsos();
    // document.getElementById("KeyA").classList.add( "key-tile-enabled");
    // document.getElementById("KeyE").classList.add( "key-tile-enabled");
    // document.getElementById("KeyI").classList.add( "key-tile-enabled");
    // document.getElementById("KeyO").classList.add( "key-tile-enabled");
    // document.getElementById("KeyU").classList.add( "key-tile-enabled");				
    // }
    // var disabled = JSON.parse(localStorage.getItem("cldisabledkey"));
    // for (let i = 0; i < disabled.length; i++){
    // document.getElementById("Key" + disabled[i]).classList.add("disabled");
    // }
    // if (localStorage.clwordone != ""){
    // for (let i = 0; i < wordonewidth; i++){
    // let currTile = document.getElementById("1" + '-' + i);
    // if (localStorage.clwordone[i] == "?"){
    // currTile.innerText = "";
    // }
    // else if (localStorage.clwordone[i] != ""){
    // currTile.innerText = localStorage.clwordone[i];
    // currTile.classList.add("correct");
    // }
    // }	
    // }
    // if (localStorage.clwordtwo != ""){
    // for (let i = 0; i < wordtwowidth; i++){
    // let currTile = document.getElementById("2" + '-' + i);
    // if (localStorage.clwordtwo[i] == "?"){
    // currTile.innerText = "";
    // }
    // else if (localStorage.clwordtwo[i] != ""){
    // currTile.innerText = localStorage.clwordtwo[i];
    // currTile.classList.add("correct");
    // }
    // }	
    // }		
    // if (localStorage.clwordthree != ""){
    // for (let i = 0; i < wordthreewidth; i++){
    // let currTile = document.getElementById("3" + '-' + i);
    // if (localStorage.clwordthree[i] == "?"){
    // currTile.innerText = "";
    // }
    // else if (localStorage.clwordthree[i] != ""){
    // currTile.innerText = localStorage.clwordthree[i];
    // currTile.classList.add("correct");
    // }
    // }	
    // }		
    // if (localStorage.clwordfour != ""){
    // for (let i = 0; i < wordfourwidth; i++){
    // let currTile = document.getElementById("4" + '-' + i);
    // if (localStorage.clwordfour[i] == "?"){
    // currTile.innerText = "";
    // }
    // else if (localStorage.clwordfour[i] != ""){
    // currTile.innerText = localStorage.clwordfour[i];
    // currTile.classList.add("correct");
    // }
    // }	
    // }		
    // if (localStorage.clwordfive != ""){
    // for (let i = 0; i < wordfivewidth; i++){
    // let currTile = document.getElementById("5" + '-' + i);
    // if (localStorage.clwordfive[i] == "?"){
    // currTile.innerText = "";
    // }
    // else if (localStorage.clwordfive[i] != ""){
    // currTile.innerText = localStorage.clwordfive[i];
    // currTile.classList.add("correct");
    // }
    // }	
    // }		
    // if (localStorage.clwordsix != ""){
    // for (let i = 0; i < wordsixwidth; i++){
    // let currTile = document.getElementById("6" + '-' + i);
    // if (localStorage.clwordsix[i] == "?"){
    // currTile.innerText = "";
    // }
    // else if (localStorage.clwordsix[i] != ""){
    // currTile.innerText = localStorage.clwordsix[i];
    // currTile.classList.add("correct");
    // }
    // }	
    // }			
    // if (localStorage.clwordlast != ""){
    // for (let i = 0; i < wordlastwidth; i++){
    // let currTile = document.getElementById("7" + '-' + i);
    // if (localStorage.clwordlast[i] == "?"){
    // currTile.innerText = "";
    // }
    // else if (localStorage.clwordlast[i] != ""){
    // currTile.innerText = localStorage.clwordlast[i];
    // currTile.classList.add("correct");
    // }
    // }	
    // }
    // }

}


function processKey() {
    e = {
        "code": this.id
    };
    processInput(e);
}

function processInput(e) {
    if (gameOver) return;
    document.getElementById("lives").classList.remove("blink");
    document.getElementById("answer").innerText = "";
    var LetterFound = 0;
    if ("KeyA" <= e.code && e.code <= "KeyZ") {
        // for (let i = 0; i < wordonewidth; i++){
        // 	let currTile = document.getElementById("1" + '-' + i);
        // 	if (e.code[3] == wordone[i]){
        // 		if (currTile.innerText == ""){
        // 			currTile.innerText = e.code[3];
        // 			currTile.classList.add("correct","poptile");
        // 			localStorage.clcorrect = Number(localStorage.clcorrect) + 1;	
        // 			localStorage.consocount = Number(localStorage.consocount) + 1;			
        // 		}
        // 		// LetterFound = 0;
        // 	}	
        // }
        for (let i = 0; i < wordtwowidth; i++) {
            let currTile = document.getElementById("2" + '-' + i);
            if (e.code[3] == wordtwo[i]) {
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
					currTile.classList.remove("popanswer");					
					currTile.offsetWidth;						
                    currTile.classList.add("correct", "poptile");
                    // if (localStorage.cldisabledkey.includes(e.code[3])){
                    // do nothing
                    // }
                    // else{
                    // localStorage.consocount = Number(localStorage.consocount) + 1;			
                    // localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    consocount = consocount + 1;
                    correct = correct + 1;
                    // }			
                }
                LetterFound = 1;
            }
        }
        for (let i = 0; i < wordthreewidth; i++) {
            let currTile = document.getElementById("3" + '-' + i);
            if (e.code[3] == wordthree[i]) {
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
					currTile.classList.remove("popanswer");					
					currTile.offsetWidth;						
                    currTile.classList.add("correct", "poptile");
                    // if (localStorage.cldisabledkey.includes(e.code[3])){
                    // do nothing
                    // }
                    // else{
                    // localStorage.consocount = Number(localStorage.consocount) + 1;			
                    // localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    consocount = consocount + 1;
                    correct = correct + 1;
                    // }		
                }
                LetterFound = 1;
            }
        }
        for (let i = 0; i < wordfourwidth; i++) {
            let currTile = document.getElementById("4" + '-' + i);
            if (e.code[3] == wordfour[i]) {
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
					currTile.classList.remove("popanswer");					
					currTile.offsetWidth;						
                    currTile.classList.add("correct", "poptile");
                    // if (localStorage.cldisabledkey.includes(e.code[3])){
                    // do nothing
                    // }
                    // else{
                    // localStorage.consocount = Number(localStorage.consocount) + 1;			
                    // localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    consocount = consocount + 1;
                    correct = correct + 1;
                    // }		
                }
                LetterFound = 1;
            }
        }
        for (let i = 0; i < wordfivewidth; i++) {
            let currTile = document.getElementById("5" + '-' + i);
            if (e.code[3] == wordfive[i]) {
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
					currTile.classList.remove("popanswer");					
					currTile.offsetWidth;						
                    currTile.classList.add("correct", "poptile");
                    // if (localStorage.cldisabledkey.includes(e.code[3])){
                    // do nothing
                    // }
                    // else{
                    // localStorage.consocount = Number(localStorage.consocount) + 1;			
                    // localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    consocount = consocount + 1;
                    correct = correct + 1;
                    // }		
                }
                LetterFound = 1;
            }
        }
        for (let i = 0; i < wordsixwidth; i++) {
            let currTile = document.getElementById("6" + '-' + i);
            if (e.code[3] == wordsix[i]) {
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
					currTile.classList.remove("popanswer");					
					currTile.offsetWidth;						
                    currTile.classList.add("correct", "poptile");
                    // if (localStorage.cldisabledkey.includes(e.code[3])){
                    // do nothing
                    // }
                    // else{
                    // localStorage.consocount = Number(localStorage.consocount) + 1;			
                    // localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    consocount = consocount + 1;
                    correct = correct + 1;
                    // }			
                }
                LetterFound = 1;
            }
        }
        // for (let i = 0; i < wordlastwidth; i++){
        // 	let currTile = document.getElementById("7" + '-' + i);
        // 	if (e.code[3] == wordlast[i]){
        // 		if (currTile.innerText == ""){
        // 			currTile.innerText = e.code[3];
        // 			currTile.classList.add("correct","poptile");
        // 			localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
        // 			localStorage.consocount = Number(localStorage.consocount) + 1;
        // 		}
        // 		// LetterFound = 0;				
        // 	}
        // }	
        // if (localStorage.consocount > 5 && localStorage.clshowalert == 0 && localStorage.totalclplayed > 0){
        // OpenADDModal();
        // localStorage.clshowalert = 1;
        // }
        if ((consocount == solveword.length - vowelcount) && vowelactive == 0) {
			disableconsos();
            document.querySelectorAll('span[id*="-"].disabled').forEach(tile => {
				tile.classList.remove('disabled');		
				if (tile.innerText === "🔒"){
					tile.innerText = "🔓";
				}
                // setTimeout(function() {
                    tile.innerText = "";
                    // tile.classList.add('popanswer');
                    document.getElementById("KeyA").classList.remove("disabled", "key-tile-disabled");
                    document.getElementById("KeyE").classList.remove("disabled", "key-tile-disabled");
                    document.getElementById("KeyI").classList.remove("disabled", "key-tile-disabled");
                    document.getElementById("KeyO").classList.remove("disabled", "key-tile-disabled");
                    document.getElementById("KeyU").classList.remove("disabled", "key-tile-disabled");
                    // document.getElementById("KeyA").classList.add("key-tile-enabled", "droptile");
                    // document.getElementById("KeyE").classList.add("key-tile-enabled", "droptile");
                    // document.getElementById("KeyI").classList.add("key-tile-enabled", "droptile");
                    // document.getElementById("KeyO").classList.add("key-tile-enabled", "droptile");
                    // document.getElementById("KeyU").classList.add("key-tile-enabled", "droptile");
                    document.getElementById("KeyA").classList.add("key-tile-enabled");
                    document.getElementById("KeyE").classList.add("key-tile-enabled");
                    document.getElementById("KeyI").classList.add("key-tile-enabled");
                    document.getElementById("KeyO").classList.add("key-tile-enabled");
                    document.getElementById("KeyU").classList.add("key-tile-enabled");					
                    document.getElementById("answer").style.color = "lightgray";
                    // document.getElementById("answer").innerText = "ONLY VOWELS LEFT!"
					updateAnswer("That's every consonant — vowels are now unlocked!"); // REDESIGN v59: the main game's unlock line (was "ONLY VOWELS LEFT!")
					triggerVibration(); // single pulse
					setTimeout(FinalClue, 1500);
                // }, 1000);
            });
        }
        document.getElementById(e.code).classList.add("disabled");
        if (LetterFound != 0) { document.getElementById(e.code).classList.add("key-correct"); } // REDESIGN v77: parity with the main game (its P1 line in processInput) — correct keys render green via .key-tile.key-correct; the archive never applied the class, so its correct keys rendered struck like wrong ones
        // var disabledkey = e.code[3];
        // if (disabledkeyarr.length == 0){
        // var temp = JSON.parse(localStorage.getItem("cldisabledkey"));
        // if (temp != ""){
        // disabledkeyarr.push(temp);
        // }
        // }
        // disabledkeyarr.push(disabledkey);
        // disabledkeyarr = [].concat.apply([], disabledkeyarr);
        // localStorage.setItem("cldisabledkey", JSON.stringify(disabledkeyarr));		
    }

    if (LetterFound == 0) {
        archShakeBoard(); // REDESIGN v59: the main game's board shake on a wrong guess (presentation only)
        livescnt += 1;
        document.getElementById("answer").style.color = "lightgray";
        switch (livescnt) {
            case 0:
                lives = "⚪⚪⚪⚪⚪";
                break;
            case 1:
                lives = "⚪⚪⚪⚪";
                // document.getElementById("answer").innerText = "FIRST LIFE LOST!"
				updateAnswer(e.code[3] + " isn't in the chain — life lost. 4 lives left."); // REDESIGN v59: the main game's wrong-guess line (was "First Life Lost!")
                break;
            case 2:
                lives = "⚪⚪⚪";
                // document.getElementById("answer").innerText = "SECOND LIFE LOST!"
				updateAnswer(e.code[3] + " isn't in the chain — life lost. 3 lives left."); // REDESIGN v59: the main game's wrong-guess line (was "Second Life Lost!")
                break;
            case 3:
                lives = "⚪⚪";
                // document.getElementById("answer").innerText = "THIRD LIFE LOST!"
				updateAnswer(e.code[3] + " isn't in the chain — life lost. 2 lives left."); // REDESIGN v59: the main game's wrong-guess line (was "Third Life Lost!")
                break;
            case 4:
                lives = "⚪";
                // document.getElementById("answer").innerText = "FOURTH LIFE LOST - LAST LIFE ALERT!"
				updateAnswer(e.code[3] + " isn't in the chain — life lost. 1 life left."); // REDESIGN v59: the main game's wrong-guess line (was "FOURTH LIFE LOST - LAST LIFE ALERT!")
                setTimeout(FinalClue, 1500);
                break;
                // case 5: localStorage.cllives = "⚠️";
                // 	document.getElementById("answer").innerText = "LAST LIFE ALERT!"
                // 	setTimeout(FinalClue, 500);	
                // 	break;
            case 5:
                lives = "❌❌❌❌❌";
                break;
        }

        document.getElementById("lives").innerText = lives;
        document.getElementById("lives").classList.add("blink");
        setTimeout(removeblink, 3000);
    }

    if (LetterFound != 0) {
        // REDESIGN v59: the main game's correct-guess message (the archive
        // showed none). Mirrors the main game's placement and its one
        // exception: the guess that completes the consonants keeps the
        // unlock message posted above instead. A game-winning guess is
        // overwritten by the win message later in this same call.
        var justUnlockedArch = (consocount == solveword.length - vowelcount) && "AEIOU".indexOf(e.code[3]) < 0;
        if (!justUnlockedArch) {
            var letterCountArch = solveword.split(e.code[3]).length - 1;
            updateAnswer("Correct — " + e.code[3] + " appears " + letterCountArch + (letterCountArch === 1 ? " time." : " times."));
        }
    }

    if (livescnt == 5) {
        for (let i = 0; i < wordonewidth; i++) {
            let currTile = document.getElementById("1" + '-' + i);
            currTile.innerText = wordone[i];
            currTile.classList.remove("poptile", "correct");
            // currTile.classList.add("failed", "animated");
        }
        for (let i = 0; i < wordtwowidth; i++) {
            let currTile = document.getElementById("2" + '-' + i);
            currTile.innerText = wordtwo[i];
            currTile.classList.remove("poptile", "correct", "mystery", "flash2", "popanswer");
            currTile.classList.add("failed", "animated");
        }
        for (let i = 0; i < wordthreewidth; i++) {
            let currTile = document.getElementById("3" + '-' + i);
            currTile.innerText = wordthree[i];
            currTile.classList.remove("poptile", "correct", "mystery", "flash2", "popanswer");
            currTile.classList.add("failed", "animated");
        }
        for (let i = 0; i < wordfourwidth; i++) {
            let currTile = document.getElementById("4" + '-' + i);
            currTile.innerText = wordfour[i];
            currTile.classList.remove("poptile", "correct", "mystery", "flash2", "popanswer");
            currTile.classList.add("failed", "animated");
        }
        for (let i = 0; i < wordfivewidth; i++) {
            let currTile = document.getElementById("5" + '-' + i);
            currTile.innerText = wordfive[i];
            currTile.classList.remove("poptile", "correct", "mystery", "flash2", "popanswer");
            currTile.classList.add("failed", "animated");
        }
        for (let i = 0; i < wordsixwidth; i++) {
            let currTile = document.getElementById("6" + '-' + i);
            currTile.innerText = wordsix[i];
            currTile.classList.remove("poptile", "correct", "mystery", "flash2", "popanswer");
            currTile.classList.add("failed", "animated");
        }
        for (let i = 0; i < wordlastwidth; i++) {
            let currTile = document.getElementById("7" + '-' + i);
            currTile.innerText = wordlast[i];
            currTile.classList.remove("poptile", "correct");
            // currTile.classList.add("failed", "animated");
        }
        gameOver = true;
        localStorage['archovercl' + days] = 1;
        disableconsos();
        disablevowels();
        if (localStorage.getItem('archovercl' + days) == "1") {
            document.querySelectorAll('span[id*="-"].disabled').forEach(tile => {
                tile.classList.remove('disabled');
            });
        }
        document.getElementById("answer").style.color = "lightgray";
        // document.getElementById("answer").innerText = "GAME OVER! OUT OF LIVES.";
		updateAnswer("Out of lives — GAME OVER!<br>Go Back for more Archives."); // REDESIGN v60: the main game's lose line as line 1, the archive's own second line restored (v59 had dropped it)
    }

    if (correct == word.length) {
        for (let i = 0; i < wordonewidth; i++) {
            let currTile = document.getElementById("1" + '-' + i);
            currTile.innerText = wordone[i];
            currTile.classList.remove("poptile");
            // currTile.classList.add("animated");
        }
        for (let i = 0; i < wordtwowidth; i++) {
            let currTile = document.getElementById("2" + '-' + i);
            currTile.innerText = wordtwo[i];
            currTile.classList.remove("poptile","popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordthreewidth; i++) {
            let currTile = document.getElementById("3" + '-' + i);
            currTile.innerText = wordthree[i];
            currTile.classList.remove("poptile","popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordfourwidth; i++) {
            let currTile = document.getElementById("4" + '-' + i);
            currTile.innerText = wordfour[i];
            currTile.classList.remove("poptile","popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordfivewidth; i++) {
            let currTile = document.getElementById("5" + '-' + i);
            currTile.innerText = wordfive[i];
            currTile.classList.remove("poptile","popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordsixwidth; i++) {
            let currTile = document.getElementById("6" + '-' + i);
            currTile.innerText = wordsix[i];
            currTile.classList.remove("poptile","popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordlastwidth; i++) {
            let currTile = document.getElementById("7" + '-' + i);
            currTile.innerText = wordlast[i];
            currTile.classList.remove("poptile");
            // currTile.classList.add("animated");
        }
        gameOver = true;
        localStorage['archovercl' + days] = 1;
        localStorage['archstatcl' + days] = 1;
        disablevowels();
        document.getElementById("answer").style.color = "lightgray";
        // document.getElementById("answer").innerText = "CHAIN COMPLETED SUCCESSFULLY!";
		updateAnswer("CHAIN COMPLETED SUCCESSFULLY!<br>Go Back for more Archives.");
        /* 			for (let s = 0; s < localStorage.clstarscnt; s++){
        				document.getElementById("answerstar").innerText += "⭐";
        			} */
        // var templives = "";
        // templives = document.getElementById("lives").innerText;
        // for (i=0; i<5; i++){
        // templives = templives.replace("⚪", "⭐");
        // }	
        // document.getElementById("lives").innerText = templives;
        // if (Number (localStorage.clstarscnt) != 0){
        // document.getElementById("lives").classList.add("animated");
        // }
        // localStorage.setItem(('gameovercl' + days), 1);	
        // localStorage.totalclplayed = Number(localStorage.totalclplayed) + 1;
        // localStorage.totalclwins = Number(localStorage.totalclwins) + 1;
        // localStorage.totalclstreak = Number(localStorage.totalclstreak) + 1;
        // localStorage.totalclstars = Number(localStorage.totalclstars) + Number(localStorage.clstarscnt);
        // SetTier();
        // var winpct = Math.round(localStorage.totalclwins / localStorage.totalclplayed * 100);
        // document.getElementById(11).innerText = "PLAYED: " + localStorage.totalclplayed;
        // document.getElementById(12).innerText = "WIN %: " + winpct;
        // document.getElementById(13).innerText = "STREAK: " + localStorage.totalclstreak + tiericon;
        // document.getElementById(14).innerText = "STARS: " + localStorage.totalclstars;			
        // displayFooter();
        // localStorage.gameclwon = 1;
        // setTimeout(ConfettiStart, 1000);
        // setTimeout(OpenStats, 4800);
    }
    // let clwordone = "";
    // for (let i = 0; i < wordonewidth; i++){
    // let currTile = document.getElementById("1" + '-' + i);
    // if (currTile.innerText == ""){
    // clwordone += "?";
    // }
    // else{
    // clwordone += currTile.innerText;
    // }
    // localStorage.clwordone = clwordone;
    // }	
    // let clwordtwo = "";
    // for (let i = 0; i < wordtwowidth; i++){
    // let currTile = document.getElementById("2" + '-' + i);
    // if (currTile.innerText == ""){
    // clwordtwo += "?";
    // }
    // else{
    // clwordtwo += currTile.innerText;
    // }
    // localStorage.clwordtwo = clwordtwo;
    // }	

    // let clwordthree = "";
    // for (let i = 0; i < wordthreewidth; i++){
    // let currTile = document.getElementById("3" + '-' + i);
    // if (currTile.innerText == ""){
    // clwordthree += "?";
    // }
    // else{
    // clwordthree += currTile.innerText;
    // }
    // localStorage.clwordthree = clwordthree;
    // }	

    // let clwordfour = "";
    // for (let i = 0; i < wordfourwidth; i++){
    // let currTile = document.getElementById("4" + '-' + i);
    // if (currTile.innerText == ""){
    // clwordfour += "?";
    // }
    // else{
    // clwordfour += currTile.innerText;
    // }
    // localStorage.clwordfour = clwordfour;
    // }	

    // let clwordfive = "";
    // for (let i = 0; i < wordfivewidth; i++){
    // let currTile = document.getElementById("5" + '-' + i);
    // if (currTile.innerText == ""){
    // clwordfive += "?";
    // }
    // else{
    // clwordfive += currTile.innerText;
    // }
    // localStorage.clwordfive = clwordfive;
    // }		

    // let clwordsix = "";
    // for (let i = 0; i < wordsixwidth; i++){
    // let currTile = document.getElementById("6" + '-' + i);
    // if (currTile.innerText == ""){
    // clwordsix += "?";
    // }
    // else{
    // clwordsix += currTile.innerText;
    // }
    // localStorage.clwordsix = clwordsix;
    // }	

    // let clwordlast = "";
    // for (let i = 0; i < wordlastwidth; i++){
    // let currTile = document.getElementById("7" + '-' + i);
    // if (currTile.innerText == ""){
    // clwordlast += "?";
    // }
    // else{
    // clwordlast += currTile.innerText;
    // }
    // localStorage.clwordlast = clwordlast;
    // }		

}


// =========================
// REDESIGN v59 (presentation only — no game logic below):
// archive parity with the main page. Everything here only READS
// the state the game itself produces and paints it the main
// game's way:
//   archShakeBoard()  — the main game's board shake (wrong guess)
//   syncArchiveLives()— renders #lives' own glyph string as the
//                       main game's hearts: data-left drives the
//                       shared CSS (green hearts remaining, dark
//                       red ✕ hearts lost, five fixed slots), and
//                       #lives-count mirrors it. Archive rule
//                       kept: lives NEVER become stars — there is
//                       deliberately no stars branch here.
//   (v103: the legend relocation is gone — the legend itself
//                       is removed from the page in every mode.)
//   fitArchiveTiles() — the main game's fit philosophy: tiles as
//                       large as the column allows while header →
//                       keyboard fits the viewport with the same
//                       12px bottom margin; leftover height is
//                       spread across the connector strips. Sets
//                       only the --tile / --tile-small / --spread
//                       custom properties on #board.
function archShakeBoard() {
    var board = document.getElementById("board");
    if (!board) return;
    board.classList.remove("board-shake");
    void board.offsetWidth;
    board.classList.add("board-shake");
}

function syncArchiveLives() {
    var el = document.getElementById("lives");
    if (!el) return;
    var text = el.textContent || "";
    var remaining = (text.match(/⚪/g) || []).length;
    if (text.indexOf("❌") >= 0) remaining = 0;
    el.dataset.left = remaining;
    el.classList.toggle("lives-depleted", remaining == 0 && text.length > 0);
    var count = document.getElementById("lives-count");
    if (count) {
        count.innerHTML = remaining + "<small> / 5</small>";
        count.classList.toggle("low", remaining <= 1);
    }
}

function fitArchiveTiles() {
    var board = document.getElementById("board");
    var row = document.getElementById("boardfirst");
    if (!board || !row) return;
    // REDESIGN v111: while the compact board is zoomed, the
    // normal fit must not run — it would reset the tile size
    // to the tiny compact size. The zoom refit only tracks
    // viewport height changes into the locked board footprint
    // and re-derives the zoom tile size for the current width.
    if (archZoomed) { archZoomRefit(); return; }
    var maxLen = Math.max(wordone.length, wordtwo.length, wordthree.length, wordfour.length, wordfive.length, wordsix.length, wordlast.length);
    if (!(maxLen > 0)) return;
    var smallBoard = !!board.querySelector(".tilesmall");
    var RATIO = 0.757; // the CSS bands' --tile-small / --tile ratio
    var boardStyle = getComputedStyle(board);
    var rowStyle = getComputedStyle(row);
    var inner = board.clientWidth - (parseFloat(boardStyle.paddingLeft) || 0) - (parseFloat(boardStyle.paddingRight) || 0) - (parseFloat(rowStyle.paddingLeft) || 0) - (parseFloat(rowStyle.paddingRight) || 0);
    if (!(inner > 0)) return;
    var gap = parseFloat(rowStyle.columnGap) || 5;
    var vw = window.innerWidth || document.documentElement.clientWidth || 390;
    var cap = 54.6 * vw / 390; // the main game's cap: 54.6px at 390 wide, scaled
    var widthFit = (inner - (maxLen - 1) * gap) / maxLen;
    var size = Math.min(cap, widthFit); // ACTIVE tile size (the small size on small boards)
    var apply = function() {
        var large = smallBoard ? size / RATIO : size;
        board.style.setProperty("--tile", (Math.floor(large * 100) / 100) + "px");
        board.style.setProperty("--tile-small", (Math.floor(size * 100) / 100) + "px");
    };
    size = Math.floor(size * 100) / 100;
    apply();
    board.style.setProperty("--spread", "0px");
    var target = window.innerHeight - 12; // the main game's bottom margin
    // REDESIGN v103: the column's bottom anchor — the last
    // keyboard row's bottom, permanently (the legend that used
    // to anchor the fit is removed; in non-compact mode its
    // freed 17px went to the keys via CSS --kboost103, so the
    // keyboard's bottom lands where the legend's bottom used
    // to). In compact mode the anchor keeps the v99 form:
    // keyboard bottom plus archCompactDelta, the offset the
    // legend used to sit at below the keyboard (constant 3).
    var columnBottom = function() {
        var kbRows = document.querySelectorAll(".keyboard-row");
        var lastKb = kbRows[kbRows.length - 1];
        if (!lastKb) { return target; }
        var extra = document.body.classList.contains("rd-compact") ? archCompactDelta : 0;
        return lastKb.getBoundingClientRect().bottom + window.scrollY + extra;
    };
    // Column sensitivity per 1px of active tile: 7 rows + 6 connector
    // strips (each 0.2017 x --tile). Mirrors fitBoardTiles() in the
    // main game, including its grow-then-spread finish.
    var SENS = smallBoard ? (7 + 6 * 0.2017 / RATIO) : 8.21;
    for (var pass = 0; pass < 4; pass++) {
        var over = columnBottom() - target;
        if (!(over > 0)) break;
        var next = size - over / SENS - 0.02;
        if (next < 6) next = 6;
        if (next >= size) break;
        size = Math.floor(next * 100) / 100;
        apply();
        if (next === 6) break;
    }
    var slack = target - columnBottom();
    for (var g = 0; g < 3 && slack > 2 && size < widthFit; g++) {
        var add = Math.min(widthFit - size, slack / SENS);
        if (!(add > 0.01)) break;
        size = Math.floor((size + add) * 100) / 100;
        apply();
        slack = target - columnBottom();
    }
    if (slack > 2) {
        var spread = Math.floor((slack / 6) * 100) / 100;
        board.style.setProperty("--spread", spread + "px");
        var resid = target - columnBottom();
        if (Math.abs(resid) > 0.5) {
            spread = Math.floor(Math.max(0, spread + resid / 6) * 100) / 100;
            board.style.setProperty("--spread", spread + "px");
        }
    }
    archMaybeLatchCompact();
}

// =========================
// REDESIGN v99 (Sankar): COMPACT LAYOUT, archive form — the
// legend only. The first fitArchiveTiles() that can measure a
// real tile decides, ONCE per load; under 28px the legend hides
// (CSS body.rd-compact). v114: archive threshold is 28px while
// the main game stays 25px (Sankar, 2026-12-13) — a submitter
// credit line can squeeze an archive chain just under the old
// 25px cliff while a near-identical uncredited chain stays just
// above it, so neighbouring archive days disagreed on compact
// mode (and therefore on the 🔍 zoom button).
// and the freed column splits 80/20 — the re-anchored solver
// hands the board its share as tile size, the keyboard's share
// is added to --keyh. The archive's lives row is untouched and
// there is no merged row (no Safety Net / Dynamites here). The
// decision waits for archLegendPlaced: before the load listener
// finishes the load-time layout, a fit's measurements are not
// the final geometry.
// REDESIGN v103: the legend is removed in every mode, so archive
// compact now changes nothing but the solver's anchor reserve
// (archCompactDelta) — there is nothing left to hide and no
// freed column to split (the legend's column went to the keys
// in non-compact via CSS --kboost103). archApplyKeyBoost is
// gone with it; the latch below only adds the class + refits.
// =========================
var archCompactDecided = false;
var archCompactDelta = 3;
var archLegendPlaced = false;

function archMaybeLatchCompact() {
    if (archCompactDecided || !archLegendPlaced) { return; }
    var board = document.getElementById("board");
    var kbRows = document.querySelectorAll(".keyboard-row");
    if (!board || !kbRows.length) { return; }
    var tileEl = board.querySelector(".tile, .tilesmall, .voweltile, .voweltilesmall");
    if (!tileEl) { return; }
    var w = tileEl.getBoundingClientRect().width;
    if (!(w > 0)) { return; }
    archCompactDecided = true;
    if (w >= 28) { return; } // v114: archive threshold 28px (main stays 25px; submitter-credit cliff — see header comment)
    // REDESIGN v103: the archive's compact freed ONLY the legend
    // (height + its offset) — the legend is now removed in every
    // mode and its column already went to the keys in non-compact
    // (CSS --kboost103), so compact frees nothing further here:
    // no key boost; the board's share still comes from the
    // re-anchored solver on the refit below. archCompactDelta
    // stays its constant 3 (the legend's old offset).
    document.body.classList.add("rd-compact");
    fitArchiveTiles();
    archEnsureZoomChip();
}

// =========================
// REDESIGN v111 (Sankar): COMPACT-MODE BOARD ZOOM, archive
// form — identical to the main game's rd* zoom (see
// chnlnk.js): compact mode only, a round magnifier chip on
// the board panel's top-right corner, outside the scrolling
// tile area; tap to expand ONLY the tile area (tiles to the
// width-fit size, capped at 56px), #board locked to its
// current footprint as its own vertical scroll box, the
// rest of the game fixed and the page never scrolling; tap
// again and the fit solver restores the exact normal
// compact board. Starts unzoomed on every load.
// =========================
var archZoomed = false;
var archZoomLastH = 0;

function archEnsureZoomChip() {
    if (document.getElementById("rdZoomBtn")) { return; }
    var board = document.getElementById("board");
    if (!board || !board.parentNode) { return; }
    var wrap = document.createElement("div");
    wrap.className = "rd-boardwrap";
    board.parentNode.insertBefore(wrap, board);
    wrap.appendChild(board);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "rdZoomBtn";
    btn.setAttribute("aria-label", "Zoom board");
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = '<span class="rd-zoom-emoji" aria-hidden="true">🔍</span>';
    btn.addEventListener("click", archToggleZoom);
    wrap.appendChild(btn);
}

function archZoomApply(size) {
    // Mirror fitArchiveTiles()' apply(): `size` is the ACTIVE
    // tile size (the small size on small boards).
    var board = document.getElementById("board");
    var smallBoard = !!board.querySelector(".tilesmall, .voweltilesmall");
    var RATIO = 0.757;
    var large = smallBoard ? size / RATIO : size;
    board.style.setProperty("--tile", (Math.floor(large * 100) / 100) + "px");
    board.style.setProperty("--tile-small", (Math.floor(size * 100) / 100) + "px");
    board.style.setProperty("--spread", "0px");
}

function archZoomTileSize() {
    var board = document.getElementById("board");
    var row = document.getElementById("boardfirst");
    if (!board || !row) { return 0; }
    var maxLen = Math.max(wordone.length, wordtwo.length, wordthree.length, wordfour.length, wordfive.length, wordsix.length, wordlast.length);
    if (!(maxLen > 0)) { return 0; }
    var boardStyle = getComputedStyle(board);
    var rowStyle = getComputedStyle(row);
    // Same inner-width measure as fitArchiveTiles(), less a
    // 6px reserve for the zoomed board's thin scrollbar, so
    // the widest row can never overflow sideways.
    var inner = board.clientWidth - (parseFloat(boardStyle.paddingLeft) || 0) - (parseFloat(boardStyle.paddingRight) || 0) - (parseFloat(rowStyle.paddingLeft) || 0) - (parseFloat(rowStyle.paddingRight) || 0) - 6;
    if (!(inner > 0)) { return 0; }
    var gap = parseFloat(rowStyle.columnGap) || 5;
    var widthFit = (inner - (maxLen - 1) * gap) / maxLen;
    return Math.floor(Math.min(widthFit, 56) * 100) / 100;
}

function archZoomRefit() {
    var board = document.getElementById("board");
    if (!board) { return; }
    var dh = window.innerHeight - archZoomLastH;
    if (dh) {
        var h = board.getBoundingClientRect().height + dh;
        if (h < 110) { h = 110; }
        board.style.height = h + "px";
        archZoomLastH = window.innerHeight;
    }
    var size = archZoomTileSize();
    if (size > 0) { archZoomApply(size); }
}

function archToggleZoom() {
    var board = document.getElementById("board");
    var btn = document.getElementById("rdZoomBtn");
    if (!board || !btn) { return; }
    if (!archZoomed) {
        var size = archZoomTileSize();
        if (!(size > 0)) { return; }
        // Lock the footprint BEFORE growing the tiles, so the
        // column height never changes and the page can't scroll.
        board.style.height = board.getBoundingClientRect().height + "px";
        archZoomLastH = window.innerHeight;
        archZoomed = true;
        document.body.classList.add("rd-zoomed");
        archZoomApply(size);
        board.scrollTop = 0;
        btn.innerHTML = '<span class="rd-zoom-emoji" aria-hidden="true">🔍</span>';
        btn.setAttribute("aria-pressed", "true");
    } else {
        archZoomed = false;
        document.body.classList.remove("rd-zoomed");
        board.style.height = "";
        btn.innerHTML = '<span class="rd-zoom-emoji" aria-hidden="true">🔍</span>';
        btn.setAttribute("aria-pressed", "false");
        fitArchiveTiles();
    }
}

(function() {
    var livesEl = document.getElementById("lives");
    if (livesEl && window.MutationObserver) {
        new MutationObserver(syncArchiveLives).observe(livesEl, { childList: true, characterData: true, subtree: true });
    }
    window.addEventListener("load", function() {
        // The keyboard rows are built by intialize() (registered
        // on window load before this listener). REDESIGN v103:
        // the legend this listener used to move below the
        // keyboard is removed from the page; the flag below now
        // simply marks the load-time layout as final.
        var kbRows = document.querySelectorAll(".keyboard-row");
        archLegendPlaced = true; // REDESIGN v99: the compact decision may measure from here on
        // The main game's strip -> keyboard clearance (its glow
        // reaches ~8px below the strip box at pulse peak).
        if (kbRows.length) kbRows[0].style.marginTop = "14px";
        syncArchiveLives();
        fitArchiveTiles();
    });
    window.addEventListener("resize", fitArchiveTiles);
    window.addEventListener("orientationchange", fitArchiveTiles);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(fitArchiveTiles); }
})();
