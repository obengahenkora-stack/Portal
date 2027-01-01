/* Happy New Year message: shown to signed-in users once a day, from 1 to 7 January 2027 (Accra time), then it does nothing. */
(function(){
  var FROM='2027-01-01', TO='2027-01-07';
  var today=new Date().toISOString().slice(0,10);
  if(today<FROM||today>TO) return;
  var KEY='nyShown', shown=false;
  try{ if(localStorage.getItem(KEY)===today) return; }catch(e){}
  function signedIn(){
    try{ return Object.keys(localStorage).some(function(k){ return /^sb-.*-auth-token$/.test(k) && localStorage.getItem(k); }); }catch(e){ return false; }
  }
  function show(){
    if(shown) return; shown=true;
    try{ localStorage.setItem(KEY,today); }catch(e){}
    var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    var st=document.createElement('style');
    st.textContent='#nyBox{position:fixed;inset:0;z-index:2147483000;background:rgba(40,8,20,.72);display:flex;align-items:center;justify-content:center;padding:18px;font-family:inherit}'
    +'#nyBox .c{position:relative;max-width:420px;width:100%;background:#fbf6f3;color:#3a1522;border-radius:20px;padding:34px 26px 26px;text-align:center;border-top:6px solid #a8864f;box-shadow:0 20px 60px rgba(0,0,0,.4);overflow:hidden}'
    +'#nyBox .t{font-family:Georgia,"Times New Roman",serif;font-size:2.1rem;line-height:1.1;font-weight:700;color:#6b1d36;margin:0 0 6px}'
    +'#nyBox .y{font-size:.82rem;letter-spacing:.3em;font-weight:700;color:#a8864f;margin-bottom:14px}'
    +'#nyBox p{margin:0 0 10px;font-size:1rem;line-height:1.5}'
    +'#nyBox .n{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:1.15rem;font-weight:700;color:#6b1d36;margin-top:16px}'
    +'#nyBox .s{font-size:.85rem;color:#6a4a56;margin-top:14px}'
    +'#nyBox button{margin-top:18px;border:0;border-radius:999px;background:#6b1d36;color:#fff;font:700 1rem inherit;font-family:inherit;padding:12px 34px;cursor:pointer}'
    +'#nyBox i{position:absolute;top:-12px;width:8px;height:14px;opacity:.85;animation:nyf 4s linear infinite}'
    +'@keyframes nyf{to{transform:translateY(520px) rotate(360deg);opacity:0}}'
    +'@media (prefers-reduced-motion:reduce){#nyBox i{display:none}}';
    document.head.appendChild(st);
    var d=document.createElement('div'); d.id='nyBox'; d.setAttribute('aria-label','Happy New Year');
    var col=['#6b1d36','#a8864f','#d98aa5','#e0c791'], conf='';
    if(!calm) for(var i=0;i<22;i++) conf+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;background:'+col[i%4]+';animation-delay:'+(Math.random()*3).toFixed(2)+'s;animation-duration:'+(3+Math.random()*2).toFixed(2)+'s"></i>';
    d.innerHTML='<div class="c">'+conf+'<div class="y">2027</div><div class="t">Happy New Year!</div>'
      +'<p>Wishing you a year of good health, steady progress and great success in everything you do.</p>'
      +'<p>Thank you for being part of our Department.</p>'
      +'<div class="n">Engr. Nana Kwame Obeng-Ahenkora, Ph.D.</div><div class="s" style="margin-top:4px">Department of Civil and Environmental Engineering, UENR</div><button type="button" id="nyOk">Thank you</button></div>';
    document.body.appendChild(d);
    function close(){ if(d.parentNode) d.parentNode.removeChild(d); }
    d.querySelector('#nyOk').onclick=close;
    d.addEventListener('click',function(e){ if(e.target===d) close(); });
    document.addEventListener('keydown',function k(e){ if(e.key==='Escape'){ close(); document.removeEventListener('keydown',k); } });
    setTimeout(function(){ try{ d.querySelector('#nyOk').focus(); }catch(e){} },50);
  }
  function tick(){ if(shown) return; if(signedIn()&&document.body){ setTimeout(show,1200); shown=false; clearInterval(iv); } }
  var iv=setInterval(tick,1500); tick();
  setTimeout(function(){ clearInterval(iv); },30*60*1000);
})();
