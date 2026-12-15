const PHRASE = "IT TATS THE DAY CROCHETING OTHER PEOPLE S LIVES IN NEAT ARRANGEMENTS IGNORING ME BUSY WITH THE HEMMING OF STRANGERS OVERLONG AFFAIRS OR THE DARNING OF MY NEIGHBORS WORN-OUT DREAMS. IT TATS THE DAY CROCHETING OTHER PEOPLE S LIVES IN NEAT ARRANGEMENTS IGNORING ME BUSY WITH THE HEMMING OF STRANGERS OVERLONG AFFAIRS OR THE DARNING OF MY NEIGHBORS WORN-OUT DREAMS.";

const grid = document.getElementById('grid3');
const FONT = 'Dstitch';

const cache = new Map();

// draw a letter large, then crop to its visible pixels
function getGlyph(char) {
    if (cache.has(char)) return cache.get(char);

    const c = document.createElement('canvas');
    c.width = c.height = 400;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.font = `200px "${FONT}"`;
  
    ctx.fillStyle = getComputedStyle(grid.firstElementChild).color;
    ctx.fillText(char, 100, 280);

    const data = ctx.getImageData(0, 0, 400, 400).data;
    let left = 400, top = 400, right = -1, bottom = -1;
    for (let y = 0; y < 400; y++) {
        for (let x = 0; x < 400; x++) {
            if (data[(y * 400 + x) * 4 + 3] > 10) {
                left = Math.min(left, x);
                right = Math.max(right, x);
                top = Math.min(top, y);
                bottom = Math.max(bottom, y);
            }
        }
    }

    const glyph = right < 0 ? null :
        { c, left, top, w: right - left + 1, h: bottom - top + 1 };
    cache.set(char, glyph);
    return glyph;
}

function fitLetters() {
    const pad = 3;
    const dpr = window.devicePixelRatio || 1;

    grid.querySelectorAll('.box').forEach((box) => {
        const canvas = box.firstElementChild;
        const W = box.clientWidth, H = box.clientHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;

        const g = getGlyph(box.dataset.char);
        if (!g) return; // space

        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        ctx.drawImage(g.c, g.left, g.top, g.w, g.h,
            pad, pad, W - pad * 2, H - pad * 2);
    });
}

function renderRandomGrid(minCols = 15, maxCols = 20) {
    const cols = Math.floor(Math.random() * (maxCols - minCols + 1)) + minCols;
    grid.style.setProperty('--cols', cols);
    grid.innerHTML = '';

    Array.from(PHRASE).forEach((char) => {
        const box = document.createElement('div');
        box.className = 'box';
        box.dataset.char = char;
        box.appendChild(document.createElement('canvas'));
        grid.appendChild(box);
    });
    fitLetters();
}

window.addEventListener('resize', fitLetters);

document.fonts.load(`200px "${FONT}"`)
    .catch((err) => console.warn('Font failed to load:', err))
    .then(() => {
        renderRandomGrid(); // Render immediately on load
        setInterval(() => renderRandomGrid(), 5000); // Repeat every 3s
    });
