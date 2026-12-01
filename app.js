import { storyArt } from './story-art.js';
import { questions } from './questions.js?v=sampel-cerita-1';
import { format,categories,parts,opening,aspects,checklist,connectors,bands } from './content.js';

const root = document.querySelector('main');
const notice = document.querySelector('#notice');
const zoom = document.querySelector('#zoom');
const legacyKey = 'teman-menulis-psle-v1';
const key = 'teman-menulis-psle-v2';
const labels = ['Belum Dimulakan','Sedang Diusahakan','Selesai'];
const symbols = ['○','◔','✓'];
const pictureFields = {
  tempat: ['Tempat', 'Di manakah peristiwa ini berlaku?'],
  watak: ['Watak', 'Siapakah yang terlibat dalam peristiwa ini?'],
  peristiwa: ['Peristiwa', 'Apakah yang berlaku dalam gambar ini?'],
  penutup: ['Penutup', 'Bagaimanakah cerita kamu berakhir?'],
  pengajaran: ['Pengajaran', 'Apakah pengajaran di sebalik cerita ini?'],
  reaksi: ['Perasaan atau reaksi', 'Apakah perasaan watak atau bagaimanakah dia menunjukkan perasaannya?'],
};
let records = {};
let noticeTimer;
let storageWorks = true;

try { records = validate(JSON.parse(localStorage.getItem(key) ?? localStorage.getItem(legacyKey) ?? '{}')); }
catch { storageWorks = false; }

function validate(input) {
  if (!input || Array.isArray(input) || typeof input !== 'object') throw new Error();
  const cleaned = {};
  const strings = (list, size) => Array.from({length:size}, (_, i) => typeof list?.[i] === 'string' ? list[i] : '');
  for (const q of questions) {
    const r = input[q.id];
    if (!r || typeof r !== 'object') continue;
    cleaned[q.id] = {
      stage: [0,1,2].includes(r.stage) ? r.stage : 0,
      updated: Number.isFinite(r.updated) ? r.updated : 0,
      understood: r.understood === true,
      completed: r.completed === true,
      panel: [0,1,2,3,4,5].includes(r.panel) ? r.panel : 0,
      ending: [0,1,2].includes(r.ending) ? r.ending : null,
      opening: [0,1,2,3,4].includes(r.opening) ? r.opening : null,
      notes: typeof r.notes === 'string' ? r.notes : '',
      plan: Array.from({length:6}, (_,i) => strings(r.plan?.[i],4)),
      ...(q.type === 'gambar' ? {
        pictureNotes: Array.from({length:6}, (_, i) => Object.fromEntries(
          Object.keys(pictureFields).map(name => {
            const value = r.pictureNotes?.[i]?.[name];
            return [name, typeof value === 'string' ? value : ''];
          })
        )),
      } : {}),
      draft: strings(r.draft,5),
      checks: Array.from({length:8}, (_,i) => r.checks?.[i] === true),
    };
  }
  return cleaned;
}

function message(text) {
  notice.textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.textContent = ''; }, 4000);
}
function save() {
  try { localStorage.setItem(key,JSON.stringify(records)); storageWorks = true; }
  catch { storageWorks = false; message('Pelayar tidak dapat menyimpan kerja kamu. Muat turun salinan di Kemajuan Saya.'); }
}
const html = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const wordCount = draft => draft.join(' ').trim().split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length;
const topicTitle = q => html(q.title);
const exerciseNumber = q => q.label ?? q.id;
const categoryArt = type => `assets/${type}.webp`;
const image = (src,alt='',lazy=true) => `<img src="${html(src)}" alt="${html(alt)}"${lazy?' loading="lazy"':''}>`;
const action = (href, title, emphasis='') => `<a class="button ${emphasis}" href="${href}">${title}</a>`;
const state = q => records[q.id]?.completed ? 2 : records[q.id] ? 1 : 0;
const stageNames = ['Fahami','Rancang','Tulis'];
const rubricHeading = 'Panduan Semakan Murid';
const detail = (title, body) => `<details class="box"><summary>${title}</summary>${body}</details>`;

function home() {
  return `<section class="hero"><p class="eyebrow">Daripada Idea kepada Cerita</p>
    <h1>Apakah yang ingin kamu pelajari hari ini?</h1>
    <p>Pilih cara untuk membina cerita kamu.</p></section>
    <section class="grid">${Object.entries(categories).map(([type,[title,desc]]) =>
      `<a href="#soalan/${type}" class="card category">${image(categoryArt(type))}<div><h2>${title}</h2><p>${desc}</p></div></a>`).join('')}</section>`;
}
function questionCard(q) {
  const s = state(q);
  return `<a class="card question" href="#latihan/${q.id}">${q.thumb ? image(q.thumb) : ''}
    <div><h3>${topicTitle(q)}</h3><p>${exerciseNumber(q)} · ${labels[s]}</p></div>
    <span class="state s${s}" aria-hidden="true">${symbols[s]}</span></a>`;
}
function bank(filter) {
  const list = questions.filter(q => !Object.hasOwn(categories,filter) || q.type === filter);
  return `<h1>Senarai Soalan</h1><p>Soalan latihan asli untuk Kertas 1.</p>
    <div class="tools">${action('#soalan','Semua',!filter?'primary':'')}
    ${Object.entries(categories).map(([type,[title]])=>action('#soalan/'+type,title,type===filter?'primary':'')).join('')}</div>
    <div class="tools"><label>Cari latihan <input id="search" type="search" placeholder="Tajuk atau tema"></label></div>
    <div class="grid" id="cards">${list.map(questionCard).join('') || '<p>Latihan kategori ini belum tersedia.</p>'}</div><p id="empty" hidden>Tiada latihan sepadan.</p>`;
}
function bindBank(filter) {
  const field = root.querySelector('#search');
  field.oninput = () => {
    const q = field.value.trim().toLowerCase();
    const found = questions.filter(x => (!Object.hasOwn(categories,filter) || filter === x.type) && `${exerciseNumber(x)} ${x.title}`.toLowerCase().includes(q));
    root.querySelector('#cards').innerHTML = found.map(questionCard).join('');
    root.querySelector('#empty').hidden = Boolean(found.length);
  };
}
function openPanel(q,i) {
  const name = 'Gambar ' + (i+1);
  return `<figure>${i===5 ? '<div class="picture open" role="img" aria-label="Gambar 6, kesudahan terbuka"><span aria-hidden="true">?</span></div>' :
    `<button type="button" class="picture" data-picture="${i}" aria-label="Besarkan ${name.toLowerCase()}">${image(q.panels[i],q.alt[i])}</button>`}
    <figcaption>${name}</figcaption></figure>`;
}
function topicQuestionCard(q, stage) {
  let cursor = 0;
  const entries = Object.entries(q.keywords);
  const title = entries.map(([phrase], i) => {
    const start = q.title.indexOf(phrase, cursor);
    const before = q.title.slice(cursor, start);
    cursor = start + phrase.length;
    return `${html(before)}<button type="button" class="keyword" aria-describedby="keyword-help-${i}"
      aria-expanded="false">${html(phrase)}</button>`;
  }).join('') + html(q.title.slice(cursor));
  const tips = entries.map(([, help], i) => `<span class="keyword-tip" id="keyword-help-${i}"
    role="tooltip" hidden>${html(help)}</span>`).join('');
  return `<section class="box topic-question">
    <div class="keyword-stimulus"><h1>${title}</h1>${tips}</div>
    ${stage===0?'<p>Tulis sekurang-kurangnya 150 patah perkataan.</p>':''}</section>`;
}
function pictureQuestionPrompt(q) {
  return `<div class="box"><p class="stimulus">Tulis sebuah karangan berdasarkan gambar bersiri ini.</p>
    <p>Tulis sekurang-kurangnya 150 patah perkataan. Kamu boleh menggunakan kata atau frasa bantu yang sesuai.</p>
    <div class="grid three panels">${Array.from({length:6},(_,i)=>openPanel(q,i)).join('')}</div>
    <p><strong>Kata dan frasa bantu</strong> · ${q.cues.map(html).join(' · ')}</p></div>`;
}
function understand(q,r) {
  const guides = q.type==='topik'
    ? q.guides
    : ['Siapakah watak utama dan di manakah peristiwa berlaku?','Apakah yang berubah dari satu gambar ke gambar seterusnya?','Apakah masalahnya?','Bagaimanakah cerita ini mungkin berakhir?'];
  return `${q.type==='gambar'?pictureQuestionPrompt(q):''}<section class="box"><h2>${q.type==='topik'?'Soalan Panduan':'Fikirkan'}</h2><ul>${guides.map(t=>`<li>${html(t)}</li>`).join('')}</ul>
    <label class="tick"><input id="understood" type="checkbox" ${r.understood?'checked':''}> Saya sudah memahami soalan.</label>
    <button class="primary" data-stage="1" id="to-plan" ${r.understood?'':'disabled'}>Rancang cerita</button></section>`;
}
function hasPictureNotes(r, i) {
  return [...Object.values(r.pictureNotes[i]), ...r.plan[i]].some(text => text.trim());
}
function pictureNotesList(entries) {
  const items = entries.filter(([, text]) => text.trim());
  return items.length ? `<dl class="picture-note-list">${items.map(([label, text]) =>
    `<div><dt>${label}</dt><dd>${html(text)}</dd></div>`).join('')}</dl>` : '';
}
function earlierPictureNotes(r, i) {
  return pictureNotesList(aspects.map(([label], j) => [label, r.plan[i][j]]));
}
function picturePlanning(q, r) {
  const i = r.panel;
  const notes = r.pictureNotes[i];
  const field = (name, compact = false) => {
    const [label, prompt] = pictureFields[name];
    return `<div class="picture-field">
      <label for="picture-note-${name}">${label}${['pengajaran','reaksi'].includes(name) ? ' <span class="muted">(pilihan)</span>' : ''}</label>
      <p id="picture-prompt-${name}">${prompt}</p>
      ${compact
        ? `<input type="text" id="picture-note-${name}" data-picture-note="${name}" aria-describedby="picture-prompt-${name}" value="${html(notes[name])}">`
        : `<textarea id="picture-note-${name}" data-picture-note="${name}" aria-describedby="picture-prompt-${name}">
${html(notes[name])}</textarea>`}
    </div>`;
  };
  const setting = `<div class="picture-setting">${field('tempat', true)}${field('watak', true)}</div>`;
  const earlier = earlierPictureNotes(r, i);
  const previousEnding = i === 5 ? q.endings[r.ending] : null;
  return `<div class="box"><h2>Rancang gambar demi gambar</h2>
    <div class="tools">${r.pictureNotes.map((_, n) => `<button type="button" data-panel="${n}" aria-pressed="${i === n}">Gambar ${n+1}${hasPictureNotes(r,n) ? ' ✓' : ''}</button>`).join('')}</div>
    <div class="grid picture-planner">${openPanel(q,i)}<div>
      <p>Catat idea kamu dalam frasa pendek.</p>
      ${i === 0 ? setting : ''}
      ${i === 5 ? field('penutup') + field('pengajaran') : field('peristiwa')}
      <details class="picture-extra"${(notes.reaksi || (i > 0 && i < 5 && (notes.tempat || notes.watak))) ? ' open' : ''}>
        <summary>Tambah butiran</summary>
        ${i > 0 && i < 5 ? setting : ''}
        ${field('reaksi')}
      </details>
      ${earlier || previousEnding ? `<details class="picture-extra"><summary>Catatan terdahulu</summary>
        ${earlier}${previousEnding ? `<p><strong>Idea yang dipilih</strong> · ${html(previousEnding)}</p>` : ''}</details>` : ''}
    </div></div></div>`;
}
function planning(q,r) {
  const idea = q.type==='topik' ? `<div class="grid story-samples">${storyArt[q.id].map(([title, alt],i)=>`<article class="card story-card">
    ${image(`assets/sampel-cerita/${q.label}-${i+1}.webp`,alt)}
    <div class="story-card-body">
      <p>Jalan Cerita ${i+1}</p>
      <h3 id="sample-title-${i}">${html(title)}</h3>
      <button type="button" data-story="${i}" aria-expanded="false" aria-controls="sample-story"
        aria-describedby="sample-title-${i}">Terokai Cerita</button>
    </div>
  </article>`).join('')}</div>
  <section class="box story-panel" id="sample-story" aria-labelledby="sample-heading" hidden>
    <h3 id="sample-heading" tabindex="-1"></h3>
    <ol></ol>
    <button type="button" id="close-story">Tutup Cerita</button>
  </section>`
  : picturePlanning(q,r);
  return `<section><h2>${q.type==='topik'?'Sampel Jalan Cerita':'Perhatikan gambar'}</h2>
    ${q.type==='topik'?'<p>Lihat cara setiap contoh dibina. Apabila kamu sudah faham, rancang cerita kamu sendiri dalam Catatan Saya.</p>':''}${idea}</section>
    <section class="box"><label for="notes"><strong>Catatan Saya</strong></label>
    ${q.type==='topik'?`<ol>${parts.map(([name],i)=>`<li><strong>${name}</strong> · ${html(q.plan[i])}</li>`).join('')}</ol>`:''}
    <textarea id="notes" placeholder="${q.type==='topik'?'Catat idea untuk cerita kamu sendiri.':'Catat idea atau ubah jalan cerita kamu.'}">${html(r.notes)}</textarea>
    <button class="primary" data-stage="2">Mula menulis</button></section>`;
}
function checkUI(values, selector) {
  return checklist.map((item,i)=>`<label class="tick"><input type="checkbox" ${selector}="${i}" ${values[i]?'checked':''}> ${item}</label>`).join('');
}
function openingForTopic(q, technique) {
  return [
    `Percakapan dua watak tentang hal ini. ${q.plan[1]}`,
    `Kata-kata dalam hati pada saat ini. ${q.plan[2]}`,
    `Satu bunyi daripada suasana ini. ${q.openingCue}.`,
    `Kenangan yang dicetuskan oleh suasana ini. ${q.openingCue}.`,
    `Gambaran tempat dan suasana ini. ${q.openingCue}.`,
  ][technique];
}
function writing(q,r) {
  const chosen = q.type === 'gambar' ? q.endings[r.ending] : null;
  return `<section class="box"><h2>Catatan Saya</h2><pre>${html(r.notes) || 'Kamu boleh mencatat idea di peringkat Rancang.'}</pre>
    ${chosen?`<p><strong>Idea yang dipilih</strong> · ${html(chosen)}</p>`:''}
    ${q.type==='gambar'?'<p><strong>Jangan sekadar menerangkan gambar. Kembangkan peristiwa dalam gambar menjadi sebuah cerita yang menarik.</strong></p>':''}</section>
    ${q.type==='topik'?`<section class="box"><h2>Kata dan frasa bantu</h2><p>${q.words.map(html).join(' · ')}</p></section>`:''}
    <section class="box"><h2>Teknik pembukaan</h2><div class="tools">${opening.map(([name],i)=>`<button data-opening="${i}" aria-pressed="${r.opening===i}">${name}</button>`).join('')}</div>
    ${r.opening===null?'':`<p>${opening[r.opening][1]}</p><p><strong>${q.type==='topik'?'Cuba mulakan dengan':'Contoh'}</strong> · ${q.type==='topik'?html(openingForTopic(q,r.opening)):opening[r.opening][2]}</p>`}</section>
    ${parts.map(([name,hint],i)=>`<section class="box"><h2>${name}</h2>
      ${q.type==='gambar'?q.groups[i].map(n => hasPictureNotes(r,n) ? `<div class="picture-writing-notes">
        <h3>Catatan gambar ${n+1}</h3>
        ${pictureNotesList(Object.entries(r.pictureNotes[n]).map(([name, text]) => [pictureFields[name][0], text]))}
        ${earlierPictureNotes(r,n)}
      </div>` : '').join(''):''}
      ${q.type==='gambar'?`<div class="inline-pictures">${q.groups[i].map(n=>openPanel(q,n)).join('')}</div>`:''}
      <label>${q.type==='topik'?html(q.plan[i]):hint}<textarea class="draft" data-draft="${i}">${html(r.draft[i])}</textarea></label></section>`).join('')}
    <section class="box"><h2>Semak karangan kamu</h2><p id="words" aria-live="polite"></p>
    ${q.type==='topik'?`<p>${html(q.reflection)}</p>`:''}
    <p>Semak juga isi dan bahasa selepas mencapai 150 patah perkataan.</p>${checkUI(r.checks,'data-check')}
    <details id="preview"><summary>Lihat karangan lengkap</summary><pre id="composition"></pre></details>
    <div class="tools"><button id="copy">Salin karangan</button><button id="print-button">Cetak</button>
    <button id="complete" class="primary">${r.completed?'Tandakan belum selesai':'Tandakan selesai'}</button>
    <button id="reset">Padam kerja latihan ini</button></div></section><article id="print"><h2>${topicTitle(q)}</h2><pre id="print-text" class="draftprint"></pre></article>`;
}
function renderWork(q) {
  if (!records[q.id]) records[q.id] = validate({[q.id]:{}})[q.id];
  const r = records[q.id];
  r.updated = Date.now();
  save();
  root.innerHTML = `${action('#soalan/'+q.type,'Kembali ke Senarai Soalan')}
    <p class="eyebrow">${exerciseNumber(q)} · ${categories[q.type][0]}</p>${q.type==='gambar' ? `<h1>${topicTitle(q)}</h1>` : ''}
    <div class="steps" aria-label="Peringkat latihan">${stageNames.map((label,i)=>`<button data-stage="${i}" ${r.stage===i?'aria-current="step"':''} ${i>0&&!r.understood?'disabled':''}>${label}</button>`).join('')}</div>
    ${q.type==='topik'?topicQuestionCard(q,r.stage):''}
    ${[understand,planning,writing][r.stage](q,r)}<p class="muted">${storageWorks?'Kerja disimpan secara automatik dalam pelayar ini.':'Pelayar tidak dapat menyimpan kerja kamu.'}</p>`;
  bindWork(q,r);
}
function bindKeywords() {
  const stimulus = root.querySelector('.keyword-stimulus');
  if (!stimulus) return;
  let active = null;
  let pinned = false;
  const tipFor = button => document.getElementById(button.getAttribute('aria-describedby'));
  function show(button, keepOpen = false) {
    if (active) {
      active.setAttribute('aria-expanded', 'false');
      tipFor(active).hidden = true;
    }
    active = button;
    pinned = keepOpen;
    if (active) {
      active.setAttribute('aria-expanded', 'true');
      tipFor(active).hidden = false;
    }
  }
  stimulus.querySelectorAll('.keyword').forEach(button => {
    button.addEventListener('mouseenter', () => {
      if (active !== button) show(button);
    });
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible')) show(button);
    });
    button.addEventListener('blur', () => {
      if (active === button) show(null);
    });
    button.addEventListener('click', () => {
      if (active === button && pinned) show(null);
      else show(button, true);
    });
    button.addEventListener('dismiss-keyword', () => show(null));
  });
  stimulus.addEventListener('pointerleave', () => {
    if (!pinned && !active?.matches(':focus-visible')) show(null);
  });
}
function bindStorySamples(q) {
  const panel = root.querySelector('#sample-story');
  if (!panel) return;
  const heading = panel.querySelector('h3');
  const list = panel.querySelector('ol');
  let opener;
  function closeStory() {
    panel.hidden = true;
    opener.setAttribute('aria-expanded', 'false');
    opener.focus();
  }
  root.querySelectorAll('[data-story]').forEach(button => {
    button.addEventListener('click', () => {
      opener?.setAttribute('aria-expanded', 'false');
      opener = button;
      const i = Number(button.dataset.story);
      heading.textContent = storyArt[q.id][i][0];
      list.innerHTML = parts.map(([name], j) =>
        `<li><strong>${name}</strong><p>${html(q.examples[i][j])}</p></li>`).join('');
      panel.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      heading.focus({preventScroll:true});
      panel.scrollIntoView({block:'start'});
    });
  });
  panel.querySelector('#close-story').addEventListener('click', closeStory);
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeStory();
  });
}
function bindWork(q,r) {
  bindStorySamples(q);
  const ui = id => root.querySelector('#'+id);
  const on = (id,event,fn) => { const el=ui(id); if(el) el.addEventListener(event,fn); };
  const change = (field,value,redraw=false) => { r[field]=value; save(); if(redraw) renderWork(q); };
  root.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{change('stage',Number(b.dataset.stage),true);root.querySelector(q.type==='topik'?'.steps':'h1').scrollIntoView({block:'start'});});
  root.querySelectorAll('[data-picture]').forEach(b=>b.onclick=()=>{
    const i=Number(b.dataset.picture); const img=zoom.querySelector('img');
    img.src=q.panels[i]; img.alt=q.alt[i]; zoom.showModal();
  });
  const buttons = (field, selector) => root.querySelectorAll(`[data-${selector}]`).forEach(button => {
    button.onclick = () => {
      const selected = Number(button.dataset[selector]);
      change(field, selected, true);
      root.querySelector(`[data-${selector}="${selected}"]`)?.focus({preventScroll:true});
    };
  });
  for (const name of ['panel','opening']) buttons(name,name);
  bindKeywords();
  on('understood','change',e=>{change('understood',e.target.checked);root.querySelectorAll('[data-stage="1"],[data-stage="2"]').forEach(b=>b.disabled=!r.understood);});
  on('notes','input',e=>change('notes',e.target.value));
  root.querySelectorAll('[data-picture-note]').forEach(el=>el.oninput=()=>{
    r.pictureNotes[r.panel][el.dataset.pictureNote]=el.value;
    const button=root.querySelector(`[data-panel="${r.panel}"]`);
    button.textContent='Gambar '+(r.panel+1)+(hasPictureNotes(r,r.panel)?' ✓':'');
    save();
  });
  root.querySelectorAll('[data-check]').forEach(el=>el.onchange=()=>{r.checks[el.dataset.check]=el.checked;save();});
  const draftText=()=>r.draft.map(t=>t.trim()).filter(Boolean).join('\n\n');
  function showDraft() {
    const count=wordCount(r.draft);
    ui('words').textContent=`${count} patah perkataan${count>=150?' · ✓ Sasaran 150 dicapai':''}`;
    ui('words').classList.toggle('done',count>=150);
    ui('composition').textContent=draftText();
    ui('print-text').textContent=draftText();
  }
  if(ui('words')) showDraft();
  root.querySelectorAll('[data-draft]').forEach(el=>el.oninput=()=>{r.draft[el.dataset.draft]=el.value;r.completed=false;ui('complete').textContent='Tandakan selesai';save();showDraft();});
  on('copy','click',async()=>{try{await navigator.clipboard.writeText(draftText());message('Karangan disalin.');}catch{ui('preview').open=true;message('Pilih dan salin teks daripada karangan lengkap.');}});
  on('print-button','click',()=>window.print());
  on('complete','click',()=>{if(!r.completed&&!wordCount(r.draft)){message('Tulis karangan sebelum menandakan latihan ini selesai.');return;}change('completed',!r.completed);ui('complete').textContent=r.completed?'Tandakan belum selesai':'Tandakan selesai';message(r.completed?'Latihan ditandakan selesai.':'Latihan boleh disambung semula.');});
  on('reset','click',()=>{if(confirm('Padam semua catatan dan karangan bagi latihan ini?')){delete records[q.id];save();location.hash='soalan/'+q.type;}});
}
function notePage() {
  return `<h1>Nota Karangan</h1><p>Pilih kemahiran yang ingin kamu ulang kaji.</p>
  ${detail('Kenali Jenis Karangan',`<div class="grid">${Object.values(categories).map(([title,desc])=>`<div class="box"><h3>${title}</h3><p>${desc}</p></div>`).join('')}</div><p>Kertas 1 memperuntukkan 50 minit. Jawab satu daripada dua soalan. Tulis sekurang-kurangnya 150 patah perkataan. Kertas ini bernilai 40 markah (20%). <a href="${format}">Rujuk format SEAB 2026</a>.</p><p>Dalam latihan gambar di laman ini, gambar keenam dibiarkan terbuka supaya kamu boleh mencipta kesudahan sendiri.</p>`)}
  ${detail('Bina Jalan Cerita',`<div class="mountain">${parts.map(([name],i)=>`<button data-mountain="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div><p id="mountain-text">${parts[0][2]}</p>`)}
  ${detail('Mulakan Cerita dengan Menarik',opening.map(([name,guide,example])=>detail(name,`<p>${guide}</p><p>${example}</p>`)).join(''))}
  ${detail('Hidupkan Cerita Kamu',aspects.map(([name,guide,example])=>detail(name,`<p>${guide}</p><p>${example}</p>`)).join(''))}
  ${detail('Kembangkan Ayat','<p><strong>Ayat biasa</strong> · Ali berasa takut.</p><p><strong>Ayat yang dikembangkan</strong> · Jantung Ali berdegup kencang. Tangannya mula menggigil apabila terdengar bunyi yang kuat dari arah dapur.</p>')}
  ${detail('Hubungkan Peristiwa',connectors.map(([name,example])=>detail(name,`<p>${example}</p>`)).join(''))}
  ${detail('Akhiri Cerita dengan Baik','<p>Tunjukkan cara masalah berakhir. Kamu boleh menggambarkan perasaan watak atau perubahan selepas kejadian itu.</p><p><strong>Contoh</strong> · Apabila melihat buku itu kembali di rak, Siti tersenyum lega.</p>')}
  ${detail('Semak Karangan Kamu',checkUI([],'data-note-check'))}`;
}
function rubric() {
  return `<h1>Kriteria Karangan</h1><h2>${rubricHeading}</h2>
    <p>Gunakan panduan latihan ini untuk menyemak isi dan bahasa. SEAB menerbitkan objektif dan format peperiksaan. Deskriptor di bawah ialah panduan pembelajaran yang disediakan untuk laman ini.</p>
    <div class="tools">${bands.map(([name],i)=>`<button data-band="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
    <div class="grid" id="band">${showBand(0)}</div><p><a href="${format}">Rujuk objektif dan format SEAB 2026</a></p>`;
}
function showBand(index) {
  const [,content,contentExample,language,languageExample]=bands[index];
  return [[ 'Isi',content,contentExample ],['Bahasa',language,languageExample]].map(([label,summary,example])=>
    `<article class="box"><h3>${label}</h3><p>${summary}</p><p><strong>Contoh</strong> · ${example}</p></article>`).join('');
}
function progress() {
  const done=questions.filter(q=>state(q)===2).length;
  const recent=questions.filter(q=>records[q.id]).sort((a,b)=>records[b.id].updated-records[a.id].updated).slice(0,6);
  return `<h1>Kemajuan Saya</h1><p>Kerja kamu disimpan dalam pelayar pada peranti ini. Muat turun salinan jika kamu ingin menyambung kerja pada peranti lain.</p>
    <div class="grid three">${[['Jumlah latihan',questions.length],['Telah dimulakan',Object.keys(records).length],['Selesai',done]].map(([label,n])=>`<div class="box"><h3>${label}</h3><strong>${n}</strong></div>`).join('')}</div>
    <section class="grid">${Object.entries(categories).map(([type,[title]])=>{const ofType=questions.filter(q=>q.type===type);return `<div class="box"><h3>${title}</h3><p>${ofType.filter(q=>state(q)===2).length} daripada ${ofType.length} latihan selesai</p></div>`;}).join('')}</section>
    <section><h2>Latihan terkini</h2><div class="grid">${recent.map(questionCard).join('')||'<p>Pilih latihan untuk mula menulis.</p>'}</div></section>
    <div class="tools"><button id="export">Muat turun salinan kerja</button><button id="import">Import salinan kerja</button><input type="file" id="import-file" accept=".json,application/json" hidden></div>`;
}
function bindProgress() {
  root.querySelector('#export').onclick=()=>{
    const url=URL.createObjectURL(new Blob([JSON.stringify({version:2,records},null,2)],{type:'application/json'}));
    const link=document.createElement('a');link.href=url;link.download='teman-menulis-psle-kerja.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  const file=root.querySelector('#import-file');
  root.querySelector('#import').onclick=()=>file.click();
  file.onchange=async()=>{
    if(!file.files.length)return;
    try {
      const data=JSON.parse(await file.files[0].text());
      if(![1,2].includes(data.version))throw new Error();
      const incoming=validate(data.records);
      for(const [id,r] of Object.entries(incoming)) {
        if(!records[id] || r.updated>records[id].updated)records[id]=r;
      }
      save(); render(); message(storageWorks?'Salinan kerja digabungkan. Draf yang lebih baharu dikekalkan.':'Salinan kerja dibuka dalam sesi ini.');
    } catch { message('Fail ini tidak dapat dibuka. Pilih fail salinan kerja Teman Menulis PSLE.'); }
    file.value='';
  };
}
function render() {
  const [route='utama',param]=location.hash.slice(1).split('/');
  document.querySelectorAll('nav a').forEach(a=>{
    const active=a.hash==='#'+(route==='latihan'?'soalan':route)||(a.hash==='#utama'&&!route);
    if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  if(route==='latihan'){
    const q=questions.find(item=>item.id===param || item.label===param);
    if(q)renderWork(q); else root.innerHTML='<h1>Latihan tidak ditemui</h1>'+action('#soalan','Senarai Soalan');
  } else {
    const views={soalan:()=>bank(param),nota:notePage,kriteria:rubric,kemajuan:progress};
    root.innerHTML=(Object.hasOwn(views,route)?views[route]:home)();
    if(route==='soalan')bindBank(param);
    if(route==='kemajuan')bindProgress();
    for(const [selector,field,update] of [
      ['[data-band]','band',i=>{root.querySelector('#band').innerHTML=showBand(i);}],
      ['[data-mountain]','mountain',i=>{root.querySelector('#mountain-text').textContent=parts[i][2];}],
    ]){
      const buttons=root.querySelectorAll(selector);
      buttons.forEach(button=>button.onclick=()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));update(Number(button.dataset[field]));});
    }
  }
}
zoom.querySelector('button').onclick=()=>zoom.close();
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    root.querySelector('.keyword[aria-expanded="true"]')?.dispatchEvent(new Event('dismiss-keyword'));
  }
});
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('.keyword-stimulus')) {
    root.querySelector('.keyword[aria-expanded="true"]')?.dispatchEvent(new Event('dismiss-keyword'));
  }
});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
render();
