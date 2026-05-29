// ===== DEFAULT STATE =====
const DEFAULT_STATE = {
  name:'Aljomay Dimaporo', role:'Beginner Web Developer',
  tagline:'A passionate web developer crafting clean and interactive digital experiences. I build responsive, modern web applications with the latest technologies.',
  location:'Cagayan de Oro, PH', phone:'+63 9676471285', email:'JDIMAPORO339@GMAIL.COM', website:'DIMAPORO.375025@CDO.STI.EDU.PH',
  profileImg:'assets/profile.jpg', aboutImg:'assets/about.jpg',
  about1:"I'm a beginner web developer with a strong passion for creating beautiful, functional websites. I enjoy turning complex problems into simple, elegant solutions.",
  about2:"When I'm not coding, I'm constantly learning new technologies and exploring creative design ideas to improve my craft.",
  edu:'Bachelor of Science in Information Technology (BSIT)', school:'CDO-STI · 3rd Year', avail:'Open to internship & freelance opportunities',
  skills:[
    {icon:'🌐',name:'HTML5',desc:'Semantic markup & structure',level:39},
    {icon:'🎨',name:'CSS3',desc:'Animations, Flexbox, Grid',level:28},
    {icon:'⚡',name:'JavaScript',desc:'ES6+, DOM, async',level:26},
    {icon:'🔙',name:'PHP',desc:'Backend scripting',level:5},
    {icon:'🏗️',name:'Laravel',desc:'PHP Framework',level:15},
    {icon:'🛠️',name:'Git',desc:'Version control',level:5},
  ],
  projects:[
    {emoji:'🏠',title:'VS SERVICE',category:'Real Estate',desc:'A real estate listing platform where users can search properties by location, type, and price range. Features featured listings, property detail cards, and a contact inquiry form.',tags:['HTML','CSS','JavaScript','Laravel'],img:'assets/vsservice.jpg',liveUrl:'#',codeUrl:'https://github.com/jdimaporo339-collab/portfolioprojects'},
    {emoji:'✈️',title:'Skyline Airways',category:'Travel',desc:'A flight booking web application that allows users to search for flights between cities, select passengers, class, and departure date. Features a hero background and interactive search interface.',tags:['HTML','CSS','JavaScript','PHP'],img:'assets/skyline.jpg',liveUrl:'#',codeUrl:'https://github.com/jdimaporo339-collab/portfolioprojects'},
  ],
  certificates:[],
  socials:[
    {key:'facebook',label:'Facebook',url:'https://facebook.com/aljomay.dimaporo'},
    {key:'github',label:'GitHub',url:'https://github.com/jdimaporo339-collab/portfolioprojects'},
    {key:'instagram',label:'Instagram',url:'https://instagram.com/aljomay.dimaporo'},
  ]
};

// ===== LOCALSTORAGE PERSISTENCE =====
function loadState(){
  try{
    const saved = localStorage.getItem('portfolio_state');
    if(saved) return Object.assign({},DEFAULT_STATE,JSON.parse(saved));
  }catch(e){}
  return Object.assign({},DEFAULT_STATE);
}
function saveState(){
  try{ localStorage.setItem('portfolio_state', JSON.stringify(state)); }catch(e){}
}

let state = loadState();

// ===== RENDER ALL =====
function renderAll(){
  const initials = state.name.split(' ').map(w=>w[0]||'').join('').substring(0,2).toUpperCase()||'YN';
  document.getElementById('nav-logo').innerHTML = initials+'<span>.</span>';
  document.title = state.name+' — Portfolio';

  // home
  document.getElementById('disp-name').textContent = state.name;
  document.getElementById('disp-role').textContent = state.role + (state.role.slice(-1)==='.'?'':' .');
  document.getElementById('disp-tagline').textContent = state.tagline;

  // profile card
  const pi = document.getElementById('disp-profile-img');
  const pph = document.getElementById('disp-initials');
  if(state.profileImg){pi.src=state.profileImg;pi.style.display='block';pph.style.display='none';}
  else{pi.style.display='none';pph.style.display='block';pph.textContent=initials;}
  document.getElementById('disp-card-name').textContent = state.name;
  document.getElementById('disp-card-role').textContent = state.role;
  document.getElementById('disp-location').textContent = state.location;
  document.getElementById('disp-email').textContent = state.email;
  document.getElementById('disp-phone').textContent = state.phone||'';
  document.getElementById('disp-website').textContent = state.website;
  document.getElementById('disp-stat1').textContent = state.projects.length;
  document.getElementById('disp-stat2').textContent = state.skills.length;
  document.getElementById('disp-stat3').textContent = state.certificates.length;

  // about
  const ai = document.getElementById('disp-about-img');
  const aph = document.getElementById('about-img-placeholder');
  if(state.aboutImg){ai.src=state.aboutImg;ai.style.display='block';aph.style.display='none';}
  else{ai.style.display='none';aph.style.display='block';}
  document.getElementById('disp-about1').textContent = state.about1;
  document.getElementById('disp-about2').textContent = state.about2;
  document.getElementById('disp-edu').textContent = state.edu;
  document.getElementById('disp-school').textContent = state.school;
  document.getElementById('disp-loc2').textContent = state.location;
  document.getElementById('disp-avail').textContent = state.avail;

  // contact section
  const emailEl = document.getElementById('contact-email-link');
  emailEl.textContent = state.email;
  emailEl.href = 'mailto:'+state.email;
  document.getElementById('contact-phone-disp').textContent = state.phone||'N/A';
  document.getElementById('contact-loc-disp').textContent = state.location;
  const webLink = document.getElementById('contact-web-link');
  webLink.textContent = state.website;
  webLink.href = state.website.startsWith('http')?state.website:'https://'+state.website;

  // footer
  document.getElementById('foot-name').textContent = state.name;
  document.getElementById('foot-logo').innerHTML = initials+'<span>.</span>';

  renderSkills();
  renderProjects();
  renderSocials();
  saveState();
}

function renderSkills(){
  const grid = document.getElementById('skills-grid');
  if(!state.skills.length){
    grid.innerHTML='<div class="empty-state">🛠️<p>No skills added yet. Click "Edit Portfolio" to add your skills.</p></div>';
    return;
  }
  grid.innerHTML = state.skills.map((s,i)=>`
    <div class="skill-card reveal" style="transition-delay:${i*60}ms">
      <span class="sk-icon">${s.icon}</span>
      <div class="sk-name">${s.name}</div>
      <div class="sk-desc">${s.desc}</div>
      <div class="sk-bar-bg"><div class="sk-bar" data-width="${s.level}"></div></div>
      <div class="sk-pct">${s.level}%</div>
    </div>`).join('');
  observeReveal();
  setTimeout(()=>{document.querySelectorAll('.sk-bar').forEach(b=>{b.style.width=b.dataset.width+'%';});},200);
}

function renderProjects(){
  const grid = document.getElementById('projects-grid');
  if(!state.projects.length){
    grid.innerHTML='<div class="empty-state" style="grid-column:1/-1">📂<p>No projects yet. Click "Edit Portfolio" → Projects to add yours.</p></div>';
    return;
  }
  grid.innerHTML = state.projects.map((p,i)=>`
    <div class="proj-card reveal" style="transition-delay:${i*70}ms">
      <div class="proj-thumb">
        ${p.img?`<img src="${p.img}" alt="${p.title}">`:`<span>${p.emoji||'💻'}</span>`}
        ${p.category?`<span class="proj-cat">${p.category}</span>`:''}
      </div>
      <div class="proj-body">
        <div class="proj-title">${p.title}</div>
        <div class="proj-desc">${p.desc}</div>
        <div class="proj-tags">${(p.tags||[]).map(t=>`<span class="ptag">${t}</span>`).join('')}</div>
        <div class="proj-links">
          ${p.liveUrl?`<a href="${p.liveUrl}" class="proj-link live" target="_blank">🌐 Live Demo</a>`:''}
          ${p.codeUrl?`<a href="${p.codeUrl}" class="proj-link" target="_blank">📁 View Code</a>`:''}
        </div>
      </div>
    </div>`).join('');
  observeReveal();
}

function renderCerts(){
  const grid = document.getElementById('certs-grid');
  if(!state.certificates.length){
    grid.innerHTML='<div class="empty-state" style="grid-column:1/-1">🏆<p>No certificates yet. Click "Edit Portfolio" → Certs to add yours.</p></div>';
    return;
  }
  grid.innerHTML = state.certificates.map((c,i)=>`
    <div class="cert-card reveal" style="transition-delay:${i*70}ms">
      <div class="cert-badge-wrap">
        ${c.img?`<img src="${c.img}" alt="${c.title}">`:`<span class="cert-emoji">${c.emoji||'🏆'}</span>`}
      </div>
      <div class="cert-body">
        ${c.verified?`<div class="cert-verified">✔ Verified</div>`:''}
        <div class="cert-title">${c.title}</div>
        <div class="cert-issuer">${c.issuer||''}</div>
        <div class="cert-date">${c.date||''}</div>
        <div class="cert-tags">${(c.tags||[]).map(t=>`<span class="cert-tag">${t}</span>`).join('')}</div>
        ${c.url?`<a href="${c.url}" class="cert-link" target="_blank">🔗 View Certificate</a>`:''}
      </div>
    </div>`).join('');
  observeReveal();
}

const SOCIAL_SVGS={
  facebook:`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  github:`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
  instagram:`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
};
const SOCIAL_COLORS={facebook:'#1877f2',github:'#e6edf3',instagram:'#e1306c'};
function getSvg(s){const k=(s.key||(s.label||'')).toLowerCase();return SOCIAL_SVGS[k]||`<span style="font-size:16px;">${s.icon||'🔗'}</span>`;}
function getSvgColor(s){const k=(s.key||(s.label||'')).toLowerCase();return SOCIAL_COLORS[k]||'var(--blue-glow)';}

function renderSocials(){
  const socials=state.socials||[];
  const html=socials.map(s=>`<a href="${s.url}" class="soc-btn" target="_blank" title="${s.label}" style="color:${getSvgColor(s)}">${getSvg(s)}</a>`).join('');
  const footHtml=socials.map(s=>`<a href="${s.url}" class="foot-soc" target="_blank" title="${s.label}" style="color:${getSvgColor(s)}">${getSvg(s)}</a>`).join('');
  document.getElementById('social-row').innerHTML=html;
  document.getElementById('foot-socials').innerHTML=footHtml;
}

// ===== CONTACT FORM =====
function submitContactForm(){
  const name = document.getElementById('cf-sender-name').value.trim();
  const email = document.getElementById('cf-sender-email').value.trim();
  const msg = document.getElementById('cf-message').value.trim();
  if(!name||!email||!msg){alert('Please fill in your name, email, and message.');return;}
  document.getElementById('cf-success').classList.add('show');
  document.getElementById('cf-sender-name').value='';
  document.getElementById('cf-sender-email').value='';
  document.getElementById('cf-subject').value='';
  document.getElementById('cf-message').value='';
  setTimeout(()=>document.getElementById('cf-success').classList.remove('show'),5000);
}

// ===== EDIT PANEL =====
function openEdit(){document.getElementById('edit-overlay').classList.add('open');populateEditors();}
function closeEdit(){document.getElementById('edit-overlay').classList.remove('open');}
function overlayClick(e){if(e.target===document.getElementById('edit-overlay'))closeEdit();}
function switchTab(id,btn){
  document.querySelectorAll('.ep-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.ep-pane').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-'+id).classList.add('active');
}

function populateEditors(){
  document.getElementById('ep-name').value=state.name;
  document.getElementById('ep-role').value=state.role;
  document.getElementById('ep-tagline').value=state.tagline;
  document.getElementById('ep-location').value=state.location;
  document.getElementById('ep-phone').value=state.phone||'';
  document.getElementById('ep-email').value=state.email;
  document.getElementById('ep-website').value=state.website;
  if(state.profileImg){
    const i=document.getElementById('ep-profile-img');i.src=state.profileImg;i.style.display='block';
    document.getElementById('ep-profile-ph').style.display='none';
  }
  document.getElementById('ep-about1').value=state.about1;
  document.getElementById('ep-about2').value=state.about2;
  document.getElementById('ep-edu').value=state.edu;
  document.getElementById('ep-school').value=state.school;
  document.getElementById('ep-avail').value=state.avail;
  if(state.aboutImg){
    const i2=document.getElementById('ep-about-img');i2.src=state.aboutImg;i2.style.display='block';
    document.getElementById('ep-about-ph').style.display='none';
  }
  renderSkillEditor();
  renderProjectEditor();
  renderSocialEditor();
}

// ---- PROFILE ----
function handleProfilePhoto(e){
  const file=e.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=ev=>{
    state.profileImg=ev.target.result;
    const img=document.getElementById('ep-profile-img');img.src=ev.target.result;img.style.display='block';
    document.getElementById('ep-profile-ph').style.display='none';
  };reader.readAsDataURL(file);
}
function saveProfile(){
  state.name=document.getElementById('ep-name').value.trim()||'Your Name';
  state.role=document.getElementById('ep-role').value.trim()||'Developer';
  state.tagline=document.getElementById('ep-tagline').value.trim();
  state.location=document.getElementById('ep-location').value.trim();
  state.phone=document.getElementById('ep-phone').value.trim();
  state.email=document.getElementById('ep-email').value.trim();
  state.website=document.getElementById('ep-website').value.trim();
  renderAll();flashSave('Profile saved!');
}

// ---- ABOUT ----
function handleAboutPhoto(e){
  const file=e.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=ev=>{
    state.aboutImg=ev.target.result;
    const img=document.getElementById('ep-about-img');img.src=ev.target.result;img.style.display='block';
    document.getElementById('ep-about-ph').style.display='none';
  };reader.readAsDataURL(file);
}
function saveAbout(){
  state.about1=document.getElementById('ep-about1').value.trim();
  state.about2=document.getElementById('ep-about2').value.trim();
  state.edu=document.getElementById('ep-edu').value.trim();
  state.school=document.getElementById('ep-school').value.trim();
  state.avail=document.getElementById('ep-avail').value.trim();
  renderAll();flashSave('About saved!');
}

// ---- SKILLS EDITOR ----
function renderSkillEditor(){
  const list=document.getElementById('skill-editor-list');
  list.innerHTML=state.skills.map((s,i)=>`
    <div class="sk-edit-item" data-i="${i}">
      <div class="sk-edit-row">
        <input class="ep-input sk-emoji" value="${s.icon}" placeholder="🌐" maxlength="4" style="width:50px;text-align:center;">
        <input class="ep-input" value="${s.name}" placeholder="Skill Name" style="flex:1;">
        <button class="del-btn" onclick="removeSkill(${i})">✕</button>
      </div>
      <input class="ep-input" value="${s.desc}" placeholder="Short description" style="margin-bottom:8px;">
      <div class="range-wrap">
        <span style="font-size:11px;color:var(--muted);">Level</span>
        <input type="range" min="0" max="100" value="${s.level}" oninput="this.nextElementSibling.textContent=this.value+'%'">
        <span class="range-val">${s.level}%</span>
      </div>
    </div>`).join('');
}
function addSkillEditor(){state.skills.push({icon:'⭐',name:'New Skill',desc:'Description',level:70});renderSkillEditor();}
function removeSkill(i){state.skills.splice(i,1);renderSkillEditor();}
function saveSkills(){
  const items=document.querySelectorAll('#skill-editor-list .sk-edit-item');
  state.skills=Array.from(items).map(item=>{
    const inputs=item.querySelectorAll('input');
    return{icon:inputs[0].value||'⭐',name:inputs[1].value||'Skill',desc:inputs[2].value||'',level:parseInt(inputs[3].value)||50};
  });
  renderAll();flashSave('Skills saved!');
}

// ---- PROJECTS EDITOR ----
function renderProjectEditor(){
  const list=document.getElementById('proj-editor-list');
  list.innerHTML=state.projects.map((p,i)=>`
    <div class="proj-edit-item" data-i="${i}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span style="font-size:12px;color:var(--blue-glow);font-weight:600;">Project ${i+1}</span>
        <button class="del-btn" onclick="removeProject(${i})">✕ Remove</button>
      </div>
      <div class="proj-thumb-upload" id="pthu-${i}">
        <input type="file" accept="image/*" onchange="handleProjImg(event,${i})">
        ${p.img?`<img src="${p.img}" alt="">`:''}
        <div class="thumb-label" ${p.img?'style="display:none"':''}>📷 Upload thumbnail</div>
      </div>
      <div class="ep-row2">
        <div><span class="ep-label" style="margin-top:0">Emoji (if no image)</span><input class="ep-input" value="${p.emoji||'💻'}" placeholder="💻" maxlength="4" style="text-align:center;"></div>
        <div><span class="ep-label" style="margin-top:0">Category Tag</span><input class="ep-input" value="${p.category||''}" placeholder="e.g. Capstone"></div>
      </div>
      <span class="ep-label">Project Title</span><input class="ep-input" value="${p.title||''}" placeholder="Project Name">
      <span class="ep-label">Description</span><textarea class="ep-textarea" style="min-height:60px;">${p.desc||''}</textarea>
      <span class="ep-label">Tech Stack (comma-separated)</span><input class="ep-input" value="${(p.tags||[]).join(', ')}" placeholder="HTML, CSS, JavaScript">
      <span class="ep-label">Live Demo URL</span><input class="ep-input" value="${p.liveUrl||''}" placeholder="https://yourproject.vercel.app">
      <span class="ep-label">Code / GitHub URL</span><input class="ep-input" value="${p.codeUrl||''}" placeholder="https://github.com/yourname/repo">
    </div>`).join('');
}
function handleProjImg(e,idx){
  const file=e.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=ev=>{state.projects[idx].img=ev.target.result;renderProjectEditor();};
  reader.readAsDataURL(file);
}
function addProjectEditor(){state.projects.push({emoji:'💻',title:'New Project',desc:'Project description',tags:[],liveUrl:'',codeUrl:'',img:'',category:''});renderProjectEditor();}
function removeProject(i){state.projects.splice(i,1);renderProjectEditor();}
function saveProjects(){
  const items=document.querySelectorAll('#proj-editor-list .proj-edit-item');
  state.projects=Array.from(items).map((item,i)=>{
    const allInputs=item.querySelectorAll('input:not([type=file])');
    const textarea=item.querySelector('textarea');
    return{
      img:state.projects[i]?state.projects[i].img:'',
      emoji:allInputs[0]?allInputs[0].value:'💻',
      category:allInputs[1]?allInputs[1].value:'',
      title:allInputs[2]?allInputs[2].value:'Project',
      desc:textarea?textarea.value:'',
      tags:allInputs[3]?allInputs[3].value.split(',').map(t=>t.trim()).filter(Boolean):[],
      liveUrl:allInputs[4]?allInputs[4].value.trim():'',
      codeUrl:allInputs[5]?allInputs[5].value.trim():'',
    };
  });
  renderAll();flashSave('Projects saved!');
}

// ---- CERTIFICATES EDITOR ----
function renderCertEditor(){
  const list=document.getElementById('cert-editor-list');
  list.innerHTML=(state.certificates||[]).map((c,i)=>`
    <div class="cert-edit-item" data-i="${i}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span style="font-size:12px;color:var(--yellow);font-weight:600;">Certificate ${i+1}</span>
        <button class="del-btn" onclick="removeCert(${i})">✕ Remove</button>
      </div>
      <div class="cert-thumb-upload">
        <input type="file" accept="image/*" onchange="handleCertImg(event,${i})">
        ${c.img?`<img src="${c.img}" alt="">`:''}
        <div class="thumb-label" ${c.img?'style="display:none"':''}>🖼️ Upload cert image (optional)</div>
      </div>
      <div class="ep-row2">
        <div><span class="ep-label" style="margin-top:0">Emoji (if no image)</span><input class="ep-input" value="${c.emoji||'🏆'}" placeholder="🏆" maxlength="4" style="text-align:center;"></div>
        <div><span class="ep-label" style="margin-top:0">Verified?</span>
          <select class="ep-select" style="padding:10px 12px;">
            <option value="1" ${c.verified?'selected':''}>✔ Yes</option>
            <option value="0" ${!c.verified?'selected':''}>✗ No</option>
          </select>
        </div>
      </div>
      <span class="ep-label">Certificate Title</span><input class="ep-input" value="${c.title||''}" placeholder="e.g. Responsive Web Design">
      <span class="ep-label">Issuing Organization</span><input class="ep-input" value="${c.issuer||''}" placeholder="e.g. freeCodeCamp, Coursera">
      <span class="ep-label">Date Earned</span><input class="ep-input" value="${c.date||''}" placeholder="e.g. June 2024">
      <span class="ep-label">Skills/Tags (comma-separated)</span><input class="ep-input" value="${(c.tags||[]).join(', ')}" placeholder="HTML, CSS, Responsive Design">
      <span class="ep-label">Certificate URL (optional)</span><input class="ep-input" value="${c.url||''}" placeholder="https://freecodecamp.org/cert/...">
    </div>`).join('');
}
function handleCertImg(e,idx){
  const file=e.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=ev=>{state.certificates[idx].img=ev.target.result;renderCertEditor();};
  reader.readAsDataURL(file);
}
function addCertEditor(){
  if(!state.certificates)state.certificates=[];
  state.certificates.push({emoji:'🏆',title:'New Certificate',issuer:'',date:'',tags:[],url:'',img:'',verified:false});
}
function removeCert(i){state.certificates.splice(i,1);renderCertEditor();}
function saveCerts(){
  const items=document.querySelectorAll('#cert-editor-list .cert-edit-item');
  state.certificates=Array.from(items).map((item,i)=>{
    const allInputs=item.querySelectorAll('input:not([type=file])');
    const sel=item.querySelector('select');
    return{
      img:state.certificates[i]?state.certificates[i].img:'',
      emoji:allInputs[0]?allInputs[0].value:'🏆',
      verified:sel?sel.value==='1':false,
      title:allInputs[1]?allInputs[1].value:'Certificate',
      issuer:allInputs[2]?allInputs[2].value:'',
      date:allInputs[3]?allInputs[3].value:'',
      tags:allInputs[4]?allInputs[4].value.split(',').map(t=>t.trim()).filter(Boolean):[],
      url:allInputs[5]?allInputs[5].value.trim():'',
    };
  });
  renderAll();flashSave('Certificates saved!');
}

// ---- SOCIALS EDITOR ----
const PLATFORM_OPTIONS=['facebook','github','instagram','linkedin','twitter','youtube','tiktok','discord','other'];
function renderSocialEditor(){
  const list=document.getElementById('social-editor-list');
  list.innerHTML=(state.socials||[]).map((s,i)=>{
    const k=(s.key||(s.label||'')).toLowerCase();
    const opts=PLATFORM_OPTIONS.map(p=>`<option value="${p}" ${k===p?'selected':''}>${p.charAt(0).toUpperCase()+p.slice(1)}</option>`).join('');
    return`<div class="sk-edit-item" data-i="${i}">
      <div class="sk-edit-row">
        <select class="ep-select" style="width:140px;padding:8px 10px;">${opts}</select>
        <button class="del-btn" onclick="removeSocial(${i})">✕</button>
      </div>
      <input class="ep-input" value="${s.url}" placeholder="https://facebook.com/yourname" style="margin-top:6px;">
    </div>`;
  }).join('');
}
function addSocialEditor(){
  if(!state.socials)state.socials=[];
  state.socials.push({key:'other',label:'Other',url:'https://'});
  renderSocialEditor();
}
function removeSocial(i){state.socials.splice(i,1);renderSocialEditor();}
function saveSocials(){
  const items=document.querySelectorAll('#social-editor-list .sk-edit-item');
  state.socials=Array.from(items).map(item=>{
    const sel=item.querySelector('select');
    const inp=item.querySelector('input');
    const k=sel?sel.value:'other';
    return{key:k,label:k.charAt(0).toUpperCase()+k.slice(1),url:inp?inp.value.trim():'#'};
  });
  renderAll();flashSave('Socials saved!');
}

function flashSave(msg){
  const btn=event.target;const orig=btn.textContent;
  btn.textContent='✅ '+msg;btn.style.background='#1a6e3a';
  setTimeout(()=>{btn.textContent=orig;btn.style.background='';},2000);
}



// ===== SCROLL REVEAL =====
function observeReveal(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach((e,i)=>{
      if(e.isIntersecting){setTimeout(()=>e.target.classList.add('vis'),i*70);obs.unobserve(e.target);}
    });
  },{threshold:.1});
  document.querySelectorAll('.reveal:not(.vis)').forEach(el=>obs.observe(el));
}

// ===== NAV ACTIVE =====
const sections=['home','about','skills','projects','contact'];
window.addEventListener('scroll',()=>{
  let cur2='home';
  sections.forEach(id=>{const el=document.getElementById(id);if(el&&window.scrollY>=el.offsetTop-200)cur2=id;});
  document.querySelectorAll('.nav-links a').forEach(a=>{a.classList.toggle('active',a.getAttribute('href')==='#'+cur2);});
});

// ===== INIT =====
renderAll();
observeReveal();