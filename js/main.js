/* Builds the page from data.js and runs the animations.
   You normally don't need to edit this file: change data.js instead. */
(() => {
  const D = window.SITE;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const on = k => D.sections?.[k] !== false;

  const ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4 0-3.2-1.95-3.2S12.8 13.5 12.8 15.1V21H9z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    medium: '<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="7" cy="12" rx="6" ry="6.5"/><ellipse cx="17" cy="12" rx="3" ry="6"/><ellipse cx="22" cy="12" rx="1.2" ry="5.4"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12l5 5 9-10"/></svg>'
  };
  const icon = n => ICONS[n] || ICONS.web;
  const ext = u => `href="${esc(u)}" target="_blank" rel="noopener"`;

  /* ---------- Hide sections that are switched off */
  ['about', 'skills', 'experience', 'projects', 'education', 'contact'].forEach(k => { if (!on(k)) document.getElementById(k).remove(); });
  if (!on('marquee')) $('#marquee').remove();

  /* ---------- Nav, logo, loader, footer */
  $('#logo').innerHTML = `${esc(D.logo)}<b>.</b>`;
  $('#loaderText').textContent = D.logo + '.';
  const navItems = [['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'], ['projects', 'Projects'], ['education', 'Education']].filter(n => on(n[0]));
  $('#navLinks').innerHTML = navItems.map(n => `<a href="#${n[0]}">${n[1]}</a>`).join('') + (on('contact') ? '<a class="cta" href="#contact">Contact</a>' : '');
  $('#footer').textContent = `© ${new Date().getFullYear()} ${D.firstName} ${D.lastName} · ${D.location}`;

  /* ---------- Hero */
  if (D.status) $('#status span').textContent = D.status; else $('#status').remove();
  $('#heroName').innerHTML = `Hi, I'm <span>${esc(D.firstName)}</span><br>${esc(D.lastName)}.`;
  $('#typed').textContent = D.roles[0] || '';
  $('#intro').textContent = D.intro;
  const li = (D.links || []).find(l => l.icon === 'linkedin');
  $('#heroBtns').innerHTML = (on('projects') ? `<a class="btn pri" href="#projects">See my work ${ICONS.arrow}</a>` : '') +
    (li ? `<a class="btn" ${ext(li.url)}>${ICONS.linkedin}${esc(li.label)}</a>` : '');
  $('#photo').src = D.photo; $('#photo').alt = `Portrait of ${D.firstName} ${D.lastName}`;
  $('#chips').innerHTML = (D.heroChips || []).slice(0, 2).map((c, i) =>
    `<div class="chip ${i ? 'b' : 'a'}"><span class="dot">${esc(c.icon)}</span><div>${esc(c.title)}<small>${esc(c.sub)}</small></div></div>`).join('');
  const orb = D.orbit || [];
  $('#orbit').innerHTML = orb.map((t, i) => { const a = i / orb.length * Math.PI * 2; return `<span style="left:${50 + 50 * Math.cos(a)}%;top:${50 + 50 * Math.sin(a)}%">${esc(t)}</span>`; }).join('');
  if ($('#marq')) $('#marq').innerHTML = [...D.marquee, ...D.marquee].map(x => `<span>${esc(x)}</span>`).join('');

  /* ---------- About (about paragraphs may use <strong>) */
  if (on('about')) {
    $('#aboutTitle').textContent = D.aboutTitle;
    $('#aboutText').innerHTML = D.about.map(p => `<p>${p}</p>`).join('');
    $('#stats').innerHTML = D.stats.map(s => `<div class="stat"><b data-count="${+s.number || 0}">0</b><span>${esc(s.label)}</span></div>`).join('') +
      (D.languages?.length ? `<div class="stat langs"><span style="color:var(--ink);font-weight:600;font-size:15px">Languages</span>` +
        D.languages.map(l => `<div class="lang"><span>${esc(l.name)}</span><div><i data-w="${+l.level || 0}"></i></div><small>${esc(l.note)}</small></div>`).join('') + '</div>' : '');
  }

  /* ---------- Skills */
  if (on('skills')) {
    $('#skillsIntro').textContent = D.skillsIntro;
    $('#filters').innerHTML = ['All', ...D.skillCategories].map((c, i) => `<button type="button" data-c="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('');
    $('#skillGrid').innerHTML = D.skills.map(s => `<div class="skill" data-c="${esc(s.category)}"><div class="ic" style="background:${esc(s.color)}">${esc(s.icon)}</div><h3>${esc(s.name)}</h3><small>${esc(s.category)}</small></div>`).join('');
    $('#filters').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('.skill').forEach(k => k.classList.toggle('dim', b.dataset.c !== 'All' && k.dataset.c !== b.dataset.c));
    });
    $$('.skill').forEach(k => k.addEventListener('pointermove', e => { const r = k.getBoundingClientRect(); k.style.setProperty('--x', e.clientX - r.left + 'px'); k.style.setProperty('--y', e.clientY - r.top + 'px'); }));
  }

  /* ---------- Experience */
  if (on('experience')) {
    $('#jobs').innerHTML = D.experience.map((j, i) => `<div class="job reveal${j.current ? ' now' : ''}"><div class="card">
      <div class="jh"><h3>${esc(j.title)}${j.current ? '<span class="tag">Now</span>' : ''}</h3><span class="when">${esc(j.when)}</span></div>
      <div class="org"><b>${esc(j.company)}</b> · ${esc(j.place)}</div>
      <ul id="jb${i}"${i > 1 ? ' hidden' : ''}>${(j.points || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      ${i > 1 && j.points?.length ? `<button class="more" type="button" aria-expanded="false" aria-controls="jb${i}">Show details +</button>` : ''}
    </div></div>`).join('');
    $('#jobs').addEventListener('click', e => {
      const b = e.target.closest('.more'); if (!b) return;
      const u = document.getElementById(b.getAttribute('aria-controls')); const open = u.hidden;
      u.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = open ? 'Hide details −' : 'Show details +';
    });
  }

  /* ---------- Projects */
  const PAL = [['#16205a', '#3d5bff', '#22d3ee'], ['#0d3a4f', '#22d3ee', '#8b5cf6'], ['#2a1660', '#8b5cf6', '#3d5bff']];
  const placeholder = (p, i) => {
    const [bg, a, b] = PAL[i % PAL.length];
    const ini = p.name.split(/\s+/).map(w => w[0]).join('').slice(0, 3).toUpperCase();
    return `<svg viewBox="0 0 640 360" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="pg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="#0b1022"/></linearGradient></defs>
      <rect width="640" height="360" fill="url(#pg${i})"/>
      <rect x="60" y="44" width="520" height="290" rx="16" fill="#0f1630" stroke="#2a3a78"/>
      <circle cx="88" cy="70" r="6" fill="#f87171"/><circle cx="108" cy="70" r="6" fill="#fbbf24"/><circle cx="128" cy="70" r="6" fill="#34d399"/>
      <rect x="84" y="100" width="150" height="210" rx="10" fill="#121b3d"/>
      <g fill="#2a3a78"><rect x="102" y="124" width="100" height="10" rx="5"/><rect x="102" y="152" width="80" height="10" rx="5"/><rect x="102" y="180" width="92" height="10" rx="5"/></g>
      <rect x="252" y="100" width="304" height="120" rx="12" fill="${a}" opacity=".9"/>
      <text x="404" y="178" text-anchor="middle" fill="#fff" font-family="Sora,sans-serif" font-size="52" font-weight="800">${esc(ini)}</text>
      <rect x="252" y="236" width="146" height="74" rx="10" fill="#16205a"/><rect x="410" y="236" width="146" height="74" rx="10" fill="${b}" opacity=".35"/>
    </svg>`;
  };
  if (on('projects')) {
    $('#projectsIntro').textContent = D.projectsIntro;
    $('#projectGrid').innerHTML = D.projects.map((p, i) => `<article class="proj reveal">
      <div class="shot">${p.image ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}" loading="lazy">` : placeholder(p, i)}</div>
      <div class="pb"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
        <div class="stack">${(p.tech || []).map(t => `<span>${esc(t)}</span>`).join('')}</div>
        ${p.live || p.code ? `<div class="plinks">${p.live ? `<a ${ext(p.live)}>${ICONS.web}Live demo</a>` : ''}${p.code ? `<a ${ext(p.code)}>${ICONS.github}Code</a>` : ''}</div>` : ''}
      </div></article>`).join('');
  }

  /* ---------- Education */
  if (on('education')) {
    $('#schools').innerHTML = D.education.map(s => `<div class="school${s.main ? ' main' : ''}"><div class="yr">${esc(s.years)}</div><div><h3>${esc(s.school)}</h3><p>${esc(s.detail)}</p></div></div>`).join('');
    if (D.certifications?.length) $('#certs').innerHTML = D.certifications.map(c => `<div class="cert"><span class="badge">${ICONS.check}</span><span>${esc(c)}</span></div>`).join('');
    else $('#certBox').remove();
  }

  /* ---------- Contact */
  if (on('contact')) {
    $('#contactTitle').innerHTML = `${esc(D.contactTitle)} <span>${esc(D.contactHighlight)}</span>`;
    $('#contactText').textContent = D.contactText;
    $('#emailText').textContent = D.email;
    $('#socials').innerHTML = `<a href="mailto:${esc(D.email)}">${ICONS.email}Email me</a>` +
      (D.links || []).map(l => `<a ${ext(l.url)}>${icon(l.icon)}${esc(l.label)}</a>`).join('');
    const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2200); };
    $('#copy').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(D.email); toast('Email copied'); }
      catch (e) { toast('Copy failed: select the address above'); }
    });
  }

  /* ================= Animations ================= */

  /* typing roles */
  const tEl = $('#typed'), roles = D.roles || [];
  if (!reduce && roles.length > 1) {
    let r = 0, i = roles[0].length, del = true;
    const tick = () => {
      if (del) { i--; if (i <= 0) { del = false; r = (r + 1) % roles.length; } }
      else { i++; if (i >= roles[r].length) { del = true; tEl.textContent = roles[r]; return setTimeout(tick, 2200); } }
      tEl.textContent = roles[r].slice(0, Math.max(i, 0)); setTimeout(tick, del ? 40 : 75);
    };
    setTimeout(tick, 2600);
  }

  /* loader */
  const ready = () => document.body.classList.add('ready');
  if (document.readyState === 'complete') setTimeout(ready, 300); else addEventListener('load', () => setTimeout(ready, 300));
  setTimeout(ready, 2500);

  /* reveal on scroll + counters + language bars */
  const countUp = el => {
    const n = +el.dataset.count; if (reduce) { el.textContent = n; return; }
    let s = null; const step = t => { s ??= t; const p = Math.min((t - s) / 1400, 1); el.textContent = Math.round(n * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const el = e.target; el.classList.add('in');
    el.querySelectorAll('[data-count]').forEach(countUp); el.querySelectorAll('[data-w]').forEach(b => b.style.width = b.dataset.w + '%'); io.unobserve(el);
  }), { threshold: .15 });
  $$('.reveal').forEach(el => io.observe(el));

  /* heading scramble */
  const glyphs = '!<>-_\\/[]{}=+*^?#';
  const scramble = el => {
    if (reduce) return;
    [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).forEach(n => {
      const fin = n.textContent; let f = 0; const tot = fin.length + 12;
      const run = () => { n.textContent = fin.split('').map((c, i) => c === ' ' || i < f - 10 ? c : (i < f ? glyphs[Math.random() * glyphs.length | 0] : c)).join(''); if (++f <= tot) requestAnimationFrame(run); else n.textContent = fin; };
      run();
    });
  };
  const hio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { scramble(e.target); hio.unobserve(e.target); } }), { threshold: .6 });
  $$('section h2').forEach(h => hio.observe(h));

  /* scroll progress, active nav link, timeline fill */
  const navLinks = $$('.links a');
  const secs = [...navItems.map(n => n[0]), 'contact'].map(id => document.getElementById(id)).filter(Boolean);
  const tl = $('.tl'), fill = $('#tlFill');
  const onScroll = () => {
    const h = document.documentElement; $('#bar').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    let cur = ''; secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
    if (tl) { const r = tl.getBoundingClientRect(); fill.style.height = Math.max(0, Math.min(r.height - 12, innerHeight * .6 - r.top)) + 'px'; }
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* mouse effects (desktop only) */
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    document.body.classList.add('fine');
    const c = $('#cur'), cr = $('#curR'); let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY; c.style.transform = `translate(${mx}px,${my}px)`;
      document.body.style.setProperty('--mx', mx + 'px'); document.body.style.setProperty('--my', my + 'px');
    }, { passive: true });
    const loop = () => { rx += (mx - rx) * .18; ry += (my - ry) * .18; cr.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); }; loop();
    document.addEventListener('pointerover', e => cr.classList.toggle('big', !!e.target.closest('a,button,.proj,.skill')));
    $$('.btn,.socials a,.links .cta').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      b.addEventListener('pointerleave', () => b.style.transform = '');
    });
    $$('.proj').forEach(p => {
      p.addEventListener('pointermove', e => { const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; p.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`; });
      p.addEventListener('pointerleave', () => p.style.transform = '');
    });
    const ph = $('.photo');
    addEventListener('pointermove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; ph.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`; }, { passive: true });
  }

  /* star field behind the hero */
  const cv = $('#stars'), cx = cv.getContext('2d'); let pts = [], W = 0, H = 0;
  const size = () => {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height;
    cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    pts = Array.from({ length: Math.round(W * H / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.4 + .3 }));
  };
  const draw = () => {
    cx.clearRect(0, 0, W, H);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i]; a.x = (a.x + a.vx + W) % W; a.y = (a.y + a.vy + H) % H;
      cx.fillStyle = 'rgba(160,200,255,.7)'; cx.beginPath(); cx.arc(a.x, a.y, a.r, 0, 7); cx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d < 9000) { cx.strokeStyle = `rgba(61,91,255,${.22 * (1 - d / 9000)})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  const ro = new ResizeObserver(size); ro.observe(cv); size(); draw();
})();
