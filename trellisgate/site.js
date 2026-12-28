const services = {
  matching: {
    category: "IT services",
    description: "If you spend hours reading notices that turn out to be unsuitable, we can narrow the search. We agree what a good opportunity looks like for your business, then screen new notices and check the most promising matches against the published documents.",
    outputs: [
      ["A search profile", "We record your services, coverage area, typical contract value and capacity, including work you want us to exclude."],
      ["A shortlist with reasons", "Each brief identifies the buyer, scope, location and published value where available. We explain why the work may suit you and flag any uncertainty."],
      ["An eligibility check", "We flag conditions such as minimum turnover, insurance limits and relevant experience so you can check them before committing resources."],
      ["A list of dates and actions", "We highlight the first required step, deadlines for questions and submission dates, with a link back to the source notice."]
    ],
    example: "A cleaning business can cover three schools in Essex. A notice covers twelve, but the buyer allows bids for smaller groups of schools. The brief identifies the groups within reach and the deadline for booking a site visit.",
    action: "Request a sample brief",
    subject: "Sample tender brief",
    body: "We supply…\nWe work in…\nOur preferred contract size is…"
  },
  bids: {
    category: "Management consultancy",
    description: "Bring us a tender you are considering or a draft that needs a second review. We can help with a single question or work with you from the initial decision through to the final document check.",
    outputs: [
      ["A readiness review", "We compare the mandatory requirements with your experience and evidence. You get a list of gaps and questions to raise with the buyer."],
      ["A bid plan", "We map each question to its weighting, word limit, supporting evidence, owner and review date."],
      ["Drafting and review", "We use your verified examples to explain how you would deliver the service. We check each answer against the scoring criteria and flag unsupported claims."],
      ["A final submission checklist", "We check the requested attachments, declarations and pricing schedule for missing items or inconsistencies. You approve the price, sign and submit."]
    ],
    example: "If the buyer asks how you cover staff absence, we help turn a general promise into a specific answer covering who arranges cover, how quickly they act and what evidence shows your approach has worked.",
    action: "Discuss a tender",
    subject: "Bid support enquiry",
    body: "Public notice link…\nNext deadline…\nWe would like help with…"
  },
  technology: {
    category: "IT consultancy",
    description: "If your team copies dates between inboxes, spreadsheets and calendars, we can review that process with you. We trace one opportunity from discovery to approval and identify changes you can test with the tools you already use.",
    outputs: [
      ["A map of your current process", "We document who handles each step, where information is stored and where duplicate entries, missed handovers or conflicting versions arise."],
      ["Prioritised improvements", "We assess options such as removing duplicate alerts, extracting key dates and assigning reminders. We compare the effort involved with the time each change could save."],
      ["Checks for automated work", "We identify which figures, dates and requirements need human confirmation, who can approve changes and what to do if information is missing."],
      ["A pilot plan", "We set out sample notices, test cases and measures such as time spent per notice, missed dates and incorrect matches."]
    ],
    example: "A buyer changes a deadline after your team has recorded it. We can design a process that flags the difference, asks the bid lead to verify the amendment and updates reminders once they approve it.",
    action: "Discuss your process",
    subject: "IT consultancy enquiry",
    body: "Our current process…\nThe task we want to improve…"
  },
  training: {
    category: "Education and training",
    description: "We tailor workshops to the people who find tenders, write answers or approve bids. New staff can practise reading a notice. Experienced teams can compare how they assess evidence and score draft answers.",
    outputs: [
      ["A guided tender exercise", "Participants identify the scope, compulsory conditions, deadlines and documents a fictional supplier needs to provide."],
      ["Practice checking AI summaries", "Your team compares a summary with the original documents, marks omissions and decides which points need clarification."],
      ["A scored writing exercise", "Participants assess a sample answer using the buyer’s criteria, compare scores and rewrite the response with stronger evidence."],
      ["Reusable review materials", "Your team takes away a checklist for new opportunities and a review sheet for recording evidence, actions and outstanding questions."]
    ],
    example: "A sample brief lists the submission date but misses a compulsory site visit. Participants find the instruction in the source documents, correct the brief and assign someone to book the visit.",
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
    one('#service-title').textContent = button.closest('article').querySelector('h3').textContent;
    one('#example').textContent = item.example;
    one('#description').textContent = item.description;
    one('#outputs').replaceChildren(...item.outputs.map(([label, detail]) => {
      const li = document.createElement('li');
      const heading = document.createElement('b');
      heading.textContent = label;
      li.append(heading, document.createTextNode(detail));
      return li;
    }));
    one('#enquire span').textContent = item.action;
    one('#enquire').href = 'mailto:' + email + '?subject=' + encodeURIComponent(item.subject) +
      '&body=' + encodeURIComponent('Hello Trellisgate,\n\n' + item.body + '\n');
    modal.showModal();
    one('.detail-body').scrollTop = 0;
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
