/* Talento Conumano: funciones comunes */
var TC=(function(){
 var EMBED=false;try{EMBED=window.self!==window.top||/[?&]embed=1/.test(location.search)}catch(x){EMBED=true}
 if(EMBED){document.documentElement.classList.add('embed');
  var post=function(m){try{window.parent.postMessage(m,location.origin)}catch(x){}};
  var send=function(){var h=document.body.getBoundingClientRect().height,mi=document.querySelector('.modal-in');if(mi)h=Math.max(h,mi.getBoundingClientRect().bottom+window.scrollY+16);post({conumano:'h',h:Math.ceil(h)+24})};
  document.addEventListener('DOMContentLoaded',function(){send();if(window.ResizeObserver)new ResizeObserver(send).observe(document.body);setInterval(send,1500)});
  window.addEventListener('load',send)}
 function toParent(m){if(EMBED)try{window.parent.postMessage(m,location.origin)}catch(x){}}
 var SB='https://aytraxslwigggxfvbqmd.supabase.co',SBK='sb_publishable_Mut8YMOYcLzcTCILXJHIfw_P6Z-O54D';
 var SK=[['curiosidad','CUR','Curiosidad'],['disciplina','DIS','Disciplina'],['comunicacion','COM','Comunicación'],['inteligencia_emocional','IEM','Inteligencia emocional'],['creatividad','CRE','Creatividad'],['liderazgo','LID','Liderazgo']];
 var LV=['En desarrollo','Competente','Destacado'];
 var PAL=[['#5bbcc3','#16808A'],['#30AAB2','#0f5f66'],['#1f8f97','#0b3f44'],['#9fb4b6','#5c6f72']];
 function client(){return window.supabase.createClient(SB,SBK)}
 function esc(t){var d=document.createElement('div');d.textContent=t==null?'':String(t);return d.innerHTML}
 function ini(n){return String(n||'').trim().split(/\s+/).map(function(w){return w[0]||''}).slice(0,2).join('').toUpperCase()}
 function rated(s){var n=s.niveles||{};return SK.filter(function(k){return n[k[0]]!=null}).map(function(k){return n[k[0]]})}
 function overall(s){var r=rated(s);if(!r.length)return -1;var a=r.reduce(function(x,y){return x+y},0)/r.length;return a>=1.5?2:a>=.75?1:0}
 function ovName(o){return o<0?'Nuevo':LV[o]}
 function pal(o){return o<0?PAL[3]:PAL[o]}
 function dots(v){return '<span class="dots">'+[0,1,2].map(function(i){return '<i class="'+(v!=null&&i<=v?'on':'')+'"></i>'}).join('')+'</span>'}
 function top3(s){var n=s.niveles||{};return SK.filter(function(k){return n[k[0]]!=null}).sort(function(a,b){return n[b[0]]-n[a[0]]}).slice(0,3).map(function(k){return k[2]})}
 function badge(s){var o=overall(s),c=pal(o),n=s.niveles||{},temas=rated(s).length;
  var front='<div class="face front"><div class="b-top"><div class="b-ovr"><span>Nivel general</span><b>'+ovName(o)+'</b></div><img class="b-logo" src="isotipo.png" alt=""></div>'+
   '<div class="b-av">'+esc(ini(s.nombre))+'</div><div class="b-name">'+esc(s.nombre)+'</div><div class="b-car">'+esc(s.carrera)+'</div>'+
   '<div class="b-stats">'+SK.map(function(k){return '<div class="st"><b>'+k[1]+'</b>'+dots(n[k[0]])+'</div>'}).join('')+'</div>'+
   '<div class="b-foot"><span>Academia Conumano</span><span class="ins" aria-label="'+temas+' de 6 temas">'+[0,1,2,3,4,5].map(function(i){return '<i class="'+(i<temas?'on':'')+'">✓</i>'}).join('')+'</span></div></div>';
  var back='<div class="face back"><h3>'+esc(s.nombre)+'</h3><div class="note">'+esc(s.carrera)+'</div>'+
   [['Universidad',s.universidad],['Ciudad',s.ciudad],['Promedio',s.promedio!=null?Number(s.promedio).toFixed(1):'—'],['Generación',s.generacion]].map(function(r){return '<div class="bk-row"><span>'+r[0]+'</span><b>'+esc(r[1])+'</b></div>'}).join('')+
   '<div class="bk-lv">'+SK.map(function(k){var v=n[k[0]];return '<span>'+k[2]+'</span><span class="lv '+(v==null?'n':'l'+v)+'">'+(v==null?'Sin calificar':LV[v])+'</span>'}).join('')+'</div>'+
   (s.proyecto?'<div class="bk-proj"><b>Proyecto final.</b> '+esc(s.proyecto)+'</div>':'')+'</div>';
  return '<div class="badge-wrap"><div class="badge" role="button" tabindex="0" aria-label="Gafete de '+esc(s.nombre)+'. Toca para voltear" style="--c1:'+c[0]+';--c2:'+c[1]+'">'+front+back+'</div></div><p class="hint">Toca el gafete para voltearlo</p>'}
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.badge');if(b)b.classList.toggle('flip')});
 document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('badge')){e.preventDefault();e.target.classList.toggle('flip')}});
 function toast(t){var x=document.getElementById('toast');if(!x){x=document.createElement('div');x.id='toast';x.className='toast';x.setAttribute('role','status');document.body.appendChild(x)}x.textContent=t;x.classList.add('on');clearTimeout(x._t);x._t=setTimeout(function(){x.classList.remove('on')},2000)}
 function copy(t,ok){try{navigator.clipboard.writeText(t).then(function(){toast(ok||'Copiado')},function(){prompt('Copia el texto:',t)})}catch(x){prompt('Copia el texto:',t)}}
 function wa(num,txt){var n=String(num||'').replace(/\D/g,'');if(n.length===10)n='52'+n;return 'https://wa.me/'+n+'?text='+encodeURIComponent(txt)}
 return {EMBED:EMBED,toParent:toParent,SK:SK,LV:LV,client:client,esc:esc,ini:ini,badge:badge,overall:overall,ovName:ovName,pal:pal,top3:top3,rated:rated,toast:toast,copy:copy,wa:wa};
})();
