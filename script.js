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

    // Initial background render
    ctx.fillStyle = "#09170f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    console.log("ForestSignal 2D canvas initialized:", canvas.width, "x", canvas.height);
});
