const dmToggle = document.querySelector('#dm-toggle');
const menuToggle = document.querySelector('#menu-toggle');
const docRef = document.querySelector('html');

dmToggle.addEventListener('click', toggleDM);
menuToggle.addEventListener('click', toggleNav);

function toggleDM() {
    dmToggle.dataset.theme = dmToggle.dataset.theme === 'light' ? 'dark' : 'light';
    if (docRef.classList.contains('light')) {
        docRef.classList.remove('light');
        docRef.classList.add('dark');
    } else {
        docRef.classList.remove('dark');
        docRef.classList.add('light');
    }

}

function toggleNav() {
    menuToggle.ariaExpanded = menuToggle.ariaExpanded === 'true' ? 'false' : 'true';
}