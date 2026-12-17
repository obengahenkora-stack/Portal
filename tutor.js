/* Peer Tutors: student side. Needs dashboard globals: supabaseClient, SUPABASE_URL, SUPABASE_KEY */
(function(){
  var S={data:null,list:null,tab:'find'};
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
  var B='style="padding:8px 14px;border-radius:10px;border:1px solid #6d1f2f;cursor:pointer;font-weight:600;'; 
  function btn(id,label,on){ return '<button type="button" data-tt="'+id+'" '+B+(on?'background:#6d1f2f;color:#fff;':'background:#fff;color:#6d1f2f;')+'">'+label+'</button>'; }
  function small(act,id,label,extra){ return '<button type="button" data-act="'+act+'" data-id="'+esc(id)+'" '+(extra||'')+' '+B+'background:#fff;color:#6d1f2f;padding:6px 10px;font-size:.82rem">'+label+'</button>'; }

  function viewFind(){
    var t=S.list; if(!t) return '<div class="hint">Loading tutors...</div>';
    if(!t.length) return '<div class="empty" style="padding:18px 0;color:var(--muted)">No tutors have open times yet. Check back soon, or apply to become a tutor.</div>';
    return t.map(function(x){
      return '<div style="border:1px solid #e6d9dc;border-radius:12px;padding:12px 14px;margin-top:10px"><b>'+esc(x.name)+'</b> <span style="color:var(--muted);font-size:.85rem">Level '+esc(x.level)+' &middot; '+esc(x.hours)+' h tutored</span>'
        +'<div style="font-weight:600;margin-top:2px">'+esc(x.course)+'</div>'
        +(x.topics?'<div style="color:var(--muted);font-size:.88rem">Helps with: '+esc(x.topics)+'</div>':'')
        +(x.slots.length? '<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">'+x.slots.map(function(s){ return small('book',s.id,esc(when(s.start))+' &middot; '+esc(s.place)); }).join('')+'</div>' : '<div style="color:var(--muted);font-size:.85rem;margin-top:6px">No open times right now.</div>')
        +'</div>';
    }).join('');
  }
  function sessRow(s,role){
    var past=new Date(s.start).getTime()<=Date.now(), h='<div style="border:1px solid #e6d9dc;border-radius:12px;padding:10px 14px;margin-top:8px"><b>'+esc(s.course)+'</b> &middot; '+esc(when(s.start))+', '+esc(s.place)
      +'<div style="color:var(--muted);font-size:.85rem">'+(role==='tutor'?'With '+esc(s.tutee):'Tutor: '+esc(s.tutor))+(s.topic?' &middot; '+esc(s.topic):'')+'</div><div style="margin-top:6px">';
    if(s.status==='cancelled') h+='<span style="color:var(--muted)">Cancelled</span>';
    else if(s.status==='done') h+='<span style="color:#1f8a4c;font-weight:600">Done and confirmed</span>';
    else{
      if(role==='tutor' && past && !s.held) h+=small('held',s.id,'I held this session')+' ';
      if(role==='tutor' && s.held) h+='<span style="color:var(--muted)">Waiting for the student to confirm</span> ';
      if(role==='tutee' && s.held) h+=small('confirm',s.id,'Yes, we met')+' ';
      if(role==='tutee' && !s.held && past) h+='<span style="color:var(--muted)">Waiting for the tutor to mark it held</span> ';
      if(!s.held) h+=small('cancel',s.id,'Cancel');
    }
    return h+'</div></div>';
  }
  function viewMine(){
    var d=S.data; if(!d) return '<div class="hint">Loading...</div>';
    var h='<h3 style="margin:14px 0 4px">Sessions I booked</h3>'+(d.asTutee.length?d.asTutee.map(function(s){return sessRow(s,'tutee');}).join(''):'<div style="color:var(--muted)">None yet. Find a tutor and book a time.</div>');
    if(d.asTutor.length) h+='<h3 style="margin:18px 0 4px">Sessions I tutor</h3>'+d.asTutor.map(function(s){return sessRow(s,'tutor');}).join('');
    return h;
  }
  function viewTutor(){
    var d=S.data; if(!d) return '<div class="hint">Loading...</div>';
    var h='';
    d.apps.forEach(function(a){
      h+='<div style="border:1px solid #e6d9dc;border-radius:12px;padding:12px 14px;margin-top:10px"><b>'+esc(a.course)+'</b> &middot; '+(a.status==='approved'?'<span style="color:#1f8a4c;font-weight:600">Approved</span>':a.status==='pending'?'<span style="color:#b36b00;font-weight:600">Waiting for your lecturer</span>':'<span style="color:#c0392b;font-weight:600">Not approved</span>');
      if(a.status==='approved'){
        h+='<div style="color:var(--muted);font-size:.88rem">'+esc(a.hours)+' of '+esc(d.certHours)+' hours for a certificate</div>';
        if(a.canCert) h+='<div style="margin-top:6px">'+small('cert',a.id,'Get my certificate')+'</div>';
        h+='<div style="margin-top:10px;font-weight:600">Add a '+d.slotMins+'-minute time</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><input type="datetime-local" data-f="start" data-app="'+esc(a.id)+'" style="flex:1;min-width:170px"><input type="text" maxlength="80" placeholder="Where? e.g. Library, 2nd floor" data-f="place" data-app="'+esc(a.id)+'" style="flex:1;min-width:170px">'+small('slot',a.id,'Add time')+'</div>';
        h+=a.slots.map(function(s){ return '<div style="margin-top:6px;font-size:.9rem">'+esc(when(s.start))+', '+esc(s.place)+' &mdash; '+(s.booked?'booked by '+esc(s.booked.tutee):'open '+small('unslot',s.id,'Remove'))+'</div>'; }).join('');
      }
      h+='</div>';
    });
    var cs=courses();
    h+='<h3 style="margin:18px 0 4px">Become a tutor</h3><div style="color:var(--muted);font-size:.9rem">Did well in a course? Help others. Your lecturer approves you first. Five confirmed hours earn a certificate.</div>'
      +'<div style="display:grid;gap:8px;margin-top:8px"><select id="tutCourse">'+cs.map(function(n){return '<option>'+esc(n)+'</option>';}).join('')+'</select><input id="tutTopics" maxlength="160" placeholder="Topics you can help with"><textarea id="tutNote" maxlength="300" rows="2" placeholder="Your grade or a short note for the lecturer"></textarea>'+small('apply','','Apply to tutor','id="tutApply"')+'</div>';
    return h;
  }
  function draw(){
    var c=E('tutBody'); if(!c) return;
    E('tutTabs').innerHTML=btn('find','Find a tutor',S.tab==='find')+' '+btn('mine','My sessions',S.tab==='mine')+' '+btn('tutor','Be a tutor',S.tab==='tutor');
    c.innerHTML=S.tab==='find'?viewFind():S.tab==='mine'?viewMine():viewTutor();
  }
  async function refresh(){
    var a=await call({action:'tutor_my'}); if(a.ok) S.data=a; else say(a.error);
    var b=await call({action:'tutor_list'}); if(b.ok) S.list=b.tutors; draw();
  }
  function cert(c){
    var w=window.open('','_blank'); if(!w){ say('Allow pop-ups to see the certificate.'); return; }
    var d=new Date(c.date).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'});
    w.document.write('<!doctype html><title>Peer Tutor Certificate</title><body style="margin:0;font-family:Georgia,serif;background:#fff"><div style="margin:30px;border:8px double #6d1f2f;padding:50px 30px;text-align:center;color:#3a0f18"><div style="letter-spacing:.15em">UNIVERSITY OF ENERGY AND NATURAL RESOURCES<br>Civil and Environmental Engineering</div><h1 style="font-size:2.4rem;margin:30px 0 6px">Certificate of Peer Tutoring</h1><p>This certifies that</p><h2 style="font-size:2rem;margin:6px 0">'+esc(c.name)+'</h2><p>volunteered as a peer tutor in<br><b>'+esc(c.course)+'</b><br>and completed <b>'+esc(c.hours)+' hours</b> ('+esc(c.sessions)+' confirmed sessions).</p><p style="margin-top:40px">'+esc(d)+'<br><small>Reference '+esc(c.ref)+'</small></p></div><script>setTimeout(function(){print()},400)<\/script>');
    w.document.close();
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
    else if(a==='cert'){ r=await call({action:'tutor_cert',app:id}); if(r.ok){ cert(r.cert); r=null; } }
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
  window.tutorOpen=function(){ try{ localStorage.setItem('tutorSeen','1'); var n=E('tutNotice'); if(n) n.remove(); }catch(e){} S.tab=S.tab||'find'; refresh(); };
})();
