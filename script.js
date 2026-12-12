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
