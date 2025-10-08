const grid = document.querySelector('.grid');
rows = 20;
cols = 10;

for (let i = 0; i < rows * cols; ++i) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    grid.appendChild(cell);
}

const body = document.body;
const lightModeToggle = document.querySelector('.light-mode-toggle');

const lightElements = [body];
lightModeToggle.addEventListener('change', () => {
    if (lightModeToggle.checked) {
        lightElements.forEach(el => el.classList.add('light'));
    } else {
        lightElements.forEach(el => el.classList.remove('light'));
    }
});


const music = document.querySelector('.music');
const soundToggle = document.querySelector('.sound-toggle');

soundToggle.addEventListener('change', () => {
    if (soundToggle.checked) {
        music.play();
    } else {
        music.pause();
    }
})