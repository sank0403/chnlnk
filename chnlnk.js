initMonthlyStats();
// FIRST VISIT CHECK (must run before any reload logic)
if (!localStorage.clshowrules) {
    localStorage.setItem("clshowrules", 1);
    setTimeout(OpenRules, 5000);
    // Prevent deployment reload from firing on first visit
    localStorage.setItem("skipReloadOnce", "1");
}

function getHintState() {
    return {
        consecutiveDays: Number(localStorage.consecutiveDays || 0),
        hintAvailable: localStorage.hintAvailable === "true",
        lastPlayed: localStorage.lastPlayed || null
    };
}

function saveHintState(days, available, lastPlayed) {
    localStorage.consecutiveDays = days;
    localStorage.hintAvailable = available;
    localStorage.lastPlayed = lastPlayed;
}

function triggerVibration(pattern = [75]) {
    if ("vibrate" in navigator) {
        navigator.vibrate(pattern);
    }
}


(function importFFFromURL() {
    const allowedHost = "thechnlnk.com";
    if (window.location.hostname !== allowedHost) return;

    const params = new URLSearchParams(window.location.search);
    const encoded = params.get("ff");
    if (!encoded) return; // Only run when ?ff= is present

    try {
        const decoded = atob(encoded);
        const list = JSON.parse(decoded);

        if (!Array.isArray(list)) return;

        // Clean names
        let cleaned = list
            .map(n => (typeof n === "string" ? n.trim() : ""))
            .filter(n => n.length > 0);

        // Remove receiver's own name
        const myName = (localStorage.playerName || "").trim().toUpperCase();
        cleaned = cleaned.filter(n => n.toUpperCase() !== myName);

        // Enforce max 4 friends (You + 7 = 8 rows)
        cleaned = cleaned.slice(0, 7);

        // Save final list
        localStorage.ffList = JSON.stringify(cleaned);
        console.log("Imported F&F list:", cleaned);

        // Clean the URL
        const cleanUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, "", cleanUrl);

    } catch (e) {
        console.warn("Invalid F&F import link");
    }
})();


const BUILD_VERSION = "2026.10.17.01";

if (localStorage.getItem("skipReloadOnce") === "1") {
    // Clear the flag and skip reload this one time
    localStorage.removeItem("skipReloadOnce");
} else {
    // Normal deployment reload logic
    if (localStorage.getItem("clBuildVersion") !== BUILD_VERSION) {
        localStorage.setItem("clBuildVersion", BUILD_VERSION);
        location.reload();
    }
}

// --- Rank-based brag pools ---
const brags_rank1 = [
  "I’m sitting on the throne again 👑. Someone polish my crown. #FnF_rank1",
  "Top spot secured. The view from up here is crazy 😎. #FnF_rank1",
  "I’m not competing. I’m teaching. #FnF_rank1",
  "Leaderboard update: I’m still him. #FnF_rank1",
  "Crown’s on, streak’s hot 🔥👑. Try me. #FnF_rank1",
  "I’m basically a walking trophy case 🏆. #FnF_rank1",
  "If you’re reading this, you’re behind me. #FnF_rank1",
  "I’m the final boss of this leaderboard. #FnF_rank1",
  "I didn’t climb here. I belong here. #FnF_rank1",
  "The throne fits perfectly. Weird. #FnF_rank1",
  "I’m the reason the leaderboard exists. #FnF_rank1",
  "I’m not lucky. I’m consistent. #FnF_rank1",
  "Top spot again? Yawn. #FnF_rank1",
  "I woke up and chose domination. #FnF_rank1",
  "I don’t chase ranks. Ranks chase me. #FnF_rank1",
  "I’m the benchmark. Everyone else is homework. #FnF_rank1",
  "I’m the main character of this leaderboard. #FnF_rank1",
  "I’m the plot twist nobody survives. #FnF_rank1",
  "I’m the standard they try to reach. #FnF_rank1",
  "I’m the one they study to improve. #FnF_rank1",
  "I’m the undefeated storyline. #FnF_rank1",
  "I’m the boss fight they can’t beat. #FnF_rank1",
  "I’m the top of the food chain. #FnF_rank1",
  "I’m the scoreboard’s favorite child. #FnF_rank1",
  "I’m the one who sets the curve. #FnF_rank1",
  "I’m the one they warn new players about. #FnF_rank1",
  "I’m the top spot’s landlord — rent is due. #FnF_rank1",
  "I’m the one who makes #2 nervous. #FnF_rank1",
  "I’m the one who makes the rules. #FnF_rank1",
  "I’m the one who breaks the game. #FnF_rank1",
  "I’m the one they screenshot. #FnF_rank1",
  "I’m the one they try to copy. #FnF_rank1",
  "I’m the one who makes winning look easy. #FnF_rank1",
  "I’m the one who turns pressure into performance. #FnF_rank1",
  "I’m the one who doesn’t move — the world moves around me. #FnF_rank1",
  "I’m the one who makes the leaderboard look good. #FnF_rank1",
  "I’m the one who keeps the crown warm. #FnF_rank1",
  "I’m the one who ends arguments. #FnF_rank1",
  "I’m the one who makes the top spot look effortless. #FnF_rank1"
];

const brags_rank2 = [
  "I’m only one spot away. Whoever’s #1 should start sweating 😏. #FnF_rank2",
  "Second place, but the takeover is loading… #FnF_rank2",
  "I’m right behind the leader. Breathing down their neck 😈. #FnF_rank2",
  "Almost at the top. Almost. #FnF_rank2",
  "Enjoy your lead while it lasts 👀. #FnF_rank2",
  "I’m #2 but built like a #1. #FnF_rank2",
  "I’m the storm before the dethroning. #FnF_rank2",
  "I’m the pressure the leader feels at night. #FnF_rank2",
  "I’m the shadow right behind #1. #FnF_rank2",
  "I’m the sequel that’s better than the original. #FnF_rank2",
  "I’m the next chapter. #FnF_rank2",
  "I’m the upgrade. #FnF_rank2",
  "I’m the threat level rising. #FnF_rank2",
  "I’m the warm-up for the takeover. #FnF_rank2",
  "I’m the one they fear the most. #FnF_rank2",
  "I’m the almost-champion with champion energy. #FnF_rank2",
  "I’m the pressure cooker. #FnF_rank2",
  "I’m the one who knocks on #1’s door. #FnF_rank2",
  "I’m the one who makes #1 nervous. #FnF_rank2",
  "I’m the one who turns second place into danger. #FnF_rank2",
  "I’m the one who’s about to flip the script. #FnF_rank2",
  "I’m the one who’s closing the gap. #FnF_rank2",
  "I’m the one who’s rewriting the rankings. #FnF_rank2",
  "I’m the one who’s about to take the crown. #FnF_rank2",
  "I’m the one who keeps #1 awake. #FnF_rank2",
  "I’m the one who makes the chase exciting. #FnF_rank2",
  "I’m the one who’s almost there. #FnF_rank2",
  "I’m the one who’s sharpening my claws. #FnF_rank2",
  "I’m the one who’s coming in hot. #FnF_rank2",
  "I’m the one who’s about to make history. #FnF_rank2",
  "I’m the one who’s too close for comfort. #FnF_rank2",
  "I’m the one who’s breathing fire. #FnF_rank2",
  "I’m the one who’s about to break through. #FnF_rank2",
  "I’m the one who’s turning pressure into progress. #FnF_rank2",
  "I’m the one who’s about to take over. #FnF_rank2",
  "I’m the one who’s rewriting the leaderboard. #FnF_rank2",
  "I’m the one who’s knocking on the throne. #FnF_rank2"
];

const brags_rank3 = [
  "Top 3 and dangerous 😮‍💨. #FnF_rank3",
  "Bronze today, gold tomorrow. #FnF_rank3",
  "I’m in striking distance. Watch this space. #FnF_rank3",
  "Third place but rising like a problem. #FnF_rank3",
  "Two people above me… for now. #FnF_rank3",
  "I’m the sleeper pick. #FnF_rank3",
  "I’m the quiet threat. #FnF_rank3",
  "I’m the midpoint menace. #FnF_rank3",
  "I’m the one they forget until it’s too late. #FnF_rank3",
  "I’m the spark before the fire. #FnF_rank3",
  "I’m the middle child with main-character energy. #FnF_rank3",
  "I’m the calm before the leaderboard quake. #FnF_rank3",
  "I’m the bronze bullet. #FnF_rank3",
  "I’m the rising tide. #FnF_rank3",
  "I’m the pressure from below. #FnF_rank3",
  "I’m the one who’s about to shake things up. #FnF_rank3",
  "I’m the bronze medalist with gold ambition. #FnF_rank3",
  "I’m the one who’s heating up. #FnF_rank3",
  "I’m the one who’s creeping upward. #FnF_rank3",
  "I’m the one who’s about to surprise everyone. #FnF_rank3",
  "I’m the one who’s sharpening my strategy. #FnF_rank3",
  "I’m the one who’s gaining momentum. #FnF_rank3",
  "I’m the one who’s turning bronze into brilliance. #FnF_rank3",
  "I’m the one who’s about to break into the top 2. #FnF_rank3",
  "I’m the one who’s quietly plotting. #FnF_rank3",
  "I’m the one who’s building pressure. #FnF_rank3",
  "I’m the one who’s about to make noise. #FnF_rank3",
  "I’m the one who’s rising from the middle. #FnF_rank3",
  "I’m the one who’s turning third into threat. #FnF_rank3",
  "I’m the one who’s about to disrupt the top spots. #FnF_rank3",
  "I’m the one who’s climbing with intent. #FnF_rank3",
  "I’m the one who’s turning patience into progress. #FnF_rank3",
  "I’m the one who’s about to catch fire. #FnF_rank3",
  "I’m the one who’s lurking in the shadows. #FnF_rank3",
  "I’m the one who’s about to strike. #FnF_rank3",
  "I’m the one who’s turning bronze into danger. #FnF_rank3",
  "I’m the one who’s about to make a move. #FnF_rank3"
];

const brags_rank4 = [
  "I’m warming up. The climb starts now 🔥. #FnF_rank4",
  "Fourth place but plotting something scary. #FnF_rank4",
  "Everyone above me should stay alert. #FnF_rank4",
  "I’m the dark horse of this leaderboard. #FnF_rank4",
  "I’m coming for the top spots. Slowly. Menacingly. #FnF_rank4",
  "I’m the quiet comeback. #FnF_rank4",
  "I’m the one they underestimate. #FnF_rank4",
  "I’m the underdog with bite. #FnF_rank4",
  "I’m the one who ruins someone’s comfort zone. #FnF_rank4",
  "I’m the sleeper agent. #FnF_rank4",
  "I’m the comeback arc loading. #FnF_rank4",
  "I’m the one who’s about to surprise everyone. #FnF_rank4",
  "I’m the pressure from the depths. #FnF_rank4",
  "I’m the one who climbs when no one’s watching. #FnF_rank4",
  "I’m the fourth place with first-place hunger. #FnF_rank4",
  "I’m the one sharpening my skills down here. #FnF_rank4",
  "I’m the one who’s about to flip the script. #FnF_rank4",
  "I’m the one who turns fourth into fear. #FnF_rank4",
  "I’m the one who’s not done yet. #FnF_rank4",
  "I’m the one who’s about to make noise. #FnF_rank4",
  "I’m the one who’s charging up. #FnF_rank4",
  "I’m the one who’s about to rise. #FnF_rank4",
  "I’m the one who’s building momentum. #FnF_rank4",
  "I’m the one who’s preparing the comeback. #FnF_rank4",
  "I’m the one who’s about to shake the rankings. #FnF_rank4",
  "I’m the one who’s turning fourth into fire. #FnF_rank4",
  "I’m the one who’s about to climb fast. #FnF_rank4",
  "I’m the one who’s quietly dangerous. #FnF_rank4",
  "I’m the one who’s about to break expectations. #FnF_rank4",
  "I’m the one who’s turning pressure into power. #FnF_rank4",
  "I’m the one who’s about to shock the top 3. #FnF_rank4",
  "I’m the one who’s rising from the depths. #FnF_rank4",
  "I’m the one who’s about to ignite. #FnF_rank4",
  "I’m the one who’s turning fourth into fuel. #FnF_rank4",
  "I’m the one who’s about to disrupt the leaderboard. #FnF_rank4",
  "I’m the one who’s climbing with purpose. #FnF_rank4"
];

const brags_rank5 = [
  "I’m fifth… but dangerous. Comeback season loading 🔥. #FnF_rank5",
  "I’m plotting my rise from the shadows 😎. #FnF_rank5",
  "Don’t worry about my rank. Worry about my potential. #FnF_rank5",
  "I’m the underdog. And that’s scary. #FnF_rank5",
  "Laugh now. I’ll see you at the top later. #FnF_rank5",
  "I’m the bottom seed with top-tier ambition. #FnF_rank5",
  "I’m the plot twist waiting to happen. #FnF_rank5",
  "I’m the one with nothing to lose. #FnF_rank5",
  "I’m the chaos factor. #FnF_rank5",
  "I’m the comeback story in progress. #FnF_rank5",
  "I’m the one who starts slow and ends strong. #FnF_rank5",
  "I’m the fifth place with first-place dreams. #FnF_rank5",
  "I’m the one who’s about to ruin someone’s month. #FnF_rank5",
  "I’m the sleeper hit. #FnF_rank5",
  "I’m the one who’s charging up. #FnF_rank5",
  "I’m the one who’s not staying down here. #FnF_rank5",
  "I’m the one who’s about to flip the leaderboard upside down. #FnF_rank5",
  "I’m the one who’s cooking something. #FnF_rank5",
  "I’m the one who’s about to shock everyone. #FnF_rank5",
  "I’m the one who’s turning fifth place into legend. #FnF_rank5",
  "I’m the one who’s about to rise from the ashes. #FnF_rank5",
  "I’m the one who’s quietly preparing revenge. #FnF_rank5",
  "I’m the one who’s about to climb five spots. #FnF_rank5",
  "I’m the one who’s turning losses into lessons. #FnF_rank5",
  "I’m the one who’s about to make a comeback. #FnF_rank5",
  "I’m the one who’s building the ultimate return. #FnF_rank5",
  "I’m the one who’s about to surprise the whole board. #FnF_rank5",
  "I’m the one who’s turning fifth into launchpad. #FnF_rank5",
  "I’m the one who’s about to break expectations. #FnF_rank5",
  "I’m the one who’s rising from the bottom. #FnF_rank5",
  "I’m the one who’s about to make noise. #FnF_rank5",
  "I’m the one who’s turning fifth into fire. #FnF_rank5",
  "I’m the one who’s about to climb like crazy. #FnF_rank5",
  "I’m the one who’s about to rewrite the story. #FnF_rank5",
  "I’m the one who’s about to shock the leaderboard. #FnF_rank5"
];

const brags_rank6 = [
  "I’m sixth, but I’m the storm forming quietly. #FnF_rank6",
  "I’m the one everyone forgets until it’s too late. #FnF_rank6",
  "I’m the sleeper agent of this leaderboard. #FnF_rank6",
  "I’m the calm before someone else’s disaster. #FnF_rank6",
  "I’m sixth, but I’m studying everyone’s weaknesses. #FnF_rank6",
  "I’m the one who rises when others get comfortable. #FnF_rank6",
  "I’m the shadow climbing the ranks. #FnF_rank6",
  "I’m the one who’s about to ruin someone’s week. #FnF_rank6",
  "I’m sixth, but my comeback arc is loading. #FnF_rank6",
  "I’m the one who’s quietly sharpening my skills. #FnF_rank6",
  "I’m the one who’s about to jump three spots. #FnF_rank6",
  "I’m the one who’s charging up in silence. #FnF_rank6",
  "I’m sixth, but I’m built for late‑game chaos. #FnF_rank6",
  "I’m the one who’s about to flip the script. #FnF_rank6",
  "I’m the one who’s turning sixth into momentum. #FnF_rank6",
  "I’m the one who’s about to make the leaderboard nervous. #FnF_rank6",
  "I’m the one who’s quietly plotting greatness. #FnF_rank6",
  "I’m sixth, but I’m not staying here long. #FnF_rank6",
  "I’m the one who’s about to surprise the top half. #FnF_rank6",
  "I’m the one who’s turning sixth into a launchpad. #FnF_rank6",
  "I’m the one who’s about to break expectations. #FnF_rank6",
  "I’m the one who’s rising from the shadows. #FnF_rank6",
  "I’m the one who’s about to make noise from below. #FnF_rank6",
  "I’m the one who’s turning sixth into fire. #FnF_rank6",
  "I’m the one who’s about to climb like a problem. #FnF_rank6",
  "I’m the one who’s rewriting the bottom‑half story. #FnF_rank6",
  "I’m the one who’s about to shake the board awake. #FnF_rank6",
  "I’m the one who’s turning sixth into danger. #FnF_rank6",
  "I’m the one who’s about to rise unexpectedly. #FnF_rank6",
  "I’m the one who’s preparing a silent takeover. #FnF_rank6"
];

const brags_rank7 = [
  "I’m seventh, but I’m vibing like I’m top three. #FnF_rank7",
  "I’m the chaos gremlin of this leaderboard. #FnF_rank7",
  "I’m seventh, but my confidence is undefeated. #FnF_rank7",
  "I’m the wildcard nobody asked for. #FnF_rank7",
  "I’m the one who’s here for the drama, not the stats. #FnF_rank7",
  "I’m seventh, but I’m playing like I’m first. #FnF_rank7",
  "I’m the one who’s about to cause problems on purpose. #FnF_rank7",
  "I’m the comedic relief with main‑character energy. #FnF_rank7",
  "I’m seventh, but I’m dangerous when motivated. #FnF_rank7",
  "I’m the one who’s about to start climbing unhinged. #FnF_rank7",
  "I’m the one who’s turning seventh into a storyline. #FnF_rank7",
  "I’m seventh, but I’m built different. #FnF_rank7",
  "I’m the one who’s about to ruin someone’s comfort zone. #FnF_rank7",
  "I’m seventh, but I’m cooking something questionable. #FnF_rank7",
  "I’m the one who’s about to jump out of nowhere. #FnF_rank7",
  "I’m seventh, but I’m not scared of the top. #FnF_rank7",
  "I’m the one who’s about to make a chaotic comeback. #FnF_rank7",
  "I’m seventh, but I’m still a threat. #FnF_rank7",
  "I’m the one who’s turning seventh into entertainment. #FnF_rank7",
  "I’m seventh, but I’m plotting a miracle. #FnF_rank7",
  "I’m the one who’s about to break someone’s lead. #FnF_rank7",
  "I’m seventh, but I’m not done yet. #FnF_rank7",
  "I’m the one who’s about to climb like a glitch. #FnF_rank7",
  "I’m seventh, but I’m still in the game. #FnF_rank7",
  "I’m the one who’s about to cause leaderboard turbulence. #FnF_rank7",
  "I’m seventh, but I’m aiming for chaos. #FnF_rank7",
  "I’m the one who’s about to make seventh iconic. #FnF_rank7",
  "I’m seventh, but I’m rising soon. #FnF_rank7",
  "I’m the one who’s about to shock the middle ranks. #FnF_rank7",
  "I’m seventh, but I’m not staying here. #FnF_rank7"
];

const brags_rank8 = [
  "I’m last… but I’m the final boss in disguise. #FnF_rank8",
  "I’m eighth, but I’m everyone’s worst nightmare waiting to happen. #FnF_rank8",
  "I’m the plot twist at the bottom of the board. #FnF_rank8",
  "I’m last, but I’m living rent‑free in everyone’s future. #FnF_rank8",
  "I’m the underdog with villain potential. #FnF_rank8",
  "I’m eighth, but I’m the most dangerous one here. #FnF_rank8",
  "I’m the rock bottom rocket ship. #FnF_rank8",
  "I’m last, but I’m charging up something unholy. #FnF_rank8",
  "I’m eighth, but I’m about to ruin someone’s month. #FnF_rank8",
  "I’m the bottom seed with main‑character energy. #FnF_rank8",
  "I’m last, but I’m not scared of heights. #FnF_rank8",
  "I’m eighth, but I’m plotting a ridiculous comeback. #FnF_rank8",
  "I’m the one who rises when everyone stops paying attention. #FnF_rank8",
  "I’m last, but I’m the funniest threat alive. #FnF_rank8",
  "I’m eighth, but I’m cooking chaos. #FnF_rank8",
  "I’m the one who’s about to jump six spots for no reason. #FnF_rank8",
  "I’m last, but I’m still dangerous. #FnF_rank8",
  "I’m eighth, but I’m the spark of leaderboard drama. #FnF_rank8",
  "I’m the one who’s turning last place into legend. #FnF_rank8",
  "I’m last, but I’m not staying down here. #FnF_rank8",
  "I’m eighth, but I’m the comeback arc waiting to happen. #FnF_rank8",
  "I’m the one who’s about to shock the entire board. #FnF_rank8",
  "I’m last, but I’m still in the fight. #FnF_rank8",
  "I’m eighth, but I’m the chaos engine. #FnF_rank8",
  "I’m the one who’s about to flip the leaderboard upside down. #FnF_rank8",
  "I’m last, but I’m the most entertaining one here. #FnF_rank8",
  "I’m eighth, but I’m plotting something spicy. #FnF_rank8",
  "I’m the one who’s about to make last place iconic. #FnF_rank8",
  "I’m last, but I’m rising soon. #FnF_rank8",
  "I’m eighth, but I’m the comeback nobody expects. #FnF_rank8"
];



// --- Callout brags (optional) ---
const brags_callouts = [
  "Hey {name}, blink twice if you need help catching up. #FnF_callout",
  "{name}, I’m farming you for wins at this point 😬. #FnF_callout",
  "{name}, I’m about to pass you again. #FnF_callout",
  "Someone check on {name}. They’re struggling. #FnF_callout",
  "{name}, enjoy your lead while it lasts. #FnF_callout",
  "{name}, I hope you stretched. I’m right behind you. #FnF_callout",
  "{name}, you good? Your rank looks shaky. #FnF_callout",
  "{name}, I’m closing in. Don’t trip. #FnF_callout",
  "{name}, I’m on your heels like a shadow. #FnF_callout",
  "{name}, I’m about to make you regret logging in. #FnF_callout",
  "{name}, I’m the reason you keep checking the leaderboard. #FnF_callout",
  "{name}, I’m gaining on you like interest. #FnF_callout",
  "{name}, I’m the pressure you feel at night. #FnF_callout",
  "{name}, I’m the plot twist you didn’t ask for. #FnF_callout",
  "{name}, I’m coming for your spot. Warm it up for me. #FnF_callout",
  "{name}, I’m the storm on your horizon. #FnF_callout",
  "{name}, I’m the one who’s about to ruin your day. #FnF_callout",
  "{name}, I’m the one you should be worried about. #FnF_callout",
  "{name}, I’m the one who’s about to overtake you. #FnF_callout",
  "{name}, I’m the one who’s creeping up fast. #FnF_callout",
  "{name}, I’m the one who’s about to shake your confidence. #FnF_callout",
  "{name}, I’m the one who’s turning up the pressure. #FnF_callout",
  "{name}, I’m the one who’s about to flip the rankings. #FnF_callout",
  "{name}, I’m the one who’s coming in hot. #FnF_callout",
  "{name}, I’m the one who’s about to take your spot. #FnF_callout"
];

function onDailyPuzzleCompleted() {
    hideInstallTip(); // REDESIGN v97: the one-time install tip auto-hides when the game ends (win or lose)
    let { consecutiveDays, hintAvailable, lastPlayed } = getHintState();

    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    // -----------------------------------------
    // PHASE 2 — HOLD MODE
    // If Safety Net is already active:
    // Completing the puzzle keeps it active.
    // Missing a day is handled in onGameLoad().
    // -----------------------------------------
    if (hintAvailable) {
        saveHintState(consecutiveDays, true, today);
        updateHintProgress(consecutiveDays, true);
        return;
    }

    // -----------------------------------------
    // PHASE 1 — EARNING MODE
    // Only track streak if Safety Net is NOT active yet.
    // -----------------------------------------

    if (!lastPlayed) {
        consecutiveDays = 1;
    }
    else if (lastPlayed === today) {
        // Already completed today → do nothing
    }
    else if (lastPlayed === yesterday) {
        consecutiveDays++;
    }
    else {
        // Missed a day → reset streak
        consecutiveDays = 1;
    }

    // Earn Safety Net at 4 days
    if (consecutiveDays >= 4) {
        hintAvailable = true;
    }

    saveHintState(consecutiveDays, hintAvailable, today);
    updateHintProgress(consecutiveDays, hintAvailable);
}



function getBragLine(rank, totalPlayers, closestName) {
    let pool;

    if (rank === 1) pool = brags_rank1;
    else if (rank === 2 && totalPlayers >= 2) pool = brags_rank2;
    else if (rank === 3 && totalPlayers >= 3) pool = brags_rank3;
    else if (rank === 4 && totalPlayers >= 4) pool = brags_rank4;
    else if (rank === 5 && totalPlayers >= 5) pool = brags_rank5;
    else if (rank === 6 && totalPlayers >= 6) pool = brags_rank6;
    else if (rank === 7 && totalPlayers >= 7) pool = brags_rank7;
    else if (rank === 8 && totalPlayers === 8) pool = brags_rank8;
    else pool = brags_rank1; // fallback for weird states

    // 20% chance to use a callout brag
    if (closestName && Math.random() < 0.4) {
        const callout = brags_callouts[Math.floor(Math.random() * brags_callouts.length)];
        return callout.replace("{name}", closestName);
    }

    return pool[Math.floor(Math.random() * pool.length)];
}

var gameOver = false;
let isPaused = false;

function pauseMomentumTimer() {
    isPaused = true;
}

function resumeMomentumTimer() {
    isPaused = false;
}

//Confetti Begin
btnParty.addEventListener("click", () => {
    confetti("tsparticles", {
        angle: 90,
        count: 300,
        position: {
            x: 50,
            y: 50
        },
        spread: 90,
        startVelocity: 50,
        decay: 0.9,
        gravity: 1,
        drift: 0,
        ticks: 200,
        colors: ["#fff", "#f00"],
        shapes: ["square", "circle"],
        scalar: 1,
        zIndex: 2000,
        disableForReducedMotion: true
    });
});
//Confetti End
//Counter Construct
var div = document.getElementById("bb");
var bbInterval = setInterval(function() {
    var toDate = new Date();
    var tomorrow = new Date();
    tomorrow.setHours(24, 0, 0, 0);

    var diffMS = (tomorrow - toDate) / 1000;
    var diffHr = Math.floor(diffMS / 3600);
    diffMS -= diffHr * 3600;
    var diffMi = Math.floor(diffMS / 60);
    diffMS -= diffMi * 60;
    var diffS = Math.floor(diffMS);

    var result =
        (diffHr < 10 ? "0" + diffHr : diffHr) + ":" +
        (diffMi < 10 ? "0" + diffMi : diffMi) + ":" +
        (diffS < 10 ? "0" + diffS : diffS);

    if (localStorage.getItem("gameovercl" + days) == 1) {
        div.innerHTML = result;
        // clearInterval(bbInterval); // ← stops runaway intervals
    }
}, 1000);

// document.getElementById("wabutton").addEventListener("click", function() {
    // const menu = document.getElementById("waMenu");
    // menu.style.display = menu.style.display === "block" ? "none" : "block";
// });

// Optional: close menu when clicking outside
// document.addEventListener("click", function(e) {
    // const wrapper = document.querySelector(".wa-wrapper");
    // if (!wrapper.contains(e.target)) {
        // document.getElementById("waMenu").style.display = "none";
    // }
// });

function containsEmoji(str) {
    // Matches actual emoji ranges only
    const emojiRegex = /[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}\u{1F100}-\u{1F1FF}]/u;
    return emojiRegex.test(str);
}

function validateName(name) {
    if (!name) return false;

    const trimmed = name.trim();
    const lower = trimmed.toLowerCase();

    // Length
    if (trimmed.length < 2 || trimmed.length > 20) return false;

    // Emoji check
    if (containsEmoji(trimmed)) return false;

    // Allowed characters
    if (!/^[A-Za-z0-9 _-]+$/.test(trimmed)) return false;

    // Banned words
    const bannedWords = [
        "fuck", "shit", "bitch", "asshole", "bastard",
        "cunt", "dick", "pussy", "slut", "whore", "ass"
    ];

    if (bannedWords.some(w => lower.includes(w))) return false;

    return true;
}




function showNamePopup() {
    const popup = document.getElementById("namePopup");
    const input = document.getElementById("nameInput");

    if (!input.value.trim()) {
        input.value = getDefaultPlayerName();
    }

    popup.classList.remove("hidden");

    setTimeout(() => {
        input.focus();
        input.select();
    }, 50);
}

function hideNamePopup() {
    document.getElementById("namePopup").classList.add("hidden");
}

function getDefaultPlayerName() {
    return "CLUser" + Date.now();
}

async function initPlayerName() {
    return new Promise(async resolve => {

        let stored = localStorage.playerName;

        // --- 1. If stored name exists but is now invalid ---
        if (stored && !validateName(stored)) {
            localStorage.removeItem("playerName");
            stored = null;
        }

        // --- 2. If valid stored name exists, use it ---
        if (stored) {
            submitLeaderboardEntry(stored);
            resolve(stored);
            return;
        }

        // --- 3. No valid name → show popup ---
        showNamePopup();

        document.getElementById("nameSubmitBtn").onclick = async () => {
            let name = document.getElementById("nameInput").value.trim();
            const errorEl = document.getElementById("nameError");

            if (name === "") {
                name = getDefaultPlayerName();
            }

            // Validate using ONE function
            if (!validateName(name)) {
                errorEl.textContent = "Invalid or banned name. Try again.";
                errorEl.classList.remove("hidden");
                return;
            }

            try {
                // Duplicate name check
                const q = query(
                    collection(db, "leaderboard"),
                    where("name", "==", name)
                );
                const snap = await getDocs(q);

                if (!snap.empty) {
                    errorEl.textContent = "That name is already taken.";
                    errorEl.classList.remove("hidden");
                    return;
                }

                // keep localStorage consistent with edit flow
                localStorage.playerName = name;

                hideNamePopup();

                await submitLeaderboardEntry(name);

                resolve(name);

            } catch (err) {
                console.error("Error checking name:", err);
                errorEl.textContent = "Error checking name. Try again.";
                errorEl.classList.remove("hidden");
            }
        };
    });
}

document.addEventListener("DOMContentLoaded", () => {

    const changeNameBtn = document.getElementById("changeNameBtn");

    changeNameBtn.addEventListener("click", () => {

        // Prevent duplicates
        if (document.getElementById("nameEditContainer")) return;

        const overlay = document.getElementById("globalOverlay");

        // REDESIGN v56: presentation rebuilt in the redesign modal family —
        // all styling now lives in chnlnk.css (.name-edit-* classes, matching
        // #namePopup's .popup-box treatment). Was: inline styles from the old
        // design (black box, 2px yellow border, yellow-on-black x button).
        const container = document.createElement("div");
        container.id = "nameEditContainer";
        container.className = "name-edit-popup";

        // REDESIGN v56 (Sankar's spec): a header, in the family's style
        const header = document.createElement("h2");
        header.textContent = "Enter Your New Name";

        //  Close button (same remove-on-click handler below)
        const closeBtn = document.createElement("button");
        closeBtn.textContent = "×";
        closeBtn.className = "name-edit-close";

        const input = document.createElement("input");
        input.type = "text";
        input.maxLength = 20;
        input.placeholder = "Enter New Name";
        // REDESIGN v56 (Sankar's spec): the box opens showing the CURRENT
        // name, fully selected (see focus+select below), so typing simply
        // overwrites it. Was: an empty box.
        input.value = localStorage.playerName || "";

        const saveBtn = document.createElement("button");
        saveBtn.textContent = "SAVE";
        saveBtn.className = "name-edit-save";

        const error = document.createElement("p");
        error.className = "name-edit-error";
        error.style.display = "none";

        container.appendChild(header);
        container.appendChild(closeBtn);
        container.appendChild(input);
        container.appendChild(saveBtn);
        container.appendChild(error);

        overlay.appendChild(container);

        // ⭐ Autofocus — v56: also select the current name so it can be
        // overwritten by typing (Sankar's spec)
        input.focus();
        input.select();

        // ⭐ Close handler
        closeBtn.addEventListener("click", () => {
            container.remove();
        });

        // ⭐ SAVE HANDLER
        saveBtn.addEventListener("click", async () => {
            let newName = input.value.trim();

            // Use your central validator
            if (!validateName(newName)) {
                error.textContent = "Invalid or banned name. Try again.";
                error.style.display = "block";
                return;
            }

            try {
                const playerId = auth.currentUser.uid;

                // ⭐ Duplicate name check
                const q = query(
                    collection(db, "leaderboard"),
                    where("name", "==", newName)
                );
                const snap = await getDocs(q);

                const someoneElse = snap.docs.some(doc => doc.id !== playerId);

                if (someoneElse) {
                    error.textContent = "That name is already taken.";
                    error.style.display = "block";
                    return;
                }

                // ⭐ Update Firestore
                await setDoc(
                    doc(db, "leaderboard", playerId), {
                        name: newName,
                        updatedUTC: serverTimestamp()
                    }, {
                        merge: true
                    }
                );

                // ⭐ Sync localStorage
                localStorage.playerName = newName;

                // ⭐ Refresh leaderboard
                await loadLeaderboard();
                container.remove();

            } catch (err) {
                error.textContent = "Error updating name.";
                error.style.display = "block";
                console.error(err);
            }
        });
    });
});

function initMonthlyStats() {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const lastMonth = localStorage.monthcl_lastMonth;

    const todayNum = now.getDate();
    const played = Number(localStorage.monthclplayed);

    // --- CASE 1: First time ever OR new month → full reset ---
    if (!lastMonth || lastMonth !== currentMonth) {
        localStorage.monthcl_lastMonth = currentMonth;
        localStorage.monthclplayed = 0;
        localStorage.monthclstars = 0;
        localStorage.monthwins = 0;
        return;
    }

    // --- CASE 2: Corrupted or impossible values → full reset ---
    const invalidPlayed =
        isNaN(played) ||
        played < 0 ||
        played > todayNum ||
        played > 31;

    if (invalidPlayed) {
        localStorage.monthcl_lastMonth = currentMonth;
        localStorage.monthclplayed = 0;
        localStorage.monthclstars = 0;
        localStorage.monthwins = 0;
        return;
    }

    // Same month and values are valid → do nothing
}


let selectedRating = null;

function showFeedbackPopup() {
    document.getElementById("feedbackPopup").classList.remove("hidden");
}

function hideFeedbackPopup() {
    document.getElementById("feedbackPopup").classList.add("hidden");
}

document.querySelectorAll(".fb-star").forEach(btn => {
    btn.addEventListener("click", () => {
        selectedRating = btn.dataset.value;

        // highlight selected
        document.querySelectorAll(".fb-star").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");

        // enable submit
        const submitBtn = document.getElementById("fbSubmit");
        submitBtn.classList.remove("disabled");
        submitBtn.disabled = false;
    });
});

document.getElementById("fbCancel").addEventListener("click", () => {
	localStorage.lastFeedbackDate = new Date().toLocaleDateString('en-CA');
    hideFeedbackPopup();
    OpenStats();
});

// REDESIGN v79: in-flight guard for the feedback submit below. The handler
// writes a Firestore document and pays an award per run, and the popup
// stays open until the write resolves — so extra taps in that window used
// to submit duplicate feedback entries (and pay the award again). The
// first tap wins; repeats while a submission is in flight are ignored.
// The guard clears as the handler finishes — the popup always closes at
// that point, as before — and the star-click handler above re-enables the
// button if the popup is shown again in the same session.
let feedbackSubmitInFlight = false;

document.getElementById("fbSubmit").addEventListener("click", async () => {
    if (feedbackSubmitInFlight) return;
    feedbackSubmitInFlight = true;
    const submitBtn = document.getElementById("fbSubmit");
    submitBtn.disabled = true;
    submitBtn.classList.add("disabled");

    const text = document.getElementById("fbText").value;

    const feedbackData = {
        uid: auth.currentUser?.uid || null,
        playerName: localStorage.playerName || null,
        // country: localStorage.country || null,
        rating: Number(selectedRating),
        text: text.trim(),
        updated: serverTimestamp()
    };

    try {
        await addDoc(collection(db, "feedback"), feedbackData);

        // ⭐ Save last feedback date for 50‑day cooldown
        localStorage.lastFeedbackDate = new Date().toLocaleDateString('en-CA');
		// REDESIGN v79: the feedback award is now conditional — 1 dynamite
		// for a rating alone, 3 dynamites when text feedback is included
		// (the flat +5 it replaces was also paid per tap by duplicate
		// submits; the in-flight guard above makes this run exactly
		// once). The toast states the amount actually earned.
		const dynEarned = text.trim() ? 3 : 1;
		localStorage.cldynamite = Number(localStorage.cldynamite || 0) + dynEarned;
		const dyn = Number(localStorage.cldynamite || 0);
		document.getElementById("dynamite-btn").innerText = "x" + dyn;
		document.getElementById("thankYouToast").textContent = "Your feedback fuels CHN LNK. Enjoy +" + dynEarned + (dynEarned === 1 ? " Dynamite" : " Dynamites") + " on us!";
        // ⭐ Show thank-you toast
        showThankYouToast();
    } catch (err) {
        console.error("Feedback save error:", err);
    }

    hideFeedbackPopup();

    // Delay stats opening slightly so toast is visible
    setTimeout(OpenStats, 1500);

    feedbackSubmitInFlight = false;
});


function shouldShowFeedbackPopup() {
    const last = localStorage.lastFeedbackDate;
    if (!last) return true;

    const lastDate = new Date(last);
    const now = new Date();

    const diffMs = now - lastDate;
    const days50 = 50 * 24 * 60 * 60 * 1000;

    return diffMs > days50;
}


function showThankYouToast() {
    const toast = document.getElementById("thankYouToast");
    toast.classList.remove("hidden");

    // fade in
    setTimeout(() => toast.classList.add("show"), 10);

    // fade out after 3.5 seconds
    setTimeout(() => {
        toast.classList.remove("show");

        // fully hide after fade-out
        setTimeout(() => toast.classList.add("hidden"), 400);
    }, 3500);
}

// REDESIGN v66: Safety Net Saver — a second use for dynamites, in the
// feedback popup family. When onGameLoad finds an ACTIVE Safety
// Net whose owner missed a day (the reset branch), the reset is
// deferred instead of executed IF the player has 10+ dynamites:
// netSaverPending carries the pre-reset state, and showGame() pops
// the offer over the revealed game. "Keep it active" charges exactly
// 10 dynamites and bridges lastPlayed to yesterday so the same gap
// can never re-offer. "Let it reset" (and the ×) runs the original
// reset lines verbatim. Under 10 dynamites — and for partial
// progress (net not active) — nothing here ever runs: the original
// reset happens in onGameLoad exactly as before.
let netSaverPending = null;

function showNetSaverPopup() {
    document.getElementById("netSaverPopup").classList.remove("hidden");
    pauseMomentumTimer(); // modal rule: an open popup pauses the momentum timer
}

function hideNetSaverPopup() {
    document.getElementById("netSaverPopup").classList.add("hidden");
    resumeMomentumTimer();
}

function keepNetSaver() {
    if (!netSaverPending) return;
    localStorage.cldynamite = Number(localStorage.cldynamite || 0) - 10;
    updateDynamiteUI();
    // The reset never runs: the net stays active with its stored day
    // count; lastPlayed bridges to yesterday so this gap can't re-offer.
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    saveHintState(netSaverPending.consecutiveDays, true, yesterday);
    netSaverPending = null;
    hideNetSaverPopup();
}

function resetNetSaver() {
    if (!netSaverPending) return;
    // The original onGameLoad reset, verbatim.
    saveHintState(0, false, netSaverPending.lastPlayed);
    updateHintProgress(0, false);
    netSaverPending = null;
    hideNetSaverPopup();
}

document.getElementById("netSaverKeep").addEventListener("click", keepNetSaver);
document.getElementById("netSaverReset").addEventListener("click", resetNetSaver);
document.getElementById("netSaverClose").addEventListener("click", resetNetSaver);

// REDESIGN v97: one-time Add-to-Home-Screen tip — a slim floating bar
// over the keyboard's last row, NOT a modal: it never pauses the
// momentum timer and never reflows the one-screen layout. (Until
// v103 it lapped the legend line; the legend is now removed, so it
// sits on the keyboard's bottom sliver in both modes — the position
// compact mode always had.) Browser-tab players are
// squeezed by browser chrome (the no-scroll design keeps it on
// screen); the installed app opens full-screen. REDESIGN v99: the
// Help "Play Full-Screen" section it used to point at is removed,
// so the tip's copy (Sankar's words, identical for every browser)
// now carries the install instruction itself.
// Trigger: the player's SECOND registered guess — processInput()
// calls maybeShowInstallTip() when clguesscnt (his own guess
// counter) reaches 2; a restored mid-game already at 2+ guesses
// gets it from showGame() instead, so those players aren't
// skipped. Audience: every browser-tab player, veterans included
// — no played-count gate — but never when installed/standalone.
// One time only: the stamp (clInstallHintSeen) is set at SHOW
// time. The tip then stays up until the player dismisses it (×)
// or the game ends — onDailyPuzzleCompleted() hides it, and it is
// called on both the win and the loss paths.
function isInstalledApp() {
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
    return window.navigator.standalone === true; // iOS home-screen app
}

function shouldShowInstallTip() {
    // One time only: the stamp is set the moment the tip is shown.
    if (localStorage.clInstallHintSeen) return false;
    // Never when already installed / running standalone.
    if (isInstalledApp()) return false;
    return true;
}

function maybeShowInstallTip() {
    if (!shouldShowInstallTip()) return;
    showInstallTip();
}

function showInstallTip() {
    // Stamp at SHOW time — it never shows again.
    localStorage.clInstallHintSeen = 1;
    document.getElementById("installTip").classList.remove("hidden");
}

function hideInstallTip() {
    document.getElementById("installTip").classList.add("hidden");
}

document.getElementById("installTipClose").addEventListener("click", hideInstallTip);

function showError(message) {
    const popup = document.getElementById("errorPopup");
    popup.textContent = message;
    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
    }, 5000); // fades out after 2 seconds
}

async function submitLeaderboardEntry(playerName) {

    // --- Extract stats from localStorage ---
    const played = Number(localStorage.monthclplayed) || 0;
    const stars = Number(localStorage.monthclstars) || 0;
    const wins = Number(localStorage.monthwins) || 0;
    const dynamite = Number(localStorage.cldynamite) || 0;

    const ztwins = Number(localStorage.totalclwins) || 0;
    const ztplayed = Number(localStorage.totalclplayed) || 0;
    const ztstars = Number(localStorage.totalclstars) || 0;
    const ztstreak = Number(localStorage.totalclstreak) || 0;

    const zzstar1 = Number(localStorage.starcl1count) || 0;
    const zzstar2 = Number(localStorage.starcl2count) || 0;
    const zzstar3 = Number(localStorage.starcl3count) || 0;
    const zzstar4 = Number(localStorage.starcl4count) || 0;
    const zzstar5 = Number(localStorage.starcl5count) || 0;
    const zzstarx = Number(localStorage.starclxcount) || 0;

    const winpct = played > 0 ? Math.round((wins / played) * 100) : 0;

    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const today = now.getDate();

	const YYYY = now.getFullYear();
	const MM = String(now.getMonth() + 1).padStart(2, "0");
	const DD = String(now.getDate()).padStart(2, "0");
	
	const hh = String(now.getHours()).padStart(2, "0");
	const mm = String(now.getMinutes()).padStart(2, "0");
	const ss = String(now.getSeconds()).padStart(2, "0");
	const updated = Number(`${YYYY}${MM}${DD}${hh}${mm}${ss}`);	
    // --- Auth guard ---
    if (!auth.currentUser) {
        await logWriteFailure("unknown", playerName, "no-auth", {
            message: "auth.currentUser was null"
        });
        return;
    }

    const playerId = auth.currentUser.uid;

	// --- Basic validation with logging ---
	if (played > today) {
		await logWriteFailure(playerId, playerName, "client-played-exceeds-today", {
			played,
			today
		});
		showError("Invalid Stats: Total Played cannot exceed today's date.");
		return;
	}

	if (wins > played) {
		await logWriteFailure(playerId, playerName, "client-wins-exceed-played", {
			wins,
			played
		});
		showError("Invalid Stats: Wins cannot exceed Total Played.");
		return;
	}

	if (stars > (5 * wins)) {
		await logWriteFailure(playerId, playerName, "client-stars-exceed-limit", {
			stars,
			wins,
			maxAllowed: wins * 5
		});
		showError("Invalid Stats: Stars cannot exceed max possible value.");
		return;
	}


    let updates = null; // <-- declared outside try so catch can access it

    try {
        const ref = doc(db, "leaderboard", playerId);
        const snap = await getDoc(ref);

        if (snap.exists()) {
            const old = snap.data();

            const statsChanged =
                old.stars !== stars ||
                old.wins !== wins ||
                old.played !== played;

            const monthChanged = old.month !== monthKey;

            // --- Skip write if nothing changed ---
            if (!statsChanged && !monthChanged) {
                return;
            }
        }

        // --- Build updates object ---
        updates = {
            name: playerName,
            played,
            stars,
            wins,
            winpct,
            month: monthKey,
            dynamite,
            ztwins,
            ztplayed,
            ztstars,
            ztstreak,
            zzstar1,
            zzstar2,
            zzstar3,
            zzstar4,
            zzstar5,
            zzstarx,
            updatedUTC: serverTimestamp(),
			updated
        };

        // --- Perform write ---
        await setDoc(ref, updates, { merge: true });

    } catch (err) {
        // --- Log failure remotely ---
        await logWriteFailure(playerId, playerName, err.code || "unknown", {
            updates,
            message: err.message
        });
        throw err;
    }
}

async function logWriteFailure(uid, playerName, reason, details) {
    try {
        // 1. Log the failure
        await addDoc(collection(db, "write_failures"), {
            uid: uid || "unknown",
            playerName: playerName || "unknown",
            reason,
            details,
            ts: serverTimestamp(),
            userAgent: navigator.userAgent,
            path: window.location.pathname
        });

        // 2. Also notify the user with a popup
        if (uid) {
            const userRef = doc(db, "users", uid);

            const message = `Hey ${playerName} - Looks like your stats didn't save the last time. Please refresh the page and reach us at info@thechnlnk.com if that doesn't solve the issue. Cheers!`;

            await updateDoc(userRef, {
                popup: {
                    type: "announcement",
                    message,
                    seen: false
                }
            }).catch(async err => {
                // If user doc doesn't exist, create it
                if (err.message.includes("No document")) {
                    await setDoc(userRef, {
                        popup: {
                            type: "announcement",
                            message,
                            seen: false
                        }
                    });
                } else {
                    throw err;
                }
            });
        }

    } catch (e) {
        console.error("Failed to log write failure:", e);
    }
}



let leaderboardLoadedThisSession = false;

// REDESIGN v107: one-shot arm for the leaderboard auto-scroll. Set ONLY by
// the header's first-load path below; consumed by loadLeaderboard().
let lbAutoScrollArmed = false;

document.getElementById("leaderboardHeader").addEventListener("click", async function() {
    const content = document.getElementById("leaderboardContent");
    const toggle = document.getElementById("leaderboardToggle");
    const winners = document.getElementById("previousMonthWinners");

    const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";

    if (isOpen) {
        // CLOSE
        cancelLbAutoScroll(); // REDESIGN v107: a closed board never auto-scrolls
        content.style.maxHeight = "0px";
        winners.classList.add("hidden");
        toggle.textContent = "▼";
		// document.getElementById("ffCollapsible").style.display = "none";
    } else {
        // OPEN

        if (!leaderboardLoadedThisSession) {
            lbAutoScrollArmed = true; // REDESIGN v107: fresh load may auto-scroll
            await loadLeaderboard();
            await loadPreviousMonthWinners();
            leaderboardLoadedThisSession = true;
        }

        winners.classList.remove("hidden");
        content.style.maxHeight = content.scrollHeight + "px";
        toggle.textContent = "▲";
		// document.getElementById("ffCollapsible").style.display = "block";
    }
});

document.getElementById("notifyAllBtn").addEventListener("click", async () => {
    let ff = window.ffLeaderboard || [];

    // 🔥 DELETE INVALID USERS FROM LOCALSTORAGE AND MEMORY
    const invalidNames = ff
        .filter(p => p.id === null || p.stars === "-" || p.wins === "-" || p.winpct === "-")
        .map(p => p.name);

    // Remove from localStorage
    let ffList = JSON.parse(localStorage.ffList || "[]");
    ffList = ffList.filter(name => !invalidNames.includes(name));
    localStorage.ffList = JSON.stringify(ffList);

    // Remove from in-memory leaderboard
    ff = ff.filter(p => !invalidNames.includes(p.name));

    // 🔥 REFRESH LEADERBOARD UI
    await loadFFLeaderboard();
    // 🔥 END INVALID DELETE + REFRESH


    const me = localStorage.playerName || "Me";
    const meStats = ff.find(p => p.name === me) || { name: me, stars: 0, wins: 0, winpct: 0 };

    let all = [meStats, ...ff.filter(p => p.name !== me)];

    all.sort((a, b) => {
        if (b.stars !== a.stars) return b.stars - a.stars;
        if (b.wins !== a.wins) return b.wins - a.wins;
        return b.winpct - a.winpct;
    });

    // ⭐ Build ranked list (names only)
    const rankedList = all
        .map((p, i) => `${i + 1}. ${p.name}`)
        .join("\n");

    // ⭐ Build sharable F&F link (names only)
    const ffNames = all.map(p => p.name);
    const encoded = btoa(JSON.stringify(ffNames));
    const baseUrl = "https://thechnlnk.com";
    const shareLink = `${baseUrl}?ff=${encoded}`;

   // ⭐ Build final message (brag + ranked list + link)
    const message =
`I made this F&F Group for CHN LNK. Click to join:
${shareLink}

Current Ranking:
${rankedList}
`;

    if (navigator.share) {
        await navigator.share({ title: "CHN LNK Challenge", text: message });
    } else {
        navigator.clipboard.writeText(message);
        alert("Message copied!");
    }
});

document.getElementById("bragBtn").addEventListener("click", async () => {
    let ff = window.ffLeaderboard || [];

    // 🔥 DELETE INVALID USERS FROM LOCALSTORAGE AND MEMORY
    const invalidNames = ff
        .filter(p => p.id === null || p.stars === "-" || p.wins === "-" || p.winpct === "-")
        .map(p => p.name);

    // Remove from localStorage
    let ffList = JSON.parse(localStorage.ffList || "[]");
    ffList = ffList.filter(name => !invalidNames.includes(name));
    localStorage.ffList = JSON.stringify(ffList);

    // Remove from in-memory leaderboard
    ff = ff.filter(p => !invalidNames.includes(p.name));

    // 🔥 REFRESH LEADERBOARD UI
    await loadFFLeaderboard();
    // 🔥 END INVALID DELETE + REFRESH


    const me = localStorage.playerName || "Me";
    const meStats = ff.find(p => p.name === me) || { name: me, stars: 0, wins: 0, winpct: 0 };

    let all = [meStats, ...ff.filter(p => p.name !== me)];

    all.sort((a, b) => {
        if (b.stars !== a.stars) return b.stars - a.stars;
        if (b.wins !== a.wins) return b.wins - a.wins;
        return b.winpct - a.winpct;
    });

    // ⭐ Build ranked list WITH STATS
    const rankedList = all
        .map((p, i) => `${i + 1}. ${p.name} (${p.stars}⭐ ${p.wins}W ${p.winpct}%)`)
        .join("\n");

    // ⭐ Get brag line based on rank
    const rank = window.ffCurrentRank;
    const total = window.ffTotalPlayers;
    const closest = window.ffClosestRivalName;

    let bragLine = getBragLine(rank, total, closest);

    // ⭐ Build final message (brag + ranked list)
    const message =
`${bragLine}

Current Ranking:
${rankedList}

🔥Let's see who has the last laugh at the end of the month! #thechnlnk
`;

    if (navigator.share) {
        await navigator.share({ title: "CHN LNK Bragging Rights", text: message });
    } else {
        navigator.clipboard.writeText(message);
        alert("Message copied!");
    }
});



// ---------------------------------------------------------
// GLOBAL Helpers for localStorage friend list
// ---------------------------------------------------------
function getFFList() {
    try {
        return JSON.parse(localStorage.ffList || "[]");
    } catch {
        return [];
    }
}

function saveFFList(list) {
    localStorage.ffList = JSON.stringify(list);
}



let ffLoadedThisSession = false;

document.addEventListener("DOMContentLoaded", () => {

    // ---------------------------------------------------------
    // F&F Collapsible Click Handler
    // ---------------------------------------------------------
    document.getElementById("ffHeader").addEventListener("click", async function() {
        const content = document.getElementById("ffContent");
        const toggle = document.getElementById("ffToggle");

        const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";

        if (isOpen) {
            content.style.maxHeight = "0px";
            toggle.textContent = "▼";
        } else {

            if (!ffLoadedThisSession) {
                await loadFFLeaderboard();
                ffLoadedThisSession = true;
            }

            content.style.maxHeight = content.scrollHeight + "px";
            toggle.textContent = "▲";
        }
    });

    // ---------------------------------------------------------
    // Load F&F Leaderboard (YOU + FRIENDS)
    // ---------------------------------------------------------
    async function loadFFLeaderboard() {
        const tbody = document.getElementById("ffBody");
        tbody.innerHTML = "<tr><td colspan='6'>Loading...</td></tr>";

        const uid = auth.currentUser.uid;
        const monthKey = new Date().toISOString().slice(0,7); // YYYY-MM

        // --- A. Fetch YOUR stats ---
        let you = null;
        try {
            const meRef = doc(db, "leaderboard", uid);
            const meSnap = await getDoc(meRef);

            if (meSnap.exists()) {
                you = { id: uid, ...meSnap.data() };
            } else {
                you = {
                    id: uid,
                    name: localStorage.playerName || "You",
                    stars: 0,
                    wins: 0,
                    winpct: 0,
                    updated: 0
                };
            }
        } catch (err) {
            you = {
                id: uid,
                name: localStorage.playerName || "You",
                stars: 0,
                wins: 0,
                winpct: 0,
                updated: 0
            };
        }

        // --- B. Fetch FRIEND stats (LOCAL ONLY — NO UID LOOKUPS) ---
        const list = getFFList();

        // Show CHALLENGE button only if at least one friend exists
        const challengeBtn = document.getElementById("notifyAllBtn");
        const bragBtn = document.getElementById("bragBtn");
        const fnftextBtn = document.getElementById("cpNote");
		
        challengeBtn.style.display = list.length > 0 ? "inline-block" : "none";
        bragBtn.style.display = list.length > 0 ? "inline-block" : "none";
        fnftextBtn.style.display = list.length === 0 ? "block" : "none";
        const friends = [];

        for (let i = 0; i < list.length; i++) {
            const friendName = list[i];
            if (!friendName) continue;

            // Query leaderboard by NAME ONLY
            const q = query(
                collection(db, "leaderboard"),
                where("name", "==", friendName),
                where("month", "==", monthKey)
            );

            const snap = await getDocs(q);

            if (snap.empty) {
                // Friend exists locally but not on leaderboard
                friends.push({
                    id: null,
                    name: friendName,
                    stars: "-",
                    wins: "-",
                    winpct: "-",
                    updated: 9999999999999
                });
                continue;
            }

            // If multiple entries exist, pick the highest ranked
            const results = [];
            snap.forEach(doc => results.push({ id: doc.id, ...doc.data() }));

            results.sort((a, b) =>
                b.stars - a.stars ||
                b.wins - a.wins ||
                b.winpct - a.winpct ||
                a.updated - b.updated
            );

            friends.push(results[0]);
        }

        // --- C. Combine + Sort ---
        const combined = [you, ...friends];

        combined.sort((a, b) => {
            const sa = Number(a.stars) || 0;
            const sb = Number(b.stars) || 0;
            if (sb !== sa) return sb - sa;

            const wa = Number(a.wins) || 0;
            const wb = Number(b.wins) || 0;
            if (wb !== wa) return wb - wa;

            const pa = Number(a.winpct) || 0;
            const pb = Number(b.winpct) || 0;
            if (pb !== pa) return pb - pa;

            return (a.updated || 0) - (b.updated || 0);
        });
		
		// ⭐ STEP 2 — Compute rank + closest rival for brag system
		const myName = you.name;
		const myIndex = combined.findIndex(p => p.name === myName);
		const myRank = myIndex + 1;
		const totalPlayers = combined.length;

		window.ffCurrentRank = myRank;
		window.ffTotalPlayers = totalPlayers;

		let closest = null;
		if (myRank > 1) {
			closest = combined[myRank - 2].name;
		} else if (myRank < totalPlayers) {
			closest = combined[myRank].name;
		}
		window.ffClosestRivalName = closest;

		// ⭐ Make available globally for Notify All
		window.ffLeaderboard = combined;		

        // ⭐ Make available globally for Notify All
        window.ffLeaderboard = combined;

        // --- D. Render ---
        tbody.innerHTML = "";

        for (let i = 0; i < combined.length; i++) {
            const p = combined[i];
            const rank = i + 1;

            const row = document.createElement("tr");
            const isYou = p.id === uid;
            const isInvalid = p.id === null || p.stars === "-" || p.wins === "-" || p.winpct === "-";

            row.innerHTML = `
                <td>${rank}</td>
                <td>${p.name}${isYou ? clubMilestoneOwnBadge(p) : clubMilestoneBadge(p)}</td>
                <td>${p.stars}</td>
                <td>${p.wins}</td>
                <td>${p.winpct}%</td>
                <td>
                    ${!isYou ? `<span class="ff-delete-icon" onclick="deleteFFUser('${p.name}')">X</span>` : ""}
                </td>
            `;

            if (isYou) {
                row.style.background = "rgba(255,255,255,0.1)";
                row.style.fontWeight = "bold";
                row.querySelectorAll("td").forEach(td => td.classList.add("current-player-cell"));
            }

            if (!isYou && isInvalid) {
                row.style.background = "rgba(255,0,0,0.15)";
                row.style.color = "#ff6b6b";
                row.style.fontWeight = "bold";
            }

            tbody.appendChild(row);
        }

        // --- E. Fill empty slots ---
        for (let i = combined.length + 1; i <= 8; i++) {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${i}</td>
                <td><button class="ff-add-btn" onclick="addFFUser(${i})">Add User</button></td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td></td>
            `;
            tbody.appendChild(row);
        }
    }

    window.loadFFLeaderboard = loadFFLeaderboard;
});


function addFFUser(slot) {
    const tbody = document.getElementById("ffBody");
    const row = tbody.children[slot - 1];

    row.innerHTML = `
        <td>${slot}</td>
        <td colspan="4">
            <div style="display:flex; gap:8px; align-items:center;">
                <input id="ffInput${slot}" 
                       type="text" 
                       placeholder="Enter friend's name"
                       style="flex:1; padding:6px; border-radius:6px; border:1px solid #444; background:#000; color:#fff;">
                
                <button class="ff-add-btn" onclick="saveFFUser(${slot})">Save</button>
            </div>
        </td>
		 <td></td>   <!-- NEW: empty delete-icon column -->
    `;
    // ⭐ Autofocus AFTER the HTML is inserted
    const input = document.getElementById(`ffInput${slot}`);
    input.focus();	
}

async function saveFFUser(slot) {
    let name = document.getElementById(`ffInput${slot}`).value;

    name = name.trim().replace(/\s+/g, " ").normalize("NFC");

    if (!name) {
        const tbody = document.getElementById("ffBody");
        const row = tbody.children[slot - 1];
        row.innerHTML = `
            <td>${slot}</td>
            <td><button class="ff-add-btn" onclick="addFFUser(${slot})">Add User</button></td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td></td>
        `;
        return;
    }

    const list = getFFList();
    const exists = list.some(n => n && n.toUpperCase() === name.toUpperCase());
    if (exists) {
        alert("This friend is already added.");
        return;
    }

    list[slot - 2] = name;
    saveFFList(list);
    // Force a fresh reload
    ffLoadedThisSession = false;

    const header = document.getElementById("ffHeader");

    // 1. Collapse (simulate user click)
    header.click();

    // 2. Reopen after animation (simulate second click)
    setTimeout(() => {
        header.click();
    }, 150);
}


async function deleteFFUser(name) {
    let list = getFFList();
    list = list.filter(n => n && n.toUpperCase() !== name.toUpperCase());
    saveFFList(list);
    // Refresh the table
    ffLoadedThisSession = false;
    loadFFLeaderboard();
}
window.deleteFFUser = deleteFFUser;


document.getElementById("dynamite-btn").addEventListener("click", () => {
    if (!gameOver) return;

    OpenRules();

    // Expand MASTER collapsible by simulating a click if it's not already open
    const master = document.querySelector(".collapsible.master");
    if (master && !master.classList.contains("active")) {
        master.click();
    }

    // Expand DYNAMITE collapsible by simulating a click if it's not already open
    const dynamiteButton = Array.from(document.querySelectorAll(".collapsible"))
        .find(btn => btn.textContent.includes("Dynamite"));

    if (dynamiteButton && !dynamiteButton.classList.contains("active")) {
        dynamiteButton.click();
    }

    // Smooth scroll into view
    setTimeout(() => {
        dynamiteButton.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 200);
});


async function loaddynamites() {
    const user = auth.currentUser;
    if (!user) return;

    const currentUID = user.uid;
    const playerRef = doc(db, "leaderboard", currentUID);

    try {
        const snap = await getDoc(playerRef);
        if (!snap.exists()) return;

        const d = snap.data();

        // -----------------------------
        // OPTIONAL POPUP CHECK (users collection)
        // -----------------------------
		const userRef = doc(db, "users", currentUID);
		const userSnap = await getDoc(userRef);

		if (userSnap.exists()) {
			const u = userSnap.data();

			// --- RESET FLAG LOGIC ---
			if (u.popup && u.popup.reset === true) {
				
				if (localStorage.getItem('gameovercl' + days) == 1) {
					localStorage.removeItem('gameovercl' + days);
					localStorage.monthclplayed = Number(localStorage.monthclplayed) - 1;
					localStorage.totalclplayed = Number(localStorage.totalclplayed) - 1;

					switch (Number(localStorage.clstarscnt)) {
						case 0:
							localStorage.starclxcount = Number(localStorage.starclxcount) - 1;
							localStorage.totalclstreak = Number(localStorage.starcl0count) + Number(localStorage.starcl1count) + Number(localStorage.starcl2count) + Number(localStorage.starcl3count) + Number(localStorage.starcl4count) + Number(localStorage.starcl5count);
							break;
						case 1:
							localStorage.totalclstars = Number(localStorage.totalclstars) - 1;
							localStorage.monthclstars = Number(localStorage.monthclstars) - 1;
							localStorage.starcl1count = Number(localStorage.starcl1count) - 1;
							localStorage.totalclstreak = Number(localStorage.totalclstreak) - 1;
							localStorage.totalclwins = Number(localStorage.totalclwins) - 1;
							localStorage.monthwins = Number(localStorage.monthwins) - 1;
							break;
						case 2:
							localStorage.totalclstars = Number(localStorage.totalclstars) - 2;
							localStorage.monthclstars = Number(localStorage.monthclstars) - 2;
							localStorage.starcl2count = Number(localStorage.starcl2count) - 1;
							localStorage.totalclstreak = Number(localStorage.totalclstreak) - 1;
							localStorage.totalclwins = Number(localStorage.totalclwins) - 1;
							localStorage.monthwins = Number(localStorage.monthwins) - 1;
							break;
						case 3:
							localStorage.totalclstars = Number(localStorage.totalclstars) - 3;
							localStorage.monthclstars = Number(localStorage.monthclstars) - 3;
							localStorage.starcl3count = Number(localStorage.starcl3count) - 1;
							localStorage.totalclstreak = Number(localStorage.totalclstreak) - 1;
							localStorage.totalclwins = Number(localStorage.totalclwins) - 1;
							localStorage.monthwins = Number(localStorage.monthwins) - 1;
							break;
						case 4:
							localStorage.totalclstars = Number(localStorage.totalclstars) - 4;
							localStorage.monthclstars = Number(localStorage.monthclstars) - 4;
							localStorage.starcl4count = Number(localStorage.starcl4count) - 1;
							localStorage.totalclstreak = Number(localStorage.totalclstreak) - 1;
							localStorage.totalclwins = Number(localStorage.totalclwins) - 1;
							localStorage.monthwins = Number(localStorage.monthwins) - 1;
							break;
						case 5:
							localStorage.totalclstars = Number(localStorage.totalclstars) - 5;
							localStorage.monthclstars = Number(localStorage.monthclstars) - 5;
							localStorage.starcl5count = Number(localStorage.starcl5count) - 1;
							localStorage.totalclstreak = Number(localStorage.totalclstreak) - 1;
							localStorage.totalclwins = Number(localStorage.totalclwins) - 1;
							localStorage.monthwins = Number(localStorage.monthwins) - 1;
							break;
					}
				}
				await updateDoc(userRef, {
					"popup.reset": false
				});
				window.location.reload();			
				return;
			}

			// --- POPUP LOGIC ---
			if (u.popup && u.popup.seen === false) {
				showPopupToUser(u.popup.type, u.popup.message);
				const serverDynamite1 = d.dynamite;
				const localDynamite1 = Number(localStorage.cldynamite ?? 0);
				await updateDoc(userRef, {
					"popup.seen": true
				});
				if (serverDynamite1 > localDynamite1) {
					localStorage.cldynamite = serverDynamite1;
					const dyn1 = Number(localStorage.cldynamite || 0);
					document.getElementById("dynamite-btn").innerText = "x" + dyn1;					
					// return;
				}				
			}
		}
        // -----------------------------

        // If server has no dynamite field → do nothing
        if (!("dynamite" in d)) return;

        const serverDynamite = d.dynamite;
        const localDynamite = Number(localStorage.cldynamite ?? 0);

       // if (Number(localStorage.monthclstars ?? 0) !== Number(d.stars) && d.name === "Sankar") {
          //  localStorage.monthclstars = d.stars;
		  //  localStorage.totalclstars = d.ztstars;
          //  rankReset();
          //  return;
       // }

        // Stat Retrieve Block
       // if (Number(localStorage.totalclplayed ?? 0) < Number(d.ztplayed) || Number(localStorage.monthclplayed ?? 0) < Number(d.played)){
		if (Number(localStorage.totalclplayed ?? 0) < Number(d.ztplayed)){
            // v117: name rides the retrieval too (admin merge: the
            // record's name becomes the device name, so a merged
            // player is back as their old name, not the new one)
            localStorage.playerName = d.name;
            localStorage.cldynamite = d.dynamite;
            localStorage.monthclplayed = d.played;
            localStorage.monthclstars = d.stars;
            localStorage.monthwins = d.wins;
            localStorage.totalclplayed = d.ztplayed;
            localStorage.totalclstars = d.ztstars;
            localStorage.totalclstreak = d.ztstreak;
            localStorage.totalclwins = d.ztwins;
            localStorage.starcl1count = d.zzstar1;
            localStorage.starcl2count = d.zzstar2;
            localStorage.starcl3count = d.zzstar3;
            localStorage.starcl4count = d.zzstar4;
            localStorage.starcl5count = d.zzstar5;
            localStorage.starclxcount = d.zzstarx;
            statsRetreival();
            return;
        }

        if (serverDynamite > localDynamite) {
            localStorage.cldynamite = serverDynamite;
            showDynamitePopup(serverDynamite - localDynamite);
        }

    } catch (err) {
        console.error("Error loading dynamites:", err);
    }
}


function showDynamitePopup(amountGained) {
    const gained = amountGained > 0 ? amountGained : 0;

    const popup = document.createElement("div");
    popup.className = "dynamite-popup";

    // SPECIAL CASE → gained exactly 2 (invite reward)
    if (gained === 2) {
        popup.innerHTML = `
            <div class="dynamite-popup-inner">
                <h2>💣 Dynamites Awarded 📧</h2>
                <p style="white-space: nowrap;">Thanks for your referral to <strong>CHN LNK</strong>!</p>
                <p>You earned <strong>+2 Dynamites</strong> for spreading the word.</p><br>
                <p>You now have <strong>${localStorage.cldynamite}</strong> Dynamites.</p><br>
                <button id="closeDynamitePopup">OK</button>
            </div>
        `;
    }

    // DEFAULT POPUP → leaderboard Top 3
    else {
        popup.innerHTML = `
            <div class="dynamite-popup-inner">
                <h2>💣 Dynamites Awarded 🏆 </h2>
                <p style="white-space: nowrap;">For a <strong>Top 3 Finish</strong> in the Monthly Leaderboard!</p>
                ${gained > 0 ? `<p>+${gained} new Dynamites added!</p>` : ""}
                <p>Congrats! You now have <strong>${localStorage.cldynamite}</strong> Dynamites.</p><br>
                <button id="closeDynamitePopup">OK</button>
            </div>
        `;
    }

    document.body.appendChild(popup);

    document.getElementById("closeDynamitePopup").onclick = () => {
        popup.remove();
        const dyn = Number(localStorage.cldynamite || 0);
        document.getElementById("dynamite-btn").innerText = "x" + dyn;
    };
}

function showPopupToUser(type, message, reloadOnClose = false) {
    const popup = document.createElement("div");
    popup.className = "dynamite-popup";

    // Icon mapping
    const icons = {
        announcement: "📢",
        warning: "⚠️",
        reward: "🏆",
        default: "🔔"
    };

    // Title mapping (your switch block)
    let title = "";
    switch (type) {
        case "announcement":
            title = "Announcement";
            break;
        case "warning":
            title = "Important";
            break;
        case "reward":
            title = "Congratulations!";
            break;
        default:
            title = "Message";
    }

    const icon = icons[type] || icons.default;

    popup.innerHTML = `
        <div class="dynamite-popup-inner">
            <h2>${icon} ${title}</h2>
            <p>${message}</p><br>
            <button id="closeGenericPopup">OK</button>
        </div>
    `;

    document.body.appendChild(popup);

    document.getElementById("closeGenericPopup").onclick = () => {
        popup.remove();
        if (reloadOnClose) {
            window.location.reload();
        }
    };
}



function statsRetreival() {
	const popup = document.createElement("div");
    popup.className = "dynamite-popup";
    popup.innerHTML = `
        <div class="dynamite-popup-inner">
            <h2>📶 Stats Retreived ✅ </h2>
			<p>Congrats! Your Stats are successfully retreived.</p>
			<p>You are back as ${localStorage.playerName}</p><br>
			<button id="closeDynamitePopup">OK</button>
        </div>
    `;
    document.body.appendChild(popup);

    document.getElementById("closeDynamitePopup").onclick = () => {
        popup.remove();
		window.location.reload();
    };
}




function rankReset() {
	const popup = document.createElement("div");
    popup.className = "dynamite-popup";
    popup.innerHTML = `
        <div class="dynamite-popup-inner">
            <h2>📶 Admin Rank Reset ✅ </h2>
			<p>Congrats! Admin Rank is successfully reset.</p><br>
			<button id="closeDynamitePopup">OK</button>
        </div>
    `;
    document.body.appendChild(popup);

    document.getElementById("closeDynamitePopup").onclick = () => {
        popup.remove();
		window.location.reload();
    };
}

async function loadPreviousMonthWinners() {
    const ref = doc(db, "winnerlist", "latest");
    const snap = await getDoc(ref);

    if (!snap.exists()) return;

    const data = snap.data();

    document.getElementById("prevWinnersTitle").textContent =
        `${data.monthLabel} Winners`;

	document.getElementById("prev1").innerHTML = `<span class="rotate-medal">🥇</span> ${data.first}`;
	document.getElementById("prev2").innerHTML = `<span class="rotate-medal">🥈</span> ${data.second}`;
	document.getElementById("prev3").innerHTML = `<span class="rotate-medal">🥉</span> ${data.third}`;


    document.getElementById("previousMonthWinners").classList.remove("hidden");
}


// REDESIGN v107: inner scroll box for the Monthly Leaderboard table.
// The table is wrapped at runtime (once, idempotent) so index.html stays
// untouched; chnlnk.css caps the box with a dvh max-height (see
// #leaderboardScroll there) sized so the section header + Monthly Winners
// row + box stay on screen at every phone size.
function getLbScrollBox() {
    const table = document.getElementById("leaderboardTable");
    if (!table || !table.parentElement) return null;
    if (table.parentElement.id === "leaderboardScroll") return table.parentElement;
    const wrap = document.createElement("div");
    wrap.id = "leaderboardScroll";
    wrap.className = "lb-scroll";
    table.parentElement.insertBefore(wrap, table);
    wrap.appendChild(table);
    return wrap;
}

// REDESIGN v108: pinned footer for the Monthly Leaderboard. The appended
// block (⋮ spacer, the 250th-player row in the NR case, and the player's
// own appended / NR row) no longer renders inside the scroll box — it goes
// to a second table, #leaderboardFixed, created at runtime (once,
// idempotent) directly BELOW #leaderboardScroll inside the same
// collapsible content, so a player outside the Top 100 always sees their
// entry with zero scrolling. The block exists ONLY for rank 101+ / NR
// players: syncLbPinned() hides the table (display:none) whenever it has
// no rows, so a Top-100 player gets no spacer, no pinned row and no empty
// band — their row lives inside the box, exactly as v107.
function getLbFixedBody() {
    const box = getLbScrollBox();
    if (!box || !box.parentElement) return null;
    let table = document.getElementById("leaderboardFixed");
    if (!table) {
        table = document.createElement("table");
        table.id = "leaderboardFixed";
        table.innerHTML = "<tbody id=\"leaderboardFixedBody\"></tbody>";
        box.parentElement.insertBefore(table, box.nextSibling);
        hookLbResize();
    }
    return table.tBodies[0] || null;
}

// REDESIGN v108: keep the pinned block aligned and the block's total
// on-screen height identical to v107. Column widths are copied from the
// main table's rendered header cells into the fixed table's colgroup
// (its CSS uses table-layout: fixed), so rank/name/stars/wins/winpct line
// up with the box. The squeeze lands on the box: its max-height cap is
// reduced inline by the pinned table's exact height, so header + winners
// + box + pinned block keep the v107 footprint at every phone size. With
// no pinned rows the table hides and the box cap returns to the CSS rule.
function syncLbPinned() {
    const box = getLbScrollBox();
    const table = document.getElementById("leaderboardFixed");
    if (!box || !table) return;
    const body = table.tBodies[0];
    if (!body || body.rows.length === 0) {
        table.style.display = "none";
        box.style.maxHeight = "";
        return;
    }
    table.style.display = "";
    const main = document.getElementById("leaderboardTable");
    if (main && main.tHead && main.tHead.rows[0]) {
        let cg = table.querySelector("colgroup");
        if (!cg) {
            cg = document.createElement("colgroup");
            table.insertBefore(cg, table.firstChild);
        }
        const ths = main.tHead.rows[0].cells;
        while (cg.children.length < ths.length) cg.appendChild(document.createElement("col"));
        while (cg.children.length > ths.length) cg.removeChild(cg.lastChild);
        for (let i = 0; i < ths.length; i++) {
            cg.children[i].style.width = ths[i].getBoundingClientRect().width + "px";
        }
    }
    const h = table.offsetHeight;
    box.style.maxHeight = "calc(min(50dvh, 100dvh - 340px) - " + h + "px)";
}

// REDESIGN v108: a viewport resize changes the main table's column widths
// (and the pinned block's height); re-sync so alignment and the winners
// fit survive rotation/resizing. Registered once, when the fixed table is
// first created.
let lbResizeHooked = false;
function hookLbResize() {
    if (lbResizeHooked) return;
    lbResizeHooked = true;
    window.addEventListener("resize", () => syncLbPinned());
}

// REDESIGN v107: intelligent auto-scroll. After a FRESH leaderboard load
// (armed only by the header's first-load path), the box rests at the top
// for ~1.5s, then smooth-scrolls WITHIN the box so the player's own row
// lands centred. It is scheduled only for a row inside the Top 100 that
// sits below the box's visible area — appended-row and NR players never
// auto-scroll (their rows sit at the bottom by construction). Any manual
// scroll of the box (wheel / touch / pointer) cancels it instantly, and
// closing the collapsible cancels it too — it never fights the player.
let lbAutoState = { timer: null, box: null, onManual: null, animating: false };

function cancelLbAutoScroll() {
    if (lbAutoState.timer) { clearTimeout(lbAutoState.timer); lbAutoState.timer = null; }
    if (lbAutoState.box && lbAutoState.onManual) {
        lbAutoState.box.removeEventListener("wheel", lbAutoState.onManual);
        lbAutoState.box.removeEventListener("touchstart", lbAutoState.onManual);
        lbAutoState.box.removeEventListener("pointerdown", lbAutoState.onManual);
    }
    if (lbAutoState.animating && lbAutoState.box) {
        // Freeze an in-flight glide exactly where it is.
        lbAutoState.box.scrollTo({ top: lbAutoState.box.scrollTop, behavior: "auto" });
    }
    lbAutoState.box = null;
    lbAutoState.onManual = null;
    lbAutoState.animating = false;
}

function scheduleLbAutoScroll(rowEl) {
    cancelLbAutoScroll();
    const box = getLbScrollBox();
    if (!box || !rowEl) return;
    const onManual = () => cancelLbAutoScroll();
    lbAutoState.box = box;
    lbAutoState.onManual = onManual;
    box.addEventListener("wheel", onManual, { passive: true });
    box.addEventListener("touchstart", onManual, { passive: true });
    box.addEventListener("pointerdown", onManual);
    lbAutoState.timer = setTimeout(() => {
        lbAutoState.timer = null;
        // Collapsible closed meanwhile → never scroll a hidden box.
        const content = document.getElementById("leaderboardContent");
        if (!content || !content.style.maxHeight || content.style.maxHeight === "0px") { cancelLbAutoScroll(); return; }
        if (!rowEl.isConnected) { cancelLbAutoScroll(); return; }
        const boxRect = box.getBoundingClientRect();
        if (boxRect.height === 0) { cancelLbAutoScroll(); return; }
        const rowRect = rowEl.getBoundingClientRect();
        // Row already inside the visible area → nothing to do.
        if (rowRect.bottom <= boxRect.bottom + 1) { cancelLbAutoScroll(); return; }
        const rowTopInBox = rowRect.top - boxRect.top + box.scrollTop;
        const target = rowTopInBox - (box.clientHeight / 2) + (rowRect.height / 2);
        lbAutoState.animating = true;
        box.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
        // Keep the manual-cancel listeners for the duration of the glide,
        // then retire them.
        setTimeout(() => { lbAutoState.animating = false; cancelLbAutoScroll(); }, 900);
    }, 1500);
}


// ============================================================
// v121 — Milestone Clubs 365/500/750/1000 (Sankar,
// 2026-12-17): players whose TOTAL days played reaches a
// milestone earn a permanent golden seal badge next to their
// name on the leaderboard (Monthly Top 100, pinned/appended
// tail, NR row and Friends & Family), plus a one-time
// celebration popup per milestone. NO dynamites (Sankar is
// limiting them) and NO gameplay perk. Summary and archive
// unchanged.
// ACTIVATION TIMING (Sankar): badge+popup only after total
// games == milestone AND it's a new game — e.g. the 750
// badge/popup shows on day 751's new-game load, NOT at the
// end of game 750; nothing shows on the crossing day itself.
// The popup sets the local cl<N>PopupShown flag and writes
// clubMilestone:<N> (merge) to the player's own leaderboard
// doc once (365 also writes legacy club365:true). A row shows
// the HIGHEST activated milestone seal: doc.clubMilestone >=
// milestone, or (365 only) legacy doc.club365 === true, or
// ztplayed > milestone (fallback for a missed activation
// write / admin stats merge past a milestone — that path
// earns the badge with no popup, accepted). Own row also
// badges on local flags / local total. Ghost/synthetic rows
// carry none of these and never badge.
// Seal (Sankar: 20px, number IN the seal, thinnest border):
// scalloped gold rosette r(theta) = 46.5 + 3.2*cos(16*theta),
// gradient #F9D976 -> #F5B83D -> #E8A51F, inner face radial
// #FBE39A -> #F6C453 -> #EFA92A, number centred (35 units,
// 26 for 1000), border stroke-width 3.5 in the tier colour:
// 365 dark gold, 500 green, 750 blue, 1000 red. Gradient ids
// are suffixed per seal so re-renders never reference a
// removed node.
// ============================================================
const CLUB_MILESTONES = [
    { n: 365, border: "#7A5200", perk: 2 },
    { n: 500, border: "#1F9D4D", perk: 3 },
    { n: 750, border: "#2E7CF6", perk: 4 },
    { n: 1000, border: "#D92B2B", perk: 5 }
];
let clubSealSeq = 0;
const CLUB_SEAL_PATH = "M99.70,50.00 L99.05,51.93 L97.34,53.73 L95.20,55.35 L93.37,56.87 L92.47,58.45 L92.70,60.25 L93.80,62.35 L95.16,64.67 L96.05,66.99 L95.92,69.02 L94.58,70.55 L92.31,71.56 L89.71,72.24 L87.44,72.94 L86.00,74.06 L85.52,75.81 L85.74,78.18 L86.11,80.84 L86.05,83.32 L85.14,85.14 L83.32,86.05 L80.84,86.11 L78.18,85.74 L75.81,85.52 L74.06,86.00 L72.94,87.44 L72.24,89.71 L71.56,92.31 L70.55,94.58 L69.02,95.92 L66.99,96.05 L64.67,95.16 L62.35,93.80 L60.25,92.70 L58.45,92.47 L56.87,93.37 L55.35,95.20 L53.73,97.34 L51.93,99.05 L50.00,99.70 L48.07,99.05 L46.27,97.34 L44.65,95.20 L43.13,93.37 L41.55,92.47 L39.75,92.70 L37.65,93.80 L35.33,95.16 L33.01,96.05 L30.98,95.92 L29.45,94.58 L28.44,92.31 L27.76,89.71 L27.06,87.44 L25.94,86.00 L24.19,85.52 L21.82,85.74 L19.16,86.11 L16.68,86.05 L14.86,85.14 L13.95,83.32 L13.89,80.84 L14.26,78.18 L14.48,75.81 L14.00,74.06 L12.56,72.94 L10.29,72.24 L7.69,71.56 L5.42,70.55 L4.08,69.02 L3.95,66.99 L4.84,64.67 L6.20,62.35 L7.30,60.25 L7.53,58.45 L6.63,56.87 L4.80,55.35 L2.66,53.73 L0.95,51.93 L0.30,50.00 L0.95,48.07 L2.66,46.27 L4.80,44.65 L6.63,43.13 L7.53,41.55 L7.30,39.75 L6.20,37.65 L4.84,35.33 L3.95,33.01 L4.08,30.98 L5.42,29.45 L7.69,28.44 L10.29,27.76 L12.56,27.06 L14.00,25.94 L14.48,24.19 L14.26,21.82 L13.89,19.16 L13.95,16.68 L14.86,14.86 L16.68,13.95 L19.16,13.89 L21.82,14.26 L24.19,14.48 L25.94,14.00 L27.06,12.56 L27.76,10.29 L28.44,7.69 L29.45,5.42 L30.98,4.08 L33.01,3.95 L35.33,4.84 L37.65,6.20 L39.75,7.30 L41.55,7.53 L43.13,6.63 L44.65,4.80 L46.27,2.66 L48.07,0.95 L50.00,0.30 L51.93,0.95 L53.73,2.66 L55.35,4.80 L56.87,6.63 L58.45,7.53 L60.25,7.30 L62.35,6.20 L64.67,4.84 L66.99,3.95 L69.02,4.08 L70.55,5.42 L71.56,7.69 L72.24,10.29 L72.94,12.56 L74.06,14.00 L75.81,14.48 L78.18,14.26 L80.84,13.89 L83.32,13.95 L85.14,14.86 L86.05,16.68 L86.11,19.16 L85.74,21.82 L85.52,24.19 L86.00,25.94 L87.44,27.06 L89.71,27.76 L92.31,28.44 L94.58,29.45 L95.92,30.98 L96.05,33.01 L95.16,35.33 L93.80,37.65 L92.70,39.75 L92.47,41.55 L93.37,43.13 L95.20,44.65 L97.34,46.27 L99.05,48.07 Z";

function clubSealHTML(px, milestone) {
    const id = "clubSeal" + (++clubSealSeq);
    // Toast-size badge (72px, winged perk toast): same thinnest
    // 3.5 tier border as the leaderboard 20px and popup 40px
    // seals (Sankar: "Keep same here too"). Expanded viewBox
    // keeps the full stroke inside the frame instead of clipping
    // its outer half at the viewBox edge.
    const large = px >= 72;
    return `<span class="club-sealwrap${px > 20 ? " club-sealwrap-lg" : ""}" title="${milestone.n} Club">`
        + `<svg viewBox="${large ? "-5 -5 110 110" : "0 0 100 100"}" width="${px}" height="${px}" aria-hidden="true">`
        + `<defs>`
        + `<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1">`
        + `<stop offset="0" stop-color="#F9D976"/><stop offset="0.48" stop-color="#F5B83D"/><stop offset="1" stop-color="#E8A51F"/>`
        + `</linearGradient>`
        + `<radialGradient id="${id}f" cx="0.5" cy="0.42" r="0.65">`
        + `<stop offset="0" stop-color="#FBE39A"/><stop offset="0.7" stop-color="#F6C453"/><stop offset="1" stop-color="#EFA92A"/>`
        + `</radialGradient></defs>`
        + `<path d="${CLUB_SEAL_PATH}" fill="url(#${id}g)" stroke="${milestone.border}" stroke-width="3.5"/>`
        + `<circle cx="50" cy="50" r="36.5" fill="url(#${id}f)" stroke="rgba(146,94,4,0.65)" stroke-width="2"/>`
        + `<text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="inherit" font-size="${milestone.n >= 1000 ? 26 : 35}" font-weight="800" letter-spacing="-1" fill="#2A1E05">${milestone.n}</text>`
        + `</svg></span>`;
}

// Highest activated milestone for a leaderboard doc, or null.
// NOT at ztplayed == milestone (crossing-day evening, before
// activation): only once clubMilestone on the doc reaches it
// (written when that milestone's next-day popup shows), the
// legacy club365 field (365 only), or ztplayed has moved past
// it (fallback). Ghost/synthetic rows carry none of these.
function clubHighestMilestone(p) {
    if (!p) return null;
    let best = null;
    for (const m of CLUB_MILESTONES) {
        if (Number(p.clubMilestone) >= m.n
            || (m.n === 365 && p.club365 === true)
            || Number(p.ztplayed) > m.n) best = m;
    }
    return best;
}

// Badge for another player's leaderboard row.
function clubMilestoneBadge(p) {
    const m = clubHighestMilestone(p);
    return m ? clubSealHTML(20, m) : "";
}

// Own row: doc state, plus local activation flags (set when a
// milestone popup shows) and local total past a milestone.
function clubMilestoneOwnBadge(p) {
    let best = clubHighestMilestone(p);
    const localTotal = Number(localStorage.totalclplayed || 0);
    for (const m of CLUB_MILESTONES) {
        if ((localStorage["cl" + m.n + "PopupShown"] || localTotal > m.n)
            && (!best || m.n > best.n)) best = m;
    }
    return best ? clubSealHTML(20, best) : "";
}

// v122 — Milestone Club free-mistake perk (Sankar,
// 2026-12-17): progressive monthly allowance by TOTAL played
// (>=365: 2, >=500: 3, >=750: 4, >=1000: 5). Eligibility is
// computed from local totalclplayed at mistake time, so a
// player whose stats Sankar restores on a new phone (e.g.
// total 380) carries the perk with the restored total —
// nothing is added to the stats-retrieved block and there is
// NO server tracking. Usage is localStorage only: perkMonth
// ("YYYY-MM") + perkUsed, evaluated ONLY when the perk could
// fire (wrong guess + Safety Net inactive): a month mismatch
// resets the count — no daily/load check. The perk fires
// ONLY when the Safety Net is inactive: net active absorbs
// the mistake first as before and the perk is untouched; if
// the net is then down and another mistake follows in the
// same game, the perk can fire — up to two forgiven mistakes
// in one game. Allowance exhausted (used >= limit) -> life
// lost as normal. Timed Mode timeout (handleMomentumFailure)
// does NOT use the perk: a timeout is not a mistake guess.
// Archive has no perk (separate JS, untouched).
function clubPerkTier() {
    const total = Number(localStorage.totalclplayed || 0);
    let best = null;
    for (const m of CLUB_MILESTONES) {
        if (total >= m.n) best = m;
    }
    return best;
}

// Consume one free mistake if available; returns
// { tier, remaining } or null (no tier / allowance spent).
function tryClubPerkSave() {
    const tier = clubPerkTier();
    if (!tier) return null;
    const now = new Date();
    const month = now.getFullYear() + "-"
        + String(now.getMonth() + 1).padStart(2, "0");
    if (localStorage.perkMonth !== month) {
        localStorage.perkMonth = month;
        localStorage.perkUsed = 0;
    }
    const used = Number(localStorage.perkUsed || 0) || 0;
    if (used >= tier.perk) return null;
    localStorage.perkUsed = used + 1;
    return { tier: tier, remaining: tier.perk - used - 1 };
}

// One-time celebration popup + badge activation per milestone:
// total played exactly == milestone and a NEW game (today's
// chain not finished — essentially the next day), that
// milestone's popup never shown before. Guesses already made
// do NOT block it: the poller defers ~1.8s+ around load
// popups, and a fast first guess must not lose the celebration
// forever (after finishing, total has moved past the milestone
// and it could never show; an admin merge jumping total past a
// milestone likewise earns the badge via fallback, no popup).
// Deferred while any other modal/popup is up (name, Safety
// Net saver, generic/stats/dynamite popups from
// loaddynamites, ...) and first checked after a short delay so
// those async load popups land first; retries while the
// conditions hold or the retry budget runs out. On show: local
// flag set + clubMilestone:<N> merged onto the own leaderboard
// doc once (badge then renders for everyone; ztplayed >
// milestone is the fallback if that write ever misses).
let clubPopupArmed = false;
function maybeShowClubMilestonePopup() {
    if (clubPopupArmed) return;
    const total = Number(localStorage.totalclplayed || 0);
    const milestone = CLUB_MILESTONES.find(m => m.n === total);
    if (!milestone) return;
    const flag = "cl" + milestone.n + "PopupShown";
    if (localStorage[flag]) return;
    clubPopupArmed = true;
    let tries = 0;
    const attempt = () => {
        // Conditions may have moved on (played/finished meanwhile).
        if (localStorage[flag]) return;
        if (Number(localStorage.totalclplayed || 0) !== milestone.n) return;
        if (localStorage.getItem("gameovercl" + days) == 1) return;
        const busy = netSaverPending
            || document.querySelector(".dynamite-popup")
            || (typeof anyModalOpen === "function" && anyModalOpen());
        if (busy) {
            if (++tries <= 40) setTimeout(attempt, 700);
            return;
        }
        localStorage[flag] = 1;
        // Activate the badge for other players: clubMilestone on
        // the own leaderboard doc (merge; the regular stats
        // submit also merges, so the field persists). 365 also
        // writes legacy club365:true for older cached clients.
        // Best effort — ztplayed > milestone badges anyway.
        try {
            const uid = (typeof auth !== "undefined" && auth.currentUser)
                ? auth.currentUser.uid : null;
            if (uid && typeof setDoc === "function" && typeof doc === "function") {
                const data = { clubMilestone: milestone.n };
                if (milestone.n === 365) data.club365 = true;
                setDoc(doc(db, "leaderboard", uid), data, { merge: true })
                    .catch(() => {});
            }
        } catch (e) { /* badge fallback covers a missed write */ }
        const popup = document.createElement("div");
        popup.className = "dynamite-popup";
        popup.innerHTML = `
            <div class="dynamite-popup-inner">
                <h2>🏆 ${milestone.n} Club!</h2>
                <p>${milestone.n} days of <strong>CHN LNK</strong> — Thank You for playing!</p>
                <p>You've earned your ${clubSealHTML(40, milestone)} badge and ${milestone.perk} free mistake${milestone.perk === 1 ? "" : "s"} every month when your Safety Net is inactive.</p><br>
                <button id="closeClubMilestonePopup">OK</button>
            </div>
        `;
        document.body.appendChild(popup);
        document.getElementById("closeClubMilestonePopup").onclick = () => popup.remove();
    };
    // Let loaddynamites' async popups (generic/stats/dynamite)
    // land first; attempt() then defers until the coast is clear.
    setTimeout(attempt, 1800);
}

async function loadLeaderboard() {
    const leaderboardBody = document.getElementById("leaderboardBody");
    leaderboardBody.innerHTML = "<tr><td colspan='6'>Loading...</td></tr>";

    const currentUID = auth.currentUser.uid;
    const currentPlayerName = localStorage.playerName;

    // 🔥 ADMIN NAME — EXCLUDE COMPLETELY
    const ADMIN_NAME = "Sankar";

    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

    // REDESIGN v107: consume the one-shot auto-scroll arm (set only by the
    // leaderboard header's first-load path). Name-edit reloads and later
    // re-opens never arm it, so they never auto-scroll.
    const autoScrollArmed = lbAutoScrollArmed;
    lbAutoScrollArmed = false;

    // REDESIGN v107: make sure the table sits in its inner scroll box.
    getLbScrollBox();

    // REDESIGN v108: start every load with an empty pinned block (table
    // hidden, box cap back to the CSS rule); the rank 101+ / NR paths
    // below fill it and re-sync. Falls back to the main body if the fixed
    // table cannot be created, preserving the v107 placement.
    const fixedBody = getLbFixedBody() || leaderboardBody;
    if (fixedBody !== leaderboardBody) {
        fixedBody.innerHTML = "";
        syncLbPinned();
    }

    try {
        // --- A. Read current player's doc (1 read) ---
        let playerData = null;
        try {
            const playerRef = doc(db, "leaderboard", currentUID);
            const playerSnap = await getDoc(playerRef);
            if (playerSnap.exists()) {
                playerData = playerSnap.data();
            }
        } catch (e) {
            console.warn("Could not load current player doc:", e);
        }

        // --- 1. Read TOP 100 (fetch 101 to compensate for admin removal) ---
        const topQ = query(
            collection(db, "leaderboard"),
            where("month", "==", monthKey),
            orderBy("stars", "desc"),
            orderBy("wins", "desc"),
            orderBy("winpct", "desc"),
            orderBy("updated", "asc"),
            limit(101)
        );

        const topSnap = await getDocs(topQ);
        leaderboardBody.innerHTML = "";

        // Filter out admin by name
        let top100 = [];
        topSnap.forEach(docSnap => {
            const d = { id: docSnap.id, ...docSnap.data() };
            if (d.name !== ADMIN_NAME) top100.push(d);
        });

        // Always keep exactly 100 rows
        top100 = top100.slice(0, 100);

        // --- 2. Render top 100 with tie-aware ranks ---
        let playerRowEl = null;
        let displayRank = 1;
        for (let i = 0; i < top100.length; i++) {
            if (i > 0) {
                const prev = top100[i - 1];
                const curr = top100[i];

                const tied =
                    prev.stars === curr.stars &&
                    prev.wins === curr.wins &&
                    prev.winpct === curr.winpct;

                if (!tied) displayRank = i + 1;
            }

            const p = top100[i];
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${
                    displayRank === 1 ? "🥇" :
                    displayRank === 2 ? "🥈" :
                    displayRank === 3 ? "🥉" :
                    displayRank
                }</td>
                <td>${p.name}${p.id === currentUID ? clubMilestoneOwnBadge(p) : clubMilestoneBadge(p)}</td>
                <td>${p.stars}</td>
                <td>${p.wins}</td>
                <td>${p.winpct}%</td>
            `;

            if (p.id === currentUID) {
                row.style.background = "rgba(255,255,255,0.1)";
                row.style.fontWeight = "bold";
                row.querySelectorAll("td").forEach(td => td.classList.add("current-player-cell"));
                playerRowEl = row; // REDESIGN v107: auto-scroll target
            }

            leaderboardBody.appendChild(row);
        }

        // --- 3. If player is in top 100, stop here ---
        const inTop100 = top100.some(p => p.id === currentUID);
        document.getElementById("nrNote").style.display = "none";
        if (inTop100) {
            // REDESIGN v107: fresh load + own row inside the Top 100 →
            // maybe auto-scroll to it (the helper checks visibility).
            if (autoScrollArmed && playerRowEl) scheduleLbAutoScroll(playerRowEl);
            return;
        }

        // --- 4. Build the TOP 250 set (raw fetch depth still capped at 251) ---
        // REDESIGN v107: the old flat limit(251) fetch is now the FALLBACK.
        // The normal path reuses the Top-100 fetch and adds one cursor query
        // that stops AT the player (startAfter the Top-100 tail, endAt the
        // player's own sort values, limit 150) — so a player ranked 112
        // costs ~113 fetched docs instead of 251.
        const fetchFlat250 = async () => {
            const top250Q = query(
                collection(db, "leaderboard"),
                where("month", "==", monthKey),
                orderBy("stars", "desc"),
                orderBy("wins", "desc"),
                orderBy("winpct", "desc"),
                orderBy("updated", "asc"),
                limit(251)
            );

            const top250Snap = await getDocs(top250Q);

            // Filter out admin by name
            const arr = [];
            top250Snap.forEach(docSnap => {
                const d = { id: docSnap.id, ...docSnap.data() };
                if (d.name !== ADMIN_NAME) arr.push(d);
            });

            // Always keep exactly 250 rows
            return arr.slice(0, 250);
        };

        let top250 = null;
        if (topSnap.size < 101) {
            // Small month: the first fetch already returned the whole month.
            top250 = [];
            topSnap.forEach(docSnap => {
                const d = { id: docSnap.id, ...docSnap.data() };
                if (d.name !== ADMIN_NAME) top250.push(d);
            });
            top250 = top250.slice(0, 250);
        } else if (playerData && playerData.stars !== undefined && playerData.wins !== undefined && playerData.winpct !== undefined && playerData.updated !== undefined) {
            try {
                // startAfter / endAt are not among the window globals
                // index.html exposes, so pull them from the same SDK module
                // (already loaded — this resolves from the module cache).
                // Any failure lands in the catch → flat fallback below.
                const fsMod = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
                const rankQ = query(
                    collection(db, "leaderboard"),
                    where("month", "==", monthKey),
                    orderBy("stars", "desc"),
                    orderBy("wins", "desc"),
                    orderBy("winpct", "desc"),
                    orderBy("updated", "asc"),
                    fsMod.startAfter(topSnap.docs[topSnap.docs.length - 1]),
                    fsMod.endAt(playerData.stars, playerData.wins, playerData.winpct, playerData.updated),
                    limit(150)
                );

                const rankSnap = await getDocs(rankQ);

                // Merge first fetch + cursor fetch (dedupe by doc id),
                // filter out admin by name, keep exactly 250 rows.
                const seen = new Set();
                top250 = [];
                const pushSnap = (docSnap) => {
                    if (seen.has(docSnap.id)) return;
                    seen.add(docSnap.id);
                    const d = { id: docSnap.id, ...docSnap.data() };
                    if (d.name !== ADMIN_NAME) top250.push(d);
                };
                topSnap.forEach(pushSnap);
                rankSnap.forEach(pushSnap);
                top250 = top250.slice(0, 250);

                if (rankSnap.size < 150 && !top250.some(p => p.id === currentUID)) {
                    // The cursor window closed before the player turned up
                    // (stale playerData values) — trust nothing, redo it
                    // the original flat way.
                    top250 = await fetchFlat250();
                }
            } catch (e) {
                console.warn("Leaderboard cursor query failed; using flat fetch:", e);
                top250 = await fetchFlat250();
            }
        } else {
            // No usable player doc (missing or missing a sort field) →
            // original flat fetch, behaviour identical to before.
            top250 = await fetchFlat250();
        }

        // --- 5. Check if user is in top 250 ---
        const idx = top250.findIndex(p => p.id === currentUID);

        if (idx === -1) {
            // Spacer row
            const spacer = document.createElement("tr");
            spacer.innerHTML = `
                <td style="text-align:center;">⋮</td>
                <td></td><td></td><td></td><td></td>
            `;
            fixedBody.appendChild(spacer);

            // 250th player
            const last = top250[top250.length - 1];
            const lastRow = document.createElement("tr");
            lastRow.innerHTML = `
                <td>250</td>
                <td>${last.name}${clubMilestoneBadge(last)}</td>
                <td>${last.stars}</td>
                <td>${last.wins}</td>
                <td>${last.winpct}%</td>
            `;
            fixedBody.appendChild(lastRow);

            // NR row
            const userRow = document.createElement("tr");
            userRow.innerHTML = `
                <td>NR*</td>
                <td>${currentPlayerName}${clubMilestoneOwnBadge(playerData)}</td>
                <td>${playerData?.stars ?? "-"}</td>
                <td>${playerData?.wins ?? "-"}</td>
                <td>${playerData?.winpct ?? "-"}%</td>
            `;
            userRow.style.background = "rgba(255,255,255,0.1)";
            userRow.style.fontWeight = "bold";
            userRow.querySelectorAll("td").forEach(td => td.classList.add("current-player-cell"));
            fixedBody.appendChild(userRow);
            syncLbPinned(); // REDESIGN v108: pin the NR block under the box

            document.getElementById("nrNote").style.display = "inline";
            return;
        } else {
            document.getElementById("nrNote").style.display = "none";
        }

        // --- 6. User IS in top 250 → compute tie-aware rank ---
        let rank = 1;
        for (let i = 0; i < top250.length; i++) {
            if (i > 0) {
                const prev = top250[i - 1];
                const curr = top250[i];

                const tied =
                    prev.stars === curr.stars &&
                    prev.wins === curr.wins &&
                    prev.winpct === curr.winpct;

                if (!tied) rank = i + 1;
            }

            if (top250[i].id === currentUID) break;
        }

        const d = top250[idx];

        // --- 7. Render user row as extra entry ---
        if (rank >= 102) {
            const spacer = document.createElement("tr");
            spacer.innerHTML = `
                <td style="text-align:center;">⋮</td>
                <td></td><td></td><td></td><td></td>
            `;
            fixedBody.appendChild(spacer);
        }

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${
                rank === 1 ? "🥇" :
                rank === 2 ? "🥈" :
                rank === 3 ? "🥉" :
                rank
            }</td>
            <td>${d.name}${clubMilestoneOwnBadge(d)}</td>
            <td>${d.stars}</td>
            <td>${d.wins}</td>
            <td>${d.winpct}%</td>
        `;
        row.style.background = "rgba(255,255,255,0.1)";
        row.style.fontWeight = "bold";
        row.querySelectorAll("td").forEach(td => td.classList.add("current-player-cell"));

        fixedBody.appendChild(row);
        syncLbPinned(); // REDESIGN v108: pin the appended row under the box

    } catch (err) {
        console.error("Leaderboard error:", err);
        leaderboardBody.innerHTML = "<tr><td colspan='6'>Error loading leaderboard.</td></tr>";
    }
}



function showGame() {
  document.getElementById("loader").style.display = "none";
  document.getElementById("game").style.display = "block";
  // REDESIGN v66: a deferred Safety Net Saver offer (set in onGameLoad)
  // appears over the revealed game.
  if (netSaverPending) showNetSaverPopup();
  // v121: Milestone Club celebration — once per milestone, on
  // load of the new game after total played reaches it
  // (defers around other popups).
  maybeShowClubMilestonePopup();
  // REDESIGN v97: a restored mid-game already at 2+ guesses gets the
  // one-time install tip on load, so those players aren't skipped.
  // Finished games (gameovercl set for today, win or lose) excluded.
  if (localStorage.getItem("gameovercl" + days) != 1 && Number(localStorage.clguesscnt || 0) >= 2) {
    maybeShowInstallTip();
  }
}


function postStatsToWhatsApp() {

    if (localStorage.clgamecnt == 6) {
        var cluehdr = "X/5";
    } else {
        cluehdr = localStorage.clgamecnt + "/5";
    }

    switch (Number(localStorage.clgamecnt)) {
        case 0:
            var clueicon = "⚪ ⚪ ⚪ ⚪ ⚪"
            break;
        case 1:
            var clueicon = "⭐ ❌ ❌ ❌ ❌"
            break;
        case 2:
            var clueicon = "⭐ ⭐ ❌ ❌ ❌"
            break;
        case 3:
            var clueicon = "⭐ ⭐ ⭐ ❌ ❌"
            break;
        case 4:
            var clueicon = "⭐ ⭐ ⭐ ⭐ ❌"
            break;
        case 5:
            var clueicon = "⭐ ⭐ ⭐ ⭐ ⭐"
            break;
        case 6:
            var clueicon = "❌❌❌❌❌"
            break;
    }

    const stats = buildStats(
        days,
        cluehdr,
        clueicon,
        localStorage.totalclstreak,
        localStorage.totalclstars,
        tierlevel,
        tiericon
    );

    const url = "https://api.whatsapp.com/send?text=" + encodeURIComponent(stats);
    window.open(url, "_blank");
}

function buildStats(puzzleNumber, movesUsed, dots, streak, stars, tier, tiericon) {
    const tierLine = tier ? `${tiericon} Level: ${tier}` : "";
    return `🔗 CHN LNK # ${puzzleNumber} 🧩

${movesUsed} - ${dots}
🔥 Streak: ${streak} | ⭐ Stars: ${stars}
${tierLine}

https://thechnlnk.com`;
}


// REDESIGN v103 (Sankar): the landing message IS the old legend line.
// The legend row under the keyboard is removed (it was an eyesore, and
// compact mode already played without it), so the line moves into the
// feedback strip as the game's opening message, keeping the legend's
// exact format: the amber lock glyph, "Locked vowel" in the legend's
// grey, then the sentence in amber — WITH a trailing period (Sankar
// explicitly adds it; the legend had none). It replaces the old intro
// "Build the chain from Top to Bottom using active letters." at its
// one posting site (post-wheel, below). The classifier in
// updateAnswer maps it to fb-locked, so it loads with the yellow
// highlight pulse. Every other strip message stays plain text.
// v104 (Sankar, from live-testing v103): the yellow sentence is now
// his shorter "Vowels unlock once all consonants are found." (the
// classifier below matches it, so it still lands fb-locked), and the
// lock is a plain glyph — see the .legend-icon reset in chnlnk.css.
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
    // REDESIGN: tag the strip with a feedback-kind class so CSS owns its colours + pulse.
    // Three modes only (Sankar's rule): green = correct, red = wrong / life lost /
    // game over, yellow = everything else (win gold is the yellow family).
    // Texts per the final v52 rule: mockup wording for green/red cases and for the
    // agreed yellow messages; the game's own original wording for all other messages.
    const fbText = text.replace(/<[^>]*>/g, " ").toLowerCase();
    let fbKind = "fb-info";
    if (/club perk/.test(fbText)) fbKind = "fb-info"; // v122: forgiven mistake is yellow, not red "life lost"
    else if (/great going|you won/.test(fbText)) fbKind = "fb-win";
    else if (/isn't in the chain|out of lives|life lost|last life alert/.test(fbText)) fbKind = "fb-wrong";
    else if (/^correct/.test(fbText)) fbKind = "fb-correct";
    else if (/vowels are now unlocked|vowels stay locked|vowels unlock once all consonants are found/.test(fbText)) fbKind = "fb-locked";
    el.classList.remove("fb-correct", "fb-wrong", "fb-locked", "fb-win", "fb-info");
    el.classList.add(fbKind);
}

// REDESIGN v67: two one-time prompts inside the Summary modal. Both
// key off stats actually loading — OpenStats/OpenStatsGO call
// maybeShowStatsPrompts() last, so when the feedback popup takes
// the post-win slot, the prompt appears when the stats open
// afterwards. Each prompt carries a lifetime stamp set at
// show time, so it can never appear twice; the two are mutually
// exclusive by construction (played == 1 vs played == 5). Closing
// the Summary clears both strips and highlights (closeSummary calls
// hideStatsPrompts), so a later manual reopen never resurrects one.
function hideStatsPrompts() {
    var ap = document.getElementById("archivePrompt");
    var fp = document.getElementById("ffPrompt");
    if (ap) ap.classList.add("hidden");
    if (fp) fp.classList.add("hidden");
    var past = document.getElementById("Archivebutton");
    var invite = document.getElementById("Rafflebutton");
    if (past) past.classList.remove("prompt-highlight");
    if (invite) invite.classList.remove("prompt-highlight");
}

function maybeShowStatsPrompts() {
    hideStatsPrompts();
    var played = Number(localStorage.totalclplayed) || 0;
    if (played === 1 && !localStorage.clArchivePromptSeen) {
        // First completed game ever: point at the archive.
        localStorage.clArchivePromptSeen = 1;
        var ap = document.getElementById("archivePrompt");
        if (ap) ap.classList.remove("hidden");
        var past = document.getElementById("Archivebutton");
        if (past) past.classList.add("prompt-highlight");
    } else if (played === 5 && !localStorage.clFFPromptSeen) {
        // Fifth completed game exactly — new players only, so a
        // player already past 5 never sees it: point at Invite.
        localStorage.clFFPromptSeen = 1;
        var fp = document.getElementById("ffPrompt");
        if (fp) fp.classList.remove("hidden");
        var invite = document.getElementById("Rafflebutton");
        if (invite) invite.classList.add("prompt-highlight");
    }
}

//Open Stats at end of game
async function OpenStats() {
    document.getElementById("statsbutton").click();

    // Ensure player name exists BEFORE loading leaderboard
    await initPlayerName();

    // Now safe to load leaderboard
    // await loadLeaderboard();

    // Now show the leaderboard 
    document.getElementById("leaderboardCollapsible").style.display = "block";
	document.getElementById("ffCollapsible").style.display = "block";

    // REDESIGN v67: one-time in-stats prompts, keyed off stats loading
    maybeShowStatsPrompts();
}

async function OpenStatsGO() {

    // Ensure player name exists BEFORE loading leaderboard
    await initPlayerName();

    // Now safe to load leaderboard
    // await loadLeaderboard();

    // Now show the leaderboard 
    document.getElementById("leaderboardCollapsible").style.display = "block";
	document.getElementById("ffCollapsible").style.display = "block";

    // REDESIGN v67: one-time in-stats prompts, keyed off stats loading
    maybeShowStatsPrompts();
}


function OpenADDModal() {
    document.getElementById("addpop").click();
}

function OpenTIMEModal() {
    document.getElementById("timepop").click();
}

function OpenHINTModal() {
    document.getElementById("Rafflebutton").click();
}

//Open Rules the very first time
function OpenRules() {
    document.getElementById("rulesbutton").click();
}

//Confetti after game successfully completed 
function ConfettiStart() {
    document.getElementById("btnParty").click();
}

function removeblink() {
    if (!gameOver) {
        document.getElementById("lives").classList.remove("blink");
        //document.getElementById("answer").innerText = "";
    }
}

//Final Clue Text Attenion 
function FinalClue() {
    document.getElementById("answer").classList.remove("popanswer");
    document.getElementById("answer").offsetWidth;
    document.getElementById("answer").classList.add("popanswer");
}

//Button Text
function ResetButton() {
    let HTMLButton = document.getElementById("HTMLButton");
    HTMLButton.innerHTML = `
        <span class="invite-inner">
            SHARE<span class="blink-icon1">📲</span>
        </span>
    `;
}



//Display Footer after game
function displayFooter() {
    // document.getElementById("pzlhdr").style.display = "block";
    // document.getElementById("pzl").style.display = "block";
    document.getElementById("bbhdr").style.display = "block";
    document.getElementById("bb").style.display = "block";
    document.getElementById("HTMLButton").style.display = "block";
    document.getElementById("wabutton").style.display = "block";
    document.getElementById("Rafflebutton").style.display = "block";
    // document.getElementById("Archivebutton").style.display = "block";
    // document.getElementById("submission").style.display = "block";
    //document.getElementById("toggle-row").style.visibility = "visible";
    // document.getElementById("CoffeButton").style.display = "block";	
    // document.getElementById("FBButton").style.display = "block";	
    // document.getElementById("TwitterButton").style.display = "block";	
}

window.localStorage;
if (!localStorage.totalclplayed) {
    localStorage.setItem("totalclplayed", 0);
    localStorage.setItem("totalclwins", 0);
    localStorage.setItem("totalclstreak", 0);
    localStorage.setItem("totalclstars", 0);
    localStorage.setItem("gameclwon", 0);
    localStorage.setItem("starcl0count", 0);
    localStorage.setItem("starcl1count", 0);
    localStorage.setItem("starcl2count", 0);
    localStorage.setItem("starcl3count", 0);
    localStorage.setItem("starcl4count", 0);
    localStorage.setItem("starcl5count", 0);
    localStorage.setItem("starclxcount", 0);
    // localStorage.setItem("clshowalert", 0);
}

// if (!localStorage.clshowalert) {
    // localStorage.setItem("clshowalert", 0);
// }

if (!localStorage.clhardmode) {
    localStorage.setItem("clhardmode", 0);
}

// if (localStorage.getItem('gameovercl30') == 0 && (!localStorage.cl30reset)) {
	// localStorage.removeItem('gameovercl30');
	// localStorage.cl30reset = 1;
// }
	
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
const days = toLocalDayNumber(today) - toLocalDayNumber(start);

// if ((localStorage.getItem('gameovercl39') == 1) && (!localStorage.cl39reset) && (localStorage.clgamecnt == 6) && (days == 39)) {
	// localStorage.removeItem('gameovercl39');
	// localStorage.cl39reset = 1;
	// localStorage.monthclplayed = Number(localStorage.monthclplayed) - 1;
	// localStorage.starclxcount = Number(localStorage.starclxcount) - 1;
	// localStorage.totalclplayed = Number(localStorage.totalclplayed) - 1;
	// localStorage.totalclstreak = Number(localStorage.starcl0count) + Number(localStorage.starcl1count) + Number(localStorage.starcl2count) + Number(localStorage.starcl3count) + Number(localStorage.starcl4count) + Number(localStorage.starcl5count) ;
// }
if (localStorage.getItem('gameovercl' + days) != 0 && localStorage.getItem('gameovercl' + days) != 1) {
    localStorage['gameovercl' + days] = 0;
    localStorage['gamestatcl' + days] = 0;
    localStorage.setItem("cllives", "♥♥♥♥♥");
    localStorage.setItem("clcorrect", " ");
    localStorage.setItem("vowelcount", 0);
    localStorage.setItem("consocount", 0);
    localStorage.setItem("vowelactive", 0);
    localStorage.setItem("cllivescnt", 0);
    localStorage.setItem("clstarscnt", 0);
    localStorage.setItem("clguesscnt", 0);
    localStorage.setItem("clgamestarted", 0);
    localStorage.setItem("clwordone", "");
    localStorage.setItem("clwordtwo", "");
    localStorage.setItem("clwordthree", "");
    localStorage.setItem("clwordfour", "");
    localStorage.setItem("clwordfive", "");
    localStorage.setItem("clwordsix", "");
    localStorage.setItem("clwordlast", "");
    localStorage.setItem("cldisabledkey", JSON.stringify(""));
    localStorage.setItem("clgamecnt", 0);
    if (localStorage.clhardmode == 1) {
        localStorage.setItem("momentumStart", Date.now());
        localStorage.setItem("momentumRemaining", 60);
    }
	localStorage.setItem("cldynamiteUsedThisRound", "false");
	localStorage.setItem("slotmachine", 0);
    // location.reload();
}

/* for (var d = 1; d < Number(days) ; d++){
	localStorage.removeItem('gameovercl' + d);
} */

var tierlevel = ""
var tiericon = ""

function SetTier() {
    if (localStorage.totalclstreak >= 10 && localStorage.totalclstreak <= 24) {
        tierlevel = "Bronze (Streak 10 - 24)";
        tiericon = "🥉";
    } else if (localStorage.totalclstreak >= 25 && localStorage.totalclstreak <= 49) {
        tierlevel = "Silver (Streak 25 - 49)";
        tiericon = "🥈";
    } else if (localStorage.totalclstreak >= 50 && localStorage.totalclstreak <= 99) {
        tierlevel = "Gold (Streak 50 - 99)";
        tiericon = "🥇";
    } else if (localStorage.totalclstreak >= 100) {
        tierlevel = "Ultimate (Streak 100+)";
        tiericon = "💎";
    } else {
        tierlevel = "";
        tiericon = "";
    }
}


function getUnrevealedConsonants() {
    const tiles = document.querySelectorAll(".tile, .tilesmall, .voweltile, .voweltilesmall");
    const result = [];

    tiles.forEach(tile => {
        // Skip tiles with any of these classes
        if (
            tile.classList.contains("correct") ||
            tile.classList.contains("starting") ||
            tile.classList.contains("voweltilesmall") ||
            tile.classList.contains("voweltile")
        ) {
            return;
        }

        // Extract row and column from ID like "2-3"
        const [row, col] = tile.id.split("-").map(Number);

        // Determine the letter from the correct word array
        let letter = "";
        if (row === 1) letter = wordone[col];
        if (row === 2) letter = wordtwo[col];
        if (row === 3) letter = wordthree[col];
        if (row === 4) letter = wordfour[col];
        if (row === 5) letter = wordfive[col];
        if (row === 6) letter = wordsix[col];
        if (row === 7) letter = wordlast[col];

        // Avoid duplicates
        if (!result.includes(letter)) {
            result.push(letter);
        }
    });

    return result;
}

function markTileWithQuestion(letter) {
    // Select all tile types
    const tiles = document.querySelectorAll(".tile, .tilesmall, .voweltile, .voweltilesmall");

    // Collect only eligible tiles for this letter
    const eligible = [];

    tiles.forEach(tile => {
        const [row, col] = tile.id.split("-").map(Number);

        // Determine the letter from the correct word array
        let tileLetter = "";
        if (row === 1) tileLetter = wordone[col];
        if (row === 2) tileLetter = wordtwo[col];
        if (row === 3) tileLetter = wordthree[col];
        if (row === 4) tileLetter = wordfour[col];
        if (row === 5) tileLetter = wordfive[col];
        if (row === 6) tileLetter = wordsix[col];
        if (row === 7) tileLetter = wordlast[col];

        // Skip tiles that don't match the letter
        if (tileLetter !== letter) return;

        // Skip tiles with forbidden classes
        if (
            tile.classList.contains("correct") ||
            tile.classList.contains("starting")
        ) {
            return;
        }

        eligible.push(tile);
    });

    // No eligible tiles? Exit safely
    if (eligible.length === 0) return;

    // Pick ONE tile at random
    const chosenTile = eligible[Math.floor(Math.random() * eligible.length)];

    // Mark it visually
    chosenTile.classList.add("mystery", "flash2");
    chosenTile.innerText = "❓";

    // if (!chosenTile.querySelector(".mystery-icon")) {
    // const icon = document.createElement("div");
    // icon.classList.add("mystery-icon");
    // icon.innerText = "❓";
    // chosenTile.appendChild(icon);
    // }
}

function removeQuestionFromTile(letter) {
    const tiles = document.querySelectorAll(".mystery");

    tiles.forEach(tile => {
        const [row, col] = tile.id.split("-").map(Number);

        let tileLetter = "";
        if (row === 1) tileLetter = wordone[col];
        if (row === 2) tileLetter = wordtwo[col];
        if (row === 3) tileLetter = wordthree[col];
        if (row === 4) tileLetter = wordfour[col];
        if (row === 5) tileLetter = wordfive[col];
        if (row === 6) tileLetter = wordsix[col];
        if (row === 7) tileLetter = wordlast[col];

        if (tileLetter === letter) {
            tile.classList.remove("mystery", "flash2");
            tile.innerText = "";
            // const icon = tile.querySelector(".mystery-icon");
            // if (icon) icon.remove();
        }
    });
}

function disableKeys(keys) {
    keys.forEach(k => document.getElementById("Key" + k).classList.add("disabled"));
}

function showTimedBonus() {
    const bonus = document.createElement("div");
    bonus.id = "timed-bonus";

    bonus.innerHTML = `
        <div class="burst"></div>
        <div class="bonus-text">⏱️ TIMED MODE BONUS ⭐ +1</div>
    `;

    document.body.appendChild(bonus);

    // Remove after animation completes
    setTimeout(() => bonus.remove(), 3200);
}

function showStreakPopup(message) {
    const el = document.getElementById("streakPopupText");

    if (el.innerText.trim() !== "") {
        el.innerText += "\n" + message;
    } else {
        el.innerText = message;
    }

    document.getElementById("streakPopup").classList.remove("hidden");

}

function closeStreakPopup() {
    document.getElementById("streakPopup").classList.add("hidden");
}


function openLifeTradeModal() {
    isPaused = true;; // pause timer
    const modal = document.createElement("div");
    modal.id = "life-trade-modal";
    modal.innerHTML = `
        <div class="life-trade-box">
            <div class="life-trade-title">TRADE OFFER</div>
            <div class="life-trade-msg">Trade 2 Stars for an Extra Life?</div>
            <div class="life-trade-buttons">
                <button id="trade-yes">YES</button>
                <button id="trade-no">NO</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("trade-yes").onclick = () => {
        modal.remove();
        applyLifeTrade();
        isPaused = false; // resume timer
    };

    document.getElementById("trade-no").onclick = () => {
        modal.remove();
        isPaused = false; // resume timer
    };
}


function applyLifeTrade() {
    // Deduct stars
    localStorage.totalclstars = Number(localStorage.totalclstars) - 2;
    localStorage.monthclstars = Number(localStorage.monthclstars) - 2;

    // Restore 1 life
    localStorage.cllivescnt = Number(localStorage.cllivescnt) - 1;

    // Update life display
    const livesLeft = 5 - Number(localStorage.cllivescnt);
    localStorage.cllives = "♥".repeat(livesLeft);
    localStorage.cllives = (localStorage.cllives || "").replace(/⚪/g, "♥").replace(/⭐/g, "★"); // REDESIGN FIX: migrate legacy lives glyphs saved by the old game (⚪/⭐) to the new ♥/★ so hearts/stars render for returning players
    document.getElementById("lives").innerText = localStorage.cllives;
    var _lv = document.getElementById("lives"); var _ln = ((_lv.innerText.match(/♥/g) || []).length) + ((_lv.innerText.match(/★/g) || []).length); if (Number(localStorage.cllivescnt) == 5 && _lv.innerText.indexOf("★") < 0) { _ln = 0; } _lv.dataset.left = _ln; var _lc = document.getElementById("lives-count"); if (_lc) { var _st = _lv.innerText.indexOf("★") >= 0; _lc.innerHTML = _ln + "<small>" + (_st ? " ★" : " / 5") + "</small>"; _lc.classList.toggle("low", !_st && _ln <= 1); } // REDESIGN v51 (presentation only): mockup lives-count text + remaining count for CSS lost-heart slots
    if ((localStorage.cllives || "").includes("★")) { document.getElementById("lives-label").textContent = "STARS"; } // REDESIGN P2 (approved by Sankar): label syncs when a stored stars state renders
    document.getElementById("answer").innerText = "";
    // Animation
    showLifeRestored();
}


function showLifeRestored() {
    const pop = document.createElement("div");
    pop.id = "life-restored";
    pop.innerText = "+1 LIFE ⚪";
    document.body.appendChild(pop);

    setTimeout(() => pop.remove(), 2000);
}

function showDynamiteAdded() {
    const pop = document.createElement("div");
    pop.id = "life-restored";

    if (localStorage.clhardmode == 1) {
        pop.innerText = "+2 DYNAMITES 💣";
    } else {
        pop.innerText = "+1 DYNAMITE 💣";
    }

    document.body.appendChild(pop);

    // ⭐ Animate the dynamite button
    // animateDynamiteButton();

    // ⭐ If tutorial not shown, show it now
    if (!localStorage.getItem("cldynamiteTutorialShown")) {
        setTimeout(() => {
            showStreakPopup(
                "💣 DYNAMITE ELIMINATES 3 INVALID LETTERS FROM THE KEYBOARD ⌨️"
            );
            localStorage.setItem("cldynamiteTutorialShown", "true");
        }, 2600); // small delay so animation feels smooth
    }

    setTimeout(() => pop.remove(), 2000);
}

function showMysteryAdded() {
    const pop = document.createElement("div");
    pop.id = "life-restored";
    // REDESIGN v86: the ❓ rides on a white tile-like square (.mq-tile in
    // chnlnk.css), matching the board's mystery tile. Presentation only —
    // the toast, its 2s life and the identify flow are unchanged.
    pop.innerHTML = "IDENTIFY MYSTERY LETTER <span class=\"mq-tile\">❓</span>";
    document.body.appendChild(pop);

    setTimeout(() => pop.remove(), 2000);
}

function showSafetyNetPopup() {
    const pop = document.createElement("div");
    pop.id = "life-restored"; // reuse same styling
    // v122 amendment (Sankar): the dash is replaced by the actual
    // active Safety Net icon — gold shield (#F5B83D) with dark
    // tick (#121214), same shield SVG as the lives-row badge in
    // its active state.
    pop.innerHTML = "SAFETY NET ACTIVE "
        + `<span class="safety-net-toast-icon"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true">`
        + `<path d="M12 2.8 4.5 5.4v5.4c0 4.8 3.2 8.4 7.5 10.4 4.3-2 7.5-5.6 7.5-10.4V5.4Z" fill="#F5B83D"/>`
        + `<path d="M8.8 11.6 11 13.8l4.2-4.6" stroke="#121214" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
        + `</svg></span>`
        + " NO LIFE LOST!";
    document.body.appendChild(pop);

    setTimeout(() => pop.remove(), 2000);
}

// v122 amendment (Sankar, 2026-12-17): the club perk save gets
// the Safety Net treatment — the black centre toast that shows
// and disappears — carrying the actual milestone badge large
// (72px, tier number + border) with WHITE angel wings (his
// pick over gold). One wing in a 132x92 box, base at
// lower-left sweeping up-right, mirrored for the left side;
// layered feather leaves: primaries, secondaries, coverts.
function clubWingSVG(side) {
    const bx = 10, by = 66; // feather root
    function feather(tx, ty, w, bow) {
        const mx = (bx + tx) / 2, my = (by + ty) / 2;
        const dx = tx - bx, dy = ty - by, len = Math.hypot(dx, dy);
        const px = -dy / len, py = dx / len;
        const c1x = mx + px * w + bow, c1y = my + py * w;
        const c2x = mx - px * w * 0.55 + bow, c2y = my - py * w * 0.55;
        return `M${bx},${by} Q${c1x.toFixed(1)},${c1y.toFixed(1)} ${tx},${ty} Q${c2x.toFixed(1)},${c2y.toFixed(1)} ${bx},${by} Z`;
    }
    const primaries = [
        [130, 6, 11], [126, 24, 11], [116, 42, 10.5], [102, 58, 10], [84, 70, 9.5], [64, 78, 9]
    ];
    const secondaries = [
        [104, 18, 10], [98, 36, 10], [86, 52, 9.5], [70, 64, 9]
    ];
    const coverts = [
        [76, 26, 9], [66, 42, 8.5], [54, 56, 8]
    ];
    const gid = "clubWing" + (++clubSealSeq) + side;
    const stroke = "rgba(120,132,155,0.55)";
    let paths = "";
    for (const [tx, ty, w] of primaries)
        paths += `<path d="${feather(tx, ty, w, 6)}" fill="url(#${gid})" stroke="${stroke}" stroke-width="1.4"/>`;
    for (const [tx, ty, w] of secondaries)
        paths += `<path d="${feather(tx, ty, w, 4)}" fill="url(#${gid})" stroke="${stroke}" stroke-width="1.3" opacity="0.96"/>`;
    for (const [tx, ty, w] of coverts)
        paths += `<path d="${feather(tx, ty, w, 2)}" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.2"/>`;
    const flip = side === "L" ? ' transform="translate(132,0) scale(-1,1)"' : "";
    return `<svg viewBox="0 0 132 92" width="104" height="73" aria-hidden="true">`
        + `<defs><linearGradient id="${gid}" x1="0" y1="1" x2="1" y2="0">`
        + `<stop offset="0" stop-color="#C9D1DF"/><stop offset="0.55" stop-color="#EDF0F6"/><stop offset="1" stop-color="#FFFFFF"/>`
        + `</linearGradient></defs><g${flip}>${paths}</g></svg>`;
}

function showClubPerkPopup(tier, remaining) {
    const show = () => {
        // Latest toast wins: never stack two #life-restored toasts.
        document.querySelectorAll("#life-restored").forEach(el => el.remove());
        const pop = document.createElement("div");
        pop.id = "life-restored"; // reuse same styling
        pop.className = "club-perk-toast";
        pop.innerHTML = `<div class="club-perk-emblem">`
            + `<span class="club-perk-wing club-perk-wing-l">${clubWingSVG("L")}</span>`
            + `<span class="club-perk-badge">${clubSealHTML(72, tier)}</span>`
            + `<span class="club-perk-wing club-perk-wing-r">${clubWingSVG("R")}</span>`
            + `</div>`
            + `<div class="club-perk-text">${tier.n} CLUB PERK — NO LIFE LOST! (${remaining} LEFT THIS MONTH)</div>`;
        document.body.appendChild(pop);

        setTimeout(() => pop.remove(), 2000);
    };
    // Guess 6 arms the Mystery Letter in this same processInput
    // call, and its toast would land on top of this one: defer
    // the perk toast until the Mystery toast has had its 2s.
    if (Number(localStorage.clguesscnt) === 6) setTimeout(show, 2100);
    else show();
}

// REDESIGN v80: Safety Net shield state colours -- the single swap points
// for the badge icon tone. The bulb holds the shield SVG (index.html)
// whose body fills with currentColor; updateHintProgress drives its
// colour from these two values. (The #hint-bulb element in index.html
// carries a mirrored inline default of the building tone for first
// paint.) The ring colours live in the two conic-gradient values
// inside updateHintProgress (white arc over a black #000 track).
// v81 (final): the building shield matches the approved mockup's
// RENDERED grey #9A9AA3, with a near-white tick. That grey is
// unreachable under the bulb's standing CSS dimming (opacity 0.4
// while not ready): even a pure-white shield renders at ~#7F7F82
// through it, and the v80 mid-grey #6E6E77 rendered almost black
// (~#2E2E33) on the user's phone. So paintShield exempts the shield
// from the dimming (inline opacity 1 in every state; the stylesheet
// is untouched) and paints the target grey directly. The tick is
// state-driven too: near-white while building, the long-standing
// dark #121214 on the active gold. (A disabled-yellow building tone
// was tried first in v81 and dropped at Sankar's direction.)
const SHIELD_COLOUR_ACTIVE = "#F5B83D";
const SHIELD_COLOUR_BUILDING = "#9A9AA3";
const SHIELD_TICK_ACTIVE = "#121214";
const SHIELD_TICK_BUILDING = "#F5F5F7";

function paintShield(bulb, bodyColour, tickColour) {
    bulb.style.color = bodyColour;
    bulb.style.opacity = "1";
    const tick = bulb.querySelector(".shield-tick");
    if (tick) tick.style.stroke = tickColour;
}

function updateHintProgress(consecutiveDays, hintAvailable) {
    const circle = document.getElementById("hint-circle");
    const bulb = document.getElementById("hint-bulb");

    // If hint is already earned, freeze at 100%
    if (hintAvailable) {
        circle.style.background = `conic-gradient(white 360deg, #000 360deg)`; 
        bulb.classList.add("ready");
        paintShield(bulb, SHIELD_COLOUR_ACTIVE, SHIELD_TICK_ACTIVE);
        return;
    }

    // Otherwise show progress toward earning it
    const percent = Math.min(consecutiveDays, 4) * 25;
    const degrees = (percent / 100) * 360;

    circle.style.background = `conic-gradient(
        white ${degrees}deg,   /* CHANGED from yellow → white */
        #000 ${degrees}deg
    )`;

    if (percent === 100) {
        bulb.classList.add("ready");
        paintShield(bulb, SHIELD_COLOUR_ACTIVE, SHIELD_TICK_ACTIVE);
    } else {
        bulb.classList.remove("ready");
        paintShield(bulb, SHIELD_COLOUR_BUILDING, SHIELD_TICK_BUILDING);
    }
}

document.getElementById("hint-bulb").addEventListener("click", () => {
    if (!gameOver) {
        // NORMAL BEHAVIOR DURING GAMEPLAY
        const { hintAvailable } = getHintState();

        if (!hintAvailable) {
            updateAnswer("Safety Net Inactive — play 4 consecutive days to activate!");
        } else {
            updateAnswer("Safety Net Active — one incorrect entry won’t cost a life!");
        }
        return;
    }

    // GAME OVER → OPEN MODAL + EXPAND SAFETY NET
    OpenRules();

    // Expand MASTER collapsible ("📘 Additional Rules") using a real click
    const master = document.querySelector(".collapsible.master");
    if (master && !master.classList.contains("active")) {
        master.click();
    }

    // Expand SAFETY NET collapsible using a real click
    const safetyButton = Array.from(document.querySelectorAll(".collapsible"))
        .find(btn => btn.textContent.includes("Safety Net"));

    if (safetyButton && !safetyButton.classList.contains("active")) {
        safetyButton.click();
    }

    // Smooth scroll into view
    setTimeout(() => {
        safetyButton.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 200);
});



function showPerfectSolve() {
    const box = document.createElement("div");
    box.id = "perfect-solve";
    if (localStorage.clhardmode == 1) {
        box.innerHTML = `
			<div class="perfect-burst"></div>
			<div class="perfect-text">👌 PERFECT SOLVE +3 💣</div>
		`;
    } else {
        box.innerHTML = `
			<div class="perfect-burst"></div>
			<div class="perfect-text">👌 PERFECT SOLVE +2 💣</div>
		`;
    }

    document.body.appendChild(box);

    setTimeout(() => box.remove(), 3000);
}



function updateDynamiteUI() {
    const dyn = Number(localStorage.cldynamite || 0);
    document.getElementById("dynamite-btn").innerText = "x" + dyn;
}
updateDynamiteUI();


document.getElementById("dynamite-btn").onclick = () => {
    if (!gameOver) {
        let dyn = Number(localStorage.cldynamite || 0);

        if (dyn <= 0) {
            shakeDynamiteButton(); // posts the empty-bank message (see shakeDynamiteButton)
            return;
        }

        useDynamite();
    }
};

// Shuffle helper
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function useDynamite() {
    if (gameOver) return;
	// if (localStorage.clMysteryActive === "true") {
        // const MysteryLetter = localStorage.clMysteryLetter;
        // removeQuestionFromTile(MysteryLetter);
        // localStorage.clMysteryActive = "false";
    // }
    let dyn = Number(localStorage.cldynamite || 0);

    const forbiddenLetters = new Set(
        (wordtwo + wordthree + wordfour + wordfive + wordsix).split("")
    );

    const keys = [...document.querySelectorAll(".key-tile")];

    const eligibleKeys = keys.filter(k => {
        if (k.classList.contains("disabled")) return false;

        const letter = k.id.replace("Key", "");
        if (forbiddenLetters.has(letter)) return false;

        return true;
    });

    if (eligibleKeys.length < 3) {
        showMessage("NOT ENOUGH KEYS TO BE ELIMINATED!");
        shakeDynamiteButton();
        return;
    }

    // ⭐ Consume 1 dynamite
    localStorage.cldynamite = dyn - 1;
    updateDynamiteUI();

    shuffle(eligibleKeys);

    const toRemove = eligibleKeys.slice(0, 3);

    let disabledkeyarr = JSON.parse(localStorage.getItem("cldisabledkey")) || [];
    const removedLetters = [];

    toRemove.forEach(k => {
        k.classList.add("disabled");

        const letter = k.id.replace("Key", "");
        removedLetters.push(letter);

        disabledkeyarr.push(letter);
    });

    localStorage.setItem("cldisabledkey", JSON.stringify(disabledkeyarr));
    localStorage.setItem("cldynamiteUsedThisRound", "true");

    showDynamiteBlast();

    // ⭐ First-time tutorial AFTER action, showing removed letters
    if (!localStorage.getItem("cldynamiteTutorialShown")) {
        localStorage.setItem("cldynamiteTutorialShown", "true");

        showStreakPopup(
			"💣 DYNAMITE ELIMINATES 3 INVALID LETTERS FROM THE KEYBOARD ⌨️" +
            "\nDYNAMITE ELIMINATED: " + removedLetters.join(", ") 
        );
        return;
    }

    // Normal message for future uses
    showMessage("DYNAMITE ELIMINATED: " + removedLetters.join(", "));
}



function showMessage(msg) {
    // document.getElementById("answer").innerText = msg;
    updateAnswer(msg);
}

function showDynamiteBlast() {
    const blast = document.createElement("div");
    blast.id = "dynamite-blast";
    blast.innerText = "💥";
    document.body.appendChild(blast);
    setTimeout(() => blast.remove(), 1200);
}

function shakeDynamiteButton() {
    const btn = document.getElementById("dynamite-btn");
    if ((!localStorage.cldynamite) || (Number(localStorage.cldynamite) === 0)) {
        showMessage("No Dynamites available. See Help for more."); // REDESIGN v98: Sankar's wording (was "NO DYNAMITES AVAILABLE. CHECK ? TO LEARN MORE.")
    }
    btn.classList.add("shake");
    setTimeout(() => btn.classList.remove("shake"), 400);
}


/* REDESIGN v54: the #hardmodetoggle checkbox no longer exists. Timed Mode is armed/disarmed
   from the nav Timer button (see the v54 block below: openTimedPopup and the timed-yes handler),
   which writes the same localStorage.clhardmode state and reloads, exactly as this handler did. */

//Clipboard Code
async function myFunction() {
    const gameCount = Number(localStorage.clgamecnt);

    const cluehdr = (gameCount === 6) ? "X/5" : `${gameCount}/5`;

    let clueicon = "";
    switch (gameCount) {
        case 0: clueicon = "⚪ ⚪ ⚪ ⚪ ⚪"; break;
        case 1: clueicon = "⭐ ❌ ❌ ❌ ❌"; break;
        case 2: clueicon = "⭐ ⭐ ❌ ❌ ❌"; break;
        case 3: clueicon = "⭐ ⭐ ⭐ ❌ ❌"; break;
        case 4: clueicon = "⭐ ⭐ ⭐ ⭐ ❌"; break;
        case 5: clueicon = "⭐ ⭐ ⭐ ⭐ ⭐"; break;
        case 6: clueicon = "❌❌❌❌❌"; break;
    }

    let copyText =
`🔗 CHN LNK #${days} 🧩

${cluehdr} - ${clueicon}
🔥 Streak: ${localStorage.totalclstreak} | ⭐ Stars: ${localStorage.totalclstars}
`;

    if (tierlevel !== "") {
        copyText += `${tiericon} Level: ${tierlevel}\n`;
    }

    copyText += `\nhttps://thechnlnk.com`;

    // ⭐ MOBILE: Native share sheet
    if (navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)) {
        try {
            await navigator.share({
                title: "CHN LNK",
                text: copyText   // everything goes here
            });
            return;

        } catch (err) {
            console.log("Native share cancelled, falling back to clipboard.");
        }
    }

    // ⭐ DESKTOP: Copy to clipboard only
    navigator.clipboard.writeText(copyText);

    const HTMLButton = document.getElementById("HTMLButton");
    // HTMLButton.innerText = "COPIED✅";
    HTMLButton.innerHTML = `
        <span class="invite-inner">
            COPIED<span class="blink-icon1">✅</span>
        </span>
    `;	
    setTimeout(ResetButton, 1000);
}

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
if (days%masterwordlist.length > 0){
	var offset = Math.floor(days/masterwordlist.length);
}
else{
	var offset = (days/masterwordlist.length) - 1;
}
if (days > masterwordlist.length){
	var index  = days - 1 - (offset * masterwordlist.length);
}
else {
	var index = days - 1;
}
// var index = days - 1;
var wordone = masterwordlist[index][0].toUpperCase();
var wordtwo = masterwordlist[index][1].toUpperCase();
var wordthree = masterwordlist[index][2].toUpperCase();
var wordfour = masterwordlist[index][3].toUpperCase();
var wordfive = masterwordlist[index][4].toUpperCase();
var wordsix = masterwordlist[index][5].toUpperCase();
var wordlast = masterwordlist[index][6].toUpperCase();

var word = (wordone + wordtwo + wordthree + wordfour + wordfive + wordsix + wordlast).toUpperCase();
var solveword = (wordtwo + wordthree + wordfour + wordfive + wordsix).toUpperCase();
if (localStorage.vowelcount == 0) {
    for (let i = 0; i < solveword.length; i++) {
        if (solveword[i] == "A" || solveword[i] == "E" || solveword[i] == "I" || solveword[i] == "O" || solveword[i] == "U") {
            localStorage.vowelcount = Number(localStorage.vowelcount) + 1;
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
if (localStorage.vowelactive != 1) {
    document.getElementById("answer").style.color = "lightgray";
    // document.getElementById("answer").innerText = "VOWELS ARE DISABLED TILL ALL OTHER LETTERS ARE FOUND.";
	// REDESIGN v52: the opening message is no longer posted here at load —
	// it is posted when the slot-machine intro settles (see the wheel
	// trigger in initialize()), so its pulse is not spent behind the wheel.
}
const openModalButtons = document.querySelectorAll('[data-modal-target]')
const closeModalButtons = document.querySelectorAll('[data-close-button]')
const overlay = document.getElementById('overlay')
openModalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = document.querySelector(button.dataset.modalTarget)
        openModal(modal)
        pauseMomentumTimer();
        modalhide();
    })
})



overlay.addEventListener('click', () => {
    const modals = document.querySelectorAll('.modal.active')
    modals.forEach(modal => {
        closeModal(modal)
        resumeMomentumTimer();
        modalshow();
    })
})

closeModalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal')
        closeModal(modal)
        resumeMomentumTimer();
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


const openHintmodalButtons = document.querySelectorAll('[data-hintmodal-target]')
const closeHintmodalButtons = document.querySelectorAll('[data-close2-button]')
const overlay2 = document.getElementById('overlay2')


openHintmodalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const hintmodal = document.querySelector(button.dataset.hintmodalTarget)
        openHintmodal(hintmodal)
        closeSummary(summary)
        modalhide();
    })
})

overlay2.addEventListener('click', () => {
    const hintmodals = document.querySelectorAll('.hintmodal.active')
    hintmodals.forEach(hintmodal => {
        closeHintmodal(hintmodal)
        modalshow();
    })
})

closeHintmodalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const hintmodal = button.closest('.hintmodal')
        closeHintmodal(hintmodal)
        modalshow();
    })
})

function openHintmodal(hintmodal) {
    if (hintmodal == null) return
    hintmodal.classList.add('active')
    overlay2.classList.add('active')
}

function closeHintmodal(hintmodal) {
    if (hintmodal == null) return
    hintmodal.classList.remove('active')
    overlay2.classList.remove('active')
}

const openSummaryButtons = document.querySelectorAll('[data-summary-target]')
const closeSummaryButtons = document.querySelectorAll('[data-close1-button]')
const overlay1 = document.getElementById('overlay1')


openSummaryButtons.forEach(button => {
    button.addEventListener('click', () => {
        const summary = document.querySelector(button.dataset.summaryTarget)
        // document.getElementById("submission").classList.add("flash2");
        // const elems = document.getElementsByClassName("toggle-label");
        // for (let el of elems) {
        // el.classList.add("flash2");
        // }
        openSummary(summary)
        pauseMomentumTimer();
        modalhide();
    })
})

overlay1.addEventListener('click', () => {
    const summarys = document.querySelectorAll('.summary.active')
    summarys.forEach(summary => {
        closeSummary(summary)
        resumeMomentumTimer();
        modalshow();
    })
})

closeSummaryButtons.forEach(button => {
    button.addEventListener('click', () => {
        const summary = button.closest('.summary')
        closeSummary(summary)
        resumeMomentumTimer();
        modalshow();
    })
})

function openSummary(summary) {
    if (summary == null) return
    UpdateChart();
    summary.classList.add('active')
    overlay1.classList.add('active')
}

function closeSummary(summary) {
    if (summary == null) return
    summary.classList.remove('active')
    overlay1.classList.remove('active')
    hideStatsPrompts(); // REDESIGN v67: a shown one-time prompt never survives a close
}

const openaddmodalButtons = document.querySelectorAll('[data-addmodal-target]')
const closeaddmodalButtons = document.querySelectorAll('[data-close3-button]')
const overlay3 = document.getElementById('overlay3')


openaddmodalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const addmodal = document.querySelector(button.dataset.addmodalTarget)
        openaddmodal(addmodal)
        pauseMomentumTimer();
        modalhide();
    })
})

// overlay3.addEventListener('click', () => {
// const addmodals = document.querySelectorAll('.addmodal.active')
// addmodals.forEach(addmodal => {
// closeaddmodal(addmodal)
// modalshow();
// })
// })

closeaddmodalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const addmodal = button.closest('.addmodal')
        closeaddmodal(addmodal)
        resumeMomentumTimer();
        modalshow();
    })
})

function openaddmodal(addmodal) {
    if (addmodal == null) return
    addmodal.classList.add('active')
    overlay3.classList.add('active')
}

function closeaddmodal(addmodal) {
    if (addmodal == null) return
    addmodal.classList.remove('active')
    overlay3.classList.remove('active')
}

const opentimemodalButtons = document.querySelectorAll('[data-timemodal-target]')
const closetimemodalButtons = document.querySelectorAll('[data-close3-button]')
const overlay5 = document.getElementById('overlay5')


opentimemodalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const timemodal = document.querySelector(button.dataset.timemodalTarget)
        opentimemodal(timemodal)
        pauseMomentumTimer();
        modalhide();
    })
})

// overlay5.addEventListener('click', () => {
// const timemodals = document.querySelectorAll('.timemodal.active')
// timemodals.forEach(timemodal => {
// closetimemodal(timemodal)
// modalshow();
// })
// })

closetimemodalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const timemodal = button.closest('.timemodal')
        closetimemodal(timemodal)
        resumeMomentumTimer();
        modalshow();
    })
})

function opentimemodal(timemodal) {
    if (timemodal == null) return
    timemodal.classList.add('active')
    overlay5.classList.add('active')
}

function closetimemodal(timemodal) {
    if (timemodal == null) return
    timemodal.classList.remove('active')
    overlay5.classList.remove('active')
}

const openpastmodalButtons = document.querySelectorAll('[data-pastmodal-target]')
const closepastmodalButtons = document.querySelectorAll('[data-close4-button]')
const overlay4 = document.getElementById('overlay4')


openpastmodalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const pastmodal = document.querySelector(button.dataset.pastmodalTarget)
        openpastmodal(pastmodal)
        closeSummary(summary)
        modalhide();
    })
})

overlay4.addEventListener('click', () => {
    const pastmodals = document.querySelectorAll('.pastmodal.active')
    pastmodals.forEach(pastmodal => {
        closepastmodal(pastmodal)
        modalshow();
    })
})

closepastmodalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const pastmodal = button.closest('.pastmodal')
        closepastmodal(pastmodal)
        modalshow();
    })
})

function openpastmodal(pastmodal) {
    if (pastmodal == null) return
    pastmodal.classList.add('active')
    overlay4.classList.add('active')
}

function closepastmodal(pastmodal) {
    if (pastmodal == null) return
    pastmodal.classList.remove('active')
    overlay4.classList.remove('active')
}


function normalize(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function playArchive() {
    const board = document.getElementById("archiveboard");
    board.innerHTML = "";

    const today = new Date();
    const todayNorm = normalize(today);

    const archiveEnd = days - 1; // yesterday's day number
    let currentDayNumber = archiveEnd;

    // Start at yesterday (real date, no normalization here)
    let cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);

    const monthNodes = [];

    while (currentDayNumber >= 1) {
        const year = cursor.getFullYear();
        const month = cursor.getMonth();

        const monthDiv = document.createElement("div");
        monthDiv.classList.add("month");

        const title = document.createElement("div");
        title.classList.add("month-title");
        title.innerText = cursor.toLocaleString("default", { month: "long" }) + " " + year;
        monthDiv.appendChild(title);

        const grid = document.createElement("div");
        grid.classList.add("calendar-grid");

        const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        dayNames.forEach(d => {
            const dn = document.createElement("div");
            dn.classList.add("day-name");
            dn.innerText = d;
            grid.appendChild(dn);
        });

        const firstOfMonth = new Date(year, month, 1);
        const startOffset = firstOfMonth.getDay();

        for (let i = 0; i < startOffset; i++) {
            const filler = document.createElement("div");
            filler.classList.add("day");
            filler.innerHTML = "";
            grid.appendChild(filler);
        }

        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const validDates = [];
        for (let d = 1; d <= daysInMonth; d++) {
            const cellDate = new Date(year, month, d);
            const cellNorm = normalize(cellDate);
            if (cellNorm < todayNorm) validDates.push(d);
        }

        const mapping = {};
        for (let i = validDates.length - 1; i >= 0; i--) {
            if (currentDayNumber < 1) break;
            mapping[validDates[i]] = currentDayNumber--;
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const cellDate = new Date(year, month, d);
            const cellNorm = normalize(cellDate);

            if (cellNorm >= todayNorm) {
                const empty = document.createElement("div");
                empty.classList.add("day", "disabled");
                empty.innerHTML = `<div class="day-num">${d}</div>`;
                grid.appendChild(empty);
                continue;
            }

            if (!(d in mapping)) {
                const empty = document.createElement("div");
                empty.classList.add("day", "disabled");
                empty.innerHTML = `<div class="day-num">${d}</div>`;
                grid.appendChild(empty);
                continue;
            }

            const q = mapping[d];

            const link = document.createElement("a");
            link.classList.add("day", "clickable");
            link.dataset.day = q;
            link.href = `archive.html?q=${q}`;
            link.target = "_blank";

            link.innerHTML = `
                <div class="puzzle-num">#${q}</div>
                <div class="day-num">${d}</div>
            `;

            const over1 = localStorage.getItem("archovercl" + q);
            const stat1 = localStorage.getItem("archstatcl" + q);
            const over2 = localStorage.getItem("gameovercl" + q);
            const stat2 = localStorage.getItem("gamestatcl" + q);

            if (over2 === "1") {
                link.classList.add(stat2 === "0" ? "failedarch" : "correctarch");
            } else if (over1 === "1") {
                link.classList.add(stat1 === "1" ? "correctarch" : "failedarch");
            }

            grid.appendChild(link);
        }

        monthDiv.appendChild(grid);
        monthNodes.push(monthDiv);

        // ⭐ Non-mutating, safe month step: always go to the 1st of the previous month
        cursor = new Date(year, month - 1, 1);
    }

    monthNodes.reverse().forEach(m => board.appendChild(m));

    setupMonthNavigation();
}


let currentMonthIndex = 0;

function setupMonthNavigation() {
    const board = document.getElementById("archiveboard");
    const months = board.querySelectorAll(".month");
    if (!months.length) return;

    // ⭐ Start at newest month (rightmost)
    currentMonthIndex = months.length - 1;
    updateMonthPosition();

    const prevBtn = document.getElementById("prev-month");
    const nextBtn = document.getElementById("next-month");

    function updateButtons() {
        prevBtn.disabled = currentMonthIndex === 0;                     // Jan
        nextBtn.disabled = currentMonthIndex === months.length - 1;    // Feb
    }

    updateButtons();

    // ⭐ < goes to OLDER (left)
    function goPrevMonth() {
        if (currentMonthIndex > 0) {
            currentMonthIndex--;
            updateMonthPosition();
            updateButtons();
        }
    }

    // ⭐ > goes to NEWER (right)
    function goNextMonth() {
        if (currentMonthIndex < months.length - 1) {
            currentMonthIndex++;
            updateMonthPosition();
            updateButtons();
        }
    }

    prevBtn.onclick = goPrevMonth;
    nextBtn.onclick = goNextMonth;

    // v118 (Sankar): swipe left/right on the calendar area moves
    // months — left = next (newer), right = previous (older), same
    // bounds as the arrow buttons. Horizontal-dominant movement of
    // 40px+ only, so vertical modal scrolling is unaffected; a
    // swipe never triggers the day-cell tap underneath it.
    const scroller = document.getElementById("archive-scroller");
    if (scroller) {
        let touchStartX = null;
        let touchStartY = null;
        scroller.ontouchstart = (e) => {
            if (e.touches.length !== 1) { touchStartX = null; return; }
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        };
        scroller.ontouchend = (e) => {
            if (touchStartX === null || !e.changedTouches.length) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            touchStartX = null;
            if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.5) return;
            e.preventDefault();
            scroller._lastSwipeAt = Date.now();
            if (dx < 0) goNextMonth(); else goPrevMonth();
        };
        // Swallow the click a swipe would otherwise fire on a day
        // cell (capture phase, attached once — setup re-runs per open).
        if (!scroller.dataset.swipeClickGuard) {
            scroller.dataset.swipeClickGuard = "1";
            scroller.addEventListener("click", (e) => {
                if (Date.now() - (scroller._lastSwipeAt || 0) < 400) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            }, true);
        }
    }
}

function updateMonthPosition() {
    const board = document.getElementById("archiveboard");
    const months = board.querySelectorAll(".month");
    if (!months.length) return;

    // REDESIGN v53 (presentation only): shift by whole board widths —
    // months are pinned to exactly 100% of the board, so a percentage
    // transform lands each month exactly. The old pixel math used
    // offsetWidth, whose integer rounding drifted ~0.4px per month and
    // left a sliver of the neighbouring month visible.
    board.style.transform = `translateX(-${currentMonthIndex * 100}%)`;
}



function modalhide() {
    document.getElementById("boardfirst").style.visibility = "hidden";
    document.getElementById("boardsecond").style.visibility = "hidden";
    document.getElementById("boardthird").style.visibility = "hidden";
    document.getElementById("boardforth").style.visibility = "hidden";
    document.getElementById("boardfifth").style.visibility = "hidden";
    document.getElementById("boardsixth").style.visibility = "hidden";
    document.getElementById("boardlast").style.visibility = "hidden";
    // REDESIGN v54: the momentum bar is never displayed (the nav Timer button mirrors it)
    // and the toggle row no longer exists — nothing to hide here.
    const rows = document.getElementsByClassName("keyboard-row");
    for (let row of rows) {
        row.style.visibility = "hidden";
    }
    const connector = document.getElementsByClassName("vertical-glow");
    for (let row of connector) {
        row.style.visibility = "hidden";
    }
    document.getElementById("answer").style.visibility = "hidden";
	document.getElementById("top-resources").style.visibility = "hidden";
}


function modalshow() {
    document.getElementById("boardfirst").style.visibility = "visible";
    document.getElementById("boardsecond").style.visibility = "visible";
    document.getElementById("boardthird").style.visibility = "visible";
    document.getElementById("boardforth").style.visibility = "visible";
    document.getElementById("boardfifth").style.visibility = "visible";
    document.getElementById("boardsixth").style.visibility = "visible";
    document.getElementById("boardlast").style.visibility = "visible";
    if (localStorage.clhardmode == 1) {
        if (localStorage.getItem('gameovercl' + days) == "1") {
            document.getElementById("momentum-counter").innerText = "60";
        }
        // REDESIGN v54: the momentum bar stays hidden — the nav Timer button mirrors it.
    }
    const rows = document.getElementsByClassName("keyboard-row");
    for (let row of rows) {
        row.style.visibility = "visible";
    }
    const connector = document.getElementsByClassName("vertical-glow");
    for (let row of connector) {
        row.style.visibility = "visible";
    }
    document.getElementById("answer").style.visibility = "visible";
	document.getElementById("top-resources").style.visibility = "visible";
}

function restoreMomentumTimer() {
    const savedStart = localStorage.getItem("momentumStart");
    const savedRemaining = localStorage.getItem("momentumRemaining");

    if (!savedStart || !savedRemaining) {
        startMomentumTimer();
        return;
    }

    const elapsed = Math.floor((Date.now() - savedStart) / 1000);
    const remaining = savedRemaining - elapsed;

    if (remaining > 0) {
        momentumTime = remaining;
        updateMomentumBar();
        startMomentumInterval(); // resume ticking
    } else {
        handleMomentumFailure(); // timer expired while page was closed
        startMomentumTimer(); // start a new cycle
    }
}

// if (localStorage.clhardmode == 1) {
let momentumTime = 60; // seconds
let momentumInterval;
// let lives = 5;
// let lastSolvedCount = 0;
// localStorage.setItem("momentumStart", Date.now());
// localStorage.setItem("momentumRemaining", momentumTime);
// }
function startMomentumTimer() {
    momentumTime = 60;
    updateMomentumBar();
    startMomentumInterval();
}


function startMomentumInterval() {
    if (!gameOver) {
        clearInterval(momentumInterval);

        momentumInterval = setInterval(() => {

            if (gameOver) {
                clearInterval(momentumInterval);
                return;
            }
            if (isPaused) return;
            // NEW: skip ticking

            momentumTime--;
            updateMomentumBar();

            localStorage.setItem("momentumStart", Date.now());
            localStorage.setItem("momentumRemaining", momentumTime);

            if (momentumTime <= 0) {
                handleMomentumFailure();
                momentumTime = 60; // reset without creating new interval
            }

        }, 1000);

    }
}


function updateMomentumBar() {
    // if (!gameOver) {
    const bar = document.getElementById("momentum-bar");
    const counter = document.getElementById("momentum-counter");

    const percent = (momentumTime / 60) * 100;
    bar.style.width = percent + "%";

    counter.innerText = Math.max(0, momentumTime);


    if (percent > 40) {
        bar.style.backgroundColor = "#4caf50";
    } else if (percent > 20) {
        bar.style.backgroundColor = "#ff9800";
    } else {
        bar.style.backgroundColor = "#f44336";
        // }
    }
    paintTimedButton(percent); // REDESIGN v54: the nav Timer button mirrors this bar (same percent, same thresholds)
}

function handleMomentumFailure() {
	const { hintAvailable } = getHintState();
    if (localStorage.cllivescnt < 5) {
		if (!hintAvailable) {
			localStorage.cllivescnt = Number(localStorage.cllivescnt) + 1;
			flashBarRed();
			updateLivesDisplay();
		}
		else{
			// SAFETY NET ACTIVATED
			showSafetyNetPopup();
			const { lastPlayed } = getHintState(); // keep the old date
			saveHintState(0, false, null);
			updateHintProgress(0, false);						
		}
    }
}

function flashBarRed() {
    const bar = document.getElementById("momentum-bar");
    bar.style.backgroundColor = "#ff0000";
    flashTimedButton(); // REDESIGN v54: the same flash on the nav Timer button
    setTimeout(() => updateMomentumBar(), 500);
}

function updateLivesDisplay() {
    // if (LetterFound == 0){
    // localStorage.cllivescnt = Number(localStorage.cllivescnt) + 1;
    document.getElementById("answer").style.color = "lightgray";
    if (localStorage.clMysteryActive === "true") {
        const MysteryLetter = localStorage.clMysteryLetter;
        removeQuestionFromTile(MysteryLetter);
        localStorage.clMysteryActive = "false";
    }
    switch (Number(localStorage.cllivescnt)) {
        case 0:
            localStorage.cllives = "♥♥♥♥♥";
            break;
        case 1:
            localStorage.cllives = "♥♥♥♥";
            // document.getElementById("answer").innerText = "TIME UP - FIRST LIFE LOST!"
            updateAnswer("Time Up - First Life Lost!");
            break;
        case 2:
            localStorage.cllives = "♥♥♥";
            // document.getElementById("answer").innerText = "TIME UP - SECOND LIFE LOST!"
            updateAnswer("Time Up - Second Life Lost!");
            break;
        case 3:
            localStorage.cllives = "♥♥";
            // document.getElementById("answer").innerText = "TIME UP - THIRD LIFE LOST!"
            updateAnswer("Time Up - Third Life Lost!");
            break;
        case 4:
            localStorage.cllives = "♥";
            // document.getElementById("answer").innerText = "TIME UP - LAST LIFE ALERT!"
            updateAnswer("TIME UP - LAST LIFE ALERT!");
            setTimeout(FinalClue, 1500);
            // Offer star-for-life trade when only 1 life remains
            const today = new Date().toDateString();
            if (Number(localStorage.cllivescnt) == 4 &&
                Number(localStorage.totalclstars) >= 2 &&
                localStorage.cltradeoffered !== today) {
                localStorage.cltradeoffered = today; // prevent repeat offers
                openLifeTradeModal();
            }
            break;
            // case 5: localStorage.cllives = "⚠️";
            // 	document.getElementById("answer").innerText = "LAST LIFE ALERT!"
            // 	setTimeout(FinalClue, 500);	
            // 	break;
        case 5:
            localStorage.cllives = "♥♥♥♥♥";
            break;
    }

    localStorage.cllives = (localStorage.cllives || "").replace(/⚪/g, "♥").replace(/⭐/g, "★"); // REDESIGN FIX: migrate legacy lives glyphs saved by the old game (⚪/⭐) to the new ♥/★ so hearts/stars render for returning players
    document.getElementById("lives").innerText = localStorage.cllives;
    var _lv = document.getElementById("lives"); var _ln = ((_lv.innerText.match(/♥/g) || []).length) + ((_lv.innerText.match(/★/g) || []).length); if (Number(localStorage.cllivescnt) == 5 && _lv.innerText.indexOf("★") < 0) { _ln = 0; } _lv.dataset.left = _ln; var _lc = document.getElementById("lives-count"); if (_lc) { var _st = _lv.innerText.indexOf("★") >= 0; _lc.innerHTML = _ln + "<small>" + (_st ? " ★" : " / 5") + "</small>"; _lc.classList.toggle("low", !_st && _ln <= 1); } // REDESIGN v51 (presentation only): mockup lives-count text + remaining count for CSS lost-heart slots
    if ((localStorage.cllives || "").includes("★")) { document.getElementById("lives-label").textContent = "STARS"; } // REDESIGN P2 (approved by Sankar): label syncs when a stored stars state renders
    document.getElementById("lives").classList.toggle("lives-depleted", Number(localStorage.cllivescnt) == 5); // REDESIGN: lives glyph state class (CSS colours the all-lost hearts)
    document.getElementById("lives").classList.add("blink");
    setTimeout(removeblink, 3000);



    if (Number(localStorage.cllivescnt == 5)) {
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
        syncTimedButton(); // REDESIGN v54: was "hide the toggle row" — the nav Timer button takes its locked/live state instead
        disableKeys("BCDFGHJKLMNPQRSTVWXYZ".split("")); // consonants
        disableKeys(["A", "E", "I", "O", "U"]); // vowels
        // if (localStorage.clhardmode == 1){
        // NEW: delete saved timer so refresh cannot restore it
        localStorage.removeItem("momentumStart");
        localStorage.removeItem("momentumRemaining");

        // NEW: freeze bar at full
        momentumTime = 60;
        updateMomentumBar();

        // NEW: stop the timer forever
        clearInterval(momentumInterval);
        // }
        localStorage.starclxcount = Number(localStorage.starclxcount) + 1;
        colorx = "green";
        localStorage.clgamecnt = 6;
        document.getElementById("answer").style.color = "lightgray";
        updateAnswer("Out of lives — GAME OVER!");
        localStorage.setItem(('gameovercl' + days), 1);
        localStorage.setItem(('gamestatcl' + days), 0);
        if (localStorage.getItem('gameovercl' + days) == "1") {
            document.querySelectorAll('span[id*="-"].disabled').forEach(tile => {
                tile.classList.remove('disabled');
            });
        }
        localStorage.totalclplayed = Number(localStorage.totalclplayed) + 1;
        localStorage.monthclplayed = Number(localStorage.monthclplayed) + 1;
        localStorage.totalclstreak = 0;
        SetTier();
        var winpct = localStorage.totalclplayed > 0 ?
            Math.round(localStorage.totalclwins / localStorage.totalclplayed * 100) :
            0;
        document.getElementById(11).innerText = "PLAYED: " + localStorage.totalclplayed;
        document.getElementById(12).innerText = "WIN %: " + winpct;
        document.getElementById(13).innerText = "STREAK: " + localStorage.totalclstreak + tiericon;
        document.getElementById(14).innerText = "STARS: " + localStorage.totalclstars;
        displayFooter();
        localStorage.gameclwon = 0;
        localStorage.clgamestarted = 0;
        localStorage.clhardmode = 0;
        setTimeout(OpenStats, 3200);
		onDailyPuzzleCompleted(); 
    }
    // }
}

function onConsonantSolved() {
    // Call this whenever a new consonant is correctly guessed
    momentumTime = 60;
    updateMomentumBar();

}

function shouldRunDynamitesToday() {
    const d = new Date();

    // Local YYYY-MM-DD
    const today =
        d.getFullYear() + "-" +
        String(d.getMonth() + 1).padStart(2, "0") + "-" +
        String(d.getDate()).padStart(2, "0");

    const lastRun = localStorage.getItem("dynamitesLastRun");

    if (lastRun === today) {
        return false; // already ran today (local)
    }

    // mark today as run
    localStorage.setItem("dynamitesLastRun", today);
    return true;
}



//Chart Code
color0 = "brown"
color1 = "brown"
color2 = "brown"
color3 = "brown"
color4 = "brown"
color5 = "brown"
colorx = "brown"

function UpdateChart() {
    // var xValues = ["5 ⭐", "4 ⭐", "3 ⭐", "2 ⭐", "1 ⭐", "0 ⭐", "X"];;
    var xValues = ["5 ⭐", "4 ⭐", "3 ⭐", "2 ⭐", "1 ⭐", "X"];;
    // var yValues = [localStorage.starcl5count, localStorage.starcl4count, localStorage.starcl3count, localStorage.starcl2count, localStorage.starcl1count, localStorage.starcl0count, localStorage.starclxcount];
    var yValues = [localStorage.starcl5count, localStorage.starcl4count, localStorage.starcl3count, localStorage.starcl2count, localStorage.starcl1count, localStorage.starclxcount];
    //var barColors = ["red", "green","blue","orange","brown","yellow","cyan","white"];
    // var barColors = [color5, color4, color3, color2, color1, color0, colorx];
    var barColors = [color5, color4, color3, color2, color1, colorx];


    new Chart("myChart", {
        type: "bar",
        data: {
            labels: xValues,
            datasets: [{
                backgroundColor: barColors,
                data: yValues
            }]
        },
        options: {
            legend: {
                display: false
            },
            title: {
                display: false,
                text: "⭐ STAR DISTRIBUTION ⭐"
            }
        }
    });
}
// =========================
// SLOT MACHINE REVEAL FX
// =========================
// ⭐ SLOT MACHINE FUNCTION — LETTER SPIN + TILE RAINBOW
function revealSlotMachineRow(rowId, finalWord, delayStart = 0) {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const tiles = document.querySelectorAll(
        `#${rowId} .tile, #${rowId} .voweltile, #${rowId} .tilesmall, #${rowId} .voweltilesmall`
    );

    tiles.forEach((tile, index) => {

        // Ensure tile has a .letter span
        let letterSpan = tile.querySelector(".letter");
        if (!letterSpan) {
            const span = document.createElement("span");
            span.classList.add("letter");
            span.textContent = tile.textContent.trim();
            tile.textContent = "";
            tile.appendChild(span);
            letterSpan = span;
        }

        setTimeout(() => {

            // Show tile + start rainbow
            tile.classList.remove("tile-hidden");
            tile.classList.add("rainbow-spin");

            // Start letter spin
            letterSpan.classList.add("slot-spin");

            // Randomize letters during spin
            let spinInterval = setInterval(() => {
                letterSpan.textContent = letters[Math.floor(Math.random() * letters.length)];
            }, 40);

            // Stop spinning and lock final letter
            setTimeout(() => {
                clearInterval(spinInterval);

                letterSpan.classList.remove("slot-spin");
                letterSpan.textContent = finalWord[index];
                letterSpan.classList.add("slot-lock");

                // Stop rainbow + return to gray
                tile.classList.remove("rainbow-spin");
                tile.style.backgroundColor = "#555"; // your normal gray

            }, 350 + index * 120);

        }, delayStart + index * 80);
    });
}

// =========================
// END SLOT MACHINE FX
// =========================

// REDESIGN v52 (presentation only): uniform square tiles. Computes ONE tile
// size for the whole board from the longest word in today's puzzle and the
// board row's live inner width, and exposes it as the --tile custom property
// on #board:  size = min(54.6, (inner - (maxLen - 1) x gap) / maxLen).
// Every tile (including .tilesmall / .voweltilesmall) is sized from that var
// in CSS, so all tiles on a board are identical squares and no row is ever
// flex-squeezed into rectangles. Writes nothing but the CSS property; reads
// only the word strings the builder already uses and layout metrics.
// REDESIGN v54: slotTimedBar()/pinTimedSlot() removed with the toggle row —
// the momentum bar is never displayed now; the nav Timer button mirrors it.

// REDESIGN v53 (presentation only): fully proportional tile sizing —
// the v52 formula anchored the cap to one fixed 54.6px, so on other
// phones the mockup's proportions broke (tiles dominated and the
// playing column overflowed the screen). Now:
//   tile = min( cap, widthFit, columnFit )
//   cap       = 54.6px scaled by viewport width (54.6 × vw/390): the
//               mockup's tile proportion (≈14% of width for a
//               6-letter board) on any phone, never a fixed 54.6px.
//   widthFit  = (board inner width − (maxLen − 1) × gap) / maxLen,
//               measured live, as v52.
//   columnFit = with that size applied, measure the live playing
//               column (header top → keyboard bottom, in document
//               coordinates) and shrink the tile until the whole
//               column — header, nav, status, board, feedback strip,
//               keyboard — fits inside the viewport height
//               with no scrolling. (v103: the legend that used to end
//               the column is removed; the keyboard is the last row.)
// REDESIGN v55: the shrink sensitivity is the true ~8.21px of column
// per 1px of tile (7 rows + 6 connector strips), not 7 — the old
// divisor over-shrank and stranded dead space under the legend. Any
// height still left over (width-bound boards, e.g. 11-letter days)
// is given back to the tile area: tiles grow toward the width limit,
// then the rest is spread across the connector strips (--spread) so
// the column ends at the 12px bottom margin at every size.
function fitBoardTiles() {
    var board = document.getElementById("board");
    var row = document.getElementById("boardfirst");
    if (!board || !row) { return; }
    // REDESIGN v111: while the compact board is zoomed, the
    // normal fit must not run — it would reset --tile to the
    // tiny compact size. The zoom refit only tracks viewport
    // height changes (toolbar/rotation) into the locked board
    // footprint and re-derives the zoom tile size for the
    // current width; everything else stays put.
    if (rdZoomed) { rdZoomRefit(); return; }
    // REDESIGN v71: the tile fit below must never see a strip that a
    // previous rdStripPoolPass grew — reset it to its CSS height first,
    // so every run starts from the same fixed CSS box (40px since v72).
    var ansReset = document.getElementById("answer");
    if (ansReset) { ansReset.style.height = ""; ansReset.style.minHeight = ""; }
    var maxLen = Math.max(wordone.length, wordtwo.length, wordthree.length, wordfour.length, wordfive.length, wordsix.length, wordlast.length);
    var rowStyle = getComputedStyle(row);
    var inner = row.clientWidth - (parseFloat(rowStyle.paddingLeft) || 0) - (parseFloat(rowStyle.paddingRight) || 0);
    if (!(maxLen > 0) || !(inner > 0)) { return; }
    var gap = parseFloat(rowStyle.columnGap) || 5;
    var vw = window.innerWidth || document.documentElement.clientWidth || 390;
    var cap = 54.6 * vw / 390;
    var widthFit = (inner - (maxLen - 1) * gap) / maxLen;
    var size = Math.min(cap, widthFit);
    size = Math.floor(size * 100) / 100;
    board.style.setProperty("--tile", size + "px");
    board.style.setProperty("--spread", "0px");
    var header = document.querySelector(".header-row");
    if (header) {
        // REDESIGN v54: the fit budget reserves a 12px safety margin
        // below the column's bottom (edge clipping on scaled/overscan
        // displays).
        var target = window.innerHeight - 12;
        // REDESIGN v103: the column's bottom anchor is the last
        // keyboard row's bottom — permanently, in both modes. The
        // legend that used to anchor the fit is removed from the
        // page; in non-compact mode its freed 17px went to the keys
        // (CSS --kboost103), so the keyboard's bottom lands exactly
        // where the legend's bottom used to — same tile sizes. In
        // compact mode the anchor keeps the v99 form: keyboard
        // bottom plus rdCompactDelta, the offset the legend used
        // to sit at below the keyboard (now a constant 3px).
        var columnBottom = function() {
            var kbRows = document.querySelectorAll(".keyboard-row");
            var lastKb = kbRows[kbRows.length - 1];
            if (!lastKb) { return target; }
            var extra = document.body.classList.contains("rd-compact") ? rdCompactDelta : 0;
            return lastKb.getBoundingClientRect().bottom + window.scrollY + extra;
        };
        // REDESIGN v55: the column's true sensitivity to tile size is
        // ~8.21px per 1px of tile (7 word rows + 6 connector strips at
        // 0.2017 x tile). The v53/v54 shrink divided the overflow by 7,
        // so it systematically over-shrank and left dead column below
        // the legend (measured: 29px at 320x568, 19px at 360x740-6L).
        var SENS = 8.21;
        for (var pass = 0; pass < 4; pass++) {
            var over = columnBottom() - target;
            if (!(over > 0)) { break; }
            var next = size - over / SENS - 0.02;
            if (next < 6) { next = 6; }
            if (next >= size) { break; }
            size = Math.floor(next * 100) / 100;
            board.style.setProperty("--tile", size + "px");
            if (next === 6) { break; }
        }
        // REDESIGN v55 (Sankar): the space the bottom Timed Mode row
        // used to occupy is no longer dead — leftover height goes to
        // the tile area. First grow the tiles toward the width limit;
        // if the width limit binds first, spread what remains across
        // the 6 connector strips inside the board panel (--spread in
        // CSS) so the panel fills the column and the legend ends at
        // the bottom margin. Tiles stay square and uniform; chevron
        // clearance only grows (never below the v54 4px).
        var slack = target - columnBottom();
        for (var g = 0; g < 3 && slack > 2 && size < widthFit; g++) {
            var add = Math.min(widthFit - size, slack / SENS);
            if (!(add > 0.01)) { break; }
            size = Math.floor((size + add) * 100) / 100;
            board.style.setProperty("--tile", size + "px");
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
    }
    rdStripPoolPass();
    rdMaybeLatchCompact();
    rdHolidayPlaceCap(); // v123: no-op except Dec 25 / Jan 1
}

// =========================
// REDESIGN v99 (Sankar): COMPACT LAYOUT when the rendered tile
// comes out under 25px. Decided ONCE per load, at the end of the
// first fitBoardTiles() that can measure a real tile: at 25px or
// more nothing changes — the layout is exactly the normal one.
// Under 25px, compact latches for the rest of the load (later
// fits re-run through the compact anchor; the mode never flips
// mid-game):
//   - the Safety Net / Dynamites tools row hides
//     (CSS, body.rd-compact in chnlnk.css); (v103: the legend is
//     removed in EVERY mode — it no longer latches anything);
//   - the shield badge (#hint-progress) and the dynamite pill
//     (#dynamite-btn) — the SAME elements — move into the lives
//     row: shield where "LIVES" was, pill where "5 / 5" was,
//     hearts centred between them, no words anywhere;
//   - the freed column splits 80/20: the re-anchored solver
//     hands the board its share as tile size, and the keyboard's
//     share rides in as --kboost99 (rdApplyKeyBoost).
// =========================
var rdCompactDecided = false;
var rdCompactDelta = 3;

function rdApplyKeyBoost(freedPx) {
    // 20% of the freed column goes to the keyboard, spread over
    // its 3 rows. The per-key share is published as --kboost99;
    // the compact CSS rules add it to both the key height and
    // the keys' min-height (at short viewports the min-height
    // is what renders, so it must grow too — the v83 lesson).
    var perKey = Math.floor((freedPx * 0.2 / 3) * 100) / 100;
    if (!(perKey > 0)) { return; }
    document.body.style.setProperty("--kboost99", perKey + "px");
}

function rdMaybeLatchCompact() {
    if (rdCompactDecided) { return; }
    var row = document.getElementById("boardfirst");
    var kbRows = document.querySelectorAll(".keyboard-row");
    if (!row || !kbRows.length) { return; }
    var tileEl = row.querySelector(".tile, .tilesmall, .voweltile, .voweltilesmall");
    if (!tileEl) { return; }
    var w = tileEl.getBoundingClientRect().width;
    if (!(w > 0)) { return; }
    rdCompactDecided = true;
    if (w >= 25) { return; } // v102: threshold 25px (was 30px in v99 — phones rendering ~25-30px tiles in real browsers stay normal)
    // Measure everything compact removes BEFORE removing it:
    // the tools row, and the lives row's height — the merged row
    // grows a little (the shield badge is taller than the hearts
    // line), and that growth comes off the freed total.
    // REDESIGN v103: the legend no longer contributes — it is
    // removed from the page in every mode, and its column already
    // went to the keys in non-compact (CSS --kboost103). What
    // compact still frees is the tools row (and the lives labels,
    // which cost no height). rdCompactDelta stays its v102
    // constant 3 — the offset the legend used to sit at below the
    // keyboard, now just the compact anchor's reserve.
    var toolsRow = document.querySelector(".status-row-tools");
    var livesRow = document.querySelector(".status-row-lives");
    var freed = 0;
    if (toolsRow) { freed += toolsRow.getBoundingClientRect().height; }
    var livesBefore = livesRow ? livesRow.getBoundingClientRect().height : 0;
    // Move the shield badge and the dynamite pill into the
    // lives row. Every reference to them is by id (paintShield,
    // the bulb's click handler, both dynamite handlers), so the
    // move changes nothing behavioural.
    var shield = document.getElementById("hint-progress");
    var dyn = document.getElementById("dynamite-btn");
    if (livesRow && shield) { livesRow.insertBefore(shield, livesRow.firstElementChild); }
    if (livesRow && dyn) { livesRow.appendChild(dyn); }
    document.body.classList.add("rd-compact");
    if (livesRow) { freed -= Math.max(0, livesRow.getBoundingClientRect().height - livesBefore); }
    rdApplyKeyBoost(freed);
    fitBoardTiles();
    rdEnsureZoomChip();
}

// =========================
// REDESIGN v111 (Sankar): COMPACT-MODE BOARD ZOOM. Compact
// mode only (the latch above): a round magnifier chip on the
// board panel's top-right corner. Tap it and ONLY the tile
// area expands — tiles grow to the width-fit size (capped at
// 56px so they never get cartoonish on very wide screens;
// Sankar's case is the Z Fold 8 inner display in a browser
// tab, where width slack is huge), #board locks to its
// current footprint height and becomes its own vertical
// scroll box, and everything else — header, nav, status
// row, strip, keyboard — stays fixed; the page never
// scrolls. Tap again and the fit solver restores the exact
// normal compact board. Starts unzoomed on every load; no
// persistence, no auto-scroll on guesses. The chip lives in
// a plain relative wrapper around #board (created here at
// latch time, so non-compact loads never get either
// element) — outside the scrolling tile area, so it can
// never scroll away. Icon (v112, Sankar's pick): the 🔍 emoji
// with a small + when unzoomed, 🔍 with a small − and the
// highlighted chip tint when zoomed.
// =========================
var rdZoomed = false;
var rdZoomLastH = 0;

function rdEnsureZoomChip() {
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
    btn.addEventListener("click", rdToggleZoom);
    wrap.appendChild(btn);
}

function rdZoomTileSize() {
    var row = document.getElementById("boardfirst");
    if (!row) { return 0; }
    var maxLen = Math.max(wordone.length, wordtwo.length, wordthree.length, wordfour.length, wordfive.length, wordsix.length, wordlast.length);
    var rowStyle = getComputedStyle(row);
    // Same inner-width measure as fitBoardTiles(), less a 6px
    // reserve for the zoomed board's thin scrollbar, so the
    // widest row can never overflow sideways.
    var inner = row.clientWidth - (parseFloat(rowStyle.paddingLeft) || 0) - (parseFloat(rowStyle.paddingRight) || 0) - 6;
    if (!(maxLen > 0) || !(inner > 0)) { return 0; }
    var gap = parseFloat(rowStyle.columnGap) || 5;
    var widthFit = (inner - (maxLen - 1) * gap) / maxLen;
    return Math.floor(Math.min(widthFit, 56) * 100) / 100;
}

function rdZoomRefit() {
    var board = document.getElementById("board");
    if (!board) { return; }
    var dh = window.innerHeight - rdZoomLastH;
    if (dh) {
        var h = board.getBoundingClientRect().height + dh;
        if (h < 110) { h = 110; }
        board.style.height = h + "px";
        rdZoomLastH = window.innerHeight;
    }
    var size = rdZoomTileSize();
    if (size > 0) { board.style.setProperty("--tile", size + "px"); }
    board.style.setProperty("--spread", "0px");
    rdHolidayPlaceCap(); // v123
}

function rdToggleZoom() {
    var board = document.getElementById("board");
    var btn = document.getElementById("rdZoomBtn");
    if (!board || !btn) { return; }
    if (!rdZoomed) {
        var size = rdZoomTileSize();
        if (!(size > 0)) { return; }
        // Lock the footprint BEFORE growing the tiles, so the
        // column height never changes and the page can't scroll.
        board.style.height = board.getBoundingClientRect().height + "px";
        rdZoomLastH = window.innerHeight;
        rdZoomed = true;
        document.body.classList.add("rd-zoomed");
        board.style.setProperty("--tile", size + "px");
        board.style.setProperty("--spread", "0px");
        board.scrollTop = 0;
        btn.innerHTML = '<span class="rd-zoom-emoji" aria-hidden="true">🔍</span>';
        btn.setAttribute("aria-pressed", "true");
        rdHolidayPlaceCap(); // v123: cap follows/rescales with zoomed tile
    } else {
        rdZoomed = false;
        document.body.classList.remove("rd-zoomed");
        board.style.height = "";
        btn.innerHTML = '<span class="rd-zoom-emoji" aria-hidden="true">🔍</span>';
        btn.setAttribute("aria-pressed", "false");
        fitBoardTiles();
    }
}

// REDESIGN v71 (Sankar): pooled space goes to the STRIP. The tile fit
// above is the only distributor of leftover column height, and it runs
// only on load / resize / fonts.ready — if the rendered column still
// ends short of the fit target afterwards (a phone browser settling
// its toolbar or font metrics after the fit's last run leaves exactly
// that residue), the leftover pools below the column while the strip
// sits at its minimum height. This pass is the second claimant: it
// measures the pool that remains below the keyboard (past the 12px
// bottom margin the fit targets) and gives ALL of it to the feedback
// strip's height. The strip is flex-centred, so its message stays
// vertically centred in the taller box; the box is then fixed for
// that layout — it never resizes per message. Tiles keep the size
// the fit gave them: nothing here touches --tile or --spread, and
// the 14px strip -> keyboard gap is #game's padding (CSS), which
// this growth does not disturb — the keyboard simply moves down by
// the grown amount and the column ends at the target. (v103: the
// anchor was the removed legend's bottom until this version.)
// Runs at the end of every fitBoardTiles() and once more shortly
// after load, to catch post-fit settling. In a layout with no pool
// (the fit already ended the column at the target) it is a no-op.
function rdStripPoolPass() {
    var ans = document.getElementById("answer");
    var game = document.getElementById("game");
    if (!ans || !game) { return; }
    if (game.style.display === "none" || ans.hidden) { return; }
    // REDESIGN v103: the pool is measured below the keyboard — the
    // column's last row now that the legend is removed. In compact
    // mode this pass stays a no-op, exactly as it was while the
    // legend anchor read height 0 there.
    if (document.body.classList.contains("rd-compact")) { return; }
    var kbRows = document.querySelectorAll(".keyboard-row");
    var lastKb = kbRows[kbRows.length - 1];
    if (!lastKb) { return; }
    ans.style.height = "";
    ans.style.minHeight = "";
    var base = ans.getBoundingClientRect().height;
    if (!(base > 0)) { return; }
    var target = window.innerHeight - 12;
    var pool = target - (lastKb.getBoundingClientRect().bottom + window.scrollY);
    if (pool > 1) {
        var h = Math.floor((base + pool) * 100) / 100;
        ans.style.height = h + "px";
        ans.style.minHeight = h + "px";
    }
}
window.addEventListener("resize", fitBoardTiles);
window.addEventListener("orientationchange", fitBoardTiles);
if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function() { fitBoardTiles(); }); }
// =========================
// v123 (2026-12-25, Sankar): HOLIDAY BOARD DRESSING, main game
// only (archive has its own JS and never runs this).
//   Dec 25 (local date, every year): animated snowfall behind
//     the tiles + warm-white string lights along the board top
//     + a flat cartoon Santa cap perched on the top-left corner
//     of the first playable tile ("2-0", first tile of the
//     second row — not the prefilled first word). Cap width is
//     117% of the tile, stays all game, letter stays readable.
//     No sleigh, no greeting.
//   Jan 1 (local date, every year): HAPPY NEW YEAR marquee sign
//     straddling the board top; letters light one at a time
//     (250ms), then all turn on together and STAY lit (no
//     reset, no dimming); then ONE warm-white firework at each
//     board corner, once only (no repetition), behind the
//     tiles, then calm with the letters still lit. No sparkles,
//     hat, confetti or bubbles. The sequence waits while a
//     modal/popup is up so it is not spent behind one.
//   v124 (2026-12-25, Sankar) adds, same rules:
//   Jan 10 anniversary: candle age number (year-2026, dynamic)
//     outside the play area in the left gutter, tilted, flame
//     flickering continuously + warm-white lights + sparse
//     balloons. No sign.
//   Feb 14: heart cap (Christmas indent) + RED string lights.
//   Jul 4: American flag cap (same indent) + red/white/blue
//     lights + one RWB firework per corner, once only.
//   Oct 31: jack-o'-lantern cap + orange lights + cobwebs
//     with spiders in the top two corners.
//   Thanksgiving (4th Thu Nov, computed): round turkey B,
//     smaller and clear of the letters above + amber/gold/
//     cream lights + falling autumn leaves.
//   Mar 17 St Patrick's: green/gold lights + four-leaf
//     clover cap + pots of gold at the bottom corners.
//     No background otherwise (Sankar).
//   Feb 14 also gains paired hearts at the bottom corners,
//     pulsing/rising (Sankar, bottom-corner round). Easter
//     bottom tulips were NOT approved; bright-C eggs were.
//   Easter (computus): BRIGHT variant C (Sankar) — saturated
//     lights, stronger glow, bunny-ears cap shifted left so
//     the prefilled letter stays clear, vivid eggs rocking in
//     grass at the bottom corners. No background.
//   Diwali (date table, US + India days both): warm-white
//     lights + diya cap + ground-fountain sparkles at the
//     BOTTOM two corners only, continuous.
//   v126: Thanksgiving turkey B moves to the standard cap
//     indent; USA/Canada/India flags share one box (93.6% x
//     78% of tile width, Sankar's D-height/80%-width pick)
//     with a gentle waving loop. Canada Jul 1: red/white
//     lights + large defined maple leaves falling slowly
//     behind tiles, no bottom ornament. India Aug 15:
//     tricolour lights + faint Ashoka Chakra glow-pulsing
//     exactly 3 times then disappearing + saffron/white/
//     green balloon bunches at the bottom corners.
//   Every other date: rdInitHoliday() returns immediately —
//     nothing is injected, no listeners, zero behaviour change.
// All layers live INSIDE #board with pointer-events:none, so
// the v118 modal rules apply unchanged: the 4 true modals hide
// the board (holiday layers with it), popups dim it. #board
// gets z-index:0 while dressed (CSS) so the layers can never
// paint over a scrim/modal. Compact zoom: the cap repositions
// and rescales onto the zoomed tile (rdHolidayPlaceCap, called
// from fit/zoom paths) and scrolls with it; the NY sign hides
// while zoomed (it would clip in the scroll box) and returns
// on unzoom. prefers-reduced-motion: no snow/fireworks, lights
// steady, NY sign starts fully lit.
// =========================
var rdHolidayDone = false;

function rdHolidayRng(seed) {
    var s = seed;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function rdHolidaySnowHTML() {
    var r = rdHolidayRng(20251225);
    var h = '<div class="xmas-layer xmas-snow" aria-hidden="true">';
    for (var i = 0; i < 70; i++) {
        var glyph = i % 9 === 0;
        var size = glyph ? 9 + r() * 5 : 2 + r() * 3.5;
        var left = (r() * 100).toFixed(1), dur = (14 + r() * 12).toFixed(1); // v126 slow snow 14-26s
        var delay = (-r() * 26).toFixed(1), sway = (6 + r() * 16).toFixed(0);
        var op = (0.35 + r() * 0.55).toFixed(2);
        h += glyph
            ? '<span class="xmas-flake glyph" style="left:' + left + '%;font-size:' + size + 'px;opacity:' + op + ';--sway:' + sway + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's">❄</span>'
            : '<span class="xmas-flake" style="left:' + left + '%;width:' + size + 'px;height:' + size + 'px;opacity:' + op + ';--sway:' + sway + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></span>';
    }
    return h + '</div>';
}

function rdHolidayLightsHTML() {
    var swags = [[6, 206], [206, 406]];
    var wire = '', bulbs = '', n = 0;
    for (var s = 0; s < swags.length; s++) {
        var x0 = swags[s][0], x1 = swags[s][1];
        var mid = (x0 + x1) / 2, sag = 20;
        wire += '<path d="M' + x0 + ',2 Q' + mid + ',' + (2 + sag * 2) + ' ' + x1 + ',2" fill="none" stroke="#2E7D4F" stroke-width="1.6"/>';
        for (var i = 1; i <= 7; i++) {
            var t = i / 8;
            var x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mid + t * t * x1;
            var y = (1 - t) * (1 - t) * 2 + 2 * (1 - t) * t * (2 + sag * 2) + t * t * 2;
            bulbs += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 5) + '" stroke="#2E7D4F" stroke-width="1.4"/>'
                + '<g class="xmas-bulb" style="animation-delay:' + (n * 0.23).toFixed(2) + 's;filter:drop-shadow(0 0 6px #FFD98A)">'
                + '<circle cx="' + x + '" cy="' + (y + 9) + '" r="4.4" fill="#FFE9B8"/>'
                + '<circle cx="' + (x - 1.3) + '" cy="' + (y + 7.6) + '" r="1.4" fill="#FFFDF4"/></g>';
            n++;
        }
    }
    return '<div class="xmas-layer xmas-lights" aria-hidden="true"><svg viewBox="0 0 412 40" preserveAspectRatio="none">' + wire + bulbs + '</svg></div>';
}

// Flat cartoon Santa cap (Sankar's reference): red dome, thick
// diagonal white trim, drooping tip + round white pompom, bold
// charcoal outline. Mirrored so the tip droops left.
function rdHolidayCapSVG() {
    return '<svg class="xmas-cap" viewBox="0 0 120 92" aria-hidden="true"><g transform="translate(120,0) scale(-1,1)">'
        + '<path d="M23 63 C25 39 45 19 70 17 C90 15.5 105 29 108.5 47 C110 55 104 61 97 58 C90.5 55.5 87 47 85.5 39 C89 48 90.5 56 90 66 L34 70 C27 70 22.5 68 23 63 Z" fill="#E02323" stroke="#0B0B0D" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>'
        + '<path d="M85.5 39 C87 47 90.5 55.5 97 58 C92 61 86 58 84 51 C82.5 46 83 41 85.5 39 Z" fill="#B8141C"/>'
        + '<rect x="10" y="52" width="84" height="25" rx="12.5" transform="rotate(27 52 64.5)" fill="#FFFFFF" stroke="#0B0B0D" stroke-width="6.5"/>'
        + '<circle cx="106" cy="68" r="12" fill="#FFFFFF" stroke="#0B0B0D" stroke-width="6.5"/>'
        + '</g></svg>';
}

function rdHolidayFireworksHTML() {
    var r = rdHolidayRng(20270101);
    var palette = ['#FFFFFF', '#FFF3D6', '#FFE9B8', '#FFD98A'];
    var bursts = [
        { x: 9, y: 8, d: 0 }, { x: 91, y: 8, d: 0.8 },
        { x: 9, y: 92, d: 1.6 }, { x: 91, y: 92, d: 2.4 }
    ];
    var h = '<div class="nyf-layer" aria-hidden="true">';
    for (var b = 0; b < bursts.length; b++) {
        var burst = bursts[b];
        h += '<span class="nyf-flash" style="left:' + burst.x + '%;top:' + burst.y + '%;animation-delay:' + burst.d + 's"></span>';
        for (var i = 0; i < 22; i++) {
            var ang = (i / 22) * Math.PI * 2 + r() * 0.25;
            var dist = 34 + r() * 34;
            var dx = (Math.cos(ang) * dist).toFixed(0), dy = (Math.sin(ang) * dist).toFixed(0);
            h += '<span class="nyf-spark" style="left:' + burst.x + '%;top:' + burst.y + '%;background:' + palette[i % palette.length] + ';box-shadow:0 0 8px 1px rgba(255,217,138,.9);--dx:' + dx + 'px;--dy:' + dy + 'px;animation-delay:' + burst.d + 's"></span>';
        }
    }
    return h + '</div>';
}

function rdHolidaySignHTML() {
    var words = ['HAPPY', 'NEW', 'YEAR'].map(function (w) {
        return '<span class="nyl-word">' + w.split('').map(function (c) {
            return '<span class="nyl-letter"><span class="nyl-dot"></span>' + c + '</span>';
        }).join('') + '</span>';
    }).join('');
    return '<div class="nyl-sign" aria-hidden="true">' + words + '</div>';
}


// ---- v124 helpers -------------------------------------------------
// Generic string lights: same two-swag geometry as Christmas,
// palette/wire per holiday. cols = [{fill,glow,hi}, ...] cycled.
function rdHolidayLights2HTML(cols, wire, big) {
    var swags = [[6, 206], [206, 406]];
    var wireH = '', bulbs = '', n = 0;
    for (var si = 0; si < swags.length; si++) {
        var x0 = swags[si][0], x1 = swags[si][1];
        var mid = (x0 + x1) / 2, sag = 20;
        wireH += '<path d="M' + x0 + ',2 Q' + mid + ',' + (2 + sag * 2) + ' ' + x1 + ',2" fill="none" stroke="' + wire + '" stroke-width="1.6"/>';
        for (var i = 1; i <= 7; i++) {
            var t = i / 8;
            var x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mid + t * t * x1;
            var y = (1 - t) * (1 - t) * 2 + 2 * (1 - t) * t * (2 + sag * 2) + t * t * 2;
            var c = cols[n % cols.length];
            var br = big ? 5.2 : 4.4, bcy = big ? 10 : 9;
            var glowCss = big
                ? 'drop-shadow(0 0 11px ' + c.glow + ') drop-shadow(0 0 4px ' + c.glow + ')'
                : 'drop-shadow(0 0 6px ' + c.glow + ')';
            bulbs += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 5) + '" stroke="' + wire + '" stroke-width="' + (big ? 1.5 : 1.4) + '"/>'
                + '<g class="hol-bulb" style="animation-delay:' + (n * (big ? 0.19 : 0.23)).toFixed(2) + 's;filter:' + glowCss + '">'
                + '<circle cx="' + x + '" cy="' + (y + bcy) + '" r="' + br + '" fill="' + c.fill + '"/>'
                + '<circle cx="' + (x - (big ? 1.6 : 1.3)) + '" cy="' + (y + bcy - (big ? 1.8 : 1.4)) + '" r="' + (big ? 1.7 : 1.4) + '" fill="' + c.hi + '"/></g>';
            n++;
        }
    }
    return '<div class="hol-layer hol-lights" aria-hidden="true"><svg viewBox="0 0 412 40" preserveAspectRatio="none">' + wireH + bulbs + '</svg></div>';
}

// One firework per corner, once only — NY mechanics, any palette.
function rdHolidayFireworks2HTML(palette, glows, seed) {
    var r = rdHolidayRng(seed);
    var bursts = [
        { x: 9, y: 8, d: 0 }, { x: 91, y: 8, d: 0.8 },
        { x: 9, y: 92, d: 1.6 }, { x: 91, y: 92, d: 2.4 }
    ];
    var h = '<div class="nyf-layer hol-fw" aria-hidden="true">';
    for (var b = 0; b < bursts.length; b++) {
        var burst = bursts[b];
        h += '<span class="nyf-flash" style="left:' + burst.x + '%;top:' + burst.y + '%;animation-delay:' + burst.d + 's"></span>';
        for (var i = 0; i < 22; i++) {
            var ang = (i / 22) * Math.PI * 2 + r() * 0.25;
            var dist = 34 + r() * 34;
            var dx = (Math.cos(ang) * dist).toFixed(0), dy = (Math.sin(ang) * dist).toFixed(0);
            h += '<span class="nyf-spark" style="left:' + burst.x + '%;top:' + burst.y + '%;background:' + palette[i % palette.length] + ';box-shadow:0 0 8px 1px ' + glows[i % glows.length] + ';--dx:' + dx + 'px;--dy:' + dy + 'px;animation-delay:' + burst.d + 's"></span>';
        }
    }
    return h + '</div>';
}

// Jul 4 fireworks wait out any modal/popup, like the NY sequence,
// so the once-only bursts are not spent unseen.
function rdHolidayFireworksShow() {
    var fw = document.querySelector(".hol-fw");
    if (!fw) { return; }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
    if ((typeof anyModalOpen === "function" && anyModalOpen())
        || document.querySelector(".dynamite-popup")) {
        setTimeout(rdHolidayFireworksShow, 700);
        return;
    }
    setTimeout(function () { fw.classList.add("show"); }, 600);
}

function rdHolidayBalloonsHTML() {
    var r = rdHolidayRng(20270110);
    var cols = [['#F5B83D', '#FFE9B8'], ['#FFF3D6', '#FFFFFF'], ['#F2A7BB', '#FFD3DE']];
    var h = '<div class="hol-layer hol-balloons" aria-hidden="true">';
    for (var i = 0; i < 5; i++) {
        var c = cols[i % 3], w = 22 + r() * 12, left = 6 + i * 19 + r() * 5;
        var dur = 26 + r() * 12, delay = -r() * 34, sway = 8 + r() * 10;
        h += '<span class="hol-balloon" style="left:' + left + '%;--sway:' + sway + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's">'
            + '<svg width="' + w + '" height="' + (w * 1.55) + '" viewBox="0 0 40 62">'
            + '<ellipse cx="20" cy="19" rx="17" ry="19" fill="' + c[0] + '"/>'
            + '<ellipse cx="13" cy="12" rx="5" ry="8" transform="rotate(-18 13 12)" fill="' + c[1] + '" opacity=".8"/>'
            + '<path d="M17 37 L23 37 L20 42 Z" fill="' + c[0] + '"/>'
            + '<path d="M20 42 q-4 6 0 10 q4 4 0 9" fill="none" stroke="rgba(255,243,214,.6)" stroke-width="1.4"/></svg></span>';
    }
    return h + '</div>';
}

// Candle age number: striped digit(s), wick + continuously
// flickering flame. Two-digit ages shrink the digit to fit.
function rdHolidayCandleSVG(age) {
    var digits = String(age);
    var scaleX = digits.length > 1 ? 0.95 : 1.6;
    var fontSize = digits.length > 1 ? 88 : 102;
    var tx = 60 - 60 * scaleX;
    return '<svg class="hol-cap hol-candle" data-anchor="gutter" viewBox="0 0 120 120" aria-hidden="true">'
        + '<defs><pattern id="hol-stripes" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="18" height="18" fill="#FFF3D6"/><rect width="9" height="18" fill="#E02323"/></pattern></defs>'
        + '<text transform="translate(' + tx + ' 0) scale(' + scaleX + ' 1)" x="60" y="114" text-anchor="middle" font-size="' + fontSize + '" font-weight="900" font-family="Arial, sans-serif" fill="url(#hol-stripes)" stroke="#0B0B0D" stroke-width="8" paint-order="stroke" stroke-linejoin="round">' + digits + '</text>'
        + '<rect x="57.8" y="28" width="4.4" height="20" rx="2.2" fill="#8A6D3B"/>'
        + '<g class="hol-flame"><path d="M60 6 C70 17 71 27 60 35 C49 27 50 17 60 6 Z" fill="#FFB03D" stroke="#B95E00" stroke-width="2"/><ellipse cx="60" cy="27" rx="4.5" ry="6.5" fill="#FFF3D6"/></g></svg>';
}

function rdHolidayHeartSVG() {
    return '<svg class="hol-cap" data-aspect="0.833" viewBox="0 0 120 100" aria-hidden="true">'
        + '<defs><linearGradient id="hol-hc-g" x1="0" y1="0" x2="0" y2="1">'
        + '<stop offset="0" stop-color="#FF7A93"/><stop offset=".55" stop-color="#E0234A"/>'
        + '<stop offset="1" stop-color="#A8122E"/></linearGradient></defs>'
        + '<path d="M60 90 C22 62 12 42 16 28 C20 13 38 8 50 17 C56 21 59 26 60 30 C61 26 64 21 70 17 C82 8 100 13 104 28 C108 42 98 62 60 90 Z" fill="url(#hol-hc-g)" stroke="#0B0B0D" stroke-width="6" stroke-linejoin="round"/>'
        + '<ellipse cx="38" cy="30" rx="10" ry="6" transform="rotate(-28 38 30)" fill="#FFFFFF" opacity=".55"/></svg>';
}

// Flag caps (v126): USA / Canada / India share ONE box —
// 93.6% tile width x 78% tile width (data-w .936, aspect
// .833333, viewBox 120x100), -12deg indent, gentle waving
// loop (CSS .hol-flag). Inner artwork is drawn on a 150x100
// field and x-scaled 0.8 into the wave clip (approved
// flagd80 render). Canada maple leaf is centred EXACTLY in
// the white field: white field x 37.5..112.5 (centre 75),
// leaf polygon bbox centre (50,49) mapped to (75,50) via
// translate(75 50) scale(.46) translate(-50 -49). USA canton
// 60 wide, star grid centred at x=30; India Chakra at
// (75,50), the flag centre.
function rdHolidayFlagSVG(country) {
    var wave = 'M4 14 C27.2 5 49.6 22 73.6 13 C91.2 7 105.6 9 116 13 L116 82 C96 74 78.4 90 56 81 C36.8 73 19.2 84 4 86 Z';
    var inner = '', stroke = '#5A0E18', i, r, c;
    if (country === 'canada') {
        stroke = '#6E0210';
        var leaf = '50,2 55,18 63,8 62,24 75,14 72,30 88,24 79,39 95,40 83,52 93,62 76,60 78,76 62,66 60,84 54,74 54,96 46,96 46,74 40,84 38,66 22,76 24,60 7,62 17,52 5,40 21,39 12,24 28,30 25,14 38,24 37,8 45,18';
        inner = '<rect width="150" height="100" fill="#FFFFFF"/>'
            + '<rect width="37.5" height="100" fill="#D80621"/>'
            + '<rect x="112.5" width="37.5" height="100" fill="#D80621"/>'
            + '<g class="hol-flag-leaf" transform="translate(75 50) scale(0.46) translate(-50 -49)">'
            + '<polygon points="' + leaf + '" fill="#D80621"/></g>';
    } else if (country === 'india') {
        stroke = '#7A4A00';
        var spokes = '';
        for (i = 0; i < 12; i++) {
            var a = i * Math.PI / 6;
            spokes += '<line x1="75" y1="50" x2="' + (75 + 12 * Math.cos(a)).toFixed(1)
                + '" y2="' + (50 + 12 * Math.sin(a)).toFixed(1)
                + '" stroke="#06038D" stroke-width="1.6"/>';
        }
        inner = '<rect width="150" height="33.4" fill="#FF9933"/>'
            + '<rect y="33.3" width="150" height="33.4" fill="#FFFFFF"/>'
            + '<rect y="66.6" width="150" height="33.4" fill="#138808"/>'
            + '<g class="hol-flag-chakra"><circle cx="75" cy="50" r="13" fill="none" stroke="#06038D" stroke-width="2.6"/>'
            + spokes + '<circle cx="75" cy="50" r="2.6" fill="#06038D"/></g>';
    } else {
        inner = '<rect width="150" height="100" fill="#FFFFFF"/>';
        for (i = 0; i < 13; i += 2) {
            inner += '<rect y="' + (i * 100 / 13).toFixed(1) + '" width="150" height="'
                + (100 / 13).toFixed(1) + '" fill="#B22234"/>';
        }
        inner += '<rect class="hol-flag-canton" width="60" height="' + (7 * 100 / 13).toFixed(1) + '" fill="#3C3B6E"/>';
        for (r = 0; r < 5; r++) for (c = 0; c < 6; c++) {
            inner += '<circle cx="' + (6 + c * 9.6) + '" cy="' + (6 + r * 10) + '" r="2.4" fill="#FFFFFF"/>';
        }
    }
    var id = 'hol-flag-clip-' + country;
    return '<svg class="hol-cap hol-flag hol-flag-' + country + '" data-aspect="0.833333" data-w="0.936" viewBox="0 0 120 100" aria-hidden="true">'
        + '<defs><clipPath id="' + id + '"><path d="' + wave + '"/></clipPath></defs>'
        + '<g clip-path="url(#' + id + ')"><g transform="scale(0.8,1)">' + inner + '</g>'
        + '<path d="M4 14 C27.2 5 49.6 22 73.6 13 C91.2 7 105.6 9 116 13 L116 30 C94.4 21 76.8 36 54.4 28 C35.2 21 19.2 31 4 32 Z" fill="#000" opacity=".07"/>'
        + '<path d="M4 68 C24 61 41.6 72 60.8 65 C80 58 97.6 66 116 63 L116 82 C96 74 78.4 90 56 81 C36.8 73 19.2 84 4 86 Z" fill="#000" opacity=".09"/></g>'
        + '<path d="' + wave + '" fill="none" stroke="' + stroke + '" stroke-width="3.5" stroke-linejoin="round"/></svg>';
}

// Canada Jul 1: large, clearly maple-shaped leaves (defined
// points + stem + veins) falling SLOWLY behind the tiles
// with a gentle sway (Sankar: bigger/clearer/slower than
// the first render). No bottom ornament.
function rdHolidayMapleLeavesHTML() {
    var cols = ['#D80621', '#E83A4A', '#B3041B', '#F0566B'];
    var xs = [3, 12, 21, 30, 39, 48, 57, 66, 75, 84, 92, 16, 52, 80];
    var leaf = '50,2 55,18 63,8 62,24 75,14 72,30 88,24 79,39 95,40 83,52 93,62 76,60 78,76 62,66 60,84 54,74 54,96 46,96 46,74 40,84 38,66 22,76 24,60 7,62 17,52 5,40 21,39 12,24 28,30 25,14 38,24 37,8 45,18';
    var s = '';
    for (var i = 0; i < xs.length; i++) {
        var size = 36 + (i % 4) * 6;              // 36-54px, clearly readable
        var dur = (24 + (i % 5) * 3).toFixed(1); // 24-36s very slow fall (v126)
        var delay = (-(i * 2.7) % 30).toFixed(2);
        var op = (0.5 + (i % 3) * 0.15).toFixed(2);
        s += '<svg class="hol-maple-leaf" style="left:' + xs[i] + '%;width:' + size + 'px;height:' + size
            + 'px;opacity:' + op + ';animation-duration:' + dur + 's;animation-delay:' + delay
            + 's" viewBox="0 0 100 100" aria-hidden="true">'
            + '<polygon points="' + leaf + '" fill="' + cols[i % 4]
            + '" stroke="#7A0212" stroke-width="3" stroke-linejoin="round"/>'
            + '<path d="M50 18 L50 88 M50 46 L32 34 M50 46 L68 34" stroke="#FFC2C9" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/></svg>';
    }
    return '<div class="hol-layer hol-maple-layer" aria-hidden="true">' + s + '</div>';
}

// India Aug 15: faint Ashoka Chakra centre background —
// glow-pulses exactly 3 times, then disappears completely
// (CSS animation 2s x3; JS adds .hol-chakra-done on
// animationend, with a timeout fallback).
function rdHolidayChakraHTML() {
    var s = '';
    for (var i = 0; i < 24; i++) {
        var a = i * Math.PI / 12;
        s += '<line x1="100" y1="100" x2="' + (100 + Math.cos(a) * 88).toFixed(1)
            + '" y2="' + (100 + Math.sin(a) * 88).toFixed(1)
            + '" stroke="#7FB2FF" stroke-width="5" stroke-linecap="round"/>'
            + '<circle cx="' + (100 + Math.cos(a + Math.PI / 24) * 93).toFixed(1)
            + '" cy="' + (100 + Math.sin(a + Math.PI / 24) * 93).toFixed(1)
            + '" r="4.5" fill="#7FB2FF"/>';
    }
    return '<div class="hol-layer hol-chakra-layer" aria-hidden="true"><div class="hol-chakra-wrap">'
        + '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="95" fill="none" stroke="#7FB2FF" stroke-width="7"/>'
        + s + '<circle cx="100" cy="100" r="15" fill="#7FB2FF"/></svg></div></div>';
}

// India bottom corners: saffron/white/green balloon bunches.
function rdHolidayBottomBalloonsHTML() {
    function balloon(cx, cy, fill, stroke, delay) {
        return '<g class="hol-in-bal" style="animation-delay:' + delay + 's">'
            + '<path d="M' + cx + ' ' + (cy + 24) + ' C ' + (cx - 4) + ' ' + (cy + 38) + ', 46 78, 45 104" fill="none" stroke="#FFF3D6" stroke-width="1.7"/>'
            + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="17" ry="21" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.6"/>'
            + '<ellipse cx="' + (cx - 6) + '" cy="' + (cy - 8) + '" rx="5" ry="8" fill="#FFFFFF" opacity=".55" transform="rotate(-18 ' + (cx - 6) + ' ' + (cy - 8) + ')"/>'
            + '<path d="M' + (cx - 4) + ' ' + (cy + 20) + ' L' + (cx + 4) + ' ' + (cy + 20) + ' L' + cx + ' ' + (cy + 27) + ' Z" fill="' + stroke + '"/></g>';
    }
    var bunch = '<svg viewBox="0 0 90 118"><g class="hol-in-bunch">'
        + balloon(24, 34, '#FF9933', '#9A4A00', 0)
        + balloon(66, 30, '#138808', '#075A04', -0.7)
        + balloon(45, 18, '#FFFFFF', '#8A8A92', -1.4)
        + '<circle cx="45" cy="106" r="4.5" fill="#FFD200" stroke="#8A6400" stroke-width="2"/>'
        + '<path d="M45 110 l-5 7 M45 110 l5 7" stroke="#FFD200" stroke-width="2.4" stroke-linecap="round"/>'
        + '</g></svg>';
    return rdHolidayBottomHTML('hol-bc-balloons', bunch);
}

function rdHolidayPumpkinSVG() {
    return '<svg class="hol-cap" data-aspect="0.833" viewBox="0 0 120 100" aria-hidden="true">'
        + '<defs><radialGradient id="hol-pk-g" cx=".42" cy=".38" r=".85">'
        + '<stop offset="0" stop-color="#FFB347"/><stop offset=".6" stop-color="#F97316"/>'
        + '<stop offset="1" stop-color="#C2410C"/></radialGradient></defs>'
        + '<path d="M57 18 C56 9 61 4 69 3 C68 10 65 15 64 20 Z" fill="#3F6212" stroke="#0B0B0D" stroke-width="4" stroke-linejoin="round"/>'
        + '<ellipse cx="60" cy="58" rx="48" ry="38" fill="url(#hol-pk-g)" stroke="#0B0B0D" stroke-width="6"/>'
        + '<path d="M38 26 C28 44 28 72 38 90 M82 26 C92 44 92 72 82 90" fill="none" stroke="#9A3412" stroke-width="3" opacity=".55"/>'
        + '<g fill="#FFE066" stroke="#0B0B0D" stroke-width="3.5" stroke-linejoin="round">'
        + '<path d="M34 48 L47 48 L40 36 Z"/><path d="M73 48 L86 48 L80 36 Z"/>'
        + '<path d="M55 58 L65 58 L60 50 Z"/>'
        + '<path d="M32 66 L42 74 L50 66 L58 76 L66 66 L74 74 L88 64 L82 82 C68 90 48 90 38 80 Z"/></g></svg>';
}

// Cobwebs + spiders, top two corners, behind the tiles.
function rdHolidayWebsHTML() {
    function web(cx, dir) {
        var g = '', R = 118, angs = [0, 22, 45, 68, 90], i, a, x, y;
        for (i = 0; i < angs.length; i++) {
            a = angs[i];
            x = cx + dir * R * Math.cos(a * Math.PI / 180); y = R * Math.sin(a * Math.PI / 180);
            g += '<line x1="' + cx + '" y1="0" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '"/>';
        }
        var radii = [30, 55, 82, 108];
        for (var ri = 0; ri < radii.length; ri++) {
            var r = radii[ri], d = '';
            for (i = 0; i < angs.length; i++) {
                a = angs[i];
                x = cx + dir * r * Math.cos(a * Math.PI / 180); y = r * Math.sin(a * Math.PI / 180);
                if (i) {
                    var qx = cx + dir * (r - 9) * Math.cos((a - 11) * Math.PI / 180);
                    var qy = (r - 9) * Math.sin((a - 11) * Math.PI / 180);
                    d += ' Q' + qx.toFixed(1) + ',' + qy.toFixed(1) + ' ' + x.toFixed(1) + ',' + y.toFixed(1);
                } else d += 'M' + x.toFixed(1) + ',' + y.toFixed(1);
            }
            g += '<path d="' + d + '" fill="none"/>';
        }
        return '<g stroke="#D8D8E0" stroke-width="1.3" opacity=".5" fill="none">' + g + '</g>';
    }
    function spider(x, len, cls) {
        var legs = '', sd, i;
        for (sd = -1; sd <= 1; sd += 2) for (i = 0; i < 4; i++) {
            var y = len + 4 + i * 3.2;
            legs += '<path d="M' + x + ',' + y + ' q' + (sd * 9) + ',' + (-4 + i * 2) + ' ' + (sd * 13) + ',' + (3 + i * 3) + '" fill="none" stroke="#26262E" stroke-width="2.2" stroke-linecap="round"/>';
        }
        return '<g class="hol-spider ' + cls + '" style="transform-origin:' + x + 'px 0px">'
            + '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + len + '" stroke="#D8D8E0" stroke-width="1.2" opacity=".7"/>'
            + legs
            + '<ellipse cx="' + x + '" cy="' + (len + 12) + '" rx="7.5" ry="9" fill="#1A1A1E" stroke="#4A4A55" stroke-width="1.5"/>'
            + '<circle cx="' + x + '" cy="' + (len + 3) + '" r="4.6" fill="#1A1A1E" stroke="#4A4A55" stroke-width="1.5"/>'
            + '<circle cx="' + (x - 1.8) + '" cy="' + (len + 2) + '" r="1.1" fill="#FF8C1A"/><circle cx="' + (x + 1.8) + '" cy="' + (len + 2) + '" r="1.1" fill="#FF8C1A"/></g>';
    }
    return '<div class="hol-layer hol-webs" aria-hidden="true"><svg viewBox="0 0 412 150" preserveAspectRatio="none">'
        + web(2, 1) + web(410, -1) + spider(34, 66, '') + spider(378, 52, 'r') + '</svg></div>';
}

function rdHolidayLeavesHTML() {
    var cols = ['#D97706', '#B45309', '#DC2626', '#F59E0B', '#92400E', '#EA580C'];
    var s = '';
    for (var i = 0; i < 26; i++) {
        var left = (i * 37.7 + 11) % 96;
        var size = 10 + ((i * 7) % 9);
        var dur = 18 + ((i * 13) % 12); // v126 slow TG leaves 18-29s
        var delay = -((i * 4.1) % 26);
        var sway = (i % 2 ? 1 : -1) * (10 + (i % 5) * 5);
        var o = 0.45 + ((i * 11) % 45) / 100;
        s += '<svg class="hol-leaf" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" style="left:' + left + '%;--sway:' + sway + 'px;--o:' + o + ';animation-duration:' + dur + 's;animation-delay:' + delay + 's">'
            + '<path d="M12 1 C19 6 21 13 12 22 C3 13 5 6 12 1 Z" fill="' + cols[i % cols.length] + '"/>'
            + '<path d="M12 3 L12 21" stroke="rgba(0,0,0,.35)" stroke-width="1.4"/></svg>';
    }
    return '<div class="hol-layer hol-leaves" aria-hidden="true">' + s + '</div>';
}

// Round turkey B (v126): standard cap indent on the first
// playable tile, -12deg like the Christmas cap (Sankar
// option B — top-left, orientation fixed).
function rdHolidayTurkeySVG() {
    var angles = [-42, -26, -10, 6, 22, 38];
    var cols = ['#B45309', '#DC2626', '#F59E0B', '#92400E', '#F59E0B', '#DC2626'];
    var feathers = '';
    for (var i = 0; i < angles.length; i++) {
        feathers += '<ellipse cx="60" cy="44" rx="10" ry="30" fill="' + cols[i] + '" stroke="#0B0B0D" stroke-width="3.5" transform="rotate(' + angles[i] + ' 60 72)"/>';
    }
    return '<svg class="hol-cap" data-aspect="0.80" viewBox="0 0 120 96" aria-hidden="true">'
        + feathers
        + '<circle cx="60" cy="64" r="29" fill="#8A5A2B" stroke="#0B0B0D" stroke-width="5"/>'
        + '<ellipse cx="60" cy="72" rx="17" ry="14" fill="#A9713A"/>'
        + '<circle cx="60" cy="42" r="14" fill="#A9713A" stroke="#0B0B0D" stroke-width="4"/>'
        + '<circle cx="55" cy="39" r="2.4" fill="#0B0B0D"/><circle cx="65" cy="39" r="2.4" fill="#0B0B0D"/>'
        + '<path d="M53 45 L67 45 L60 53 Z" fill="#F59E0B" stroke="#0B0B0D" stroke-width="3" stroke-linejoin="round"/>'
        + '<path d="M63 52 q7 3 4 11 q-6 2 -7 -5 Z" fill="#DC2626" stroke="#0B0B0D" stroke-width="3"/></svg>';
}


// ---- v125 helpers -------------------------------------------------
// Four-leaf clover cap (Sankar: 4 leaves, not a 3-leaf shamrock).
function rdHolidayCloverSVG() {
    return '<svg class="hol-cap" data-aspect="0.95" viewBox="0 0 120 114" aria-hidden="true">'
        + '<g fill="#1FA84F" stroke="#063B1B" stroke-width="5">'
        + '<circle cx="40" cy="34" r="23"/><circle cx="80" cy="34" r="23"/>'
        + '<circle cx="40" cy="72" r="23"/><circle cx="80" cy="72" r="23"/></g>'
        + '<path d="M60 78 C58 94 48 104 32 110" fill="none" stroke="#1FA84F" stroke-width="9" stroke-linecap="round"/>'
        + '<circle cx="32" cy="26" r="7" fill="#7DE8A3" opacity=".85"/>'
        + '<circle cx="72" cy="26" r="6" fill="#7DE8A3" opacity=".6"/></svg>';
}

// Bunny-ears cap, bright variant C: shifted further left/up
// (data-dx .52 / data-dy .92) so the prefilled letter is clear.
function rdHolidayBunnySVG() {
    return '<svg class="hol-cap" data-aspect="0.98" data-dx="0.52" data-dy="0.92" viewBox="0 0 120 117.6" aria-hidden="true">'
        + '<g stroke="#2B1035" stroke-width="5.5">'
        + '<ellipse cx="38" cy="42" rx="16" ry="40" transform="rotate(-13 38 42)" fill="#FFFFFF"/>'
        + '<ellipse cx="82" cy="42" rx="16" ry="40" transform="rotate(13 82 42)" fill="#FFFFFF"/></g>'
        + '<ellipse cx="38" cy="44" rx="8" ry="29" transform="rotate(-13 38 44)" fill="#FF2E88"/>'
        + '<ellipse cx="82" cy="44" rx="8" ry="29" transform="rotate(13 82 44)" fill="#FF2E88"/>'
        + '<path d="M18 92 C28 74 92 74 102 92 C96 106 24 106 18 92Z" fill="#FFD400" stroke="#2B1035" stroke-width="5.5"/>'
        + '<circle cx="38" cy="91" r="5" fill="#00D5D8"/><circle cx="60" cy="95" r="5" fill="#FF2E88"/>'
        + '<circle cx="82" cy="91" r="5" fill="#9B5DE5"/></svg>';
}

// Diya cap: slightly smaller and shifted further left than the
// standard indent so the flame sits between the prefilled
// letters (approved render placement: 108% tile, -0.48w/-0.74h).
function rdHolidayDiyaSVG() {
    return '<svg class="hol-cap" data-aspect="0.85" data-w="1.08" data-dx="0.48" data-dy="0.74" viewBox="0 0 120 102" aria-hidden="true">'
        + '<ellipse cx="60" cy="82" rx="48" ry="17" fill="#8A3B12" stroke="#3A1A05" stroke-width="6"/>'
        + '<path d="M14 78 Q60 104 106 78 L98 94 Q60 112 22 94Z" fill="#C65A1E" stroke="#3A1A05" stroke-width="5"/>'
        + '<ellipse cx="60" cy="76" rx="42" ry="12" fill="#E07B2A"/>'
        + '<g class="hol-diya-flame"><path d="M60 8 C76 30 74 52 60 66 C46 52 44 30 60 8Z" fill="#FFB020" style="filter:drop-shadow(0 0 10px #FF9500)"/>'
        + '<path d="M60 30 C69 42 68 54 60 62 C52 54 51 42 60 30Z" fill="#FFF3C4"/></g>'
        + '<circle cx="60" cy="70" r="4" fill="#3A1A05"/></svg>';
}

// Diwali ground fountains (anar flowerpots): BOTTOM two board
// corners only (Sankar removed the top pair). Sparks spray up
// in a cone and droop, continuous and gentle, behind tiles.
function rdHolidayFountainsHTML() {
    function fountain(pos) {
        var sparks = '', N = 20;
        for (var i = 0; i < N; i++) {
            var spread = (i / (N - 1) - .5) * 2;
            var dx = Math.round(spread * 34);
            var dy = -Math.round(62 + (1 - Math.abs(spread)) * 52 + ((i * 13) % 13));
            var delay = ((i * .61) % 3).toFixed(2), dur = (2.6 + ((i * 7) % 5) * .25).toFixed(2); // v126 gentle fountains
            var col = ['#FFD98A', '#FFF3C4', '#FFC46B', '#FFFDF4'][i % 4];
            sparks += '<span class="hol-f-spark" style="--dx:' + dx + 'px;--dy:' + dy + 'px;background:' + col
                + ';animation-delay:' + delay + 's;animation-duration:' + dur + 's"></span>';
        }
        var pot = '<svg viewBox="0 0 26 22"><path d="M4 4 L22 4 L18.5 20 L7.5 20Z" fill="#B91C1C" stroke="#450A0A" stroke-width="1.6" stroke-linejoin="round"/>'
            + '<path d="M5.6 9 L20.4 9 M6.8 14.5 L19.2 14.5" stroke="#F5B83D" stroke-width="2.2"/>'
            + '<ellipse cx="13" cy="4" rx="9" ry="2.6" fill="#7F1D1D" stroke="#450A0A" stroke-width="1.4"/>'
            + '<ellipse cx="13" cy="3.6" rx="5.5" ry="1.6" fill="#FFD98A"/></svg>';
        return '<div class="hol-fountain" style="' + pos + '"><span class="hol-f-glow"></span>' + sparks + pot + '</div>';
    }
    return '<div class="hol-layer hol-fountains" aria-hidden="true">'
        + fountain('left:7px;bottom:7px') + fountain('right:7px;bottom:7px') + '</div>';
}

// Easter Sunday by the Anonymous Gregorian computus.
function rdHolidayEaster(year) {
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4;
    var f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31);
    var day = ((h + l - 7 * m + 114) % 31) + 1;
    return { month: month, day: day };
}

// Diwali (Lakshmi Puja) dates, BOTH the US and India days —
// Sankar chose to show the dressing on both when they differ.
// 25-year table 2026-2050 (v126). US = US Eastern (Cary/Raleigh
// NC), India = New Delhi. 2026-2034 verified directly on Drik
// Panchang (Cary NC + New Delhi pages); timeanddate India list
// matches 2026-2031. 2035-2050 cross-checked across independent
// panchangs (Kundli Milan Jyotish, PanchangGuru, Shiv Panchang,
// mpanchang, DiwaliCountdown) + Amavasya/Pradosh timings, with
// direct US-city confirmations for most split years. Edge
// years: 2034/2044 some US western cities observe a day
// earlier (table uses Eastern); 2046/2050 India majority /
// second-evening-rule dates used. Extend before 2050 runs out.
var rdHolidayDiwali = {
    2026: [[11, 8]],
    2027: [[10, 28], [10, 29]],
    2028: [[10, 17]],
    2029: [[11, 5]],
    2030: [[10, 25], [10, 26]],
    2031: [[11, 13], [11, 14]],
    2032: [[11, 2]],
    2033: [[10, 22]],
    2034: [[11, 10]],
    2035: [[10, 30]],
    2036: [[10, 18]],
    2037: [[11, 6], [11, 7]],
    2038: [[10, 27]],
    2039: [[11, 15]],
    2040: [[11, 3], [11, 4]],
    2041: [[10, 24]],
    2042: [[11, 11], [11, 12]],
    2043: [[10, 31], [11, 1]],
    2044: [[10, 20]],
    2045: [[11, 7], [11, 8]],
    2046: [[10, 28], [10, 29]],
    2047: [[10, 18]],
    2048: [[11, 5]],
    2049: [[10, 25], [10, 26]],
    2050: [[11, 13], [11, 14]]
};


// Bottom-corner ornaments (Sankar approved Valentine paired
// hearts + St Patrick pots of gold; Easter tulips not approved).
function rdHolidayBottomHTML(cls, art) {
    return '<div class="hol-layer hol-bc-layer" aria-hidden="true">'
        + '<div class="hol-bc hol-bc-l ' + cls + '">' + art + '</div>'
        + '<div class="hol-bc hol-bc-r ' + cls + '">' + art + '</div></div>';
}
function rdHolidayBottomHeartsHTML() {
    function heart(x, y, s, fill) {
        return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 26 C-26 6 -32 -6 -26 -16 C-20 -25 -6 -24 0 -13 C6 -24 20 -25 26 -16 C32 -6 26 6 0 26Z" fill="' + fill + '" stroke="#0B0B0D" stroke-width="4" stroke-linejoin="round"/>';
    }
    return rdHolidayBottomHTML('hol-bc-hearts',
        '<svg viewBox="0 0 100 84">' + heart(36, 48, 1.05, '#E0234A') + heart(68, 40, .78, '#FF7A93')
        + '<ellipse cx="25" cy="34" rx="7" ry="4" transform="rotate(-28 25 34)" fill="#fff" opacity=".55"/></svg>');
}
function rdHolidayBottomPotsHTML() {
    function spark(x, y, s, d) {
        return '<path class="hol-bc-spark" style="animation-delay:' + d + 's" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2Z" fill="#FFE28A"/>';
    }
    return rdHolidayBottomHTML('hol-bc-pot',
        '<svg viewBox="0 0 100 88">' + spark(18, 16, 1, 0) + spark(82, 12, .8, .5) + spark(52, 6, .65, 1)
        + '<circle cx="34" cy="34" r="10" fill="#F5B83D" stroke="#8A5A00" stroke-width="2.5"/>'
        + '<circle cx="52" cy="29" r="11" fill="#FFD166" stroke="#8A5A00" stroke-width="2.5"/>'
        + '<circle cx="69" cy="34" r="10" fill="#F5B83D" stroke="#8A5A00" stroke-width="2.5"/>'
        + '<text x="52" y="34" text-anchor="middle" font-size="13" font-weight="bold" fill="#8A5A00">$</text>'
        + '<path d="M20 40 L80 40 C80 66 70 80 50 80 C30 80 20 66 20 40Z" fill="#23232A" stroke="#0B0B0D" stroke-width="4"/>'
        + '<rect x="15" y="34" width="70" height="11" rx="5" fill="#34343F" stroke="#0B0B0D" stroke-width="3.5"/>'
        + '<ellipse cx="36" cy="58" rx="7" ry="12" transform="rotate(14 36 58)" fill="#fff" opacity=".18"/></svg>');
}


function rdHolidayBottomEggsHTML() {
    function miniEgg(x, y, s, base, band, dot) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">'
            + '<path d="M0 -34 C16 -34 25 -14 25 2 C25 18 14 26 0 26 C-14 26 -25 18 -25 2 C-25 -14 -16 -34 0 -34Z" fill="' + base + '" stroke="#2B1035" stroke-width="4"/>'
            + '<path d="M-24 -6 l8-7 8 7 8-7 8 7 8-7 8 7" fill="none" stroke="' + band + '" stroke-width="5"/>'
            + '<circle cx="-9" cy="12" r="4.5" fill="' + dot + '"/><circle cx="9" cy="15" r="4.5" fill="' + dot + '"/></g>';
    }
    return rdHolidayBottomHTML('hol-bc-eggs',
        '<svg viewBox="0 0 100 96">' + miniEgg(30, 58, 1, '#00D5D8', '#FFD400', '#FF2E88')
        + miniEgg(70, 64, .82, '#FF2E88', '#FFFFFF', '#FFD400')
        + '<path d="M4 94 C10 80 15 80 17 94 M24 94 C28 78 35 78 37 94 M48 94 C52 80 58 80 60 94 M72 94 C76 79 82 79 84 94 M88 94 C91 83 96 83 97 94" fill="none" stroke="#1FC95E" stroke-width="5" stroke-linecap="round"/></svg>');
}

// Cap follows the first playable tile through fit/resize/zoom.
// Board-content coordinates (scroll offsets included) so while
// zoomed it scrolls with its tile. Also stretches the snow /
// fireworks layer over the zoomed scroll content; unzoomed the
// layer is exactly the panel. No-op when no cap/layer exists
// (every non-holiday load, and Jan 1 for the cap part).
function rdHolidayPlaceCap() {
    var board = document.getElementById("board");
    if (!board) { return; }
    var layers = board.querySelectorAll(".xmas-snow, .nyf-layer, .hol-balloons, .hol-leaves, .hol-fountains, .hol-bc-layer, .hol-maple-layer, .hol-chakra-layer");
    for (var li = 0; li < layers.length; li++) {
        layers[li].style.height = document.body.classList.contains("rd-zoomed")
            ? board.scrollHeight + "px" : "";
    }
    var cap = board.querySelector(".xmas-cap, .hol-cap");
    var tile = document.getElementById("2-0");
    if (!cap || !tile) { return; }
    var b = board.getBoundingClientRect(), t = tile.getBoundingClientRect();
    if (!(t.width > 0)) { return; }
    var anchor = cap.getAttribute("data-anchor");
    if (anchor === "gutter") {
        // Jan 10 candle: outside the play area, centred in the
        // left gutter clear of every tile; shrinks to fit a
        // narrow gutter rather than overlapping tiles.
        var gutter = t.left - b.left + board.scrollLeft;
        var cw = Math.min(t.width * 1.35, (gutter - 6) / 1.16);
        if (!(cw > 0)) { cw = t.width; }
        cap.style.width = cw + "px";
        cap.style.height = cw + "px";
        cap.style.left = ((gutter - cw) / 2) + "px";
        cap.style.top = (t.top - b.top + board.scrollTop + t.height / 2 - cw / 2) + "px";
        return;
    }
    var aspect = parseFloat(cap.getAttribute("data-aspect") || "0.767");
    var w = t.width * parseFloat(cap.getAttribute("data-w") || "1.17"), h = w * aspect;
    cap.style.width = w + "px";
    cap.style.height = h + "px";
    cap.style.left = (t.left - b.left + board.scrollLeft
        - w * parseFloat(cap.getAttribute("data-dx") || "0.32")) + "px";
    cap.style.top = (t.top - b.top + board.scrollTop
        - h * parseFloat(cap.getAttribute("data-dy") || "0.80")) + "px";
}

function rdHolidayNewYearSequence() {
    var letters = document.querySelectorAll(".nyl-letter");
    var sign = document.querySelector(".nyl-sign");
    var fireworks = document.querySelector(".nyf-layer");
    if (!sign || !letters.length) { return; }
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
        letters.forEach(function (el) { el.classList.add("on"); });
        sign.classList.add("all", "steady");
        return; // no fireworks under reduced motion
    }
    // Wait out any modal/popup so the once-only sequence is seen.
    if ((typeof anyModalOpen === "function" && anyModalOpen())
        || document.querySelector(".dynamite-popup")) {
        setTimeout(rdHolidayNewYearSequence, 700);
        return;
    }
    letters.forEach(function (el, i) {
        setTimeout(function () { el.classList.add("on"); }, 350 + i * 250);
    });
    var allAt = 350 + letters.length * 250;
    setTimeout(function () { sign.classList.add("all"); }, allAt);
    setTimeout(function () {
        sign.classList.add("steady"); // stays lit — no reset/dim
        if (fireworks) { fireworks.classList.add("show"); }
    }, allAt + 1200);
}

function rdInitHoliday() {
    if (rdHolidayDone) { return; }
    var now = new Date();
    var month = now.getMonth() + 1, date = now.getDate(), year = now.getFullYear();
    var isChristmas = month === 12 && date === 25;
    var isNewYear = month === 1 && date === 1;
    var isAnniversary = month === 1 && date === 10;
    var isValentine = month === 2 && date === 14;
    var isCanada = month === 7 && date === 1;
    var isJuly4 = month === 7 && date === 4;
    var isIndia = month === 8 && date === 15;
    var isHalloween = month === 10 && date === 31;
    // Thanksgiving: 4th Thursday of November, computed.
    var nov1Dow = new Date(year, 10, 1).getDay();
    var thanksgivingDate = 1 + ((4 - nov1Dow + 7) % 7) + 21;
    var isThanksgiving = month === 11 && date === thanksgivingDate;
    var isStPatrick = month === 3 && date === 17;
    var easter = rdHolidayEaster(year);
    var isEaster = month === easter.month && date === easter.day;
    var diwaliDays = rdHolidayDiwali[year] || [];
    var isDiwali = diwaliDays.some(function (md) {
        return month === md[0] && date === md[1];
    });
    if (!isChristmas && !isNewYear && !isAnniversary && !isValentine
        && !isCanada && !isJuly4 && !isIndia && !isHalloween && !isThanksgiving
        && !isStPatrick && !isEaster && !isDiwali) { return; }
    var board = document.getElementById("board");
    if (!board || !document.getElementById("2-0")) { return; }
    rdHolidayDone = true;
    document.body.classList.add("rd-holiday");
    if (isChristmas) {
        board.insertAdjacentHTML("afterbegin", rdHolidaySnowHTML());
        board.insertAdjacentHTML("afterbegin", rdHolidayLightsHTML());
        board.insertAdjacentHTML("beforeend", rdHolidayCapSVG());
        rdHolidayPlaceCap();
    } else if (isNewYear) {
        board.insertAdjacentHTML("afterbegin", rdHolidayFireworksHTML());
        board.insertAdjacentHTML("beforeend", rdHolidaySignHTML());
        rdHolidayNewYearSequence();
    } else if (isAnniversary) {
        board.insertAdjacentHTML("afterbegin", rdHolidayBalloonsHTML());
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML(
            [{ fill: '#FFE9B8', glow: '#FFD98A', hi: '#FFFDF4' }], '#2E7D4F'));
        board.insertAdjacentHTML("beforeend", rdHolidayCandleSVG(year - 2026));
        rdHolidayPlaceCap();
    } else if (isValentine) {
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML(
            [{ fill: '#FF3B47', glow: '#FF2D55', hi: '#FFE3E8' }], '#6E1423'));
        board.insertAdjacentHTML("beforeend", rdHolidayHeartSVG());
        board.insertAdjacentHTML("beforeend", rdHolidayBottomHeartsHTML());
        rdHolidayPlaceCap();
    } else if (isCanada) {
        board.insertAdjacentHTML("afterbegin", rdHolidayMapleLeavesHTML());
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML([
            { fill: '#E11D2E', glow: '#E11D2E', hi: '#FFFDF4' },
            { fill: '#FFFFFF', glow: '#FFF3D6', hi: '#FFFFFF' }], '#4A2020'));
        board.insertAdjacentHTML("beforeend", rdHolidayFlagSVG('canada'));
        rdHolidayPlaceCap();
    } else if (isJuly4) {
        board.insertAdjacentHTML("afterbegin", rdHolidayFireworks2HTML(
            ['#FF3B47', '#FFFFFF', '#3B82F6'],
            ['rgba(255,59,71,.9)', 'rgba(255,255,255,.9)', 'rgba(59,130,246,.9)'],
            20260704));
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML([
            { fill: '#FF3B47', glow: '#FF2D55', hi: '#FFE3E8' },
            { fill: '#FFFFFF', glow: '#FFF3D6', hi: '#FFFFFF' },
            { fill: '#3B82F6', glow: '#2E7CF6', hi: '#DCEBFF' }], '#3A3A44'));
        board.insertAdjacentHTML("beforeend", rdHolidayFlagSVG('usa'));
        rdHolidayPlaceCap();
        rdHolidayFireworksShow();
    } else if (isIndia) {
        board.insertAdjacentHTML("afterbegin", rdHolidayChakraHTML());
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML([
            { fill: '#FF9933', glow: '#FF9933', hi: '#FFFDF4' },
            { fill: '#FFFFFF', glow: '#FFF3D6', hi: '#FFFFFF' },
            { fill: '#2FA84F', glow: '#2FA84F', hi: '#FFFDF4' }], '#3A2E1A'));
        board.insertAdjacentHTML("beforeend", rdHolidayFlagSVG('india'));
        board.insertAdjacentHTML("beforeend", rdHolidayBottomBalloonsHTML());
        rdHolidayPlaceCap();
        var chakraWrap = board.querySelector(".hol-chakra-wrap");
        if (chakraWrap) {
            var chakraDone = function () { chakraWrap.classList.add("hol-chakra-done"); };
            chakraWrap.addEventListener("animationend", function (e) {
                if (e.animationName === "hol-chakra-pulse") { chakraDone(); }
            });
            setTimeout(chakraDone, 8100); // fallback: gone after 3 slow pulses
        }
    } else if (isHalloween) {
        // 2043: Diwali (US day) falls on Halloween — combine:
        // pumpkin/webs/orange lights + Diwali ground fountains.
        if (isDiwali) { board.insertAdjacentHTML("afterbegin", rdHolidayFountainsHTML()); }
        board.insertAdjacentHTML("afterbegin", rdHolidayWebsHTML());
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML(
            [{ fill: '#FF8C1A', glow: '#FF8C1A', hi: '#FFE9C9' }], '#4A2A10'));
        board.insertAdjacentHTML("beforeend", rdHolidayPumpkinSVG());
        rdHolidayPlaceCap();
    } else if (isThanksgiving) {
        board.insertAdjacentHTML("afterbegin", rdHolidayLeavesHTML());
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML([
            { fill: '#F59E0B', glow: '#F59E0B', hi: '#FFFDF4' },
            { fill: '#F5B83D', glow: '#FFD98A', hi: '#FFFDF4' },
            { fill: '#FFF3D6', glow: '#FFE9B8', hi: '#FFFDF4' }], '#5C3A12'));
        board.insertAdjacentHTML("beforeend", rdHolidayTurkeySVG());
        rdHolidayPlaceCap();
    } else if (isStPatrick) {
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML([
            { fill: '#22C55E', glow: '#22C55E', hi: '#FFFDF4' },
            { fill: '#86EFAC', glow: '#86EFAC', hi: '#FFFDF4' },
            { fill: '#F5B83D', glow: '#F5B83D', hi: '#FFFDF4' }], '#14532D'));
        board.insertAdjacentHTML("beforeend", rdHolidayCloverSVG());
        board.insertAdjacentHTML("beforeend", rdHolidayBottomPotsHTML());
        rdHolidayPlaceCap();
    } else if (isEaster) {
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML([
            { fill: '#FF2E88', glow: '#FF2E88', hi: '#FFFFFF' },
            { fill: '#00D5D8', glow: '#00D5D8', hi: '#FFFFFF' },
            { fill: '#FFD400', glow: '#FFD400', hi: '#FFFFFF' },
            { fill: '#3DDC68', glow: '#3DDC68', hi: '#FFFFFF' },
            { fill: '#9B5DE5', glow: '#9B5DE5', hi: '#FFFFFF' },
            { fill: '#FF7B00', glow: '#FF7B00', hi: '#FFFFFF' }], '#3D2B4F', true));
        board.insertAdjacentHTML("beforeend", rdHolidayBunnySVG());
        board.insertAdjacentHTML("beforeend", rdHolidayBottomEggsHTML());
        rdHolidayPlaceCap();
    } else if (isDiwali) {
        board.insertAdjacentHTML("afterbegin", rdHolidayFountainsHTML());
        board.insertAdjacentHTML("afterbegin", rdHolidayLights2HTML(
            [{ fill: '#FFE9B8', glow: '#FFD98A', hi: '#FFFDF4' }], '#3A3A42'));
        board.insertAdjacentHTML("beforeend", rdHolidayDiyaSVG());
        rdHolidayPlaceCap();
    }
}

// REDESIGN v71: one late strip pass after load, catching any pool a
// browser's post-load settling (toolbar, font metrics) leaves behind.
window.addEventListener("load", function() { setTimeout(rdStripPoolPass, 900); });
// =========================
// REDESIGN v54: the nav TIMER button. Timed Mode moved from the bottom
// toggle row into the middle of the nav (Help · Email · Timer · Support ·
// Stats). Arming writes the SAME state his toggle wrote
// (localStorage.clhardmode) and reloads exactly like his change handler
// did, so initialize()/restoreMomentumTimer() and every downstream timed
// behaviour (time-up life loss, timed bonuses, dynamite awards) run
// through his original code paths — no parallel state, no parallel timer.
// The button's fill is painted by updateMomentumBar() itself
// (paintTimedButton below), from the same percent his momentum bar used,
// with his own stage thresholds (>40% green, >20% yellow, else red) in
// the game's theme colours.
// REDESIGN v55: while armed, the button's label is the live countdown
// (his momentumTime, 60 -> 0, reset by his own rules) beside the clock
// icon; once enabled the button takes no clicks at all (it mimics the
// momentum bar — the v54 disable-offer popup path is removed); and at
// game end the button reverts to the plain "Timer" label with the fill
// cleared, grey and locked for the day.
function timedGameFinished() {
    return localStorage.getItem('gameovercl' + days) == "1";
}

// REDESIGN v55: one place owns the button's label + fill housekeeping.
//   finished (in-page gameOver, or today's gameovercl flag on restore)
//       -> label back to "Timer", fill cleared, grey locked look
//   armed, game running or not -> label is the live countdown: his
//       momentumTime seconds, the same value updateMomentumBar paints
//   otherwise -> plain "Timer" label
function renderTimedButtonChrome(btn) {
    var label = btn.querySelector(".nav-label");
    var fill = btn.querySelector(".timed-fill");
    if (gameOver || timedGameFinished()) {
        if (label) label.textContent = "Timer";
        if (fill) { fill.style.width = "0%"; fill.style.backgroundColor = "transparent"; }
        return true;
    }
    if (label && localStorage.clhardmode == 1) {
        label.textContent = String(Math.max(0, momentumTime));
    }
    return false;
}

// The button's state, from his existing state only:
//   fresh day, not armed            -> normal nav button (tap opens the popup)
//   armed, game not started         -> ON look + countdown; taps do NOTHING
//                                      (v55: it mimics the momentum bar,
//                                      which takes no clicks — no disable offer)
//   started, not armed              -> locked for the day (dimmed, dead)
//   started, armed                  -> live timer display; taps do nothing
//   today's game finished           -> "Timer" label, fill cleared, locked
function syncTimedButton() {
    var btn = document.getElementById("timedbutton");
    if (!btn) return;
    var armed = localStorage.clhardmode == 1;
    var started = localStorage.clgamestarted == 1;
    var over = timedGameFinished() || gameOver;
    btn.classList.toggle("timed-armed", armed && !over);
    btn.classList.toggle("timed-live", armed && started && !over);
    btn.classList.toggle("timed-locked", over || (started && !armed));
    renderTimedButtonChrome(btn);
}

function paintTimedButton(percent) {
    var btn = document.getElementById("timedbutton");
    if (!btn) return;
    // REDESIGN v55: game end reverts the button — "Timer", no fill, no
    // number, locked grey — instead of v54's frozen final fill. (His
    // end paths call updateMomentumBar() after gameOver is set, with
    // momentumTime reset to 60, so this guard is what they land on.)
    if (renderTimedButtonChrome(btn)) {
        btn.classList.add("timed-locked");
        btn.classList.remove("timed-armed", "timed-live");
        return;
    }
    var fill = btn.querySelector(".timed-fill");
    if (fill) {
        var color;
        if (percent > 40) color = "rgba(61,220,104,0.45)";      // his bar: >40% -> green (theme #3DDC68)
        else if (percent > 20) color = "rgba(245,184,61,0.50)"; // his bar: >20% -> yellow (theme #F5B83D)
        else color = "rgba(255,90,90,0.55)";                    // his bar: else -> red (theme wrong red #FF5A5A)
        fill.style.width = percent + "%";
        fill.style.backgroundColor = color;
    }
}

function flashTimedButton() {
    var btn = document.getElementById("timedbutton");
    if (!btn) return;
    var fill = btn.querySelector(".timed-fill");
    if (fill) fill.style.backgroundColor = "#ff0000"; // same #ff0000 flash as flashBarRed; updateMomentumBar repaints 500ms later
}

// REDESIGN v59: is any modal/popup open right now? The Timer button
// must behave like every other nav button while one is — his modals
// lay their scrim over the nav, and this guard is the second half of
// the fix (the stacking half is the #timedbutton z-index rule in
// chnlnk.css): a click that somehow still reaches the button while
// a modal is up does nothing. Covers the class-based modal families
// (Help / Summary / hint / add / time / past + the timed popup
// itself), the full-screen popups (name, feedback, net saver, streak) and the
// dynamically built ones (name edit, life trade). Transient toasts
// (Safety Net, dynamite, mystery) are NOT modals — the other nav
// buttons stay live under them, so Timer does too.
function anyModalOpen() {
    if (document.querySelector(".modal.active, .summary.active, .hintmodal.active, .addmodal.active, .timemodal.active, .pastmodal.active")) return true;
    var np = document.getElementById("namePopup");
    if (np && !np.classList.contains("hidden")) return true;
    var fp = document.getElementById("feedbackPopup");
    if (fp && !fp.classList.contains("hidden")) return true;
    var ns = document.getElementById("netSaverPopup");
    if (ns && !ns.classList.contains("hidden")) return true;
    var sp = document.getElementById("streakPopup");
    if (sp && !sp.classList.contains("hidden")) return true;
    if (document.getElementById("nameEditContainer")) return true;
    if (document.getElementById("life-trade-modal")) return true;
    return false;
}

function openTimedPopup() {
    var popup = document.getElementById("timedmodal");
    if (!popup) return;
    // REDESIGN v55: the popup only ever asks to ENABLE. Once enabled
    // there is no disable offer — the button takes no clicks at all.
    document.getElementById("timed-question").innerText = "Do you want to enable the timed mode?";
    openModal(popup);
    pauseMomentumTimer(); // his modal rule: opening a modal pauses the momentum timer
    modalhide();
}

function closeTimedPopup() {
    var popup = document.getElementById("timedmodal");
    if (!popup) return;
    closeModal(popup);
    resumeMomentumTimer();
    modalshow();
}

// REDESIGN v54: the mockup's board shake on a wrong guess (.board.shake:
// shake .45s ease, ±8px decaying). Re-triggered the mockup's own way —
// remove the class, force reflow, re-add — so consecutive wrong guesses
// shake every time. His game only ever shook the dynamite button and an
// unused .shaketile class; the board itself never shook.
function shakeBoard() {
    var board = document.getElementById("board");
    if (!board) return;
    board.classList.remove("board-shake");
    void board.offsetWidth;
    board.classList.add("board-shake");
}

(function() {
    var btn = document.getElementById("timedbutton");
    if (btn) {
        btn.addEventListener("click", function() {
            if (anyModalOpen()) return; // REDESIGN v59: dead while any modal is open — same as the other nav buttons
            if (btn.classList.contains("timed-locked")) return; // disabled for the day
            // REDESIGN v55 (Sankar): once timed mode is ENABLED the
            // button mimics the momentum bar — it is a display, and a
            // display takes no clicks. No popup, no disable, nothing.
            if (localStorage.clhardmode == 1) return;
            if (localStorage.clgamestarted == 1) return;        // game started unarmed — locked for the day
            // REDESIGN v67: the confirmation is one-time. A player who
            // has already confirmed once (clTimedAck, set only by the
            // Yes handler below) arms directly — the identical writes
            // and reload as tapping Yes, with no popup at all.
            if (localStorage.clTimedAck) {
                localStorage.clhardmode = 1;
                setTimeout(() => location.reload(), 150); // his handler's reload, same delay
                return;
            }
            openTimedPopup();
        });
    }
    var yes = document.getElementById("timed-yes");
    if (yes) {
        yes.addEventListener("click", function() {
            // Arm: his toggle's checked path (clhardmode = 1 + reload).
            // (v55: this is the only Yes outcome — the popup is only
            // reachable while unarmed, and there is no disarm path.)
            // clgamestarted is deliberately NOT set here (his toggle set
            // it): processInput sets it on the first letter, and the
            // button keys its started state off that.
            // REDESIGN v67: remember the confirmation — the popup is
            // shown only until a player has said Yes once (the nav
            // button's handler above checks this flag). No never sets it.
            localStorage.clTimedAck = 1;
            localStorage.clhardmode = 1;
            setTimeout(() => location.reload(), 150); // his handler's reload, same delay
        });
    }
    var no = document.getElementById("timed-no");
    if (no) no.addEventListener("click", closeTimedPopup);
})();


window.onload = function() {
    initMonthlyStats();
	onGameLoad();  // ← reset streak BEFORE drawing UI
	const { consecutiveDays, hintAvailable } = getHintState();
	updateHintProgress(consecutiveDays, hintAvailable);
    const now = new Date();
    const today =
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");

    // --- Submitter animation once per day ---
    const lastAnimate = localStorage.getItem("AnimationDate");

    if (lastAnimate !== today) {
        // Play animation today
        document.getElementById("submitter").classList.add("submitter-fade");
		// REDESIGN v63: entrance float-in disabled 2026-11-21 — uncomment to re-enable.
		// document.getElementById("top-resources").classList.add("top-slide");
		// document.querySelector(".top-stack").classList.add("top-slide");
        // Store today's date so it won't play again until tomorrow
        localStorage.setItem("AnimationDate", today);
    }
    auth.onAuthStateChanged(async user => {
        if (!user) return;

        window.playerUID = user.uid;

        // Ensure Firebase token is fully refreshed
        await user.getIdToken(true);

        // Initialize game
        initialize();
		// Run slot machine only once per day
		if (localStorage.getItem('gameovercl' + days) == 0 && localStorage.getItem("slotmachine") != 1) {

			// Hide letters for slot-machine rows
			document.querySelectorAll("#boardfirst .tile, #boardfirst .voweltile, #boardfirst .tilesmall, #boardfirst .voweltilesmall")
				.forEach(t => t.classList.add("tile-hidden"));

			document.querySelectorAll("#boardlast .tile, #boardlast .voweltile, #boardlast .tilesmall, #boardlast .voweltilesmall")
				.forEach(t => t.classList.add("tile-hidden"));

			// Run slot machine after intro animations
			setTimeout(() => {
				revealSlotMachineRow("boardfirst", wordone);
				revealSlotMachineRow("boardlast", wordlast, 200);
				// REDESIGN v52 (timing only): post the opening message when the
				// wheel SETTLES, not at page load. In revealSlotMachineRow a
				// letter locks at delayStart + 350 + index*200, so the last
				// letter of the later row (boardlast, delayStart 200) settles
				// at 200 + 350 + (len-1)*200; +60ms lets the final lock land.
				const settleMs = Math.max(350 + (wordone.length - 1) * 200, 200 + 350 + (wordlast.length - 1) * 200) + 60;
				setTimeout(() => {
					if (localStorage.vowelactive != 1 && (!localStorage.clguesscnt || localStorage.clguesscnt == "0")) {
						// REDESIGN v103: the landing message is the old legend
						// line in the legend's format (rdLandingMessage above),
						// classified fb-locked — the yellow highlight pulse.
						// It replaces the v56 intro sentence outright; the
						// post-wheel timing is unchanged.
						updateAnswer(rdLandingMessage());
					}
				}, settleMs);
			}, 1000);

			localStorage.setItem("slotmachine", 1);
		}
        // Load dynamites after Firestore is ready
		const gameOverKey = 'gameovercl' + days;

		if (localStorage.getItem(gameOverKey) === "1") {
			// Always run when today's game is over
			setTimeout(() => loaddynamites(), 50);
		} else if (shouldRunDynamitesToday()) {
			// Otherwise run only once per day
			setTimeout(() => loaddynamites(), 50);
		}
    });

    UpdateChart();
}

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        refreshArchiveModal();
    }
});


function refreshArchiveModal() {
    const modal = document.getElementById("pastmodal");
    if (!modal || !modal.classList.contains("active")) return;

    const board = document.getElementById("archiveboard");
    if (!board) return;

    // Select all clickable archive tiles
    const tiles = board.querySelectorAll(".day.clickable");

    tiles.forEach(tile => {
        const q = tile.dataset.day; // ⭐ correct day number

        // Clear old classes
        tile.classList.remove("correctarch", "failedarch");

        // Read saved state
        const over1 = localStorage.getItem("archovercl" + q);
        const stat1 = localStorage.getItem("archstatcl" + q);
        const over2 = localStorage.getItem("gameovercl" + q);
        const stat2 = localStorage.getItem("gamestatcl" + q);

        // Apply new state
        if (over2 === "1") {
            tile.classList.add(stat2 === "0" ? "failedarch" : "correctarch");
        } else if (over1 === "1") {
            tile.classList.add(stat1 === "1" ? "correctarch" : "failedarch");
        }
    });
}



window.addEventListener("DOMContentLoaded", () => {
    syncTimedButton(); // REDESIGN v54: reflect localStorage.clhardmode on the nav Timer button (was: restore the toggle checkbox)
});

function onGameLoad() {
    let { consecutiveDays, hintAvailable, lastPlayed } = getHintState();

    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    // If Safety Net is active and the player missed a day → reset it
    if (hintAvailable && lastPlayed && lastPlayed !== today && lastPlayed !== yesterday) {
        // REDESIGN v66: Safety Net Saver — with 10+ dynamites banked, the
        // reset is DEFERRED and the player is offered the net for 10
        // dynamites once the game is revealed (see showGame). Under 10,
        // the original reset below runs unchanged.
        if (Number(localStorage.cldynamite || 0) >= 10) {
            netSaverPending = { consecutiveDays: consecutiveDays, lastPlayed: lastPlayed };
            return;
        }
        saveHintState(0, false, lastPlayed);
        updateHintProgress(0, false);
        return;
    }

    // If Safety Net is NOT active, streak resets only if missed a day
    if (!hintAvailable && lastPlayed && lastPlayed !== today && lastPlayed !== yesterday) {
        saveHintState(0, false, lastPlayed);
        updateHintProgress(0, false);
    }
}




function initialize() {
    syncTimedButton(); // REDESIGN v54: nav Timer button takes its locked/live state (was: hide the toggle row once started)
    // REDESIGN v54: the momentum bar is never displayed — the nav Timer button mirrors it (paintTimedButton).
    if (localStorage.clhardmode == 1) {
        restoreMomentumTimer();
    }
    if (Number(localStorage.clcorrect) == 0) {
        localStorage.clcorrect = wordonewidth + wordlastwidth;
    }
    let ele = document.getElementById("daycount");
    ele.innerHTML += (days);
    if (masterwordlist[index][7] != "") {
        let ele1 = document.getElementById("submitter");
        ele1.innerHTML += "By " + masterwordlist[index][7];
        // ele1.classList.add("flash2");
    }
    // if(days == 26){
		// let ele1 = document.getElementById("submitter");
		// ele1.innerHTML = '<a href="https://www.canucklegame.ca/" target="_blank"><strong style="color:white; font-size:18px;">🍁CANUCKLE</strong><strong style="color:white; font-size:18px;"> EDITION🍁</strong></a>';		
		// ele1.classList.add("flash2");
    // }

	if (days === 100) {
		const popup = document.createElement("div");
		popup.className = "dynamite-popup";
		popup.innerHTML = `
			<div class="dynamite-popup-inner">
				<h2>🎁 Bonus Opportunity 🎉</h2>
				<p style="white-space: nowrap;">We are celebrating <strong>100 days of CHN LNK</strong>!</p>
				<p>Go to the <strong>PLAY PAST CHAINS</strong> link on the summary page and send us screenshots showing you have played all 100 days to win 25 bonus Dynamites!</p><br>
				<p>Email us at <strong>info@thechnlnk.com</strong> with your leaderboard name.</p><br>
				<button id="closeDynamitePopup">OK</button>
			</div>
		`;

		// ⭐ THIS WAS MISSING
		document.body.appendChild(popup);

		// ⭐ THIS WAS ALSO MISSING
		document.getElementById("closeDynamitePopup").onclick = () => popup.remove();
	}



    /* 	document.getElementById("pzlhdr").style.display = "none";
    	document.getElementById("pzl").style.display = "none"; */
    document.getElementById("bbhdr").style.display = "none";
    document.getElementById("bb").style.display = "none";
    document.getElementById("HTMLButton").style.display = "none";
    document.getElementById("wabutton").style.display = "none";
    document.getElementById("Rafflebutton").style.display = "none";
    // document.getElementById("top-resources").style.display = "block";
    // document.getElementById("Archivebutton").style.display = "none";
    // document.getElementById("submission").style.display = "none";
    // document.getElementById("toggle-row").style.visibility = "hidden";

    // document.getElementById("CoffeButton").style.display = "block";
    // document.getElementById("FBButton").style.display = "none";
    // document.getElementById("TwitterButton").style.display = "none";
    /* document.getElementById("WAButton").style.display = "none"; */
    // document.getElementById("ffhdr").style.display = "none";
    // document.getElementById("ffdtl").style.display = "none";
    localStorage.cllives = (localStorage.cllives || "").replace(/⚪/g, "♥").replace(/⭐/g, "★"); // REDESIGN FIX: migrate legacy lives glyphs saved by the old game (⚪/⭐) to the new ♥/★ so hearts/stars render for returning players
    document.getElementById("lives").innerText = localStorage.cllives;
    var _lv = document.getElementById("lives"); var _ln = ((_lv.innerText.match(/♥/g) || []).length) + ((_lv.innerText.match(/★/g) || []).length); if (Number(localStorage.cllivescnt) == 5 && _lv.innerText.indexOf("★") < 0) { _ln = 0; } _lv.dataset.left = _ln; var _lc = document.getElementById("lives-count"); if (_lc) { var _st = _lv.innerText.indexOf("★") >= 0; _lc.innerHTML = _ln + "<small>" + (_st ? " ★" : " / 5") + "</small>"; _lc.classList.toggle("low", !_st && _ln <= 1); } // REDESIGN v51 (presentation only): mockup lives-count text + remaining count for CSS lost-heart slots
    if ((localStorage.cllives || "").includes("★")) { document.getElementById("lives-label").textContent = "STARS"; } // REDESIGN P2 (approved by Sankar): label syncs when a stored stars state renders
    document.getElementById("lives").classList.toggle("lives-depleted", Number(localStorage.cllivescnt) == 5); // REDESIGN: lives glyph state class (CSS colours the all-lost hearts)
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

    if (localStorage.getItem('gameovercl' + days) == "1") {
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
		if (localStorage.getItem('gameovercl' + days) == 0 && localStorage.getItem("slotmachine") !=1){ 
			keyboardRow.classList.add("keyboard-row", "keyboard-slide");
		} else {
			keyboardRow.classList.add("keyboard-row");
		} 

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
    if (localStorage.vowelactive == 0) {
        document.getElementById("KeyA").classList.add("disabled", "key-tile-disabled");
        document.getElementById("KeyE").classList.add("disabled", "key-tile-disabled");
        document.getElementById("KeyI").classList.add("disabled", "key-tile-disabled");
        document.getElementById("KeyO").classList.add("disabled", "key-tile-disabled");
        document.getElementById("KeyU").classList.add("disabled", "key-tile-disabled");
    }
	// REDESIGN v103: the vowel legend that used to be placed below the
	// keyboard here is removed from the page entirely — the keyboard
	// is now the last element of the playing column, and the fit
	// anchors on it (fitBoardTiles).

	showGame();
	fitBoardTiles(); // REDESIGN v52 (presentation only): size the board's tiles now that #game is visible and measurable
	rdInitHoliday(); // v123: Dec 25 / Jan 1 board dressing only; no-op other dates
    // Listen for Key Press
    document.addEventListener("keyup", (e) => {
        if ("KeyA" <= e.code && e.code <= "KeyZ") {
            if (!document.getElementById(e.code).classList.contains("disabled")) {
                processInput(e);
            }
        }
    })
    SetTier();
    var winpct = localStorage.totalclplayed > 0 ?
        Math.round(localStorage.totalclwins / localStorage.totalclplayed * 100) :
        0;
    document.getElementById(11).innerText = "PLAYED: " + localStorage.totalclplayed;
    document.getElementById(12).innerText = "WIN %: " + winpct;
    document.getElementById(13).innerText = "STREAK: " + localStorage.totalclstreak + tiericon;
    document.getElementById(14).innerText = "STARS: " + localStorage.totalclstars;

    //Current Day Game Over
    if (localStorage.getItem('gameovercl' + days) == "1") {
        if (localStorage.gameclwon == 1) {
            switch (Number(localStorage.clstarscnt)) {
                case 0:
                    color0 = "green";
                    break;
                case 1:
                    color1 = "green";
                    break;
                case 2:
                    color2 = "green";
                    break;
                case 3:
                    color3 = "green";
                    break;
                case 4:
                    color4 = "green";
                    break;
                case 5:
                    color5 = "green";
                    break;
            }
            for (let i = 0; i < wordonewidth; i++) {
                let currTile = document.getElementById("1" + '-' + i);
                currTile.innerText = wordone[i];
                currTile.classList.remove("poptile");
                // currTile.classList.add("animated","correct");
            }
            for (let i = 0; i < wordtwowidth; i++) {
                let currTile = document.getElementById("2" + '-' + i);
                currTile.innerText = wordtwo[i];
                currTile.classList.remove("poptile", "popanswer");
                currTile.classList.add("animated", "correct");
            }
            for (let i = 0; i < wordthreewidth; i++) {
                let currTile = document.getElementById("3" + '-' + i);
                currTile.innerText = wordthree[i];
                currTile.classList.remove("poptile", "popanswer");
                currTile.classList.add("animated", "correct");
            }
            for (let i = 0; i < wordfourwidth; i++) {
                let currTile = document.getElementById("4" + '-' + i);
                currTile.innerText = wordfour[i];
                currTile.classList.remove("poptile", "popanswer");
                currTile.classList.add("animated", "correct");
            }
            for (let i = 0; i < wordfivewidth; i++) {
                let currTile = document.getElementById("5" + '-' + i);
                currTile.innerText = wordfive[i];
                currTile.classList.remove("poptile", "popanswer");
                currTile.classList.add("animated", "correct");
            }
            for (let i = 0; i < wordsixwidth; i++) {
                let currTile = document.getElementById("6" + '-' + i);
                currTile.innerText = wordsix[i];
                currTile.classList.remove("poptile", "popanswer");
                currTile.classList.add("animated", "correct");
            }
            for (let i = 0; i < wordlastwidth; i++) {
                let currTile = document.getElementById("7" + '-' + i);
                currTile.innerText = wordlast[i];
                currTile.classList.remove("poptile");
                // currTile.classList.add("animated","correct");
            }
            document.getElementById("answer").style.color = "lightgray";
            // if (Number(localStorage.clstarscnt) == 0){
            // document.getElementById("answer").innerText = "STREAK INTACT. THOUGH, NO STARS WON!";
            // }

            const baseStars = 5 - Number(localStorage.cllivescnt);
            const bonusApplied = (Number(localStorage.clstarscnt) > baseStars); // true only if timed-mode bonus increased stars


            if (Number(localStorage.clstarscnt) > 0) {
                let msg = "";

                if (localStorage.clstarscnt === "1") {
                    msg = "GREAT GOING! YOU WON 1 STAR TODAY.";
                } else {
                    msg = "GREAT GOING! YOU WON " + localStorage.clstarscnt + " STARS TODAY.";
                }

                // REDESIGN v57 (Sankar): the timed-bonus suffix is dropped — a
                // bonus win shows the plain win text (the star count already
                // includes the bonus). Star-count logic untouched.

                document.getElementById("answer").innerHTML = msg;
                document.getElementById("answer").classList.remove("fb-correct", "fb-wrong", "fb-locked", "fb-win", "fb-info"); // REDESIGN: feedback-kind class for CSS
                document.getElementById("answer").classList.add("fb-win"); // REDESIGN

                /* 					for (let s = 0; s < localStorage.clstarscnt; s++){
                						document.getElementById("answerstar").innerText += "⭐";
                					} */
                var templives = "";
                templives = document.getElementById("lives").innerText;
                for (i = 0; i < 5; i++) {
                    templives = templives.replace("♥", "★");
                }
                templives = templives.replace(/⚪/g, "★"); // REDESIGN FIX: convert any legacy ⚪ directly in case the stored string predates the redesign
                document.getElementById("lives").innerText = templives;
                var _lv = document.getElementById("lives"); var _ln = ((_lv.innerText.match(/♥/g) || []).length) + ((_lv.innerText.match(/★/g) || []).length); if (Number(localStorage.cllivescnt) == 5 && _lv.innerText.indexOf("★") < 0) { _ln = 0; } _lv.dataset.left = _ln; var _lc = document.getElementById("lives-count"); if (_lc) { var _st = _lv.innerText.indexOf("★") >= 0; _lc.innerHTML = _ln + "<small>" + (_st ? " ★" : " / 5") + "</small>"; _lc.classList.toggle("low", !_st && _ln <= 1); } // REDESIGN v51 (presentation only): mockup lives-count text + remaining count for CSS lost-heart slots
                document.getElementById("lives").classList.add("lives-stars"); // REDESIGN: CSS colours the converted ★ glyphs gold
                document.getElementById("lives-label").textContent = "STARS"; // REDESIGN P2 (approved by Sankar): label follows the stars conversion
                if (Number(localStorage.clstarscnt) != 0) {
                    // document.getElementById("lives").classList.add("animated");
                }
            }
        } else {
            colorx = "green";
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

            document.getElementById("answer").style.color = "lightgray";
            document.getElementById("answer").innerText = "Out of lives — GAME OVER!";
            document.getElementById("answer").classList.remove("fb-correct", "fb-wrong", "fb-locked", "fb-win", "fb-info"); // REDESIGN: feedback-kind class for CSS
            document.getElementById("answer").classList.add("fb-wrong"); // REDESIGN
        }
        gameOver = true;
        syncTimedButton(); // REDESIGN v54: was "hide the toggle row" — the nav Timer button takes its locked/live state instead
        document.getElementById("KeyA").classList.add("key-tile-disabled");
        document.getElementById("KeyE").classList.add("key-tile-disabled");
        document.getElementById("KeyI").classList.add("key-tile-disabled");
        document.getElementById("KeyO").classList.add("key-tile-disabled");
        document.getElementById("KeyU").classList.add("key-tile-disabled");
        disableKeys(["A", "E", "I", "O", "U"]); // vowels
        disableKeys("BCDFGHJKLMNPQRSTVWXYZ".split("")); // consonants
        // if (localStorage.clhardmode == 1){
        // NEW: delete saved timer so refresh cannot restore it
        localStorage.removeItem("momentumStart");
        localStorage.removeItem("momentumRemaining");

        // NEW: freeze bar at full
        momentumTime = 60;
        updateMomentumBar();

        // NEW: stop the timer forever
        clearInterval(momentumInterval);
        // }
        setTimeout(OpenStatsGO, 1100);
		displayFooter();
        localStorage.clgamestarted = 0;
        localStorage.clhardmode = 0;
    }
    // Default Path
    else {
        if (localStorage.clgamestarted == 1) {
            syncTimedButton(); // REDESIGN v54: was "hide the toggle row" — the nav Timer button takes its locked/live state instead
        }
        if (localStorage.vowelactive == 1) {
            disableKeys("BCDFGHJKLMNPQRSTVWXYZ".split("")); // consonants
            document.getElementById("KeyA").classList.add("key-tile-enabled");
            document.getElementById("KeyE").classList.add("key-tile-enabled");
            document.getElementById("KeyI").classList.add("key-tile-enabled");
            document.getElementById("KeyO").classList.add("key-tile-enabled");
            document.getElementById("KeyU").classList.add("key-tile-enabled");
            document.querySelectorAll('span[id*="-"].disabled').forEach(tile => {
                tile.classList.remove('disabled');
            });
        }
        var disabled = JSON.parse(localStorage.getItem("cldisabledkey"));
        for (let i = 0; i < disabled.length; i++) {
            document.getElementById("Key" + disabled[i]).classList.add("disabled");
        }
        // REDESIGN P1 (approved by Sankar): keys whose letter was found (visible in the revealed board words) restore green
        var revealedkeys = ((localStorage.clwordone || "") + (localStorage.clwordtwo || "") + (localStorage.clwordthree || "") + (localStorage.clwordfour || "") + (localStorage.clwordfive || "") + (localStorage.clwordsix || "") + (localStorage.clwordlast || "")).replace(/\?/g, "");
        for (let i = 0; i < disabled.length; i++) {
            if (revealedkeys.includes(disabled[i])) {
                document.getElementById("Key" + disabled[i]).classList.add("key-correct");
            }
        }
        if (localStorage.clwordone != "") {
            for (let i = 0; i < wordonewidth; i++) {
                let currTile = document.getElementById("1" + '-' + i);
                if (localStorage.clwordone[i] == "?") {
                    currTile.innerText = "";
                } else if (localStorage.clwordone[i] != "") {
                    currTile.innerText = localStorage.clwordone[i];
                    currTile.classList.add("correct");
                }
            }
        }
        if (localStorage.clwordtwo != "") {
            let chars = Array.from(localStorage.clwordtwo);
            for (let i = 0; i < wordtwowidth; i++) {
                let currTile = document.getElementById(`2-${i}`);
                let ch = chars[i];

                if (ch === "?" || ch === "🔓") {
                    currTile.innerText = "";
                } else if (ch) {
                    currTile.innerText = ch;

                    if (ch === "❓") {
                        currTile.classList.add("mystery");
                    } else if (ch === "🔒") {
                        currTile.classList.add("disabled");
                    } else {
                        currTile.classList.add("correct");
                    }
                }
            }
        }
        if (localStorage.clwordthree != "") {
            let chars = Array.from(localStorage.clwordthree);
            for (let i = 0; i < wordthreewidth; i++) {
                let currTile = document.getElementById(`3-${i}`);
                let ch = chars[i];

                if (ch === "?" || ch === "🔓") {
                    currTile.innerText = "";
                } else if (ch) {
                    currTile.innerText = ch;

                    if (ch === "❓") {
                        currTile.classList.add("mystery");
                    } else if (ch === "🔒") {
                        currTile.classList.add("disabled");
                    } else {
                        currTile.classList.add("correct");
                    }
                }
            }
        }
        if (localStorage.clwordfour != "") {
            let chars = Array.from(localStorage.clwordfour);
            for (let i = 0; i < wordfourwidth; i++) {
                let currTile = document.getElementById(`4-${i}`);
                let ch = chars[i];

                if (ch === "?" || ch === "🔓") {
                    currTile.innerText = "";
                } else if (ch) {
                    currTile.innerText = ch;

                    if (ch === "❓") {
                        currTile.classList.add("mystery");
                    } else if (ch === "🔒") {
                        currTile.classList.add("disabled");
                    } else {
                        currTile.classList.add("correct");
                    }
                }
            }
        }
        if (localStorage.clwordfive != "") {
            let chars = Array.from(localStorage.clwordfive);
            for (let i = 0; i < wordfivewidth; i++) {
                let currTile = document.getElementById(`5-${i}`);
                let ch = chars[i];

                if (ch === "?" || ch === "🔓") {
                    currTile.innerText = "";
                } else if (ch) {
                    currTile.innerText = ch;

                    if (ch === "❓") {
                        currTile.classList.add("mystery");
                    } else if (ch === "🔒") {
                        currTile.classList.add("disabled");
                    } else {
                        currTile.classList.add("correct");
                    }
                }
            }
        }
        if (localStorage.clwordsix != "") {
            let chars = Array.from(localStorage.clwordsix);
            for (let i = 0; i < wordsixwidth; i++) {
                let currTile = document.getElementById(`6-${i}`);
                let ch = chars[i];

                if (ch === "?" || ch === "🔓") {
                    currTile.innerText = "";
                } else if (ch) {
                    currTile.innerText = ch;

                    if (ch === "❓") {
                        currTile.classList.add("mystery");
                    } else if (ch === "🔒") {
                        currTile.classList.add("disabled");
                    } else {
                        currTile.classList.add("correct");
                    }
                }
            }
        }
        if (localStorage.clwordlast != "") {
            for (let i = 0; i < wordlastwidth; i++) {
                let currTile = document.getElementById("7" + '-' + i);
                if (localStorage.clwordlast[i] == "?") {
                    currTile.innerText = "";
                } else if (localStorage.clwordlast[i] != "") {
                    currTile.innerText = localStorage.clwordlast[i];
                    currTile.classList.add("correct");
                }
            }
        }
        // REDESIGN v53 (Sankar's wording; presentation only — restore logic
        // untouched): an IN-PROGRESS restore posts this to the strip.
        // updateAnswer's classifier puts it in the yellow fb-info family
        // with the unified pulse.
        // REDESIGN v56 (Sankar's rule): EVERY reload of an unfinished game
        // gets this message, guessed or not — the v53 gate (clguesscnt > 0)
        // left the strip BLANK on a no-guess refresh and on the Timed Mode
        // arm reload. The reload signal is his own once-a-day wheel flag:
        // the day-init block resets slotmachine to 0 and the load handler
        // sets it to 1 only AFTER initialize() returns, so inside
        // initialize() it reads 1 exactly on reloads. The day's first load
        // (slotmachine 0) keeps the wheel + intro flow; finished games take
        // the game-over branch above and never reach here.
        if (localStorage.getItem("slotmachine") == 1) {
            // REDESIGN v57 (Sankar): a timed game's ENTRY load gets its own
            // message. Signals, all his: clhardmode == 1 (timer on),
            // clguesscnt == 0 (play has not begun), and momentumStart ABSENT
            // at this point of initialize() — the arm handler writes only
            // clhardmode, and the timer's first tick (~1s after the entry
            // load) is what creates momentumStart; nothing writes it during
            // initialize()'s synchronous run. So "absent" identifies the
            // entry load exactly: every later load of this game (in-progress
            // refresh, or a no-guess refresh after entry) finds momentumStart
            // present and takes the generic restore message below, timed or
            // not — exactly as v56. First loads (slotmachine 0) never reach
            // here; finished games take the game-over branch above.
            if (localStorage.clhardmode == 1
                && Number(localStorage.clguesscnt || 0) === 0
                && !localStorage.getItem("momentumStart")) {
                updateAnswer("Timer is active — every second counts!");
            } else {
                updateAnswer("Right where you left off — keep building the chain.");
            }
        }
    }

}


function processKey() {
    e = {
        "code": this.id
    };
    processInput(e);
}

function processInput(e) {
    if (gameOver) return;
    localStorage.clgamestarted = 1;
    syncTimedButton(); // REDESIGN v54: was "hide the toggle row" — the nav Timer button takes its locked/live state instead
    localStorage.clguesscnt = Number(localStorage.clguesscnt) + 1;
    if (Number(localStorage.clguesscnt) === 2) maybeShowInstallTip(); // REDESIGN v97: one-time install tip on the 2nd registered guess
    document.getElementById("lives").classList.remove("blink");
    document.getElementById("answer").innerText = "";
    var LetterFound = 0;
    var mysteryHit = false; // REDESIGN v52: set when this guess hits the Mystery Letter — its reward message outranks the correct-guess message below
    if ("KeyA" <= e.code && e.code <= "KeyZ") {
        if (Number(localStorage.clguesscnt) === 7) {
            if (localStorage.clMysteryActive === "true") {
                const MysteryLetter = localStorage.clMysteryLetter;
                removeQuestionFromTile(MysteryLetter);
                if (e.code[3] === MysteryLetter) {
                    mysteryHit = true; // REDESIGN v52 (see declaration)
                    // Player hit the Mystery tile
                    // const lives = 5 - Number(localStorage.cllivescnt);
                    // if (lives < 5) {
                    // localStorage.cllivescnt = Number(localStorage.cllivescnt) - 1;
                    // showLifeRestored();
                    // document.getElementById("answer").innerText = "PERFECT GUESS! \n YOU GAINED +1 LIFE!";
                    // } else {
                    let dyn = Number(localStorage.cldynamite || 0);
                    if (localStorage.clhardmode == 1) {
                        localStorage.cldynamite = dyn + 2;
                        // document.getElementById("answer").innerText = "PERFECT GUESS! \n YOU GAINED +2 DYNAMITES!";
                        updateAnswer("Perfect Guess! You Gained +2 Dynamites!"); // REDESIGN v57: hard <br> removed — one-line strip (words unchanged)
                    } else {
                        localStorage.cldynamite = dyn + 1;
                        // document.getElementById("answer").innerText = "PERFECT GUESS! \n YOU GAINED +1 DYNAMITE!";
                        updateAnswer("Perfect Guess! You Gained +1 Dynamite!"); // REDESIGN v57: hard <br> removed — one-line strip (words unchanged)
                    }
                    updateDynamiteUI();
                    showDynamiteAdded();
                    // showStreakPopup("❓ Perfect Guess! You gained +1 Dynamite!");
                    // }
                }

                // Either way, heart is consumed
                localStorage.clMysteryActive = "false";
                // removeQuestionFromTile(MysteryLetter);
            }
        }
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
            // if (localStorage.clhardmode == 1){
            // onConsonantSolved();
            // }
            if (e.code[3] == wordtwo[i]) {
                if (localStorage.clhardmode == 1) {
                    onConsonantSolved();
                }
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
                    currTile.classList.remove("popanswer");
                    currTile.offsetWidth;
                    currTile.classList.add("correct", "poptile");
                    if (localStorage.cldisabledkey.includes(e.code[3])) {
                        // do nothing
                    } else {
                        localStorage.consocount = Number(localStorage.consocount) + 1;
                        localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    }
                }
                LetterFound = 1;
            }
        }
        for (let i = 0; i < wordthreewidth; i++) {
            let currTile = document.getElementById("3" + '-' + i);
            // if (localStorage.clhardmode == 1){
            // onConsonantSolved();
            // }				
            if (e.code[3] == wordthree[i]) {
                if (localStorage.clhardmode == 1) {
                    onConsonantSolved();
                }
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
                    currTile.classList.remove("popanswer");
                    currTile.offsetWidth;
                    currTile.classList.add("correct", "poptile");
                    if (localStorage.cldisabledkey.includes(e.code[3])) {
                        // do nothing
                    } else {
                        localStorage.consocount = Number(localStorage.consocount) + 1;
                        localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    }
                }
                LetterFound = 1;
            }
        }
        for (let i = 0; i < wordfourwidth; i++) {
            let currTile = document.getElementById("4" + '-' + i);
            // if (localStorage.clhardmode == 1){
            // onConsonantSolved();
            // }			
            if (e.code[3] == wordfour[i]) {
                if (localStorage.clhardmode == 1) {
                    onConsonantSolved();
                }
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
                    currTile.classList.remove("popanswer");
                    currTile.offsetWidth;
                    currTile.classList.add("correct", "poptile");
                    if (localStorage.cldisabledkey.includes(e.code[3])) {
                        // do nothing
                    } else {
                        localStorage.consocount = Number(localStorage.consocount) + 1;
                        localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    }
                }
                LetterFound = 1;
            }
        }
        for (let i = 0; i < wordfivewidth; i++) {
            let currTile = document.getElementById("5" + '-' + i);
            // if (localStorage.clhardmode == 1){
            // onConsonantSolved();
            // }		
            if (e.code[3] == wordfive[i]) {
                if (localStorage.clhardmode == 1) {
                    onConsonantSolved();
                }
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
                    currTile.classList.remove("popanswer");
                    currTile.offsetWidth;
                    currTile.classList.add("correct", "poptile");
                    if (localStorage.cldisabledkey.includes(e.code[3])) {
                        // do nothing
                    } else {
                        localStorage.consocount = Number(localStorage.consocount) + 1;
                        localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    }
                }
                LetterFound = 1;
            }
        }
        for (let i = 0; i < wordsixwidth; i++) {
            let currTile = document.getElementById("6" + '-' + i);
            // if (localStorage.clhardmode == 1){
            // onConsonantSolved();
            // }			
            if (e.code[3] == wordsix[i]) {
                if (localStorage.clhardmode == 1) {
                    onConsonantSolved();
                }
                if (currTile.innerText == "") {
                    currTile.innerText = e.code[3];
                    currTile.classList.remove("popanswer");
                    currTile.offsetWidth;
                    currTile.classList.add("correct", "poptile");
                    if (localStorage.cldisabledkey.includes(e.code[3])) {
                        // do nothing
                    } else {
                        localStorage.consocount = Number(localStorage.consocount) + 1;
                        localStorage.clcorrect = Number(localStorage.clcorrect) + 1;
                    }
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
        // if (localStorage.consocount > 5 && localStorage.clshowalert == 0 && localStorage.totalclplayed > 0) {
            // OpenADDModal();
            // localStorage.clshowalert = 1;
        // }

        // if (localStorage.consocount > 5 && localStorage.clshowalert == 4 && localStorage.totalclplayed > 0) {
            // OpenTIMEModal();
            // localStorage.clshowalert = 5;
        // }
        if ((Number(localStorage.consocount) == solveword.length - Number(localStorage.vowelcount)) && localStorage.vowelactive == 0) {
            disableKeys("BCDFGHJKLMNPQRSTVWXYZ".split("")); // consonants
            document.querySelectorAll('span[id*="-"].disabled').forEach(tile => {
                tile.classList.remove('disabled');
                if (tile.innerText === "🔒") {
                    tile.innerText = "🔓";
                }
                // setTimeout(function() {
                tile.innerText = "";
                // tile.classList.add("popanswer");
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
                updateAnswer("That's every consonant — vowels are now unlocked!");
				triggerVibration(); // single pulse
                setTimeout(FinalClue, 1500);
                // }, 1000);
            });
            localStorage.vowelactive = 1;

        }
        document.getElementById(e.code).classList.add("disabled");
        if (LetterFound != 0) { document.getElementById(e.code).classList.add("key-correct"); } // REDESIGN P1 (approved by Sankar): correct keys render green via .key-tile.key-correct
        var disabledkey = e.code[3];
        if (disabledkeyarr.length == 0) {
            var temp = JSON.parse(localStorage.getItem("cldisabledkey"));
            if (temp != "") {
                disabledkeyarr.push(temp);
            }
        }
        disabledkeyarr.push(disabledkey);
        disabledkeyarr = [].concat.apply([], disabledkeyarr);
        localStorage.setItem("cldisabledkey", JSON.stringify(disabledkeyarr));
    }
	const { hintAvailable } = getHintState();
    if (LetterFound == 0) {
		const clubPerk = (!hintAvailable && Number(localStorage.cllivescnt) < 5)
			? tryClubPerkSave() : null; // v122: free mistake, net inactive only
		if (clubPerk) {
			// v122 amendment (Sankar): same black centre toast as
			// the Safety Net save ("SAFETY NET ACTIVE — NO LIFE
			// LOST!"), with the large winged milestone badge. The
			// toast replaces the strip message — strip stays blank,
			// exactly as on a net save.
			showClubPerkPopup(clubPerk.tier, clubPerk.remaining);
		}
		else if (!hintAvailable) {
			localStorage.cllivescnt = Number(localStorage.cllivescnt) + 1;
			document.getElementById("answer").style.color = "lightgray";
			switch (Number(localStorage.cllivescnt)) {
				case 0:
					localStorage.cllives = "♥♥♥♥♥";
					break;
				case 1:
					localStorage.cllives = "♥♥♥♥";
					// document.getElementById("answer").innerText = "FIRST LIFE LOST!"
					updateAnswer(e.code[3] + " isn't in the chain — life lost. 4 lives left.");
					break;
				case 2:
					localStorage.cllives = "♥♥♥";
					// document.getElementById("answer").innerText = "SECOND LIFE LOST!"
					updateAnswer(e.code[3] + " isn't in the chain — life lost. 3 lives left.");
					break;
				case 3:
					localStorage.cllives = "♥♥";
					// document.getElementById("answer").innerText = "THIRD LIFE LOST!"
					updateAnswer(e.code[3] + " isn't in the chain — life lost. 2 lives left.");
					break;
				case 4:
					localStorage.cllives = "♥";
					// document.getElementById("answer").innerText = "FOURTH LIFE LOST - LAST LIFE ALERT!"
					updateAnswer(e.code[3] + " isn't in the chain — life lost. 1 life left.");
					setTimeout(FinalClue, 1500);

					// Offer star-for-life trade when only 1 life remains
					const today = new Date().toDateString();
					if (Number(localStorage.cllivescnt) == 4 &&
						Number(localStorage.totalclstars) >= 2 &&
						localStorage.cltradeoffered !== today) {

						localStorage.cltradeoffered = today; // prevent repeat offers
						openLifeTradeModal();
					}
					break;
					// case 5: localStorage.cllives = "⚠️";
					// 	document.getElementById("answer").innerText = "LAST LIFE ALERT!"
					// 	setTimeout(FinalClue, 500);	
					// 	break;
				case 5:
					localStorage.cllives = "♥♥♥♥♥";
					break;
			}

			localStorage.cllives = (localStorage.cllives || "").replace(/⚪/g, "♥").replace(/⭐/g, "★"); // REDESIGN FIX: migrate legacy lives glyphs saved by the old game (⚪/⭐) to the new ♥/★ so hearts/stars render for returning players
			document.getElementById("lives").innerText = localStorage.cllives;
			var _lv = document.getElementById("lives"); var _ln = ((_lv.innerText.match(/♥/g) || []).length) + ((_lv.innerText.match(/★/g) || []).length); if (Number(localStorage.cllivescnt) == 5 && _lv.innerText.indexOf("★") < 0) { _ln = 0; } _lv.dataset.left = _ln; var _lc = document.getElementById("lives-count"); if (_lc) { var _st = _lv.innerText.indexOf("★") >= 0; _lc.innerHTML = _ln + "<small>" + (_st ? " ★" : " / 5") + "</small>"; _lc.classList.toggle("low", !_st && _ln <= 1); } // REDESIGN v51 (presentation only): mockup lives-count text + remaining count for CSS lost-heart slots
			if ((localStorage.cllives || "").includes("★")) { document.getElementById("lives-label").textContent = "STARS"; } // REDESIGN P2 (approved by Sankar): label syncs when a stored stars state renders
			document.getElementById("lives").classList.toggle("lives-depleted", Number(localStorage.cllivescnt) == 5); // REDESIGN: lives glyph state class (CSS colours the all-lost hearts)
			document.getElementById("lives").classList.add("blink");
			setTimeout(removeblink, 3000);
		}	
		else{
			// SAFETY NET ACTIVATED
			showSafetyNetPopup();
			const { lastPlayed } = getHintState(); // keep the old date
			saveHintState(0, false, null);
			updateHintProgress(0, false);							
		}	
    }

	if (LetterFound != 0 && !mysteryHit) {
		// REDESIGN v52: the mockup's correct-guess message (his game showed none).
		// The guess that completes the consonants keeps the unlock message posted
		// above instead: it is a consonant guess landing exactly on the count.
		// A game-winning guess is overwritten by the win message later in this
		// same call, before anything paints.
		var justUnlocked = (Number(localStorage.consocount) == solveword.length - Number(localStorage.vowelcount)) && "AEIOU".indexOf(e.code[3]) < 0;
		if (!justUnlocked) {
			var guessedLetter = e.code[3];
			var letterCount = solveword.split(guessedLetter).length - 1;
			updateAnswer("Correct — " + guessedLetter + " appears " + letterCount + (letterCount === 1 ? " time." : " times."));
		}
	}

	// REDESIGN v61: the Mystery Letter is never armed on a game-ending
	// guess. The two extra conditions are the win/lose blocks' own
	// tests further down this same call (cllivescnt has already been
	// incremented for a wrong guess, and clcorrect already counts
	// this guess's reveals), so when either end state is already
	// reached the whole block is skipped — no letter is chosen, no
	// tile is marked, no popup, no answer overwrite — and the
	// game-over sequence below proceeds exactly as on any other
	// guess. When the game continues, the block runs untouched.
	if (Number(localStorage.clguesscnt) === 6 && Number(localStorage.cllivescnt) < 5 && Number(localStorage.clcorrect) < word.length) {

		// Filter out blanks BEFORE selecting
		const availableLetters = getUnrevealedConsonants().filter(letter => {
			return typeof letter === "string" && letter.trim().length > 0;
		});

		// If nothing left, safely skip mystery letter
		if (availableLetters.length === 0) {
			return;
		}

		const mysteryLetter = availableLetters[Math.floor(Math.random() * availableLetters.length)];
		localStorage.clMysteryLetter = mysteryLetter;

		if (!mysteryLetter || mysteryLetter === "undefined") {
			return; // safe skip
		}

		localStorage.clMysteryActive = "true";
		markTileWithQuestion(mysteryLetter);
		showMysteryAdded();
		updateAnswer("Identify the mystery letter in the next try for a Bonus!");
	}

    if (Number(localStorage.cllivescnt == 5)) {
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
        syncTimedButton(); // REDESIGN v54: was "hide the toggle row" — the nav Timer button takes its locked/live state instead
        disableKeys(["A", "E", "I", "O", "U"]); // vowels
        disableKeys("BCDFGHJKLMNPQRSTVWXYZ".split("")); // consonants
        // if (localStorage.clhardmode == 1){
        // NEW: delete saved timer so refresh cannot restore it
        localStorage.removeItem("momentumStart");
        localStorage.removeItem("momentumRemaining");

        // NEW: freeze bar at full
        momentumTime = 60;
        updateMomentumBar();

        // NEW: stop the timer forever
        clearInterval(momentumInterval);
        // }

        localStorage.starclxcount = Number(localStorage.starclxcount) + 1;
        colorx = "green";
        localStorage.clgamecnt = 6;
        document.getElementById("answer").style.color = "lightgray";
        // document.getElementById("answer").innerText = "GAME OVER! OUT OF LIVES.";
        updateAnswer("Out of lives — GAME OVER!");
        localStorage.setItem(('gameovercl' + days), 1);
        if (localStorage.getItem('gameovercl' + days) == "1") {
            document.querySelectorAll('span[id*="-"].disabled').forEach(tile => {
                tile.classList.remove('disabled');
            });
        }
        localStorage.totalclplayed = Number(localStorage.totalclplayed) + 1;
        localStorage.monthclplayed = Number(localStorage.monthclplayed) + 1;
        localStorage.totalclstreak = 0;
        SetTier();
        var winpct = localStorage.totalclplayed > 0 ?
            Math.round(localStorage.totalclwins / localStorage.totalclplayed * 100) :
            0;
        document.getElementById(11).innerText = "PLAYED: " + localStorage.totalclplayed;
        document.getElementById(12).innerText = "WIN %: " + winpct;
        document.getElementById(13).innerText = "STREAK: " + localStorage.totalclstreak + tiericon;
        document.getElementById(14).innerText = "STARS: " + localStorage.totalclstars;
        displayFooter();
        localStorage.gameclwon = 0;
        localStorage.clgamestarted = 0;
        localStorage.clhardmode = 0;
        setTimeout(OpenStats, 3200);
		onDailyPuzzleCompleted();
    }

    if (Number(localStorage.clcorrect) == word.length) {
        for (let i = 0; i < wordonewidth; i++) {
            let currTile = document.getElementById("1" + '-' + i);
            currTile.innerText = wordone[i];
            currTile.classList.remove("poptile");
            // currTile.classList.add("animated");
        }
        for (let i = 0; i < wordtwowidth; i++) {
            let currTile = document.getElementById("2" + '-' + i);
            currTile.innerText = wordtwo[i];
            currTile.classList.remove("poptile", "popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordthreewidth; i++) {
            let currTile = document.getElementById("3" + '-' + i);
            currTile.innerText = wordthree[i];
            currTile.classList.remove("poptile", "popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordfourwidth; i++) {
            let currTile = document.getElementById("4" + '-' + i);
            currTile.innerText = wordfour[i];
            currTile.classList.remove("poptile", "popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordfivewidth; i++) {
            let currTile = document.getElementById("5" + '-' + i);
            currTile.innerText = wordfive[i];
            currTile.classList.remove("poptile", "popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordsixwidth; i++) {
            let currTile = document.getElementById("6" + '-' + i);
            currTile.innerText = wordsix[i];
            currTile.classList.remove("poptile", "popanswer");
            currTile.classList.add("animated");
        }
        for (let i = 0; i < wordlastwidth; i++) {
            let currTile = document.getElementById("7" + '-' + i);
            currTile.innerText = wordlast[i];
            currTile.classList.remove("poptile");
            // currTile.classList.add("animated");
        }
        gameOver = true;
        syncTimedButton(); // REDESIGN v54: was "hide the toggle row" — the nav Timer button takes its locked/live state instead
        disableKeys(["A", "E", "I", "O", "U"]); // vowels
        // if (localStorage.clhardmode == 1){
        // NEW: delete saved timer so refresh cannot restore it
        localStorage.removeItem("momentumStart");
        localStorage.removeItem("momentumRemaining");

        // NEW: freeze bar at full
        momentumTime = 60;
        updateMomentumBar();

        // NEW: stop the timer forever
        clearInterval(momentumInterval);
        // }
        // PERFECT SOLVE CHECK
        if ((Number(localStorage.cllivescnt) === 0) && (localStorage.getItem("cldynamiteUsedThisRound") === "false")) {
            showPerfectSolve();
            // Award dynamite
            let dyn = Number(localStorage.cldynamite || 0);
            if (localStorage.clhardmode == 1) {
                localStorage.cldynamite = dyn + 3;
            } else {
                localStorage.cldynamite = dyn + 2;
            }
            updateDynamiteUI();

        }

        localStorage.clstarscnt = 5 - Number(localStorage.cllivescnt);
        // Bonus star for timed mode win
        // Only apply bonus if hard mode is active and dynamite is not used
        if ((Number(localStorage.clhardmode) === 1) && (localStorage.getItem("cldynamiteUsedThisRound") === "false")) {
            // Save the original star count
            const beforeBonus = Number(localStorage.clstarscnt);

            // Apply bonus with cap
            const afterBonus = Math.min(5, beforeBonus + 1);

            localStorage.clstarscnt = afterBonus;

            // Only show animation if the bonus actually increased stars
            if (afterBonus > beforeBonus) {
                showTimedBonus();
            }
        }

        switch (Number(localStorage.clstarscnt)) {
            case 0:
                localStorage.starcl0count = Number(localStorage.starcl0count) + 1;
                color0 = "green";
                localStorage.clgamecnt = 0;
                break;
            case 1:
                localStorage.starcl1count = Number(localStorage.starcl1count) + 1;
                color1 = "green";
                localStorage.clgamecnt = 1;
                break;
            case 2:
                localStorage.starcl2count = Number(localStorage.starcl2count) + 1;
                color2 = "green";
                localStorage.clgamecnt = 2;
                break;
            case 3:
                localStorage.starcl3count = Number(localStorage.starcl3count) + 1;
                color3 = "green";
                localStorage.clgamecnt = 3;
                break;
            case 4:
                localStorage.starcl4count = Number(localStorage.starcl4count) + 1;
                color4 = "green";
                localStorage.clgamecnt = 4;
                break;
            case 5:
                localStorage.starcl5count = Number(localStorage.starcl5count) + 1;
                color5 = "green";
                localStorage.clgamecnt = 5;
                break;
        }
        document.getElementById("answer").style.color = "lightgray";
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
        // }
        const baseStars = 5 - Number(localStorage.cllivescnt);
        const bonusApplied = (Number(localStorage.clstarscnt) > baseStars); // true only if timed-mode bonus increased stars

        let msg = "";

        if (localStorage.clstarscnt === "1") {
            msg = "GREAT GOING! YOU WON 1 STAR TODAY.";
        } else {
            msg = "GREAT GOING! YOU WON " + localStorage.clstarscnt + " STARS TODAY.";
        }

        if (bonusApplied) {
            // REDESIGN v57 (Sankar): bonus suffix no longer appended to the
            // win text (count already includes it). Lives/stars logic below
            // is untouched.
            localStorage.cllives = "♥".repeat(localStorage.clstarscnt);
            localStorage.cllives = (localStorage.cllives || "").replace(/⚪/g, "♥").replace(/⭐/g, "★"); // REDESIGN FIX: migrate legacy lives glyphs saved by the old game (⚪/⭐) to the new ♥/★ so hearts/stars render for returning players
            document.getElementById("lives").innerText = localStorage.cllives;
            var _lv = document.getElementById("lives"); var _ln = ((_lv.innerText.match(/♥/g) || []).length) + ((_lv.innerText.match(/★/g) || []).length); if (Number(localStorage.cllivescnt) == 5 && _lv.innerText.indexOf("★") < 0) { _ln = 0; } _lv.dataset.left = _ln; var _lc = document.getElementById("lives-count"); if (_lc) { var _st = _lv.innerText.indexOf("★") >= 0; _lc.innerHTML = _ln + "<small>" + (_st ? " ★" : " / 5") + "</small>"; _lc.classList.toggle("low", !_st && _ln <= 1); } // REDESIGN v51 (presentation only): mockup lives-count text + remaining count for CSS lost-heart slots
            if ((localStorage.cllives || "").includes("★")) { document.getElementById("lives-label").textContent = "STARS"; } // REDESIGN P2 (approved by Sankar): label syncs when a stored stars state renders


        }

        // document.getElementById("answer").innerText = msg;
        updateAnswer(msg);

        /* 			for (let s = 0; s < localStorage.clstarscnt; s++){
        				document.getElementById("answerstar").innerText += "⭐";
        			} */
        var templives = "";
        templives = document.getElementById("lives").innerText;
        for (i = 0; i < 5; i++) {
            templives = templives.replace("♥", "★");
        }
        templives = templives.replace(/⚪/g, "★"); // REDESIGN FIX: convert any legacy ⚪ directly in case the stored string predates the redesign
        document.getElementById("lives").innerText = templives;
        var _lv = document.getElementById("lives"); var _ln = ((_lv.innerText.match(/♥/g) || []).length) + ((_lv.innerText.match(/★/g) || []).length); if (Number(localStorage.cllivescnt) == 5 && _lv.innerText.indexOf("★") < 0) { _ln = 0; } _lv.dataset.left = _ln; var _lc = document.getElementById("lives-count"); if (_lc) { var _st = _lv.innerText.indexOf("★") >= 0; _lc.innerHTML = _ln + "<small>" + (_st ? " ★" : " / 5") + "</small>"; _lc.classList.toggle("low", !_st && _ln <= 1); } // REDESIGN v51 (presentation only): mockup lives-count text + remaining count for CSS lost-heart slots
        document.getElementById("lives").classList.add("lives-stars"); // REDESIGN: CSS colours the converted ★ glyphs gold
        document.getElementById("lives-label").textContent = "STARS"; // REDESIGN P2 (approved by Sankar): label follows the stars conversion
        if (Number(localStorage.clstarscnt) != 0) {
            document.getElementById("lives").classList.add("animated");
        }
        localStorage.setItem(('gameovercl' + days), 1);
        localStorage.setItem(('gamestatcl' + days), 1);
        localStorage.totalclplayed = Number(localStorage.totalclplayed) + 1;
        localStorage.monthclplayed = Number(localStorage.monthclplayed) + 1;
        localStorage.totalclwins = Number(localStorage.totalclwins) + 1;
        localStorage.monthwins = Number(localStorage.monthwins) + 1;
        localStorage.totalclstreak = Number(localStorage.totalclstreak) + 1;
        let streak = Number(localStorage.totalclstreak || 0);
        const el = document.getElementById("streakPopupText"); // Clear dynamite tutorial message if available;
        el.innerText = "";
        if (streak > 0 && streak % 10 === 0) {
            let dyn = Number(localStorage.cldynamite || 0);
            localStorage.cldynamite = dyn + 3;
            setTimeout(function() {
                showStreakPopup("🔥 10‑DAY STREAK! YOU EARNED +3 DYNAMITES!");
            }, 5000);
        }
        if (streak === 10) {
            setTimeout(function() {
                showStreakPopup("BRONZE BADGE (10+ STREAK) ALERT - 🥉");
            }, 5000);
        }
        if (streak === 25) {
            setTimeout(function() {
                showStreakPopup("SILVER BADGE (25+ STREAK) ALERT - 🥈");
            }, 5000);
        }
        if (streak === 50) {
            setTimeout(function() {
                showStreakPopup("GOLD BADGE (50+ STREAK) ALERT - 🥇");
            }, 5000);
        }
        if (streak === 100) {
            setTimeout(function() {
                showStreakPopup("ULTIMATE BADGE (100+ STREAK) ALERT - 💎");
            }, 5000);
        }
        updateDynamiteUI();
        localStorage.totalclstars = Number(localStorage.totalclstars) + Number(localStorage.clstarscnt);
        localStorage.monthclstars = Number(localStorage.monthclstars) + Number(localStorage.clstarscnt);
        SetTier();
        var winpct = localStorage.totalclplayed > 0 ?
            Math.round(localStorage.totalclwins / localStorage.totalclplayed * 100) :
            0;
        document.getElementById(11).innerText = "PLAYED: " + localStorage.totalclplayed;
        document.getElementById(12).innerText = "WIN %: " + winpct;
        document.getElementById(13).innerText = "STREAK: " + localStorage.totalclstreak + tiericon;
        document.getElementById(14).innerText = "STARS: " + localStorage.totalclstars;
        displayFooter();
        localStorage.gameclwon = 1;
        localStorage.clgamestarted = 0;
        localStorage.clhardmode = 0;
		setTimeout(ConfettiStart, 1000);
		setTimeout(() => {
			const playerName = localStorage.getItem("playerName");

			// Must have a name AND must be past the 50‑day cooldown
			if (playerName && playerName.trim() !== "" && shouldShowFeedbackPopup()) {
				showFeedbackPopup();
			} else {
				OpenStats();
			}
		}, 4800);
		onDailyPuzzleCompleted();
        // if (localStorage.clshowalert > 1 && localStorage.clshowalert < 4) {
            // setTimeout(OpenStats, 6800);
            // setTimeout(OpenHINTModal, 4800);
            // localStorage.clshowalert = Number(localStorage.clshowalert) + 1;
        // } else {
            // setTimeout(OpenStats, 4800)
            // if (localStorage.clshowalert == 1) {
                // localStorage.clshowalert = Number(localStorage.clshowalert) + 1;
            // }
        // }
    }
    let clwordone = "";
    for (let i = 0; i < wordonewidth; i++) {
        let currTile = document.getElementById("1" + '-' + i);
        if (currTile.innerText == "") {
            clwordone += "?";
        } else {
            clwordone += currTile.innerText;
        }
        localStorage.clwordone = clwordone;
    }
    let clwordtwo = "";
    for (let i = 0; i < wordtwowidth; i++) {
        let currTile = document.getElementById("2" + '-' + i);
        if (currTile.innerText == "") {
            clwordtwo += "?";
        } else {
            clwordtwo += currTile.innerText;
        }
        localStorage.clwordtwo = clwordtwo;
    }

    let clwordthree = "";
    for (let i = 0; i < wordthreewidth; i++) {
        let currTile = document.getElementById("3" + '-' + i);
        if (currTile.innerText == "") {
            clwordthree += "?";
        } else {
            clwordthree += currTile.innerText;
        }
        localStorage.clwordthree = clwordthree;
    }

    let clwordfour = "";
    for (let i = 0; i < wordfourwidth; i++) {
        let currTile = document.getElementById("4" + '-' + i);
        if (currTile.innerText == "") {
            clwordfour += "?";
        } else {
            clwordfour += currTile.innerText;
        }
        localStorage.clwordfour = clwordfour;
    }

    let clwordfive = "";
    for (let i = 0; i < wordfivewidth; i++) {
        let currTile = document.getElementById("5" + '-' + i);
        if (currTile.innerText == "") {
            clwordfive += "?";
        } else {
            clwordfive += currTile.innerText;
        }
        localStorage.clwordfive = clwordfive;
    }

    let clwordsix = "";
    for (let i = 0; i < wordsixwidth; i++) {
        let currTile = document.getElementById("6" + '-' + i);
        if (currTile.innerText == "") {
            clwordsix += "?";
        } else {
            clwordsix += currTile.innerText;
        }
        localStorage.clwordsix = clwordsix;
    }

    let clwordlast = "";
    for (let i = 0; i < wordlastwidth; i++) {
        let currTile = document.getElementById("7" + '-' + i);
        if (currTile.innerText == "") {
            clwordlast += "?";
        } else {
            clwordlast += currTile.innerText;
        }
        localStorage.clwordlast = clwordlast;
    }
}
