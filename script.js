// Small progressive enhancements; the page works without JavaScript.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header') && navigation.classList.contains('open')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menuButton.focus(); }
});
window.matchMedia('(min-width:961px)').addEventListener('change', closeMenu);

// Keep the full set of examples in the document if JavaScript is unavailable.
const tabList = document.querySelector('.example-tabs');
if (tabList) {
  const tabs = [...tabList.querySelectorAll('button')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  function selectExample(index) {
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === index ? 0 : -1;
      tab.setAttribute('aria-selected', String(i === index));
      panels[i].hidden = i !== index;
    });
  }
  tabList.setAttribute('role', 'tablist');
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].tabIndex = 0;
    tab.addEventListener('click', () => selectExample(i));
    tab.addEventListener('keydown', event => {
      const next = {ArrowLeft: (i + tabs.length - 1) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectExample(next);
      tabs[next].focus();
    });
  });
  selectExample(0);
  tabList.hidden = false;
}

const experience = document.querySelector('#experience details');
if (experience) {
  const showExperience = () => { experience.open = true; };
  document.querySelector('.credentials a').addEventListener('click', showExperience);
  if (location.hash === '#experience') showExperience();
}

for (const link of document.querySelectorAll('[data-language-choice]')) {
  link.addEventListener('click', () => {
    try { localStorage.setItem('site-language', link.dataset.languageChoice); } catch { /* Link still works. */ }
    const destination = new URL(link.href);
    destination.hash = location.hash;
    link.href = destination.href;
  });
}

// "Copy address" helps visitors without a configured mail client.
const copyButton = document.querySelector('[data-copy]');
if (copyButton && navigator.clipboard) {
  const label = copyButton.textContent;
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      copyButton.textContent = copyButton.dataset.copied;
      setTimeout(() => { copyButton.textContent = label; }, 2000);
    } catch { /* Address stays visible below the buttons. */ }
  });
}
