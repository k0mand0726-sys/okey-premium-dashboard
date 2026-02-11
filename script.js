document.addEventListener('DOMContentLoaded', () => {
    const handContainer = document.getElementById('hand');
    const colors = ['red', 'blue', 'black', 'orange'];
    
    // Render random tiles for preview
    for(let i = 0; i < 14; i++) {
        const val = Math.floor(Math.random() * 13) + 1;
        const color = colors[Math.floor(Math.random() * 4)];
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.style.color = color;
        tile.innerText = val;
        handContainer.appendChild(tile);
    }

    console.log('Okey Premium Dashboard Loaded Successfully.');
});