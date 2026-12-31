// Progressive enhancement: all résumé content and links work without JavaScript.
(() => {
  // Basic navigation is initialized inline after the header, without a network dependency.
  const navigation = document.querySelector('#navigation');
  document.querySelector('#year').textContent = new Date().getFullYear();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }), { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
  }

  // The two phone screens show the same simulated run.
  const switcher = document.querySelector('.demo-switch');
  switcher.hidden = false;
  const views = switcher.querySelectorAll('button');
  views.forEach(button => button.addEventListener('click', () => {
    for (const view of views) {
      const selected = view === button;
      view.setAttribute('aria-pressed', String(selected));
      for (const id of view.getAttribute('aria-controls').split(' ')) {
        document.getElementById(id).hidden = !selected;
      }
    }
  }));
})();

(() => {
  const film = document.getElementById('demo-film');
  if (!film?.showModal) return;
  const video = film.querySelector('video');
  let opener;
  for (const button of document.querySelectorAll('button[aria-controls="demo-film"]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      opener = button;
      film.showModal();
    });
  }
  film.querySelector('button').addEventListener('click', () => film.close());
  film.addEventListener('click', event => {
    if (event.target !== film) return;
    const box = film.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) film.close();
  });
  film.addEventListener('close', () => {
    video.pause();
    opener?.focus({ preventScroll: true });
    opener = null;
  });
})();

// Switch between recorded lab outcomes. The diagram and the text stay in the
// document so that the language switch can keep the current selection intact.
for (const lab of document.querySelectorAll('.lab-comparison')) {
  const controls = lab.querySelector('.lab-choices');
  const buttons = Array.from(controls.querySelectorAll('button'));
  const results = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  const targets = lab.querySelectorAll('[data-lab-target]');
  const count = lab.querySelector('.lab-number');
  const label = value => String(value).padStart(2, '0');
  buttons.forEach((button, selected) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach((choice, i) => {
        choice.setAttribute('aria-pressed', String(selected === i));
        results[i].hidden = selected !== i;
        if (targets[i]) targets[i].hidden = selected !== i;
      });
      count.textContent = label(selected + 1) + ' / ' + label(buttons.length);
    });
  });
  controls.hidden = count.hidden = lab.querySelector('figcaption').hidden = false;
}
