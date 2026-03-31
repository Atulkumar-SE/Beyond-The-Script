  // Color map
    const colorMap = {
        red:    '#e63946',
        green:  '#2dc653',
        blue:   '#3a86ff',
        orange: '#fb8500',
        purple: '#8338ec',
        pink:   '#ff006e',
        teal:   '#06d6a0',
        yellow: '#ffbe0b',
    };
 
    const parent      = document.getElementById('parent');
    const body        = document.body;
    const activeLabel = document.getElementById('active-label');
    const flash       = document.getElementById('flash');
    let   activeBtn   = null;
 
    parent.addEventListener('click', e => {
        const btn = e.target.closest('.color-btn');
        if (!btn) return;
 
        const id    = btn.id;
        const color = colorMap[id];
        if (!color) return;
 
        // Background change
        body.style.backgroundColor = color;
 
        // Flash
        flash.style.backgroundColor = color;
        flash.classList.remove('show');
        void flash.offsetWidth;
        flash.classList.add('show');
 
        // Label
        activeLabel.textContent = `Now showing — ${id.charAt(0).toUpperCase() + id.slice(1)}`;
 
        // Active state
        if (activeBtn) activeBtn.classList.remove('active');
        btn.classList.add('active');
        activeBtn = btn;
 
        // Ripple
        const rect = btn.getBoundingClientRect();
        const r = document.createElement('span');
        r.className = 'ripple';
        const size = Math.max(btn.offsetWidth, btn.offsetHeight);
        r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px`;
        btn.appendChild(r);
        r.addEventListener('animationend', () => r.remove());
    });
 
    // Cursor expand on swatches removed — using default cursor
 
    // Random button — any color from the full 16M spectrum
    const randomBtn = document.getElementById('random-btn');
    const hexLabel  = document.getElementById('hex-label');
 
    function randomHex() {
        return '#' + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0');
    }
 
    randomBtn.addEventListener('click', () => {
        const color = randomHex();
 
        // Deactivate any active swatch
        if (activeBtn) { activeBtn.classList.remove('active'); activeBtn = null; }
 
        body.style.backgroundColor = color;
 
        flash.style.backgroundColor = color;
        flash.classList.remove('show');
        void flash.offsetWidth;
        flash.classList.add('show');
 
        activeLabel.textContent = `Now showing — ${color.toUpperCase()}`;
        hexLabel.textContent = color.toUpperCase();
        hexLabel.style.color = color;
        hexLabel.style.textShadow = `0 0 20px ${color}`;
 
        // Dice spin
        randomBtn.classList.remove('rolling');
        void randomBtn.offsetWidth;
        randomBtn.classList.add('rolling');
        randomBtn.addEventListener('animationend', () => randomBtn.classList.remove('rolling'), { once: true });
    });