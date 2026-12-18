/* Peer Tutors: student side. Needs dashboard globals: supabaseClient, SUPABASE_URL, SUPABASE_KEY */
(function(){
  var S={data:null,list:null,tab:'find',open:[]};
  function E(i){return document.getElementById(i);}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  async function call(p){
    try{
      var s=(await supabaseClient.auth.getSession()).data.session; if(!s) return {ok:false,error:'Please sign in again.'};
      var r=await fetch(SUPABASE_URL+'/functions/v1/tutor',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json',apikey:SUPABASE_KEY,'x-student-token':s.access_token},body:JSON.stringify(p)});
      return await r.json();
    }catch(e){ return {ok:false,error:'No connection. Try again.'}; }
  }
  function when(iso){ var d=new Date(iso); return d.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})+', '+d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'}); }
  function say(t,ok){ var m=E('tutMsg'); if(m) m.innerHTML=t?'<div class="msg '+(ok?'ok':'err')+'">'+esc(t)+'</div>':''; if(t) setTimeout(function(){ if(m&&m.firstChild) m.innerHTML=''; },6000); }
  function courses(){ var src=E('reportCourseSelect'), n=[]; if(src) Array.prototype.forEach.call(src.options,function(o){ if(o.value) n.push(o.value); }); return n; }
  var CSS='#dashTutorCard .tt-seg{display:flex;gap:4px;background:rgba(127,127,127,.14);border-radius:14px;padding:4px;margin:6px 0 4px}'
  +'#dashTutorCard .tt-seg button{flex:1;border:0;border-radius:10px;padding:10px 6px;font:inherit;font-weight:700;font-size:.9rem;background:transparent;color:inherit;cursor:pointer;opacity:.75}'
  +'#dashTutorCard .tt-seg button.on{background:#8c2a3d;color:#fff;opacity:1;box-shadow:0 4px 12px rgba(140,42,61,.35)}'
  +'#dashTutorCard .tt-c{border:1px solid rgba(127,127,127,.28);border-left:4px solid #b23a52;border-radius:14px;padding:14px 16px;margin-top:12px;background:rgba(127,127,127,.07)}'
  +'#dashTutorCard .tt-h{display:flex;align-items:center;gap:12px}'
  +'#dashTutorCard .tt-av{flex:none;width:44px;height:44px;border-radius:50%;background:#8c2a3d;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.05rem}'
  +'#dashTutorCard .tt-n{font-weight:800;font-size:1.02rem;line-height:1.2}'
  +'#dashTutorCard .tt-s{font-size:.84rem;opacity:.72;margin-top:2px}'
  +'#dashTutorCard .tt-co{font-weight:700;margin-top:10px}'
  +'#dashTutorCard .tt-lb{font-size:.8rem;font-weight:700;opacity:.7;margin:12px 0 6px}'
  +'#dashTutorCard .tt-ch{display:flex;flex-wrap:wrap;gap:8px}'
  +'#dashTutorCard .tt-b{border:1.5px solid #c24861;background:transparent;color:inherit;border-radius:999px;padding:9px 14px;font:inherit;font-weight:600;font-size:.86rem;cursor:pointer;text-align:left;line-height:1.25}'
  +'#dashTutorCard .tt-b small{display:block;font-weight:500;opacity:.7;font-size:.76rem}'
  +'#dashTutorCard .tt-b:active,#dashTutorCard .tt-b:hover{background:#8c2a3d;border-color:#8c2a3d;color:#fff}'
  +'#dashTutorCard .tt-b.p{background:#8c2a3d;border-color:#8c2a3d;color:#fff}'
  +'#dashTutorCard .tt-b:disabled{opacity:.5}'
  +'#dashTutorCard .tt-p{height:8px;border-radius:99px;background:rgba(127,127,127,.25);overflow:hidden;margin-top:6px}#dashTutorCard .tt-p i{display:block;height:100%;background:linear-gradient(90deg,#b23a52,#e0a14a)}'
  +'#dashTutorCard .tt-tag{display:inline-block;border-radius:999px;padding:2px 10px;font-size:.74rem;font-weight:800}'
  +'#dashTutorCard .tt-ok{background:rgba(31,138,76,.2);color:#3fbf78}#dashTutorCard .tt-wait{background:rgba(224,161,74,.22);color:#e0a14a}#dashTutorCard .tt-no{background:rgba(192,57,43,.2);color:#ff7b6b}'
  +'#dashTutorCard .tt-f{display:grid;gap:8px;margin-top:8px}#dashTutorCard .tt-f input,#dashTutorCard .tt-f select,#dashTutorCard .tt-f textarea{width:100%;box-sizing:border-box}'
  +'#dashTutorCard .tt-e{text-align:center;padding:26px 10px;opacity:.75}#dashTutorCard .tt-e b{display:block;font-size:1.05rem;margin-bottom:4px}'
  +'html body #dashTutorCard .tt-seg{background:rgba(127,127,127,.18) !important;border-radius:16px !important;padding:4px !important;gap:4px !important}'
  +'html body #dashTutorCard .tt-seg button{background:transparent !important;color:inherit !important;border:0 !important;border-radius:12px !important;min-height:0 !important;height:auto !important;width:auto !important;flex:1 1 0 !important;padding:11px 4px !important;font-size:.86rem !important;font-weight:700 !important;text-transform:none !important;letter-spacing:0 !important;box-shadow:none !important;white-space:nowrap !important;opacity:.8}'
  +'html body #dashTutorCard .tt-seg button.on{background:#8c2a3d !important;color:#fff !important;opacity:1;box-shadow:0 4px 12px rgba(140,42,61,.35) !important}'
  +'html body #dashTutorCard .tt-b{background:transparent !important;color:inherit !important;border:1.5px solid #c24861 !important;border-radius:999px !important;min-height:0 !important;height:auto !important;width:auto !important;padding:9px 14px !important;font-size:.86rem !important;font-weight:600 !important;text-transform:none !important;letter-spacing:0 !important;box-shadow:none !important}'
  +'html body #dashTutorCard .tt-b.p,html body #dashTutorCard .tt-b:active{background:#8c2a3d !important;border-color:#8c2a3d !important;color:#fff !important}'
  +'html body #dashTutorCard .tt-c{border-radius:14px !important}'
  +'#dashTutorCard .tt-note{margin-top:10px;padding:10px 12px;border-radius:10px;border-left:4px solid #e0a14a;background:rgba(224,161,74,.16);font-size:.9rem;line-height:1.4}'
  +'#dashTutorCard h3{margin:20px 0 0;font-size:1.05rem}';
  (function(){ var s=document.createElement('style'); s.textContent=CSS; document.head.appendChild(s); })();
  function ini(n){ var p=String(n||'?').trim().split(/\s+/); return ((p[0]||'?')[0]+((p.length>1&&p[p.length-1][0])||'')).toUpperCase(); }
  function tag(st){ return st==='approved'?'<span class="tt-tag tt-ok">Approved</span>':st==='pending'?'<span class="tt-tag tt-wait">Waiting for your lecturer</span>':'<span class="tt-tag tt-no">Not approved</span>'; }
  function btn(id,label,on){ return '<button type="button" data-tt="'+id+'" class="'+(on?'on':'')+'">'+label+'</button>'; }
  function small(act,id,label,extra,cls){ return '<button type="button" data-act="'+act+'" data-id="'+esc(id)+'" '+(extra||'')+' class="tt-b '+(cls||'')+'">'+label+'</button>'; }
  var B='';

  function viewFind(){
    var t=S.list; if(!t) return '<div class="tt-e">Loading tutors...</div>';
    if(!t.length) return '<div class="tt-e"><b>No tutors yet</b>Tutors appear here once they add open times. Know a course well? Open Be a tutor.</div>';
    return t.map(function(x){
      return '<div class="tt-c"><div class="tt-h"><div class="tt-av">'+esc(ini(x.name))+'</div><div><div class="tt-n">'+esc(x.name)+'</div><div class="tt-s">Level '+esc(x.level)+' &middot; '+esc(x.hours)+' h tutored</div></div></div>'
        +'<div class="tt-co">'+esc(x.course)+'</div>'+(x.topics?'<div class="tt-s">Helps with: '+esc(x.topics)+'</div>':'')
        +'<div class="tt-lb">'+(x.slots.length?'Pick a time':'No open times right now')+'</div>'
        +(x.slots.length?'<div class="tt-ch">'+x.slots.map(function(s){ return small('book',s.id,esc(when(s.start))+'<small>'+esc(s.place)+'</small>'); }).join('')+'</div>':'')
        +'</div>';
    }).join('');
  }
  function sessRow(s,role){
    var past=new Date(s.start).getTime()<=Date.now(), h='<div class="tt-c"><div class="tt-n">'+esc(s.course)+'</div><div class="tt-s">'+esc(when(s.start))+' &middot; '+esc(s.place)+'</div><div class="tt-s">'+(role==='tutor'?'With '+esc(s.tutee):'Tutor: '+esc(s.tutor))+(s.topic?' &middot; '+esc(s.topic):'')+'</div><div class="tt-ch" style="margin-top:10px">';
    if(s.status==='cancelled') h+='<span class="tt-tag tt-no">Cancelled</span>';
    else if(s.status==='done') h+='<span class="tt-tag tt-ok">Done and confirmed</span>';
    else{
      if(role==='tutor' && past && !s.held) h+=small('held',s.id,'I held this session','','p');
      if(role==='tutor' && s.held) h+='<span class="tt-tag tt-wait">Waiting for the student to confirm</span>';
      if(role==='tutee' && s.held) h+=small('confirm',s.id,'Yes, we met','','p');
      if(role==='tutee' && !s.held && past) h+='<span class="tt-tag tt-wait">Waiting for the tutor</span>';
      if(!s.held) h+=small('cancel',s.id,'Cancel');
    }
    return h+'</div></div>';
  }
  function viewMine(){
    var d=S.data; if(!d) return '<div class="tt-e">Loading...</div>';
    var h='<h3>Sessions I booked</h3>'+(d.asTutee.length?d.asTutee.map(function(s){return sessRow(s,'tutee');}).join(''):'<div class="tt-e"><b>Nothing booked</b>Find a tutor and pick a time.</div>');
    if(d.asTutor.length) h+='<h3>Sessions I tutor</h3>'+d.asTutor.map(function(s){return sessRow(s,'tutor');}).join('');
    return h;
  }
  function viewTutor(){
    var d=S.data; if(!d) return '<div class="tt-e">Loading...</div>';
    var h='';
    d.apps.forEach(function(a){
      h+='<div class="tt-c"><div class="tt-n">'+esc(a.course)+'</div><div style="margin-top:6px">'+tag(a.status)+'</div>';
      if(a.reply) h+='<div class="tt-note"><b>Note from your lecturer</b><br>'+esc(a.reply)+'</div>';
      if(a.status==='declined') h+='<div class="tt-s" style="margin-top:8px">You can apply again for a different course below.</div>';
      if(a.status==='approved'){
        var pc=Math.min(100,Math.round(a.hours/d.certHours*100));
        h+='<div class="tt-lb">'+esc(a.hours)+' of '+esc(d.certHours)+' hours for your certificate</div><div class="tt-p"><i style="width:'+pc+'%"></i></div>';
        if(a.canCert) h+='<div style="margin-top:10px">'+small('cert',a.id,'Get my certificate','','p')+'</div>';
        h+='<div class="tt-lb">Add a '+d.slotMins+'-minute time</div><div class="tt-f"><input type="datetime-local" data-f="start" data-app="'+esc(a.id)+'"><input type="text" maxlength="80" placeholder="Where? e.g. Library, 2nd floor" data-f="place" data-app="'+esc(a.id)+'">'+small('slot',a.id,'Add time','','p')+'</div>';
        if(a.slots.length) h+='<div class="tt-lb">Your times</div>'+a.slots.map(function(s){ return '<div class="tt-s" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;opacity:1"><span>'+esc(when(s.start))+', '+esc(s.place)+'<br><span style="opacity:.7">'+(s.booked?'Booked by '+esc(s.booked.tutee):'Open')+'</span></span>'+(s.booked?'':small('unslot',s.id,'Remove'))+'</div>'; }).join('');
      }
      h+='</div>';
    });
    var cs=(S.open&&S.open.length)?S.open:courses();
    h+='<h3>'+(d.apps.length?'Tutor another course':'Become a tutor')+'</h3><div class="tt-s">Did well in a course? Help others. Your lecturer approves you first. Five confirmed hours earn a certificate.</div>'
      +'<div class="tt-f"><select id="tutCourse">'+cs.map(function(n){return '<option>'+esc(n)+'</option>';}).join('')+'</select><input id="tutTopics" maxlength="160" placeholder="Topics you can help with"><textarea id="tutNote" maxlength="300" rows="2" placeholder="Your grade or a short note for the lecturer"></textarea>'+small('apply','','Apply to tutor','id="tutApply"','p')+'</div>';
    return h;
  }
  function draw(){
    var c=E('tutBody'); if(!c) return;
    E('tutTabs').className='tt-seg'; E('tutTabs').innerHTML=btn('find','Find a tutor',S.tab==='find')+btn('mine','My sessions',S.tab==='mine')+btn('tutor','Be a tutor',S.tab==='tutor');
    c.innerHTML=S.tab==='find'?viewFind():S.tab==='mine'?viewMine():viewTutor();
  }
  async function refresh(){
    var a=await call({action:'tutor_my'}); if(a.ok) S.data=a; else say(a.error);
    var b=await call({action:'tutor_list'}); if(b.ok) S.list=b.tutors;
    var oc=await call({action:'tutor_courses'}); if(oc&&oc.ok) S.open=oc.courses||[];
    draw();
  }
  function certHtml(c,auto){
    var d=new Date(c.date).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
    var css='@page{size:A4 landscape;margin:0}*{box-sizing:border-box;margin:0}html,body{width:297mm;height:210mm}body{background:#fff;font-family:Georgia,"Times New Roman",serif;color:#3a0f18;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
    +'.p{position:relative;width:297mm;height:210mm;padding:9mm;background:#fbf6ee}'
    +'.o{position:absolute;inset:7mm;border:2.2mm solid #6d1f2f}.o2{position:absolute;inset:12mm;border:.5mm solid #c9a24a}'
    +'.in{position:absolute;inset:16mm 24mm 26mm;display:flex;flex-direction:column;align-items:center;text-align:center}'
    +'.top{font:600 3.3mm Arial,sans-serif;letter-spacing:.12em;color:#6d1f2f;margin-top:2mm}'
    +'.rule{width:70mm;height:.6mm;background:#c9a24a;margin:4mm 0}'
    +'h1{font-size:15mm;line-height:1;font-weight:700;color:#6d1f2f;margin-top:2mm}'
    +'.sm{font-style:italic;font-size:5mm;margin-top:7mm;color:#6b4a52}'
    +'.nm{font-size:17mm;line-height:1.1;font-weight:700;margin-top:3mm;padding:0 10mm 2mm;border-bottom:.5mm solid #c9a24a}'
    +'.tx{font-size:5.2mm;line-height:1.55;margin-top:7mm;max-width:200mm}.tx b{color:#6d1f2f}'
    +'.sg{margin-top:auto;width:100%;display:flex;justify-content:space-between;align-items:flex-end;padding:0 6mm 3mm}'
    +'.sg div{width:80mm;font-size:3.6mm;line-height:1.35}.sg .l{border-top:.4mm solid #3a0f18;padding-top:2mm;position:relative}.sg .l img{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);max-height:18mm;max-width:60mm;margin-bottom:-1mm}'
    +'.sg .m{width:34mm;height:34mm;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f2d27a,#c9a24a 60%,#9c7a2c);border:1.2mm double #6d1f2f;display:flex;align-items:center;justify-content:center;text-align:center;font:700 3.4mm Arial,sans-serif;color:#4a0f1c;letter-spacing:.06em;line-height:1.3}'
    +'.rf{position:absolute;bottom:15mm;left:0;right:0;text-align:center;font:3mm Arial,sans-serif;color:#8a6a70;letter-spacing:.08em}';
    return '<!doctype html><meta charset="utf-8"><title>Peer Tutor Certificate</title><style>'+css+'</style><div class="p"><div class="o"></div><div class="o2"></div><div class="in">'
    +'<div class="top">Engr. Nana Kwame Obeng-Ahenkora, Ph.D.</div><div class="rule"></div>'
    +'<h1>Certificate of Peer Tutoring</h1><div class="sm">is proudly awarded to</div><div class="nm">'+esc(c.name)+'</div>'
    +'<div class="tx">for generously giving their time as a volunteer peer tutor in <b>'+esc(c.course)+'</b>, completing <b>'+esc(c.hours)+' hours</b> of tutoring across <b>'+esc(c.sessions)+' confirmed sessions</b>, and helping fellow students learn and succeed.</div>'
    +'<div class="sg"><div class="l">'+(c.sig&&/^data:image\/(png|jpeg);base64,/.test(c.sig)?'<img src="'+c.sig+'" alt="">':'')+'<b>Engr. Nana Kwame Obeng-Ahenkora, Ph.D.</b><br>Course Lecturer</div><div class="m">PEER<br>TUTOR<br>AWARD</div><div class="l"><b>'+esc(d)+'</b><br>Date awarded</div></div>'
    +'</div><div class="rf">Certificate reference '+esc(c.ref)+'</div></div>'+(auto?'<script>setTimeout(function(){print()},500)<\/script>':'');
  }
  async function getCert(appId){
    var w=null; try{ w=window.open('','_blank'); if(w) w.document.write('<p style="font-family:Arial;padding:20px">Preparing your certificate...</p>'); }catch(e){}
    var r=await call({action:'tutor_cert',app:appId});
    if(!r||!r.ok||!r.pdf){ try{ if(w) w.close(); }catch(e){} say((r&&r.error)||'Could not open the certificate.'); return false; }
    var bin=atob(r.pdf), u8=new Uint8Array(bin.length); for(var i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
    var url=URL.createObjectURL(new Blob([u8],{type:'application/pdf'}));
    if(w) w.location.href=url; else location.href=url;
    return true;
  }
  window.tutorCertHtml=certHtml;
  function cert(c){
    var w=window.open('','_blank'); if(!w){ say('Allow pop-ups to see the certificate.'); return; }
    w.document.write(certHtml(c,true)); w.document.close();
  }
  document.addEventListener('click',async function(e){
    var t=e.target.closest&&e.target.closest('#dashTutorCard [data-tt],#dashTutorCard [data-act]'); if(!t) return;
    if(t.dataset.tt){ S.tab=t.dataset.tt; draw(); return; }
    var a=t.dataset.act, id=t.dataset.id, r;
    t.disabled=true;
    if(a==='book'){ var tp=prompt('What do you need help with? (optional)',''); if(tp===null){ t.disabled=false; return; } r=await call({action:'tutor_book',slot:id,topic:tp}); if(r.ok){ say('Booked. Meet at the time and place shown.',true); S.tab='mine'; } }
    else if(a==='cancel'){ if(!confirm('Cancel this session?')){ t.disabled=false; return; } r=await call({action:'tutor_cancel',id:id}); }
    else if(a==='held') r=await call({action:'tutor_held',id:id});
    else if(a==='confirm') r=await call({action:'tutor_confirm',id:id});
    else if(a==='unslot') r=await call({action:'tutor_slot_remove',id:id});
    else if(a==='slot'){ var st=document.querySelector('#dashTutorCard [data-f=start][data-app="'+id+'"]'), pl=document.querySelector('#dashTutorCard [data-f=place][data-app="'+id+'"]'); r=await call({action:'tutor_slot_add',app:id,start:st&&st.value?new Date(st.value).toISOString():'',place:pl&&pl.value}); }
    else if(a==='apply'){ r=await call({action:'tutor_apply',course:E('tutCourse').value,topics:E('tutTopics').value,note:E('tutNote').value}); if(r.ok) say('Sent to your lecturer.',true); }
    else if(a==='cert'){ await getCert(id); r=null; }
    if(r&&!r.ok) say(r.error);
    await refresh();
  });
  /* preview switch: hidden from students until the owner turns it on with ?tutor=1 (and off with ?tutor=0) */
  try{ var q=new URLSearchParams(location.search).get('tutor'); if(q==='1') localStorage.setItem('tutorOn','1'); if(q==='0') localStorage.removeItem('tutorOn'); }catch(e){}
  function showTile(){ try{ if(localStorage.getItem('tutorOn')==='1'){ var b=E('tutTile'); if(b) b.style.display=''; } }catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',showTile); else showTile();
  /* one-time "new" notice on the overview, and a NEW tag on the tile */
  function notice(){
    try{
      var seen=localStorage.getItem('tutorSeen')==='1';
      var tile=E('tutTile'); if(tile && !seen && !tile.querySelector('.tutnew')){ var b=tile.querySelector('b'); if(b) b.insertAdjacentHTML('beforeend',' <span class="tutnew" style="background:#f6c453;color:#3a0f18;border-radius:999px;font-size:.66rem;font-weight:800;padding:1px 7px;margin-left:4px">NEW</span>'); }
      var ov=E('dashOverviewCard'); if(!ov||seen) return; var ex=E('tutNotice'); if(ex){ if(ov.firstChild!==ex) ov.insertBefore(ex,ov.firstChild); return; }
      var d=document.createElement('div'); d.id='tutNotice'; if(!E('tutNoticeCss')){ var cs=document.createElement('style'); cs.id='tutNoticeCss'; cs.textContent='#tutNotice,#tutNotice *{color:#3a0f18 !important}#tutNotice{background:#fbf1f3 !important}#tutNotice #tutNoticeGo{background:#6d1f2f !important;color:#fff !important}'; document.head.appendChild(cs); } d.style.cssText='margin-top:16px;border:1px solid #6d1f2f;background:#fbf1f3;color:#3a0f18;border-radius:14px;padding:12px 14px;display:flex;gap:10px;align-items:flex-start';
      d.innerHTML='<div style="flex:1"><b style="color:#3a0f18">New: Peer Tutors</b><div style="font-size:.9rem;margin-top:2px;color:#3a0f18">Need help in a course? Book 30 minutes with a student who did well in it. Did well yourself? Apply to tutor and earn a certificate.</div><button type="button" id="tutNoticeGo" '+B+'background:#6d1f2f;color:#fff;margin-top:8px">Open Peer Tutors</button></div><button type="button" id="tutNoticeX" aria-label="Close" style="border:0;background:none;font-size:1.3rem;cursor:pointer;color:#6d1f2f">&times;</button>';
      d.style.margin='0 0 14px'; ov.insertBefore(d,ov.firstChild);
      function done(){ try{ localStorage.setItem('tutorSeen','1'); }catch(e){} d.remove(); }
      E('tutNoticeX').onclick=done; E('tutNoticeGo').onclick=function(){ done(); if(window.dashTab) dashTab('dashTutorCard'); };
    }catch(e){}
  }
  function start(){ notice(); setTimeout(notice,800); setTimeout(notice,2000); setTimeout(notice,5000); setInterval(notice,4000); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();

  /* "Your certificate is ready" banner on the home screen once a tutor reaches the hours */
  async function certBanner(){
    try{
      if(E('tutCertBanner')) return;
      var ov=E('dashOverviewCard'); if(!ov) return;
      var r=await call({action:'tutor_my'}); if(!r||!r.ok) return;
      var a=(r.apps||[]).filter(function(x){ return x.canCert; })[0]; if(!a) return;
      var k='tutorCertSeen_'+a.id; if(localStorage.getItem(k)==='1') return;
      var d=document.createElement('div'); d.id='tutCertBanner'; d.className='tt-banner';
      d.innerHTML='<div style="flex:1"><b>Your Peer Tutor certificate is ready</b><div style="font-size:.9rem;margin-top:2px">You completed '+esc(a.hours)+' hours in '+esc(a.course)+'. We also sent it to your email.</div><button type="button" id="tutCertGo" class="tt-b p" style="margin-top:8px">Get my certificate</button></div><button type="button" id="tutCertX" aria-label="Close" style="border:0;background:none;font-size:1.3rem;cursor:pointer">&times;</button>';
      ov.insertBefore(d,ov.firstChild);
      var done=function(){ try{ localStorage.setItem(k,'1'); }catch(e){} d.remove(); };
      E('tutCertX').onclick=done;
      E('tutCertGo').onclick=async function(){ if(await getCert(a.id)) done(); };
    }catch(e){}
  }
  (function(){ var s=document.createElement('style'); s.textContent='#tutCertBanner{display:flex;gap:10px;align-items:flex-start;margin:0 0 14px;padding:12px 14px;border-radius:14px;border:1px solid #e0a14a !important;background:#fff4dc !important}#tutCertBanner,#tutCertBanner *{color:#3a0f18 !important}#tutCertBanner .tt-b.p{background:#8c2a3d !important;color:#fff !important;border-radius:999px !important;padding:9px 16px !important;border:0 !important;font-weight:700 !important}'; document.head.appendChild(s); })();
  function startCert(){ setTimeout(certBanner,1800); setTimeout(certBanner,6000); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',startCert); else startCert();
  window.tutorOpen=function(){ try{ localStorage.setItem('tutorSeen','1'); var n=E('tutNotice'); if(n) n.remove(); }catch(e){} S.tab=S.tab||'find'; refresh(); };
})();
