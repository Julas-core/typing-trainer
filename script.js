// DOM Elements
const typedtE1 = document.getElementById("typed");
const targetE1 = document.getElementById("target");
const modeE1 = document.getElementById("mode");
const statsE1 = document.getElementById("stats");
const totalRoundsE1 = document.getElementById("total-rounds");
const bestWpmE1 = document.getElementById("best-wpm");
const avgWpmE1 = document.getElementById("average-wpm");
const totalErrorsE1 = document.getElementById("total-errors");
const roundHistoryE1 = document.getElementById("history-list");
// Mode Names
const modeNames = {
    1: "command sprint",
    2: "bug fix rush"
};

// Commands & Bug Snippets
const commands = [
    "git status",
    "git add .",
    "git commit -m \"init\"",
    "ls -la",
    "rm -rf node_modules",
    "npm run dev",
    "e",
    'git checkout -b feature/cool',
    'git pull origin main',
    'git push origin HEAD',
    'git merge --no-ff feature/cool',
    'git rebase -i HEAD~3',
    'git reset --hard HEAD~1',
    'git stash',
    'git stash pop',
    'git cherry-pick abc1234',
    'git tag -a v1.0.0 -m "release v1.0.0"',
    'npm install',
    'npm ci',
    'npm update',
    'npm install --save express',
    'npm install -D eslint',
    'npm audit fix',
    'npx create-react-app my-app',
    'npx create-next-app@latest my-next-app',
    'npx vite my-vite-app',
    'yarn install',
    'yarn add lodash',
    'yarn start',
    'yarn build',
    'pnpm install',
    'node index.js',
    'node server.js',
    'node -v',
    'npm run build',
    'npm run dev',
    'npm test',
    'jest --watch',
    'mocha tests/',
    'docker build -t myapp .',
    'docker run -p 3000:3000 myapp',
    'docker-compose up',
    'docker ps -a',
    'docker rm $(docker ps -aq)',
    'kubectl get pods',
    'kubectl describe pod my-pod',
    'kubectl logs my-pod',
    'terraform init',
    'terraform plan',
    'ssh user@server.com',
    'scp file.txt user@server:/path/',
    'rsync -avz ./dist/ user@server:/var/www/',
    'curl -I https://example.com',
    'curl -o file.tar.gz https://example.com/file.tar.gz',
    'wget https://example.com/file.tar.gz',
    'chmod +x deploy.sh',
    'chown -R www-data:www-data /var/www',
    'systemctl restart nginx',
    'service apache2 restart',
    'sudo apt update && sudo apt upgrade -y',
    'sudo apt install -y nodejs',
    'brew update',
    'brew install node',
    'mkdir -p src/components',
    'rm -rf dist',
    'rm -rf node_modules',
    'cp -r src lib',
    'mv app.tmp app.js',
    'touch .env',
    'echo "PORT=3000" > .env',
    "sed -i 's/DEBUG=true/DEBUG=false/g' .env",
    'grep -R "TODO" .',
    'find . -name "*.log" -delete',
    'ls -la',
    'pwd',
    'whoami',
    'top',
    'ps aux | grep node',
    'kill -9 12345',
    'openssl genrsa -out key.pem 2048',
    'openssl req -new -key key.pem -out csr.pem'
];

const bugSnippets = [
    { broken: "if (a = b) { console.log('ok')}", fixed: "if (a === b) { console.log('ok'); }" },
    { broken: "for(i=0;i<10;i++)console.log(i)", fixed: "for (let i = 0; i < 10; i++) { console.log(i); }" },
    { broken: "function add(a,b) { console.log(a + b) }", fixed: "function add(a, b) { return a + b; }" },
    { broken: "var i; for(i=0;i<3;i++){ setTimeout(function(){ console.log(i); }, 100); }", fixed: "for (let i = 0; i < 3; i++) { setTimeout(function() { console.log(i); }, 100); }" },
    { broken: "const parse = parseInt('08');", fixed: "const parse = parseInt('08', 10);" },
    { broken: "const f = () => { a: 1 }", fixed: "const f = () => ({ a: 1 });" },
    { broken: "const user = JSON.parse(data); console.log(user.name.toUpperCase());", fixed: "const user = JSON.parse(data); console.log(user?.name?.toUpperCase());" },
    { broken: "let total = items.reduce((a,b) => a + b);", fixed: "let total = items.reduce((a, b) => a + b, 0);" },
    { broken: "const obj = {a:1, b:2} console.log(obj.c.toString())", fixed: "const obj = { a: 1, b: 2 }; console.log(String(obj.c));" },
    { broken: "const arr = [1,2,3]; arr.map(x => { x * 2 });", fixed: "const arr = [1,2,3]; const doubled = arr.map(x => x * 2);" },
    { broken: "if (obj && obj.prop.length) { ... }", fixed: "if (obj && obj.prop && obj.prop.length) { ... }" },
    { broken: "const val = parseInt('010'); // assumes octal", fixed: "const val = parseInt('010', 10);" },
    { broken: "const user = {name: 'a'}; console.log(user.age.toString());", fixed: "const user = { name: 'a' }; console.log(String(user.age));" },
    { broken: "const add = (a, b) => { a + b }", fixed: "const add = (a, b) => a + b" },
    { broken: "for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 100); }", fixed: "for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i), 100); }" },
    { broken: "const promise = new Promise((resolve, reject) => { resolve('ok'); }); promise.then(res => res.json());", fixed: "const promise = Promise.resolve('ok'); promise.then(res => { /* handle primitive */ });" },
    { broken: "const copy = Object.assign({}, src); copy.deep.prop = 1;", fixed: "const copy = JSON.parse(JSON.stringify(src)); copy.deep.prop = 1;" },
    { broken: "arr.forEach(x => x * 2)", fixed: "const doubled = arr.map(x => x * 2)" },
    { broken: "function get() { return; x: 1 }", fixed: "function get() { return { x: 1 }; }" },
    { broken: "if (a = 0) console.log('zero')", fixed: "if (a === 0) console.log('zero');" },
    { broken: "const cfg = { debug: false } cfg.debug && start();", fixed: "const cfg = { debug: false }; if (cfg.debug) start();" },
    { broken: "try { doSomething(); } catch(e) { }", fixed: "try { doSomething(); } catch (e) { console.error(e); }" },
    { broken: "const name = user && user.name.toUpperCase()", fixed: "const name = user && user.name && user.name.toUpperCase()" },
    { broken: "const fn = function() { console.log(this.name) }; const obj = { name: 'a', fn: fn }; obj.fn()", fixed: "const obj = { name: 'a', fn() { console.log(this.name); } }; obj.fn();" },
    { broken: "JSON.parse('{invalid:1}');", fixed: "JSON.parse('{\"invalid\":1}');" },
    { broken: "const res = await fetch(url); const data = res.json();", fixed: "const res = await fetch(url); const data = await res.json();" },
    { broken: "const settings = { ...defaults, userSettings };", fixed: "const settings = { ...defaults, ...userSettings };" },
    { broken: "const sum = arr.reduce((a,b) => a + b);", fixed: "const sum = arr.reduce((a, b) => a + b, 0);" },
    { broken: "const regex = /user*/; // wrong", fixed: "const regex = /user.*/;" },
    { broken: "element.addEventListener('click', handler());", fixed: "element.addEventListener('click', handler);" },
    { broken: "const val = obj['missingProp'].toLowerCase();", fixed: "const val = String(obj.missingProp).toLowerCase();" },
    { broken: "const data = arr.filter(x => x.active = true);", fixed: "const data = arr.filter(x => x.active === true);" },
    { broken: "const keys = Object.keys(obj).forEach(k => k);", fixed: "const keys = Object.keys(obj);" },
    { broken: "const user = await getUser(); user || throw new Error('no user')", fixed: "const user = await getUser(); if (!user) throw new Error('no user');" },
    { broken: "function Counter() { this.count = 0; setInterval(function() { this.count++; }, 1000); }", fixed: "function Counter() { this.count = 0; setInterval(() => { this.count++; }, 1000); }" },
    { broken: "const obj = { a:1, b:2 } delete obj.a", fixed: "const obj = { a:1, b:2 }; delete obj.a;" },
    { broken: "Promise.all(promises).then(results => results.map(r => r.json()));", fixed: "Promise.all(promises.map(p => p.then(r => r.json()))).then(results => { /* results ready */ });" },
    { broken: "const url = 'https://' + host + '/' + path; encodeURI(url);", fixed: "const url = `https://${host}/${path}`; const safe = encodeURI(url);" },
    { broken: "const deep = obj?.a.b.c", fixed: "const deep = obj?.a?.b?.c" }
];

// Game State Object
let state = {
    currentMode: 1,
    target: "",
    typed: "",
    startTime: null,
    errors: 0,
    errorFlash: false,
    accuracyErrors: 0,
    streak: 0,
    bestStreak: 0,
    sessionRound: 0,
    sessionAccuracyTotal: 0,
    lastAccuracy: null
};

// Ask for initial mode
let userMode = prompt("Select mode: 1 = Command Sprint, 2 = Bug Fix Rush", "1");
state.currentMode = userMode === "2" ? 2 : 1;

// Functions

// Update Mode Label
function selectMode() {
    modeE1.innerText = "Mode: " + modeNames[state.currentMode];
}
// Recnt Rounds Loader

function renderHistory() {
    const stats = JSON.parse(localStorage.getItem("stats") || "[]");
    roundHistoryE1.innerHTML = "";

    stats.filter(round => round.mode === state.currentMode)
        .slice(-10)
        .reverse()
        .forEach(round => {
        const li = document.createElement("li");

            const acc = round.accuracy ?? "--";
            const streak = round.bestStreak ?? "--";    

        li.innerText = 
        `[${modeNames[round.mode]}]` +
        `WPM: ${round.wpm} | `+
        `Acc: ${round.accuracy}% |` +
        `Streak: ${round.bestStreak} |` +
        `Errors: ${round.errors} | ` +
        `Target: ${round.target}`

    roundHistoryE1.appendChild(li);
    });
}

// Update Stats Display
function updateStatsDisplay() {
    const stats = JSON.parse(localStorage.getItem("stats") || "[]");
    if (stats.length === 0) {
        totalRoundsE1.innerText = "Total Rounds: 0";
        bestWpmE1.innerText = "Best WPM: 0";
        avgWpmE1.innerText = "Average WPM: 0";
        totalErrorsE1.innerText = "Total Errors: 0";
        return;
    }

    // Stats for current mode
    const modeStats = stats.filter(s => s.mode === state.currentMode);

    const totalRounds = modeStats.length;
    const bestWpm = modeStats.length ? Math.max(...modeStats.map(s => parseFloat(s.wpm))) : 0;
    const avgWpm = modeStats.length
        ? (modeStats.reduce((sum, s) => sum + parseFloat(s.wpm), 0) / modeStats.length).toFixed(1)
        : 0;

    // Total errors across all rounds (or modeStats if you want per mode)
    const totalErrors = modeStats.reduce((sum, s) => sum + s.errors, 0);

    totalRoundsE1.innerText = "Total Rounds: " + totalRounds;
    bestWpmE1.innerText = "Best WPM: " + bestWpm;
    avgWpmE1.innerText = "Average WPM: " + avgWpm;
    totalErrorsE1.innerText = "Total Errors: " + totalErrors;
}




// Save Stats to localStorage
function saveStats(mode, target, wpm, errors, accuracy, bestStreak) {
    const stats = JSON.parse(localStorage.getItem("stats") || "[]");
    stats.push({ 
        mode,
        target,
        wpm,
        errors,
        accuracy,
        bestStreak,
        time: Date.now()
     });
    localStorage.setItem("stats", JSON.stringify(stats));
}

// Display Stats in Console
function showStats() {
    const stats = JSON.parse(localStorage.getItem("stats") || "[]");
    console.table(stats);
}
//Clear function
function clearCurrentModeHistory() {
    const stats = JSON.parse(localStorage.getItem("stats") || "[]");

    const remaining = stats.filter(
        round => round.mode != state.currentMode
    );

    localStorage.setItem("stats", JSON.stringify(remaining));

    updateStatsDisplay();
    renderHistory();
}

// Pick a new target based on current mode
function pickNewTarget() {
    if (state.currentMode === 1) {
        const index = Math.floor(Math.random() * commands.length);
        state.target = commands[index];
    } else if (state.currentMode === 2) {
        const index = Math.floor(Math.random() * bugSnippets.length);
        state.target = bugSnippets[index].fixed;
    }
    targetE1.innerText = state.target;
}

// Reset game state
function reset() {
    state.typed = "";
    state.startTime = null;
    state.errors = 0;
    state.accuracyErrors = 0;
    state.streak = 0;
    state.bestStreak = 0;
    typedtE1.innerText = "";
    pickNewTarget();
}

// Render colored letters for feedback
function renderColoredText(typed, target) {
    let html = "";

    for (let i = 0; i < target.length; i++) {
        const expected  = target[i];
        const actual = typed[i];

        if (i < typed.length) {
            if (actual === expected) {
                html += `<span class="correct">${expected}</span>`;
            } else {
                html += `<span class="incorrect">${expected}</span>`;
            }
        } else if (i === typed.length) {
            if (state.errorFlash) {
                html += `<span class="incorrect">${expected}</span>`;
            } else {
                html += `<span class="pending">${expected}</span>`;
            }
        } 
    } 
    return html;
}

// update session logic
function updateSessionStats(accuracy) {
    state.sessionRound += 1;
    state.sessionAccuracyTotal += accuracy;

    let trend = "stable";

    if (state.lastAccuracy !== null) {
        if (accuracy > state.lastAccuracy) trend = "up";
        else if (accuracy < state.lastAccuracy) trend = "down";
    }

    state.lastAccuracy = accuracy;

    console.log("Session rounds:", state.sessionRound);
    console.log("Session avg accuracy:",
        (state.sessionAccuracyTotal / state.sessionRound).toFixed(1) + "%"
    );
    console.log("Accuracy trend:", trend);
    
}

// Keydown Handler
document.addEventListener("keydown", function (event) {
    // Toggle mode with backtick
    state.errorFlash = false;
    if (event.key === "`") {
        state.currentMode === 1 ;
        selectMode();
        reset();
        renderHistory();
        return;
    } else if ( event.key === "Tab") {
        event.preventDefault();
        state.currentMode === 2;
        selectMode();
        reset();
        renderHistory();
        return;

    }
    if (event.ctrlKey && event.key === "Backspace") {
        clearCurrentModeHistory();
        return;
    }
    if (event.key.length !== 1 && event.key !== "Backspace") return;

    // Handle Backspace
    if (event.key === "Backspace") {
        state.typed = state.typed.slice(0, -1);
        typedtE1.innerHTML = renderColoredText(state.typed, state.target);
        return;
    }

    // Start timer on first correct key
    if (state.startTime === null && event.key === state.target[0]) {
        state.startTime = Date.now();
    }

    const nextChar = state.target[state.typed.length];

    // Add typed character or count error
    if (event.key === nextChar) {
        state.typed += event.key;
        state.streak += 1;
        if (state.streak > state.bestStreak) {
            state.bestStreak = state.streak;
        }
    } else {
        state.errors += 1;
        state.accuracyErrors += 1;
        state.streak = 0;
        state.errorFlash = true;
    }

    typedtE1.innerHTML = renderColoredText(state.typed, state.target);

    // Check for completion
    if (state.typed === state.target) {
        const elapsedMs = Date.now() - state.startTime;
        const minutes = elapsedMs / 60000;
        const charsTyped = state.target.length;
        const wpm = (charsTyped / 5) / minutes;
        const totalKeystrokes = state.target.length + state.accuracyErrors;
        const accuracy = ((state.target.length / totalKeystrokes) * 100).toFixed(1);

        updateSessionStats(parseFloat(accuracy));

        alert(
            "Time: " + (elapsedMs / 1000).toFixed(2) + "s\n" +
            "WPM: " + wpm.toFixed(1) + "\n" +
            "Accuracy: " + accuracy + "%\n" +
            "Errors: " + state.errors + "\n" +
            "Best Streak: " + state.bestStreak
        );

        saveStats(
            state.currentMode,
             state.target,
             parseFloat(wpm.toFixed(1)),
             state.errors,
             accuracy,
             state.bestStreak
        );
        renderHistory();
        updateStatsDisplay();
        if (parseFloat(wpm.toFixed(1)) >= bestWpm) {
            bestWpmE1.style.color = "green";    
        } else {
            bestWpmE1.style.color = "black";
        }
        reset();
    }
});

// Initialize game
selectMode();
pickNewTarget();
updateStatsDisplay();
renderHistory();
