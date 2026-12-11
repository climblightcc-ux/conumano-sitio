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
 function bar(v){return '<span class="gbar">'+[0,1,2].map(function(i){return '<i class="'+(v!=null&&i<=v?'on':'')+'"></i>'}).join('')+'</span>'}
 function badge(s){var o=overall(s),n=s.niveles||{},temas=rated(s).length,
  top='<div class="g-top"><span>Academia Conumano</span><img src="isotipo.png" alt=""></div><div class="g-id"><div class="g-av">'+esc(ini(s.nombre))+'</div><div><b>'+esc(s.nombre)+'</b><span>'+esc(s.carrera)+(s.universidad?' · '+esc(s.universidad):'')+'</span></div></div>';
  var front='<div class="face front">'+top+'<div class="g-lv"><span>Nivel general</span><b>'+ovName(o)+'</b></div><div class="g-sk">'+SK.map(function(k){return '<div><span>'+k[2]+'</span>'+bar(n[k[0]])+'</div>'}).join('')+'</div><div class="g-ft"><span>'+temas+' habilidades blandas verificadas</span><span aria-hidden="true">Voltear ↻</span></div></div>';
  var done=temas>=6;
  var back='<div class="face back">'+top+'<div class="g-lv"><span>Cursos completados</span><b>'+(done?1:0)+'</b></div><div class="g-cur"><div class="'+(done?'done':'now')+'"><i>'+(done?'✓':'1')+'</i><p><b>Joven Líder</b><span>'+(done?'Cuatrimestre · '+esc(s.generacion):'En curso · '+temas+' de 6 temas')+'</span></p></div></div>'+
   '<div class="g-dat">'+[['Ciudad',s.ciudad],['Promedio',s.promedio!=null?Number(s.promedio).toFixed(1):'—']].map(function(r){return '<div><span>'+r[0]+'</span><b>'+esc(r[1])+'</b></div>'}).join('')+'</div>'+
   (s.proyecto?'<p class="g-proj"><b>Proyecto.</b> '+esc(s.proyecto)+'</p>':'')+'<div class="g-ft"><span>Verificado por Conumano</span><span aria-hidden="true">Voltear ↻</span></div></div>';
  return '<div class="badge-wrap"><div class="badge" role="button" tabindex="0" aria-label="Gafete de '+esc(s.nombre)+'. Toca para voltear">'+front+back+'</div></div><p class="hint">Toca el gafete para ver el otro lado</p>'}
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.badge');if(b)b.classList.toggle('flip')});
 document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('badge')){e.preventDefault();e.target.classList.toggle('flip')}});
 function toast(t){var x=document.getElementById('toast');if(!x){x=document.createElement('div');x.id='toast';x.className='toast';x.setAttribute('role','status');document.body.appendChild(x)}x.textContent=t;x.classList.add('on');clearTimeout(x._t);x._t=setTimeout(function(){x.classList.remove('on')},2000)}
 function copy(t,ok){try{navigator.clipboard.writeText(t).then(function(){toast(ok||'Copiado')},function(){prompt('Copia el texto:',t)})}catch(x){prompt('Copia el texto:',t)}}
 function wa(num,txt){var n=String(num||'').replace(/\D/g,'');if(n.length===10)n='52'+n;return 'https://wa.me/'+n+'?text='+encodeURIComponent(txt)}
 return {EMBED:EMBED,toParent:toParent,SK:SK,LV:LV,client:client,esc:esc,ini:ini,badge:badge,overall:overall,ovName:ovName,pal:pal,top3:top3,rated:rated,toast:toast,copy:copy,wa:wa};
})();
