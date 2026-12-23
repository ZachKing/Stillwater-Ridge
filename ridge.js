'use strict';
const one = selector => document.querySelector(selector);
const navigation = one('#nav');
const mobile = one('.mobile');
function menu(open) {
    mobile.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
}
mobile.addEventListener('click', () => menu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
    if (!mobile.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
        menu(false);
        mobile.focus();
    }
});
document.addEventListener('focusin', event => {
    if (!event.target.closest('header')) menu(false);
});

const views = [
    ['dawn', 'First light'], ['forest', 'Old growth'], ['creek', 'The creek'],
    ['ride', 'Forest road'], ['town', 'Cedar Crossing'], ['rain', 'Squall']
];
let selected = 0;
const scene = one('#scene');
function changeView(by) {
    selected = (selected + by + views.length) % views.length;
    const next = selected;
    const photo = new Image();
    photo.onload = () => {
        if (next !== selected) return;
        scene.src = photo.src;
        one('#current').textContent = String(next + 1).padStart(2, '0');
        one('#caption').textContent = views[next][1];
        one('.frame-count').style.setProperty('--position', ((next + 1) * 100 / views.length) + '%');
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
            scene.animate([{opacity: .6}, {opacity: 1}], {duration: 400, easing: 'ease-out'});
    };
    photo.src = 'media/' + views[next][0] + '.jpg';
}
one('#prev').addEventListener('click', () => changeView(-1));
one('#next').addEventListener('click', () => changeView(1));
one('.reel').addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        changeView(event.key === 'ArrowLeft' ? -1 : 1);
    }
});
const steps = document.querySelectorAll('.steps details');
const photo = one('#detail-photo');
for (const step of steps) {
    step.addEventListener('toggle', () => {
        if (!step.open) return;
        for (const other of steps) if (other !== step) other.open = false;
        photo.src = 'media/' + step.dataset.image + '.jpg';
        photo.alt = step.dataset.alt;
    });
}
function bringUpInstructions() {
    if (location.hash === '#join') one('#join').open = true;
}
one('a[href="#join"]').addEventListener('click', () => {one('#join').open = true;});
window.addEventListener('hashchange', bringUpInstructions);
bringUpInstructions();

const cinema = one('#cinema');
const trailer = one('video');
for (const anchor of document.querySelectorAll('[data-play]')) {
    anchor.addEventListener('click', event => {
        if (!cinema.showModal || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        cinema.showModal();
        trailer.play().catch(() => { /* Browser controls and the direct file link remain available. */ });
    });
}
one('.cinema-head button').addEventListener('click', () => cinema.close());
cinema.addEventListener('click', event => { if (event.target === cinema) cinema.close(); });
cinema.addEventListener('close', () => trailer.pause());
