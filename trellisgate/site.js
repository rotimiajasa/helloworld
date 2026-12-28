const services = {
  matching: {
    category: "IT services",
    description: "Tell us your sector, region and preferred contract size. Our software screens public notices for a match. We check the AI-assisted summary against the notice before sharing it.",
    outputs: ["A shortlist of contracts that fit your business", "A plain-English brief with key requirements", "The first action to take and the buyer’s deadline"],
    action: "Request a sample brief",
    subject: "Sample tender brief",
    body: "We supply…\nWe work in…\nOur preferred contract size is…"
  },
  bids: {
    category: "Management consultancy",
    description: "Share a public tender notice with us. We help you decide whether to pursue it, then use your project examples to develop answers that address the buyer’s questions.",
    outputs: ["An eligibility review and list of missing evidence", "Draft answers checked against the scoring criteria", "A delivery plan and submission checklist for your approval"],
    action: "Discuss a tender",
    subject: "Bid support enquiry",
    body: "Public notice link…\nSubmission deadline…\nWe would like help with…"
  },
  technology: {
    category: "IT consultancy",
    description: "We review how your team finds, records and assesses opportunities. We identify repetitive tasks that software can handle and recommend where to keep human checks.",
    outputs: ["A map of your current process and bottlenecks", "Recommendations for automation and AI-assisted reviews", "A plan to test the changes with a small set of notices"],
    action: "Discuss your process",
    subject: "IT consultancy enquiry",
    body: "Our current process…\nThe task we want to improve…"
  },
  training: {
    category: "Education and training",
    description: "In a practical workshop, your team works through a public notice and checks a sample response. We focus on the decisions staff need to make before committing time to a bid.",
    outputs: ["Practice spotting eligibility conditions and early deadlines", "A method for checking AI summaries against the original notice", "A checklist to use on your next tender"],
    action: "Ask about training",
    subject: "Team training enquiry",
    body: "Team size…\nTopics we want to cover…\nPreferred timing…"
  }
};
const one = selector => document.querySelector(selector);
const menu = one('nav');
const toggle = one('.mobile');
function showMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
toggle.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!one('header').contains(event.target)) showMenu(false);
});
const locations = Array.from(menu.querySelectorAll('a'));
function markSection() {
  const top = one('header').offsetHeight + 85;
  const active = locations.filter(link => one(link.hash).getBoundingClientRect().top <= top).pop();
  locations.forEach(link => {
    if (link === active && one('#contact').getBoundingClientRect().top > top) {
      link.setAttribute('aria-current', 'location');
    } else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', () => { showMenu(false); markSection(); });
markSection();

const modal = one('dialog');
const email = 'info@trellisgate.co.uk';
document.querySelectorAll('[data-info]').forEach(button => {
  button.addEventListener('click', () => {
    const item = services[button.dataset.info];
    one('#category').textContent = item.category;
    one('#service-title').textContent = button.textContent;
    one('#description').textContent = item.description;
    one('#outputs').replaceChildren(...item.outputs.map(line => {
      const li = document.createElement('li');
      li.textContent = line;
      return li;
    }));
    one('#enquire span').textContent = item.action;
    one('#enquire').href = 'mailto:' + email + '?subject=' + encodeURIComponent(item.subject) +
      '&body=' + encodeURIComponent('Hello Trellisgate,\n\n' + item.body + '\n');
    modal.showModal();
    modal.scrollTop = 0;
  });
});
one('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
});
one('#copy').addEventListener('click', async () => {
  let message;
  try {
    await navigator.clipboard.writeText(email);
    message = 'Email address copied';
  } catch {
    message = 'Select and copy ' + email;
  }
  one('#copy').textContent = one('#copy-status').textContent = message;
  setTimeout(() => { one('#copy').textContent = 'Copy email address'; }, 4000);
});
