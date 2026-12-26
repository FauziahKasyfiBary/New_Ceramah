// DAFTAR CERAMAH AWAL. Biasanya tidak perlu diubah: pakai tombol "Unggah ceramah" di halaman.
// Setelah unggahan pertama, daftar disimpan di data.json dan bagian ini tidak dipakai lagi.
window.DATA = {
  ceramah: [
    // Contoh 1: video YouTube (diputar langsung di halaman)
    // { title: "Judul ceramah", topic: "Akhlak", date: "2026-12-26", place: "Nama masjid",
    //   summary: "Ringkasan singkat", link: "https://www.youtube.com/watch?v=KODE_VIDEO" },

    // Contoh 2: berkas video yang diunggah sejajar dengan index.html (boleh beberapa bagian)
    // { title: "Judul ceramah", topic: "Fikih", date: "2026-12-20", place: "Nama masjid",
    //   video: ["bagian1.mp4", "bagian2.mp4"],
    //   chapters: "0:00 Pembukaan\n4:30 Isi pokok" },
  ],
  jadwal: [
    // { title: "Judul kajian", date: "2027-01-08", time: "19:30", place: "Nama masjid", note: "Terbuka untuk umum" },
  ]
};

{
const PAGE=document.body.dataset.page;
// Bagian menu lain disiapkan tersembunyi supaya satu app.js dipakai semua halaman.
const LAIN=document.createElement('template');LAIN.innerHTML=`<section id="p-ceramah" class="band"><div class="in">
<div id="load" class="kosong"><p>Memuat daftar ceramah…</p></div>
<div id="none" class="kosong" hidden><h2 id="noneh">Belum ada video ceramah</h2><p class="dim" id="nonep">Video yang ditambahkan akan tampil dan bisa diputar di sini.</p><button class="pri addv mg">Unggah video pertama</button></div>
<div id="ada" hidden>
<div class="play"><div><div class="scr" id="scr"></div>
<div class="row" id="parts" style="margin-top:12px"></div>
<div class="meta"><h2 id="vt"></h2><p class="dim" id="vm" style="margin-top:6px"></p></div><p id="vs" style="white-space:pre-line;max-width:70ch"></p>
<div class="row" style="margin-top:16px"><button id="vsave"></button><label id="spw" style="display:flex;align-items:center;gap:8px">Kecepatan<select id="speed" style="width:96px"><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option><option value="2">2×</option></select></label></div></div>
<div class="side"><div id="babw"><h3>Poin ceramah</h3><div class="bab" id="bab" style="margin-top:8px"></div></div>
<label>Catatan pribadi<textarea id="note" rows="7" placeholder="Tulis pelajaran yang ingin diingat…"></textarea><small>Tersimpan di browser ini saja; orang lain tidak melihatnya.</small></label></div></div>
<div style="margin-top:48px"><div class="top" style="margin:0"><h2>Semua ceramah</h2><button class="pri addv mg">Unggah ceramah</button></div>
<div class="cari"><input id="q" type="search" placeholder="Cari judul, tema, tempat…" aria-label="Cari ceramah"><select id="sort" aria-label="Urutkan"><option value="new">Terbaru</option><option value="old">Terlama</option><option value="az">Judul A–Z</option></select></div>
<div class="row chips" id="chips"></div><div class="grid" id="grid"></div></div>
</div></div></section>
<section id="p-jadwal" class="band"><div class="in"><div class="top"><h2>Jadwal kajian</h2><button class="pri mg" data-new="jadwal">Tambah jadwal</button></div><div id="jl"></div></div></section>
<section id="p-majelis" class="band"><div class="in"><div class="top"><h2>Majelis ta'lim yang dikelola</h2><button class="pri mg" data-new="majelis">Tambah majelis</button></div><div id="ml"></div></div></section>
<section id="p-profil" class="band"><div class="in"><div class="top"><h2>Profil</h2><button class="pri mg" data-e="profil" data-id="utama">Isi profil</button></div><div id="pl"></div>
<div class="ud" id="ud" hidden><h3>Undang Ustadz atau ajukan pertanyaan</h3><div class="two"><label>Nama Anda<input id="un" autocomplete="name"></label><label>Keperluan<select id="uk"><option>Undangan ceramah</option><option>Pertanyaan agama</option><option>Bergabung dengan majelis</option></select></label></div><label>Pesan<textarea id="up" rows="3" placeholder="Tanggal, tempat, dan acaranya, atau pertanyaan Anda"></textarea></label><div class="row"><a class="btn pri" id="ua" target="_blank" rel="noopener">Lanjut ke WhatsApp</a><span class="dim sm">Pesan dikirim dari WhatsApp Anda sendiri.</span></div></div></div></section>
<section id="p-galeri" class="band"><div class="in"><div class="top"><h2>Galeri kegiatan</h2><button class="pri mg" data-new="galeri">Tambah foto</button></div><div id="gl"></div></div></section>
<section id="p-kelola" class="band"><div class="in"><div class="kosong" id="kmasuk"><h2>Kelola channel</h2><p class="dim">Masuk dengan kunci akses GitHub untuk mengunggah ceramah dan mengubah isi situs.</p><button class="pri" id="kbtn">Masuk</button></div><div id="kisi" hidden><div class="top"><h2>Kelola channel</h2><div class="row"><button class="pri addv mg">Unggah ceramah baru</button><button id="keluar">Keluar</button></div></div>
<div class="row" style="margin-bottom:26px"><button data-new="jadwal">Tambah jadwal</button><button data-new="majelis">Tambah majelis</button><button data-new="info">Buat pengumuman</button><button data-new="galeri">Tambah foto</button><button data-e="profil" data-id="utama">Ubah profil</button></div>
<div class="st"><div><b id="s1">0</b>ceramah</div><div><b id="s2">0</b>durasi video</div><div><b id="s3">0</b>video terunggah</div></div>
<div class="kel"><div><h3 style="margin-bottom:14px">Daftar video</h3><div id="kl"></div></div><div><h3>Ceramah per tema</h3><div id="tm"></div></div></div></div></div></section>`;
for(const x of [...LAIN.content.querySelectorAll('section')])if(!document.getElementById(x.id)){x.hidden=true;document.querySelector('main').append(x)}
const $=i=>document.getElementById(i),CL=!!window.claude?.use,MB=CL?32:40,MAX=MB*1048576;$('mx').textContent=MB;
const TAB=['ceramah','jadwal','majelis','profil','galeri','kelola'],KEL=['ceramah','jadwal','majelis','galeri','info','profil'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('kajian-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('kajian-'+k,JSON.stringify(v))}catch{}}};
let data=Object.fromEntries(['ceramah','jadwal','majelis','galeri','info','profil'].map(k=>[k,[]])),lanjut=null;
let db=null,assets=null,vids=[],jad=[],loaded=false,cur=null,part=0,topic='',editV=null,files=[],busy=false,mt,shown='';
let saved=store.get('simpan',[]),pos=store.get('posisi',{}),notes=store.get('catatan',{});
const say=t=>{$('msg').textContent=t;$('msg').hidden=false;clearTimeout(mt);mt=setTimeout(()=>$('msg').hidden=true,4500)};
const hms=s=>{s=Math.round(s||0);const h=s/3600|0,m=(s%3600)/60|0,d=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+d:m+':'+d};
const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dt=(s,o={day:'numeric',month:'long',year:'numeric'})=>/^\d{4}-\d\d-\d\d$/.test(s||'')?new Date(s+'T00:00').toLocaleDateString('id-ID',o):'';
const pts=v=>Array.isArray(v.parts)?v.parts:[],dur=v=>pts(v).reduce((a,p)=>a+(+p.dur||0),0);
const local={},blob=id=>local[id]||(CL?'/_blob/'+encodeURIComponent(id):encodeURI(id)),yt=u=>(String(u||'').match(/(?:youtu\.be\/|[?&]v=|\/(?:live|embed|shorts)\/)([\w-]{11})/)||[])[1],safe=u=>/^https:\/\//i.test(u||'')?u:'';
const chapters=t=>String(t||'').split('\n').map(l=>l.trim().match(/^((?:\d+:)?\d{1,3}:\d\d)\s*[-–—.]?\s*(.+)$/)).filter(Boolean).map(m=>({t:m[1].split(':').reduce((a,b)=>a*60+ +b,0),n:m[2]}));
const cover=(v,big='')=>{const d=dur(v),p=pos[v.id],w=p&&d?Math.min(100,p.g/d*100):0;return `<span class="cov ${v.cover?'':'f'} ${big}"><img src="${v.cover?esc(blob(v.cover)):document.querySelector('.hero img').src}" alt="" loading="lazy">${v.cover?'':`<b>${esc(v.title)}</b>`}${big?'':`<i>${d?hms(d):safe(v.link)?'Tautan':'Video'}</i>${w?`<u style="width:${w}%"></u>`:''}`}</span>`};
const info=v=>[v.topic,dt(v.date),v.place].filter(Boolean).map(esc).join(' · ');

function route(){}

function savePos(el){const v=vids.find(x=>x.id==cur);if(!v||!el.currentTime)return;const g=pts(v).slice(0,part).reduce((a,p)=>a+(+p.dur||0),0)+el.currentTime;pos[cur]={p:part,t:el.currentTime,g};store.set('posisi',pos)}
function player(auto,at){
  const v=vids.find(x=>x.id==cur),P=pts(v),s=$('scr');shown=cur+JSON.stringify([P,v.link,v.cover,v.title]);
  if(P.length){part=Math.min(part,P.length-1);s.innerHTML=`<video controls playsinline preload="metadata" src="${esc(blob(P[part].id))}" ${v.cover?`poster="${esc(blob(v.cover))}"`:''}></video>`;
    const el=s.firstChild;let last=0;el.playbackRate=+$('speed').value;
    el.onloadedmetadata=()=>{el.playbackRate=+$('speed').value;if(at>0&&at<el.duration-3)el.currentTime=at};
    el.ontimeupdate=()=>{if(Math.abs(el.currentTime-last)>4){last=el.currentTime;savePos(el)}};
    el.onended=()=>{if(part<P.length-1){part++;player(true)}else{delete pos[cur];store.set('posisi',pos)}};
    el.onerror=()=>say(CL?'Video ini tidak dapat diputar di browser Anda.':'Video belum bisa diputar. Jika baru diunggah, tunggu 1–2 menit lalu muat ulang.');
    if(auto)el.play().catch(()=>{})}
  else if(!CL&&yt(v.link))s.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${yt(v.link)}${auto?'?autoplay=1':''}" title="${esc(v.title)}" style="border:0;width:100%;height:100%" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  else{const u=safe(v.link);s.innerHTML=cover(v,'big').replace(/<\/span>$/,u?`<a class="btn" target="_blank" rel="noopener" href="${esc(u)}">Tonton di ${/youtu/i.test(u)?'YouTube':/facebook|fb\./i.test(u)?'Facebook':'situs aslinya'}</a></span>`:'</span>')}
  $('spw').style.display=P.length?'flex':'none';
  $('parts').innerHTML=P.length>1?P.map((p,i)=>`<button data-part="${i}" ${i==part?'class="pri"':''}>Bagian ${i+1}</button>`).join(''):'';$('parts').hidden=P.length<2}
function detail(){const v=vids.find(x=>x.id==cur);$('vt').textContent=v.title;$('vm').innerHTML=info(v);$('vs').textContent=v.summary||'';$('vsave').textContent=saved.includes(cur)?'Tersimpan':'Simpan untuk nanti';
  const c=chapters(v.chapters);$('babw').hidden=!c.length;$('bab').innerHTML=c.map(x=>pts(v).length?`<button data-t="${x.t}"><b>${hms(x.t)}</b>${esc(x.n)}</button>`:`<p style="padding:9px 4px"><b>${hms(x.t)}</b> ${esc(x.n)}</p>`).join('');
  if(document.activeElement!=$('note'))$('note').value=notes[cur]||''}
function pick(id,auto){const old=$('scr').querySelector('video');if(old)savePos(old);cur=id;const p=pos[id];part=p?.p||0;player(auto,p?.t);detail();if(auto)$('scr').scrollIntoView({behavior:'smooth',block:'center'})}
$('parts').onclick=e=>{const b=e.target.closest('[data-part]');if(b){part=+b.dataset.part;player(true)}};
$('bab').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;let t=+b.dataset.t,i=0;const P=pts(vids.find(x=>x.id==cur));while(i<P.length-1&&t>=(+P[i].dur||0)){t-=+P[i].dur||0;i++}const el=$('scr').querySelector('video');if(i==part&&el){el.currentTime=t;el.play().catch(()=>{})}else{part=i;player(true,t)}};
$('speed').onchange=()=>{const el=$('scr').querySelector('video');if(el)el.playbackRate=+$('speed').value};
$('note').oninput=()=>{notes[cur]=$('note').value;store.set('catatan',notes)};
const toggle=id=>{saved=saved.includes(id)?saved.filter(x=>x!=id):[...saved,id];store.set('simpan',saved);detail();grid()};
$('vsave').onclick=()=>toggle(cur);

function grid(){
  const T=[...new Set(vids.map(v=>v.topic).filter(Boolean))].sort();if(topic&&topic!='*'&&!T.includes(topic))topic='';
  $('chips').innerHTML=[['','Semua'],['*','Disimpan'],...T.map(t=>[t,t])].map(([k,n])=>`<button data-k="${esc(k)}" aria-pressed="${k==topic}">${esc(n)}</button>`).join('');
  $('tl').innerHTML=[...new Set([...T,'Akidah','Akhlak','Fikih','Tafsir','Sirah','Keluarga'])].map(t=>`<option value="${esc(t)}">`).join('');
  const q=$('q').value.toLowerCase().trim(),s=$('sort').value;
  let L=vids.filter(v=>(!topic||(topic=='*'?saved.includes(v.id):v.topic==topic))&&(!q||[v.title,v.topic,v.place,v.summary,v.chapters].join(' ').toLowerCase().includes(q)));
  if(s=='old')L=[...L].reverse();if(s=='az')L=[...L].sort((a,b)=>String(a.title).localeCompare(b.title,'id'));
  $('grid').innerHTML=L.map(v=>`<article class="card"><button data-v="${esc(v.id)}">${cover(v)}<h3>${esc(v.title)}</h3><span class="dim sm">${info(v)}</span></button><button class="sv" data-s="${esc(v.id)}" aria-pressed="${saved.includes(v.id)}">${saved.includes(v.id)?'Tersimpan':'Simpan'}</button></article>`).join('')||`<p class="dim">${topic=='*'&&!q?'Belum ada ceramah yang Anda simpan.':'Tidak ada ceramah yang cocok. Coba kata lain atau pilih Semua.'}</p>`}
$('chips').onclick=e=>{const b=e.target.closest('button');if(b){topic=b.dataset.k;grid()}};$('q').oninput=$('sort').onchange=grid;
$('grid').onclick=e=>{const s=e.target.closest('[data-s]'),v=e.target.closest('[data-v]');if(s)toggle(s.dataset.s);else if(v)pick(v.dataset.v,true)};

const acts=(k,id)=>`<div class="row"><button data-e="${k}" data-id="${esc(id)}">Ubah</button><button data-del="${k}" data-id="${esc(id)}">Hapus</button></div>`;
function manage(){
  $('s1').textContent=vids.length;const d=vids.reduce((a,v)=>a+dur(v),0);$('s2').textContent=d<3600?Math.round(d/60)+' mnt':(d/3600).toLocaleString('id-ID',{maximumFractionDigits:1})+' jam';
  $('s3').textContent=Math.round(vids.flatMap(pts).reduce((a,p)=>a+(+p.size||0),0)/1048576)+' MB';
  $('kl').innerHTML=vids.map(v=>`<div class="it">${cover(v)}<div><h3>${esc(v.title)}</h3><span class="dim sm">${info(v)}</span></div>${acts('ceramah',v.id)}</div>`).join('')||'<p class="dim">Belum ada video. Unggah ceramah pertama untuk memulai.</p>';
  const n={};vids.forEach(v=>{const t=v.topic||'Tanpa tema';n[t]=(n[t]||0)+1});const E=Object.entries(n).sort((a,b)=>b[1]-a[1]);
  $('tm').innerHTML=E.map(([t,c])=>`<div class="bar"><span>${c}</span>${esc(t)}<div><div style="width:${c/E[0][1]*100}%"></div></div></div>`).join('')||'<p class="dim" style="margin-top:14px">Muncul setelah ada video.</p>'}

const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const next=j=>{const n=+j.repeat||0;if(!n||!/^\d{4}-\d\d-\d\d$/.test(j.date||'')||j.date>=day())return j.date;const a=new Date(j.date+'T12:00'),b=new Date(day()+'T12:00');a.setDate(a.getDate()+Math.ceil(Math.round((b-a)/864e5)/n)*n);return iso(a)};
const jam=t=>t?String(t).replace(':','.')+' WIB':'',prof=()=>data.profil[0]||{},nama=()=>prof().name||'Ustadz H. Said Ali';
const kal=j=>{const d=j.on.replace(/-/g,''),t=(j.time||'').replace(':','');let e=d,x;if(t){const z=new Date(j.on+'T'+j.time);z.setMinutes(z.getMinutes()+90);x=d+'T'+t+'00/'+iso(z).replace(/-/g,'')+'T'+String(z.getHours()).padStart(2,'0')+String(z.getMinutes()).padStart(2,'0')+'00'}else{const z=new Date(j.on+'T12:00');z.setDate(z.getDate()+1);x=d+'/'+iso(z).replace(/-/g,'')}
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=Asia/Jakarta&text='+encodeURIComponent(j.title)+'&dates='+x+'&location='+encodeURIComponent(j.place||'')+(+j.repeat?'&recur='+encodeURIComponent('RRULE:FREQ=WEEKLY;INTERVAL='+j.repeat/7):'')};
function sched(){
  const t=day(),A=jad.map(j=>({...j,on:next(j)||''})),up=A.filter(j=>j.on>=t).sort((a,b)=>(a.on+a.time).localeCompare(b.on+b.time)),old=A.filter(j=>!(j.on>=t)).sort((a,b)=>b.on.localeCompare(a.on)).slice(0,10);
  const r=(j,c)=>`<div class="jd ${c}"><div class="tg"><b>${dt(j.on,{day:'numeric'})}</b>${dt(j.on,{month:'short'})} ${dt(j.on,{year:'numeric'})}</div><div><h3>${esc(j.title)}</h3><p>${dt(j.on,{weekday:'long'})}${j.time?', '+esc(jam(j.time)):''}${j.place?' · '+esc(j.place):''}</p>${+j.repeat?`<p class="sm"><b>${+j.repeat==14?'Rutin tiap dua minggu':'Rutin tiap minggu'}</b></p>`:''}<p class="dim sm" style="white-space:pre-line">${esc(j.note)}</p></div><div class="row">${c?'':`<button data-cp="${esc(j.id)}">Salin undangan</button><a class="btn" target="_blank" rel="noopener" href="${esc(kal(j))}">Ke kalender</a>`}${assets?acts('jadwal',j.id):''}</div></div>`;
  $('jl').innerHTML=(up.map(j=>r(j,'')).join('')||`<div class="kosong"><h3>Belum ada jadwal mendatang</h3><p class="dim">Jadwal kajian berikutnya akan tampil di sini.</p></div>`)+(old.length?`<h3 style="margin:36px 0 14px">Sudah lewat</h3>`+old.map(j=>r(j,'lewat')).join(''):'');
  const j=up[0];$('nxt').hidden=!j;if(j)$('nxi').innerHTML=`Kajian berikutnya: <a href="jadwal.html">${esc(j.title)}</a>, ${dt(j.on,{weekday:'long',day:'numeric',month:'long'})}${j.time?' pukul '+esc(jam(j.time)):''}${j.place?' di '+esc(j.place):''}`}
const pic=(id,alt)=>`<img src="${esc(blob(id))}" alt="${esc(alt)}" loading="lazy">`,wa=n=>{n=String(n||'').replace(/\D/g,'').replace(/^0/,'62');return n.length>8?n:''};
const kosong=(h,p)=>`<div class="kosong"><h3>${h}</h3><p class="dim">${p}</p></div>`;
function extra(){
  const P=prof(),t=day();$('hn').textContent=$('fn').textContent=nama();$('hr').textContent=P.role||'Kumpulan video ceramah dan jadwal kajian, dalam satu tempat.';
  $('infl').innerHTML=data.info.filter(x=>assets||!x.until||x.until>=t).sort((a,b)=>(b.made||0)-(a.made||0)).map(x=>`<div class="inf"><div><h3>${esc(x.title)}</h3><p style="white-space:pre-line">${esc(x.text)}</p>${x.until?`<p class="dim sm">${x.until<t?'Sudah berakhir (hanya terlihat oleh pengelola)':'Sampai '+dt(x.until)}</p>`:''}</div>${assets?acts('info',x.id):''}</div>`).join('');
  $('ml').innerHTML=data.majelis.length?`<div class="mj">${[...data.majelis].sort((a,b)=>String(a.name).localeCompare(b.name,'id')).map(m=>`<article>${m.photo?pic(m.photo,m.name):''}<div class="b"><h3>${esc(m.name)}</h3>${m.day||m.time?`<p class="w">${esc([m.day,jam(m.time)].filter(Boolean).join(', '))}</p>`:''}${m.topic?`<p>Materi: ${esc(m.topic)}</p>`:''}${m.address?`<p class="dim">${esc(m.address)}</p>`:''}${m.desc?`<p style="white-space:pre-line">${esc(m.desc)}</p>`:''}${m.pic?`<p class="sm">Pengurus: ${esc(m.pic)}</p>`:''}<div class="row">${m.address||safe(m.map)?`<a class="btn" target="_blank" rel="noopener" href="${esc(safe(m.map)||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(m.name+' '+m.address))}">Buka peta</a>`:''}${wa(m.wa)?`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${wa(m.wa)}">WhatsApp</a>`:''}${assets?`<button data-mj="${esc(m.id)}">Buat jadwal</button>`:''}</div>${assets?acts('majelis',m.id):''}</div></article>`).join('')}</div>`:kosong('Belum ada majelis ta\'lim',"Daftar majelis beserta hari, waktu, dan alamatnya akan tampil di sini.");
  const li=(h,x)=>x?`<div><h3>${h}</h3><ul>${String(x).split('\n').filter(l=>l.trim()).map(l=>`<li>${esc(l.trim())}</li>`).join('')}</ul></div>`:'',so=[['YouTube',P.youtube],['Instagram',P.instagram],['Facebook',P.facebook]].filter(x=>safe(x[1]));
  $('pl').innerHTML=`<div class="pf"><div><img src="${P.photo?esc(blob(P.photo)):document.querySelector('.hero img').src}" alt="Foto ${esc(nama())}"></div><div><h2>${esc(nama())}</h2>${P.role?`<p style="font-size:18px;margin-top:8px">${esc(P.role)}</p>`:''}<p style="white-space:pre-line;max-width:68ch;margin-top:16px"${P.bio?'':' class="dim"'}>${esc(P.bio||'Riwayat singkat Ustadz akan ditampilkan di sini.')}</p>${so.length?`<div class="row" style="margin-top:18px">${so.map(x=>`<a class="btn" target="_blank" rel="noopener" href="${esc(x[1])}">${x[0]}</a>`).join('')}</div>`:''}<div class="cols">${li('Pendidikan',P.edu)}${li('Bidang kajian',P.field)}${li('Amanah dan kegiatan',P.work)}</div></div></div>`;
  $('ud').hidden=!wa(P.wa);ajak();
  $('gl').innerHTML=data.galeri.length?`<div class="gl">${[...data.galeri].sort((a,b)=>String(b.date||'').localeCompare(a.date||'')||(b.made||0)-(a.made||0)).map(g=>`<figure>${pic(g.photo,g.title||'Foto kegiatan')}<figcaption>${esc(g.title)}${g.date?` <span class="dim sm">${dt(g.date)}</span>`:''}</figcaption>${assets?acts('galeri',g.id):''}</figure>`).join('')}</div>`:kosong('Belum ada foto kegiatan','Foto dokumentasi kajian dan majelis akan tampil di sini.');
  $('mjl').innerHTML=data.majelis.map(m=>`<option value="${esc(m.name)}">`).join('')}
function ajak(){$('ua').href='https://wa.me/'+wa(prof().wa)+'?text='+encodeURIComponent(["Assalamu'alaikum warahmatullahi wabarakatuh, Ustadz.",$('un').value.trim()&&'Saya '+$('un').value.trim()+'.','Keperluan: '+$('uk').value,$('up').value.trim()].filter(Boolean).join('\n'))}
for(const i of ['un','uk','up'])$(i).oninput=ajak;
function draw(){
  $('load').hidden=loaded;$('none').hidden=!loaded||!!vids.length;$('ada').hidden=!loaded||!vids.length;
  if(PAGE!='ceramah')grid();else if(vids.length){if(!vids.some(v=>v.id==cur)){cur=null;pick(vids[0].id)}else{const v=vids.find(x=>x.id==cur);if(shown!=cur+JSON.stringify([pts(v),v.link,v.cover,v.title]))player();detail()}grid()}else{$('scr').innerHTML='';cur=null;grid()}
  manage();sched();extra()}

const err=(i,t)=>{$(i).textContent=t;$(i).hidden=!t};
function openV(v){if(busy)return;editV=v?.id||null;files=[];$('fv').reset();$('fl').innerHTML='';err('ev','');$('pv').hidden=true;$('dvh').textContent=v?'Ubah ceramah':'Unggah ceramah';$('drop').hidden=!!(v&&pts(v).length);
  $('date').value=v?v.date||'':day();if(v){$('link').value=v.link||'';$('title').value=v.title;$('topic').value=v.topic||'';$('place').value=v.place||'';$('sum').value=v.summary||'';$('chap').value=v.chapters||''}$('dv').showModal()}

// Setiap formulir: [kunci, label, jenis, wajib, keterangan]
const FORM={
 jadwal:['jadwal',[['title','Judul kajian','text',1],['date','Tanggal','date',1],['time','Waktu (WIB)','time'],['repeat','Pengulangan',[['','Sekali saja'],['7','Rutin tiap minggu'],['14','Rutin tiap dua minggu']]],['place','Tempat','majelis'],['note','Keterangan','area']]],
 majelis:["majelis ta'lim",[['name','Nama majelis','text',1],['day','Hari',['','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Ahad','Setiap hari'].map(x=>[x,x||'Pilih hari'])],['time','Waktu (WIB)','time'],['topic','Materi atau kitab','text'],['address','Alamat','area'],['map','Tautan Google Maps','url'],['pic','Nama pengurus','text'],['wa','Nomor WhatsApp pengurus','tel',0,'Terlihat oleh semua pengunjung. Kosongkan jika tidak ingin ditampilkan.'],['desc','Keterangan','area'],['photo','Foto majelis','foto']]],
 info:['pengumuman',[['title','Judul','text',1],['text','Isi pengumuman','area',1],['until','Tampil sampai tanggal','date',0,'Kosongkan jika tidak ada batas waktu.']]],
 galeri:['foto',[['photo','Foto','foto',1],['title','Keterangan foto','text'],['date','Tanggal kegiatan','date']]],
 profil:['profil',[['name','Nama lengkap dan gelar','text',1],['role','Kalimat singkat di bawah nama','text',0,'Misalnya: Pengasuh majelis ta\'lim di Jakarta'],['photo','Foto profil','foto'],['bio','Riwayat singkat','area'],['edu','Pendidikan','area',0,'Satu baris satu butir.'],['field','Bidang kajian','area',0,'Satu baris satu butir.'],['work','Amanah dan kegiatan','area',0,'Satu baris satu butir.'],['wa','Nomor WhatsApp untuk undangan','tel',0,'Terlihat oleh semua pengunjung. Jika diisi, formulir undangan muncul di halaman Profil.'],['youtube','Tautan YouTube','url'],['instagram','Tautan Instagram','url'],['facebook','Tautan Facebook','url']]]};
let gk=null,gid=null;
function openG(k,id,pre){if(busy)return;const [n,f]=FORM[k],o=data[k].find(x=>x.id==id),v=o||pre||(k=='profil'?{name:nama()}:{});gk=k;gid=k=='profil'?'utama':o?id:null;err('ej','');
  $('djh').textContent=(k=='profil'?'Isi ':o?'Ubah ':'Tambah ')+n;
  $('jf').innerHTML=f.map(([key,l,t,w,h])=>{const i='g-'+key,x=esc(v[key]);return `<label>${esc(l)}${w?'':' (opsional)'}${t=='area'?`<textarea id="${i}" rows="3">${x}</textarea>`:Array.isArray(t)?`<select id="${i}">${t.map(([a,b])=>`<option value="${esc(a)}"${a==String(v[key]??'')?' selected':''}>${esc(b)}</option>`).join('')}</select>`:t=='foto'?`<input id="${i}" type="file" accept="image/jpeg,image/png,image/webp">${v[key]?'<small>Foto yang ada dipertahankan jika tidak memilih foto baru.</small>':''}`:`<input id="${i}" type="${t=='majelis'?'text':t}" value="${x}"${t=='majelis'?' list="mjl"':''} maxlength="300">`}${h?`<small>${esc(h)}</small>`:''}</label>`}).join('');$('dj').showModal();$('dj').scrollTop=0}
const kecil=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const k=Math.min(1,1600/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?ok(b):no(new Error('Foto tidak dapat diproses.')),'image/jpeg',.85)};i.onerror=()=>no(new Error('Foto tidak dapat dibaca. Gunakan JPG, PNG, atau WebP.'));i.src=u});
const perlu=f=>assets?f():CL?0:login(f);
document.querySelectorAll('.addv').forEach(b=>b.onclick=()=>perlu(()=>openV()));$('dj').oncancel=e=>{if(busy)e.preventDefault()};
document.querySelectorAll('.tutup').forEach(b=>b.onclick=()=>{if(!busy)b.closest('dialog').close()});$('dv').oncancel=e=>{if(busy)e.preventDefault()};
function choose(L){if(busy)return;L=[...L];if(!L.length)return;const bad=L.filter(f=>f.size>MAX||!/^video\/(mp4|webm)$/.test(f.type));files=L.filter(f=>!bad.includes(f)).sort((a,b)=>a.name.localeCompare(b.name,'id',{numeric:true}));
  err('ev',bad.length?bad.map(f=>f.name+(f.size>MAX?` (${Math.round(f.size/1048576)} MB) melebihi ${MB} MB`:' bukan MP4 atau WebM')).join('; ')+'. Perkecil atau potong videonya, atau unggah ke YouTube lalu tempel tautannya.':'');
  $('fl').innerHTML=files.map(f=>`<li>${esc(f.name)} (${(f.size/1048576).toLocaleString('id-ID',{maximumFractionDigits:1})} MB)</li>`).join('');
  if(files[0]&&!$('title').value)$('title').value=files[0].name.replace(/\.\w+$/,'').replace(/[_-]+/g,' ')}
$('file').onchange=e=>choose(e.target.files);
$('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('on')};$('drop').ondragleave=()=>$('drop').classList.remove('on');$('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('on');choose(e.dataTransfer.files)};
const probe=(f,want)=>new Promise(res=>{const u=URL.createObjectURL(f),el=document.createElement('video');let d=0,done=0;const end=b=>{if(done++)return;clearTimeout(t);el.removeAttribute('src');URL.revokeObjectURL(u);res({dur:d,img:b})},t=setTimeout(()=>end(null),12000);
  el.muted=true;el.playsInline=true;el.preload='auto';el.onerror=()=>end(null);
  el.onloadeddata=()=>{d=isFinite(el.duration)?el.duration:0;if(!want||!el.videoWidth)return end(null);el.onseeked=()=>{try{const c=document.createElement('canvas');c.width=640;c.height=360;const x=c.getContext('2d'),k=Math.min(640/el.videoWidth,360/el.videoHeight),w=el.videoWidth*k,h=el.videoHeight*k;x.fillStyle='#231f5c';x.fillRect(0,0,640,360);x.drawImage(el,(640-w)/2,(360-h)/2,w,h);c.toBlob(end,'image/jpeg',.82)}catch{end(null)}};el.currentTime=Math.min(5,d*.2||.1)};el.src=u});

$('fv').onsubmit=async e=>{e.preventDefault();if(busy)return;const old=vids.find(v=>v.id==editV),link=$('link').value.trim(),title=$('title').value.trim();
  if(editV&&!old)return err('ev','Ceramah ini sudah dihapus. Tutup formulir lalu muat ulang.');
  if(!old&&!files.length&&!link||old&&!pts(old).length&&!files.length&&!link)return err('ev','Pilih video atau isi tautannya dulu.');if(link&&!safe(link))return err('ev','Tautan harus diawali https://');if(!title)return err('ev','Judul ceramah belum diisi.');
  const cf=$('cover').files[0];if(cf&&cf.size>MAX)return err('ev',`Gambar sampul melebihi ${MB} MB.`);
  busy=true;$('okv').disabled=true;err('ev','');$('pv').hidden=false;const fresh=[];
  try{const parts=old?pts(old).map(p=>({...p})):[];let cov=old?.cover||'';const up=async b=>{const a=await assets.upload(b);fresh.push(a.id);return a.id};
    for(let i=0;i<files.length;i++){$('pv').textContent=`Mengunggah video ${i+1} dari ${files.length}… Jangan tutup halaman ini.`;$('bar').value=0;$('bar').hidden=false;const m=await probe(files[i],!i&&!cf);if(m.img)cov=await up(m.img);parts.push({id:await up(files[i]),dur:Math.round(m.dur*10)/10,size:files[i].size})}
    if(cf){$('pv').textContent='Mengunggah sampul…';cov=await up(cf)}
    $('bar').hidden=true;$('pv').textContent='Menyimpan…';const id=editV||crypto.randomUUID();
    await db.doc('ceramah/'+id).set({title,topic:$('topic').value.trim(),date:$('date').value,place:$('place').value.trim(),summary:$('sum').value.trim(),chapters:$('chap').value.trim(),link,parts,cover:cov,made:old?.made||Date.now()});
    if(old?.cover&&old.cover!=cov)assets.delete(old.cover).catch(()=>{});
    $('dv').close();say((old?'Perubahan tersimpan.':'Ceramah tersimpan.')+(CL?'':' Pengunjung melihatnya dalam 1–2 menit.'))
  }catch(x){fresh.forEach(i=>assets.delete(i).catch(()=>{}));err('ev','Belum tersimpan: '+(x?.message||'unggahan gagal. Coba lagi.'))}
  busy=false;$('okv').disabled=false;$('pv').hidden=$('bar').hidden=true};
$('fj').onsubmit=async e=>{e.preventDefault();if(busy)return;const k=gk,f=FORM[k][1],old=data[k].find(x=>x.id==gid),v={made:old?.made||Date.now()};let foto=null;
  for(const [key,l,t,w] of f){const el=$('g-'+key);if(t=='foto'){v[key]=old?.[key]||'';if(el.files[0])foto=[key,el.files[0]];if(w&&!v[key]&&!foto)return err('ej','Pilih fotonya dulu.');continue}v[key]=el.value.trim();if(w&&!v[key])return err('ej',l+' belum diisi.');if(t=='url'&&v[key]&&!safe(v[key]))return err('ej',l+' harus diawali https://');if(t=='tel'&&v[key]&&!wa(v[key]))return err('ej',l+' belum lengkap.')}
  if(gid&&!old&&k!='profil')return err('ej','Data ini sudah dihapus. Tutup formulir lalu muat ulang.');
  busy=true;$('okj').disabled=true;err('ej','');$('pj').hidden=false;let baru=null;
  try{if(foto)v[foto[0]]=baru=(await assets.upload(await kecil(foto[1]))).id;await db.doc(k+'/'+(gid||crypto.randomUUID())).set(v);if(baru&&old?.photo)assets.delete(old.photo).catch(()=>{});$('dj').close();say('Tersimpan.'+(CL?'':' Pengunjung melihatnya dalam 1–2 menit.'))}
  catch(x){if(baru)assets.delete(baru).catch(()=>{});err('ej','Belum tersimpan: '+(x?.message||'coba lagi.'))}
  busy=false;$('okj').disabled=false;$('pj').hidden=true};
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if(D.new)perlu(()=>openG(D.new));
  if(D.e)perlu(()=>D.e=='ceramah'?openV(vids.find(v=>v.id==D.id)):openG(D.e,D.id));
  if(D.mj){const m=data.majelis.find(x=>x.id==D.mj),i=['Ahad','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'].indexOf(m.day),z=new Date();if(i>=0)z.setDate(z.getDate()+(i-z.getDay()+7)%7);openG('jadwal',null,{title:m.topic||'Kajian '+m.name,date:iso(z),time:m.time,repeat:i>=0?'7':'',place:m.name})}
  if(D.cp){const j=jad.find(x=>x.id==D.cp);try{await navigator.clipboard.writeText(["Assalamu'alaikum warahmatullahi wabarakatuh",'','Undangan kajian bersama '+nama(),j.title,dt(next(j),{weekday:'long',day:'numeric',month:'long',year:'numeric'})+(j.time?', pukul '+jam(j.time):''),j.place,j.note].filter((x,i)=>x||i==1).join('\n'));say('Undangan tersalin. Tempelkan di WhatsApp.')}catch{say('Browser menolak penyalinan.')}}
  if(D.del){if(!D.yes){D.yes=1;b.textContent='Yakin hapus?';b.style.color='var(--bad)';setTimeout(()=>{delete D.yes;b.textContent='Hapus';b.style.color=''},4000);return}
    b.disabled=true;try{const v=data[D.del].find(x=>x.id==D.id);await db.doc(D.del+'/'+D.id).delete();for(const i of [...pts(v).map(p=>p.id),v.cover,v.photo].filter(Boolean))assets.delete(i).catch(()=>{});say('Sudah dihapus.')}catch(x){b.disabled=false;say('Gagal menghapus: '+(x?.message||'coba lagi.'))}}});

const F=['link','title','topic','date','place','sum','chap'],hot=window.claude?.hot;let back=null;
hot?.snapshot(()=>({f:Object.fromEntries(F.map(i=>[i,$(i).value])),o:$('dv').open?'dv':$('dj').open?'dj':'',g:$('dj').open?Object.fromEntries([...$('jf').querySelectorAll('[id]:not([type=file])')].map(e=>[e.id,e.value])):null,gk,gid,editV,cur,topic,q:$('q').value}));
const restore=d=>{if(!d)return;cur=d.cur||null;topic=d.topic||'';$('q').value=d.q||'';if(d.o)back=d};
const reopen=()=>{if(!back||!assets||!loaded)return;const d=back;back=null;if(d.o=='dv'){openV(vids.find(v=>v.id==d.editV));F.forEach(i=>$(i).value=d.f[i]||'')}else{openG(d.gk,d.gid);for(const i in d.g)if($(i))$(i).value=d.g[i]}};
const fail=()=>{if(loaded)return;$('load').innerHTML='<h3>Daftar ceramah belum bisa dimuat</h3><p class="dim">Pastikan Anda sudah masuk ke akun Claude dan internet tersambung, lalu muat ulang halaman.</p>'};

// Penyimpanan GitHub: data.json dan berkas video dibuat otomatis di repositori.
let gh=null;data=Object.fromEntries(KEL.map(k=>[k,[]])),queue=Promise.resolve();
const norm=D=>{const id=(x,i)=>String(x.id||[x.date,x.title].join('-')||i);return{ceramah:(D?.ceramah||[]).map((v,i)=>{const {video,...o}=v;return{...o,id:id(v,i),parts:v.parts||(video||[]).map(p=>({id:p}))}}),jadwal:(D?.jadwal||[]).map((j,i)=>({...j,time:j.time||'',id:id(j,i)})),...Object.fromEntries(['majelis','galeri','info','profil'].map(k=>[k,D?.[k]||[]]))}};
const show=()=>{loaded=true;vids=[...data.ceramah].sort((a,b)=>String(b.date||'').localeCompare(a.date||'')||(b.made||0)-(a.made||0));jad=data.jadwal;draw();reopen()};
const ERR={401:'Kunci akses salah atau sudah kedaluwarsa.',403:'Kunci akses belum punya izin Contents: Read and write.',404:'Repositori tidak ditemukan, atau kunci akses tidak mencakup repositori ini.',413:'Berkas terlalu besar untuk GitHub.',422:'GitHub menolak berkas ini. Coba video yang lebih kecil.'};
const call=(m,path,body,prog)=>new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open(m,'https://api.github.com/repos/'+gh.repo+path);x.setRequestHeader('Authorization','Bearer '+gh.tok);x.setRequestHeader('Accept','application/vnd.github+json');
  if(prog)x.upload.onprogress=e=>{if(e.lengthComputable)prog(e.loaded/e.total)};
  x.onload=()=>{let j=null;try{j=JSON.parse(x.responseText)}catch{}if(x.status<300)ok(j);else no(Object.assign(new Error(ERR[x.status]||'GitHub menjawab dengan kode '+x.status+'. Coba lagi.'),{status:x.status}))};
  x.onerror=()=>no(new Error('Koneksi ke GitHub terputus. Periksa internet lalu coba lagi.'));x.send(body?JSON.stringify(body):null)});
const b64=b=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result.split(',')[1]||'');f.onerror=()=>no(new Error('Berkas tidak dapat dibaca.'));f.readAsDataURL(b)});
const file=n=>'/contents/'+n.split('/').map(encodeURIComponent).join('/');
const sekali=f=>{const p=queue.then(async()=>{for(let i=0;;i++)try{return await f()}catch(e){if(e.status!=409||i>2)throw e;await new Promise(r=>setTimeout(r,800*(i+1)))}});queue=p.catch(()=>{});return p};
const pull=async()=>{try{const r=await call('GET',file('data.json')+'?t='+Date.now());return{sha:r.sha,data:norm(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(r.content.replace(/\s/g,'')),c=>c.charCodeAt(0)))))}}catch(e){if(e.status==404)return{data:norm(window.DATA)};if(e instanceof SyntaxError)throw new Error('data.json di repositori rusak.');throw e}};
const change=(msg,f)=>sekali(async()=>{const p=await pull();f(p.data);await call('PUT',file('data.json'),{message:msg,sha:p.sha,content:await b64(new Blob([JSON.stringify(p.data,null,1)]))});data=p.data;show()});
const ghdb={doc:p=>{const [k,id]=p.split('/');return{set:v=>change('Simpan '+k,d=>{const i=d[k].findIndex(x=>x.id==id),n={...v,id};i<0?d[k].push(n):d[k][i]=n}),delete:()=>change('Hapus '+k,d=>{d[k]=d[k].filter(x=>x.id!=id)})}}};
const ext={'video/mp4':'mp4','video/webm':'webm','image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
const ghas={upload:async b=>{const e=ext[b.type];if(!e)throw new Error('Jenis berkas ini tidak didukung.');const n=(/^video/.test(b.type)?'ceramah-':'sampul-')+Date.now()+'-'+Math.random().toString(36).slice(2,6)+'.'+e,content=await b64(b);
    await sekali(()=>call('PUT',file(n),{message:'Unggah '+n,content},/^video/.test(b.type)?p=>$('bar').value=p:null));local[n]=URL.createObjectURL(b);return{id:n}},
  delete:n=>sekali(async()=>{const l=await call('GET','/contents/?t='+Date.now()),f=l.find(x=>x.path==n);if(f)await call('DELETE',file(n),{message:'Hapus '+n,sha:f.sha})})};
const kunci=(m,v)=>{for(const s of ['localStorage','sessionStorage'])try{if(m=='get'){const x=self[s].getItem('kajian-gh:'+location.pathname.replace(/[^/]*$/,''));if(x)return JSON.parse(x)}else self[s].removeItem('kajian-gh:'+location.pathname.replace(/[^/]*$/,''))}catch{}if(m=='set')try{self[v.ingat?'localStorage':'sessionStorage'].setItem('kajian-gh:'+location.pathname.replace(/[^/]*$/,''),JSON.stringify(v))}catch{}return null};
const masuk=on=>{db=on?ghdb:null;assets=on?ghas:null;$('kmasuk').hidden=on;$('kisi').hidden=!on;document.querySelectorAll('.mg').forEach(b=>b.hidden=CL&&!on);$('keluar').hidden=CL;route();if(loaded)draw()};
const guess=()=>{const h=location.hostname.match(/^([\w-]+)\.github\.io$/i);if(!h)return'';const p=location.pathname.split('/')[1];return h[1]+'/'+(p&&!/\.html$/.test(p)?p:h[1]+'.github.io')};
function login(f){lanjut=f;err('eg','');$('grepo').value=gh?.repo||$('grepo').value||guess();$('dg').showModal();$($('grepo').value?'gtok':'grepo').focus()}
$('fg').onsubmit=async e=>{e.preventDefault();const repo=$('grepo').value.trim().replace(/^https:\/\/github\.com\//,'').replace(/(\.git)?\/?$/,''),tok=$('gtok').value.trim();if(!/^[\w.-]+\/[\w.-]+$/.test(repo))return err('eg','Tulis repositori sebagai nama-akun/nama-repositori.');if(!tok)return err('eg','Kunci akses belum diisi.');
  gh={repo,tok,ingat:$('gin').checked};$('okg').disabled=true;err('eg','');
  try{const i=await call('GET','');if(i.permissions&&!i.permissions.push)throw new Error('Akun ini tidak punya izin menulis ke repositori tersebut.');data=(await pull()).data;kunci('hapus');kunci('set',gh);$('gtok').value='';$('dg').close();masuk(true);show();lanjut?.()}catch(x){gh=null;err('eg',x.message)}$('okg').disabled=false};
$('kbtn').onclick=()=>login();
$('keluar').onclick=()=>{kunci('hapus');gh=null;masuk(false);say('Anda sudah keluar.')};
async function start(d){
  restore(d);if(cur)part=pos[cur]?.p||0;route();draw();
  if(CL){document.querySelectorAll('.mg').forEach(b=>b.hidden=true);const fail=()=>{if(!loaded)$('load').innerHTML='<h3>Daftar ceramah belum bisa dimuat</h3><p class="dim">Pastikan Anda sudah masuk ke akun Claude dan internet tersambung, lalu muat ulang halaman.</p>'},t=setTimeout(fail,10000);
    const [a,b]=await Promise.all(['db','assets'].map(n=>window.claude.use(n).catch(()=>null)));if(!a){clearTimeout(t);return fail()}masuk(false);if(b){masuk(true);db=a;assets=b;route()}
    for(const k of KEL)a.collection(k).onSnapshot(s=>{if(k=='ceramah'&&!s.docs.length&&s.metadata?.fromCache)return;data[k]=s.docs.map(x=>({...x.data(),id:x.id}));if(k=='ceramah')clearTimeout(t);if(k=='ceramah'||loaded)show();else if(k!='ceramah'){jad=data.jadwal;sched();extra()}},()=>{if(k=='ceramah'){clearTimeout(t);fail()}});return}
  gh=kunci('get');
  if(gh)try{data=(await pull()).data;masuk(true);return show()}catch(x){if(x.status==401)kunci('hapus');gh=null;say(x.message)}
  if(!window.DATA)return $('load').innerHTML='<h3>Daftar ceramah belum bisa dibaca</h3><p class="dim">Periksa bagian DAFTAR CERAMAH di app.js: mungkin ada koma atau tanda kutip yang kurang.</p>';
  data=norm(window.DATA);if(/^http/.test(location.protocol))try{const r=await fetch('data.json?t='+Date.now());if(r.ok)data=norm(await r.json())}catch{}
  show()}
hot?.ready?hot.ready(start):start(hot?.data);
}
