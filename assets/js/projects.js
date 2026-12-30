(() => {
  const toolbar = document.querySelector('.projects-toolbar');
  if (toolbar) {
    const buttons = [...toolbar.querySelectorAll('[data-filter]')];
    const cards = [...document.querySelectorAll('[data-category]')];
    const count = toolbar.querySelector('output');
    function filter() {
      const key = location.hash.slice(1);
      const active = buttons.find(button => button.dataset.filter.toLowerCase() === key) || buttons[0];
      for (const button of buttons) {
        button.setAttribute('aria-pressed', button === active);
      }
      let visible = 0;
      for (const card of cards) {
        card.hidden = active !== buttons[0] && card.dataset.category !== active.dataset.filter;
        if (!card.hidden) visible++;
      }
      count.textContent = visible + (visible === 1 ? ' project' : ' projects');
    }
    for (const button of buttons) {
      button.addEventListener('click', () => {
        const hash = button === buttons[0] ? '' : '#' + button.dataset.filter.toLowerCase();
        history.replaceState(null, '', location.pathname + location.search + hash);
        filter();
      });
    }
    window.addEventListener('hashchange', filter);
    filter();
    toolbar.hidden = false;
  }

  const contents = document.querySelector('.case-contents');
  if (contents) {
    const headings = document.querySelectorAll('.case-body h2[id], .case-stack[id]');
    for (const heading of headings) {
      const link = document.createElement('a');
      link.href = '#' + heading.id;
      link.textContent = heading.tagName === 'DL' ? 'Technology' : heading.textContent;
      contents.querySelector('nav').appendChild(link);
    }
    contents.hidden = false;
    contents.addEventListener('click', event => {
      if (event.target.tagName === 'A') contents.open = false;
    });
    contents.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        contents.open = false;
        contents.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', event => {
      if (!contents.contains(event.target)) contents.open = false;
    });
  }

  const dialog = document.querySelector('.project-viewer');
  if (!dialog || !dialog.showModal) return;
  const shots = [...document.querySelectorAll('.case-shot a')];
  const image = dialog.querySelector('img');
  const zoom = dialog.querySelector('.viewer-zoom');
  const stage = dialog.querySelector('.viewer-stage');
  function setZoom(enlarged, event) {
    zoom.classList.toggle('enlarged', enlarged);
    zoom.setAttribute('aria-label', enlarged ? 'Zoom out' : 'Zoom in');
    zoom.style.width = '';
    if (!enlarged) return;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
    const x = event?.detail ? event.offsetX - width / 2 : 0;
    const y = event?.detail ? event.offsetY - height / 2 : 0;
    // Show at least the original resolution, centered on the selected point.
    const factor = Math.max(2, 1 / scale);
    zoom.style.width = image.naturalWidth * scale * factor + 'px';
    stage.scrollLeft = (stage.scrollWidth - width) / 2 + x * factor;
    stage.scrollTop = (stage.scrollHeight - height) / 2 + y * factor;
  }
  zoom.addEventListener('click', event => {
    if (image.naturalWidth) setZoom(!zoom.classList.contains('enlarged'), event);
  });

  let current = 0;
  function show(index) {
    current = (index + shots.length) % shots.length;
    const shot = shots[current];
    setZoom(false);
    image.src = shot.href;
    image.alt = shot.querySelector('img').alt;
    dialog.querySelector('p').textContent = shot.closest('figure').querySelector('figcaption').textContent;
    dialog.querySelector('span').textContent = (current + 1) + ' / ' + shots.length;
  }
  shots.forEach((shot, index) => shot.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
    dialog.showModal();
  }));
  dialog.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.hasAttribute('data-close')) dialog.close();
  });
})();
