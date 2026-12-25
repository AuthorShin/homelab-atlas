const IMAGE_TIMEOUT = 6000;

function preload(source) {
  return new Promise(resolve => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(done, IMAGE_TIMEOUT);
    const image = new Image();
    image.onload = () => {
      if (typeof image.decode === 'function') image.decode().catch(() => {}).finally(done);
      else done();
    };
    image.onerror = done;
    image.src = source;
    if (image.complete) done();
  });
}

export async function waitForDiagramAssets(root = document, background = '') {
  const sources = new Set();
  for (const node of root.querySelectorAll('image[href]')) {
    const href = node.getAttribute('href');
    if (href) sources.add(href);
  }
  if (background && background.trim()) sources.add(background.trim());
  await Promise.all([...sources].map(preload));
}

export function showBootLoader() {
  let loader = document.getElementById('boot-loader');
  if (loader && !loader.classList.contains('done')) return;
  if (loader) loader.remove();
  loader = document.createElement('div');
  loader.id = 'boot-loader';
  loader.className = 'boot-loader';
  loader.setAttribute('role', 'status');
  loader.setAttribute('aria-label', 'Loading');
  loader.innerHTML = `<span class="boot-spinner" aria-hidden="true">${'<i></i>'.repeat(8)}</span>`;
  document.body.prepend(loader);
}

export function hideBootLoader() {
  const loader = document.getElementById('boot-loader');
  if (!loader || loader.classList.contains('done')) return;
  loader.classList.add('done');
  setTimeout(() => loader.remove(), 450);
}
