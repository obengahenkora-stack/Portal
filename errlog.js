/* errlog.js — quietly reports page errors (no names, index numbers or emails) so problems can be found early. */
(function(){
  var URL_='https://mdbhlndjuddymvderuun.supabase.co/functions/v1/errlog', KEY='sb_publishable_K8BmlHVd_u4gIkx70yqxRw_PaZGnWnW';
  var sent=0, seen={}, VER='v227';
  function role(){ try{ var s=false; for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i)||''; if(k.indexOf('sb-mdbhlndjuddymvderuun')===0&&k.indexOf('auth-token')>0) s=true; if(k.indexOf('sb-qqnsbuirelhwfrshafay')===0&&k.indexOf('auth-token')>0) return 'student'; } return s?'staff':'visitor'; }catch(e){ return 'visitor'; } }
  function daily(){ try{ var d=new Date().toISOString().slice(0,10), o=JSON.parse(localStorage.getItem('ceErrDay')||'{}'); if(o.d!==d) o={d:d,n:0}; if(o.n>=20) return false; o.n++; localStorage.setItem('ceErrDay',JSON.stringify(o)); return true; }catch(e){ return true; } }
  function send(kind,msg,src,stack){
    try{
      msg=String(msg||''); if(!msg||/^script error\.?$/i.test(msg)||/ResizeObserver loop/i.test(msg)) return;
      if(/(chrome|moz|safari)-extension:/i.test(String(src)+String(stack))) return;
      var key=kind+msg; if(seen[key]||sent>=3) return; seen[key]=1; if(!daily()) return; sent++;
      var page=(location.pathname.split('/').pop()||'index.html');
      fetch(URL_,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify({action:'report',page:page,kind:kind,msg:msg,src:String(src||'').replace(location.origin,''),stack:String(stack||''),ua:navigator.userAgent,role:role(),ver:VER})}).catch(function(){});
    }catch(e){}
  }
  window.addEventListener('error',function(e){ send('error',e.message,(e.filename||'')+':'+(e.lineno||0),e.error&&e.error.stack); });
  window.addEventListener('unhandledrejection',function(e){ var r=e.reason; send('promise',(r&&r.message)||r,'',r&&r.stack); });
  window._errlogTest=function(){ sent=0; seen={}; send('test','Test error from owner',location.pathname,''); };
})();
