


const modal = document.getElementById('modal');
const overlay = document.getElementById('modalOverlay');
const openBtn = document.getElementById('openModalBtn');
const closeBtn = document.getElementById('closeModalBtn');

function openModal() {
    document.body.style.overflow = 'hidden';
    overlay.classList.add('active');
    setTimeout(() => {
        modal.classList.add('active');
    }, 50);
}

function closeModal() {
    modal.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }, 400);
}

openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

