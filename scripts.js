// Project filters on the homepage
{
    const chips = [...document.querySelectorAll('.chips button')];
    const rows = [...document.querySelectorAll('.row')];
    chips.forEach(chip => chip.addEventListener('click', () => {
        const wanted = chip.dataset.f;
        chips.forEach(c => c.setAttribute('aria-pressed', c === chip));
        rows.forEach(row => {
            row.hidden = wanted !== 'all' && !row.dataset.t.split(' ').includes(wanted);
        });
    }));
}

// Full-screen gallery viewer on project pages. Without JavaScript the links open the image.
{
    const shots = [...document.querySelectorAll('.shots a')];
    if (shots.length) {
        const viewer = document.createElement('dialog');
        viewer.setAttribute('aria-label', 'Gallery');
        viewer.innerHTML = '<img alt=""><div><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button><button type="button" data-close>Close</button></div>';
        document.body.append(viewer);
        const image = viewer.querySelector('img');
        let current = 0;

        const show = index => {
            current = (index + shots.length) % shots.length;
            image.src = shots[current].href;
            image.alt = shots[current].querySelector('img').alt;
        };

        shots.forEach((shot, index) => shot.addEventListener('click', event => {
            event.preventDefault();
            show(index);
            viewer.showModal();
        }));
        viewer.addEventListener('click', event => {
            const step = event.target.dataset.step;
            if (step) show(current + Number(step));
            else viewer.close();
        });
        viewer.addEventListener('keydown', event => {
            if (event.key === 'ArrowRight') show(current + 1);
            if (event.key === 'ArrowLeft') show(current - 1);
        });
    }
}
