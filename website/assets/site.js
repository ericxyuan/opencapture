(() => {
  const nav = navigator;
  const platform = nav.userAgentData?.platform || nav.platform || '';
  const mobile = nav.userAgentData?.mobile || /Android|iPhone|iPad|iPod|Windows Phone/i.test(nav.userAgent) || (/Mac/i.test(platform) && nav.maxTouchPoints > 1);
  const match = mobile ? null : /Win/i.test(platform) ? 'windows' : /Mac/i.test(platform) ? 'mac' : null;
  if (match) {
    const link = document.querySelector('[data-os="' + match + '"]');
    link.classList.add('recommended');
    link.querySelector('span').firstChild.textContent = 'For your device';
    link.setAttribute('aria-label', link.getAttribute('aria-label') + ', recommended for this device');
  }
  const scene = document.querySelector('#demo-scene');
  const states = {
    capture: ['640 × 360', 'Pixel inspector', '#F9AA8C'],
    record: ['● REC', 'Recording area', '640 × 360'],
    inspect: ['sRGB', 'Sampled colour', '#F9AA8C']
  };
  for (const button of document.querySelectorAll('.demo-controls button')) {
    button.addEventListener('click', () => {
      const mode = button.dataset.mode;
      scene.dataset.mode = mode;
      for (const sibling of button.parentElement.children) sibling.setAttribute('aria-pressed', String(sibling === button));
      const [badge, title, detail] = states[mode];
      scene.querySelector('.dimension').textContent = badge;
      scene.querySelector('.tip-text b').textContent = title;
      scene.querySelector('.tip-text small').textContent = detail;
    });
  }
})();
