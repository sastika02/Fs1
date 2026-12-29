document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    // Set canvas dimensions
    const CANVAS_WIDTH = 800;
    const CANVAS_HEIGHT = 500;
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    if (!ctx) {
        console.error("2D rendering context is not supported.");
        return;
    }

    function drawSky() {
        const skyGradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT * 0.65);
        skyGradient.addColorStop(0, "#071318");
        skyGradient.addColorStop(0.55, "#0e2620");
        skyGradient.addColorStop(1, "#183d2c");
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // Subtle stars
        const stars = [
            [80, 45, 1.5], [160, 80, 1], [240, 35, 1.5], [330, 70, 1],
            [450, 40, 1.2], [530, 90, 1], [610, 50, 1.5], [720, 75, 1.2]
        ];
        ctx.fillStyle = "rgba(232, 245, 233, 0.65)";
        for (const [x, y, r] of stars) {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Soft glowing moon
        const moonX = 670;
        const moonY = 85;
        const moonGlow = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 65);
        moonGlow.addColorStop(0, "rgba(255, 248, 220, 0.9)");
        moonGlow.addColorStop(0.35, "rgba(255, 248, 220, 0.25)");
        moonGlow.addColorStop(1, "rgba(255, 248, 220, 0)");
        ctx.fillStyle = moonGlow;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 65, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff8dc";
        ctx.beginPath();
        ctx.arc(moonX, moonY, 22, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawDistantHillsAndTrees() {
        // Distant misty ridge
        ctx.fillStyle = "#112c20";
        ctx.beginPath();
        ctx.moveTo(0, 290);
        ctx.quadraticCurveTo(180, 230, 380, 275);
        ctx.quadraticCurveTo(600, 315, 800, 250);
        ctx.lineTo(800, CANVAS_HEIGHT);
        ctx.lineTo(0, CANVAS_HEIGHT);
        ctx.closePath();
        ctx.fill();

        // Ground base
        const groundGradient = ctx.createLinearGradient(0, 280, 0, CANVAS_HEIGHT);
        groundGradient.addColorStop(0, "#173824");
        groundGradient.addColorStop(1, "#0c2014");
        ctx.fillStyle = groundGradient;
        ctx.fillRect(0, 285, CANVAS_WIDTH, CANVAS_HEIGHT - 285);
    }

    function drawPath() {
        // Winding forest path
        ctx.fillStyle = "#3b2f24";
        ctx.beginPath();
        ctx.moveTo(350, 285);
        ctx.bezierCurveTo(320, 340, 470, 380, 430, 500);
        ctx.lineTo(540, 500);
        ctx.bezierCurveTo(560, 375, 390, 340, 395, 285);
        ctx.closePath();
        ctx.fill();

        // Subtle path highlights
        ctx.strokeStyle = "rgba(161, 136, 127, 0.25)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(372, 290);
        ctx.bezierCurveTo(348, 342, 505, 380, 480, 495);
        ctx.stroke();
    }

    function drawPineTree(x, y, scale) {
        const trunkW = 14 * scale;
        const trunkH = 42 * scale;

        // Trunk
        ctx.fillStyle = "#3e2723";
        ctx.fillRect(x - trunkW / 2, y - trunkH, trunkW, trunkH);

        // Layered pine foliage
        const layers = [
            { offsetY: 32, width: 70, height: 55, color: "#1b4d2e" },
            { offsetY: 65, width: 58, height: 50, color: "#23613b" },
            { offsetY: 95, width: 44, height: 44, color: "#2c7749" }
        ];

        for (const layer of layers) {
            ctx.fillStyle = layer.color;
            ctx.beginPath();
            ctx.moveTo(x, y - (layer.offsetY + layer.height) * scale);
            ctx.lineTo(x - (layer.width / 2) * scale, y - layer.offsetY * scale);
            ctx.lineTo(x + (layer.width / 2) * scale, y - layer.offsetY * scale);
            ctx.closePath();
            ctx.fill();
        }
    }

    function drawNaturalElements() {
        // Bushes
        const bushes = [
            [110, 440, 26], [140, 448, 20],
            [660, 435, 28], [695, 445, 22],
            [270, 340, 18], [560, 355, 20]
        ];
        for (const [x, y, r] of bushes) {
            ctx.fillStyle = "#1f5132";
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Rocks along the path
        const rocks = [
            [335, 390, 14, 9], [525, 430, 18, 11], [415, 465, 12, 8]
        ];
        ctx.fillStyle = "#546e7a";
        for (const [x, y, rx, ry] of rocks) {
            ctx.beginPath();
            ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // Glowing fireflies
        const fireflies = [
            [180, 260], [290, 310], [490, 270], [610, 330], [720, 290], [120, 370]
        ];
        for (const [x, y] of fireflies) {
            const glow = ctx.createRadialGradient(x, y, 1, x, y, 10);
            glow.addColorStop(0, "rgba(255, 235, 120, 0.95)");
            glow.addColorStop(1, "rgba(255, 235, 120, 0)");
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(x, y, 10, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawForestBackground() {
        drawSky();
        drawDistantHillsAndTrees();
        drawPath();

        // Background & foreground trees
        drawPineTree(75, 325, 0.85);
        drawPineTree(165, 315, 0.75);
        drawPineTree(255, 305, 0.65);
        drawPineTree(545, 310, 0.7);
        drawPineTree(645, 325, 0.85);
        drawPineTree(740, 335, 0.95);

        drawPineTree(55, 455, 1.25);
        drawPineTree(205, 430, 1.1);
        drawPineTree(620, 445, 1.15);
        drawPineTree(750, 470, 1.3);

        drawNaturalElements();
    }

    // Player character state & initial position inside the forest
    const player = {
        x: 455,
        y: 420,
        width: 28,
        height: 42,
        speed: 4
    };

    function drawPlayer() {
        const { x, y } = player;

        // Soft shadow on the forest path
        ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
        ctx.beginPath();
        ctx.ellipse(x, y + 20, 14, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cloak / body
        ctx.fillStyle = "#2e7d32";
        ctx.beginPath();
        ctx.moveTo(x - 12, y + 16);
        ctx.lineTo(x + 12, y + 16);
        ctx.lineTo(x + 8, y - 6);
        ctx.lineTo(x - 8, y - 6);
        ctx.closePath();
        ctx.fill();

        // Head / hood
        ctx.fillStyle = "#ffe0b2";
        ctx.beginPath();
        ctx.arc(x, y - 14, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#1b5e20";
        ctx.beginPath();
        ctx.arc(x, y - 15, 10, Math.PI, 0);
        ctx.fill();

        // Signal lantern held by the player
        const lanternX = x + 13;
        const lanternY = y + 2;
        const lanternGlow = ctx.createRadialGradient(lanternX, lanternY, 2, lanternX, lanternY, 18);
        lanternGlow.addColorStop(0, "rgba(255, 213, 79, 0.95)");
        lanternGlow.addColorStop(1, "rgba(255, 213, 79, 0)");
        ctx.fillStyle = lanternGlow;
        ctx.beginPath();
        ctx.arc(lanternX, lanternY, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffd54f";
        ctx.fillRect(lanternX - 3, lanternY - 4, 6, 8);
    }

    // Keyboard input state
    const keys = {};

    window.addEventListener("keydown", (e) => {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
        }
        keys[e.key.toLowerCase()] = true;
    });

    window.addEventListener("keyup", (e) => {
        keys[e.key.toLowerCase()] = false;
    });

    // Collidable forest obstacles (tree trunks & rocks)
    const obstacles = [
        // Background & foreground tree trunks
        { x: 75, y: 325, radius: 14 },
        { x: 165, y: 315, radius: 12 },
        { x: 255, y: 305, radius: 10 },
        { x: 545, y: 310, radius: 11 },
        { x: 645, y: 325, radius: 14 },
        { x: 740, y: 335, radius: 15 },
        { x: 55, y: 455, radius: 18 },
        { x: 205, y: 430, radius: 16 },
        { x: 620, y: 445, radius: 17 },
        { x: 750, y: 470, radius: 19 },
        // Rocks along the path
        { x: 335, y: 390, radius: 14 },
        { x: 525, y: 430, radius: 18 },
        { x: 415, y: 465, radius: 12 }
    ];

    const level2Obstacles = [
        { x: 280, y: 380, radius: 16 },
        { x: 460, y: 340, radius: 15 },
        { x: 585, y: 395, radius: 17 },
        { x: 365, y: 435, radius: 14 }
    ];

    function getActiveObstacles() {
        return currentLevel >= 2 ? obstacles.concat(level2Obstacles) : obstacles;
    }

    function isCollidingWithObstacles(x, y) {
        const playerRadius = 12;
        for (const obs of getActiveObstacles()) {
            const dist = Math.hypot(x - obs.x, y - obs.y);
            if (dist < playerRadius + obs.radius) {
                return true;
            }
        }
        return false;
    }

    function updatePlayer() {
        let dx = 0;
        let dy = 0;

        if (keys["arrowup"] || keys["w"]) dy -= 1;
        if (keys["arrowdown"] || keys["s"]) dy += 1;
        if (keys["arrowleft"] || keys["a"]) dx -= 1;
        if (keys["arrowright"] || keys["d"]) dx += 1;

        // Normalize diagonal movement
        if (dx !== 0 && dy !== 0) {
            const factor = Math.SQRT1_2;
            dx *= factor;
            dy *= factor;
        }

        const halfW = player.width / 2;
        const halfH = player.height / 2;

        // Check X-axis movement independently for smooth sliding
        const nextX = Math.max(halfW, Math.min(CANVAS_WIDTH - halfW, player.x + dx * player.speed));
        if (!isCollidingWithObstacles(nextX, player.y)) {
            player.x = nextX;
        }

        // Check Y-axis movement independently for smooth sliding
        const nextY = Math.max(halfH, Math.min(CANVAS_HEIGHT - halfH, player.y + dy * player.speed));
        if (!isCollidingWithObstacles(player.x, nextY)) {
            player.y = nextY;
        }

        // Track resource usage in Level 2+ while moving
        if (currentLevel >= 2 && (dx !== 0 || dy !== 0)) {
            lanternEnergy = Math.max(0, lanternEnergy - 0.08);
        }
        if (energyEl) {
            energyEl.textContent = `${Math.ceil(lanternEnergy)}%`;
        }
    }

    // Mysterious forest signal system & destination
    const signalStatusEl = document.getElementById("signalStatus");
    const scoreEl = document.getElementById("score");
    const timerEl = document.getElementById("timer");
    const energyEl = document.getElementById("energy");
    const startBtn = document.getElementById("startBtn");
    const pauseBtn = document.getElementById("pauseBtn");
    const resetBtn = document.getElementById("resetBtn");

    const signals = [];
    const MAX_SIGNALS = 5;
    function getDetectionRadius() {
        return currentLevel >= 2 ? 65 : 90;
    }
    const SIGNAL_COLORS = ["#64ffda", "#ffd54f", "#80d8ff", "#b388ff"];

    let score = 0;
    let currentLevel = 1;
    let lanternEnergy = 100;
    const MAX_ENERGY = 100;
    const WIN_SCORE = 400;
    const ROUND_TIME = 60;
    let timeRemaining = ROUND_TIME;
    let gameState = "playing"; // "playing" | "won" | "lost"
    let loseReason = "";
    let isPaused = false;
    let reachedMessageTimer = 0;
    let introTimer = 360; // ~6 seconds at 60fps

    const destination = {
        x: 680,
        y: 340,
        radius: 22
    };

    // Interactive environmental switches (ancient forest rune stones)
    const envSwitches = [
        { x: 150, y: 390, radius: 14, activated: false },
        { x: 640, y: 380, radius: 14, activated: false }
    ];

    function resetSwitches() {
        for (const sw of envSwitches) {
            sw.activated = false;
        }
    }

    function areAllSwitchesActivated() {
        return envSwitches.every((sw) => sw.activated);
    }

    function updateAndDrawSwitches() {
        for (const sw of envSwitches) {
            const dist = Math.hypot(sw.x - player.x, sw.y - player.y);
            if (!sw.activated && dist <= sw.radius + 16) {
                sw.activated = true;
                if (currentLevel >= 2) {
                    lanternEnergy = Math.min(MAX_ENERGY, lanternEnergy + 25);
                }
            }

            // Draw switch pedestal
            ctx.save();
            ctx.fillStyle = sw.activated ? "#00e676" : "#546e7a";
            ctx.strokeStyle = sw.activated ? "#b9f6ca" : "#90a4ae";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Inner rune glow when activated
            if (sw.activated) {
                const glow = ctx.createRadialGradient(sw.x, sw.y, 2, sw.x, sw.y, 24);
                glow.addColorStop(0, "rgba(0, 230, 118, 0.8)");
                glow.addColorStop(1, "rgba(0, 230, 118, 0)");
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(sw.x, sw.y, 24, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = sw.activated ? "#b9f6ca" : "#cfd8dc";
            ctx.font = "bold 10px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(sw.activated ? "ACTIVE" : "SWITCH", sw.x, sw.y - 18);
            ctx.restore();
        }
    }

    function randomizeDestination() {
        let attempts = 0;
        do {
            destination.x = 80 + Math.random() * (CANVAS_WIDTH - 160);
            destination.y = 300 + Math.random() * (CANVAS_HEIGHT - 350);
            attempts++;
        } while (isCollidingWithObstacles(destination.x, destination.y) && attempts < 20);
    }

    function drawLevel2Obstacles() {
        if (currentLevel < 2) return;
        ctx.fillStyle = "#37474f";
        ctx.strokeStyle = "#78909c";
        ctx.lineWidth = 1.5;
        for (const obs of level2Obstacles) {
            ctx.beginPath();
            ctx.arc(obs.x, obs.y, obs.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
    }

    function drawLevel1HUD() {
        // Compact level & objective bar at top-left
        ctx.save();
        ctx.fillStyle = "rgba(11, 29, 19, 0.78)";
        ctx.strokeStyle = currentLevel >= 2 ? "#ffd54f" : "#3c734f";
        ctx.lineWidth = 1.5;
        ctx.fillRect(14, 14, 360, 34);
        ctx.strokeRect(14, 14, 360, 34);

        ctx.fillStyle = currentLevel >= 2 ? "#ffd54f" : "#a5d6a7";
        ctx.font = "bold 13px sans-serif";
        ctx.textAlign = "left";
        const hudText = currentLevel >= 2
            ? `Level ${currentLevel}: Deep Forest — Tighter radar & extra obstacles`
            : `Level ${currentLevel}: Follow the signal arrow to the beacon`;
        ctx.fillText(hudText, 24, 35);
        ctx.restore();

        // Guided intro banner at the start of each level
        if (introTimer > 0) {
            introTimer--;
            ctx.save();
            ctx.fillStyle = "rgba(11, 29, 19, 0.88)";
            ctx.strokeStyle = "#ffd54f";
            ctx.lineWidth = 2;
            ctx.fillRect(120, 75, 560, 95);
            ctx.strokeRect(120, 75, 560, 95);

            ctx.fillStyle = "#ffd54f";
            ctx.font = "bold 16px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(
                currentLevel >= 2 ? "Level 2: Deep Forest Challenge" : "Level 1: The Forest Signal",
                CANVAS_WIDTH / 2,
                102
            );

            ctx.fillStyle = "#e8f5e9";
            ctx.font = "13px sans-serif";
            if (currentLevel >= 2) {
                ctx.fillText("Detection radar is smaller and new boulders block the paths!", CANVAS_WIDTH / 2, 127);
                ctx.fillText("Navigate carefully and follow the golden signal arrows.", CANVAS_WIDTH / 2, 147);
            } else {
                ctx.fillText("1. Move with WASD or Arrow Keys (avoid trees & rocks).", CANVAS_WIDTH / 2, 127);
                ctx.fillText("2. Approach a pulsing signal to reveal its golden guide arrow.", CANVAS_WIDTH / 2, 147);
            }
            ctx.restore();
        }
    }

    randomizeDestination();

    function spawnSignal() {
        if (gameState !== "playing" || isPaused || signals.length >= MAX_SIGNALS) return;

        const x = 60 + Math.random() * (CANVAS_WIDTH - 120);
        const y = 290 + Math.random() * (CANVAS_HEIGHT - 340);
        const color = SIGNAL_COLORS[Math.floor(Math.random() * SIGNAL_COLORS.length)];

        signals.push({
            x,
            y,
            radius: 10,
            pulsePhase: Math.random() * Math.PI * 2,
            color,
            detected: false
        });
    }

    function detectSignals() {
        let detectedCount = 0;
        const radius = getDetectionRadius();

        for (const signal of signals) {
            const dist = Math.hypot(signal.x - player.x, signal.y - player.y);
            signal.detected = dist <= radius;
            if (signal.detected) {
                detectedCount++;
            }
        }

        if (signalStatusEl) {
            if (detectedCount > 0) {
                signalStatusEl.textContent = `Detected (${detectedCount})`;
            } else if (signals.length > 0) {
                signalStatusEl.textContent = `Active (${signals.length})`;
            } else {
                signalStatusEl.textContent = "Scanning...";
            }
        }

        return detectedCount;
    }

    function drawDetectionIndicators(detectedCount) {
        // Subtle detection radar ring around the player
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = detectedCount > 0
            ? "rgba(100, 255, 218, 0.75)"
            : "rgba(200, 230, 201, 0.25)";
        ctx.lineWidth = detectedCount > 0 ? 2 : 1.5;
        ctx.beginPath();
        ctx.arc(player.x, player.y, getDetectionRadius(), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Connection beam & indicator for each detected signal
        for (const signal of signals) {
            if (!signal.detected) continue;

            ctx.save();
            ctx.strokeStyle = signal.color;
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(player.x + 13, player.y + 2);
            ctx.lineTo(signal.x, signal.y);
            ctx.stroke();
            ctx.restore();

            ctx.fillStyle = signal.color;
            ctx.font = "bold 11px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("DETECTED", signal.x, signal.y - 26);

            // Guide arrow from detected signal pointing toward the destination
            const angle = Math.atan2(destination.y - signal.y, destination.x - signal.x);
            const arrowDist = 30;
            const tipX = signal.x + Math.cos(angle) * (arrowDist + 10);
            const tipY = signal.y + Math.sin(angle) * (arrowDist + 10);
            const baseX = signal.x + Math.cos(angle) * arrowDist;
            const baseY = signal.y + Math.sin(angle) * arrowDist;

            ctx.save();
            ctx.strokeStyle = "#ffd54f";
            ctx.fillStyle = "#ffd54f";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(signal.x, signal.y);
            ctx.lineTo(baseX, baseY);
            ctx.stroke();

            ctx.translate(tipX, tipY);
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(-8, -5);
            ctx.lineTo(-8, 5);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }

    function checkDestination() {
        const dist = Math.hypot(destination.x - player.x, destination.y - player.y);

        // Reveal destination beacon when player gets close
        if (dist <= getDetectionRadius() * 1.2) {
            const beaconGlow = ctx.createRadialGradient(
                destination.x,
                destination.y,
                4,
                destination.x,
                destination.y,
                destination.radius + 14
            );
            beaconGlow.addColorStop(0, "rgba(255, 213, 79, 0.9)");
            beaconGlow.addColorStop(1, "rgba(255, 213, 79, 0)");
            ctx.fillStyle = beaconGlow;
            ctx.beginPath();
            ctx.arc(destination.x, destination.y, destination.radius + 14, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#ffd54f";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(destination.x, destination.y, destination.radius, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Player reached the destination (only if all environmental switches are activated)
        if (dist <= destination.radius + 14 && areAllSwitchesActivated()) {
            score += 100;
            timeRemaining += 15;
            if (scoreEl) scoreEl.textContent = score;
            if (timerEl) timerEl.textContent = `${timeRemaining}s`;
            reachedMessageTimer = 90;

            if (score >= WIN_SCORE) {
                gameState = "won";
                return;
            }

            if (currentLevel === 1 && score >= 200) {
                currentLevel = 2;
                introTimer = 300;
            }
            signals.length = 0;
            resetSwitches();
            randomizeDestination();
            spawnSignal();
        }

        if (reachedMessageTimer > 0) {
            reachedMessageTimer--;
            ctx.fillStyle = "rgba(255, 213, 79, 0.95)";
            ctx.font = "bold 20px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("Signal Destination Reached! +100", CANVAS_WIDTH / 2, 50);
        }
    }

    function drawSignals() {
        for (const signal of signals) {
            signal.pulsePhase += 0.06;
            const pulse = Math.sin(signal.pulsePhase) * 6;
            const outerRadius = 18 + pulse;

            // Outer mysterious aura
            const aura = ctx.createRadialGradient(
                signal.x,
                signal.y,
                2,
                signal.x,
                signal.y,
                outerRadius + 10
            );
            aura.addColorStop(0, signal.color);
            aura.addColorStop(1, "rgba(0, 0, 0, 0)");

            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.arc(signal.x, signal.y, outerRadius + 10, 0, Math.PI * 2);
            ctx.fill();

            // Pulsing ring
            ctx.strokeStyle = signal.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(signal.x, signal.y, outerRadius, 0, Math.PI * 2);
            ctx.stroke();

            // Core orb
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(signal.x, signal.y, 4, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Spawn initial signal and generate new ones periodically
    spawnSignal();
    setInterval(spawnSignal, 3000);

    // Countdown timer tick (1 second)
    setInterval(() => {
        if (gameState === "playing" && !isPaused && timeRemaining > 0) {
            timeRemaining--;
            if (timerEl) timerEl.textContent = `${timeRemaining}s`;
            if (timeRemaining <= 0) {
                gameState = "lost";
                loseReason = "Time's Up!";
            }
        }
    }, 1000);

    // Control buttons
    if (startBtn) {
        startBtn.addEventListener("click", () => {
            isPaused = false;
        });
    }

    if (pauseBtn) {
        pauseBtn.addEventListener("click", () => {
            isPaused = !isPaused;
            pauseBtn.textContent = isPaused ? "Resume" : "Pause";
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            score = 0;
            currentLevel = 1;
            lanternEnergy = MAX_ENERGY;
            timeRemaining = ROUND_TIME;
            gameState = "playing";
            loseReason = "";
            reachedMessageTimer = 0;
            introTimer = 360;
            if (scoreEl) scoreEl.textContent = score;
            if (timerEl) timerEl.textContent = `${timeRemaining}s`;
            if (energyEl) energyEl.textContent = "100%";
            player.x = 455;
            player.y = 420;
            signals.length = 0;
            resetSwitches();
            randomizeDestination();
            spawnSignal();
            isPaused = false;
            if (pauseBtn) pauseBtn.textContent = "Pause";
        });
    }

    function gameLoop() {
        ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        drawForestBackground();
        drawLevel2Obstacles();
        updateAndDrawSwitches();
        const detectedCount = detectSignals();
        drawSignals();
        drawDetectionIndicators(detectedCount);
        checkDestination();
        drawLevel1HUD();
        if (gameState === "playing" && !isPaused) {
            updatePlayer();
            if (currentLevel >= 2 && lanternEnergy <= 0) {
                gameState = "lost";
                loseReason = "Lantern Energy Depleted!";
            }
        }

        if (gameState === "won") {
            ctx.save();
            ctx.fillStyle = "rgba(11, 29, 19, 0.85)";
            ctx.fillRect(140, 175, 520, 130);
            ctx.strokeStyle = "#00e676";
            ctx.lineWidth = 2;
            ctx.strokeRect(140, 175, 520, 130);

            ctx.fillStyle = "#00e676";
            ctx.font = "bold 24px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("You Escaped the Forest!", CANVAS_WIDTH / 2, 222);
            ctx.fillStyle = "#e8f5e9";
            ctx.font = "16px sans-serif";
            ctx.fillText(`Final Score: ${score} — Press Reset to Play Again`, CANVAS_WIDTH / 2, 260);
            ctx.restore();
        } else if (gameState === "lost") {
            ctx.save();
            ctx.fillStyle = "rgba(25, 10, 10, 0.85)";
            ctx.fillRect(140, 175, 520, 130);
            ctx.strokeStyle = "#ff5252";
            ctx.lineWidth = 2;
            ctx.strokeRect(140, 175, 520, 130);

            ctx.fillStyle = "#ff5252";
            ctx.font = "bold 24px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(`Game Over! ${loseReason}`, CANVAS_WIDTH / 2, 222);
            ctx.fillStyle = "#e8f5e9";
            ctx.font = "16px sans-serif";
            ctx.fillText(`Final Score: ${score} — Press Reset to Try Again`, CANVAS_WIDTH / 2, 260);
            ctx.restore();
        }
        drawPlayer();
        requestAnimationFrame(gameLoop);
    }

    gameLoop();
});
