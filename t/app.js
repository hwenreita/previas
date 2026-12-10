/* Gerador de prévias. Cada página define window.SITE e carrega este arquivo. */
(function(){
var S=window.SITE,d=document;
var T={
 pet:{bg:'#ffcf3f',ink:'#1d1a3a',acc:'#ff5a5f',soft:'#fffdf6',f1:'Baloo 2',f2:'Nunito'},
 petcalm:{bg:'#bfe3d6',ink:'#17324d',acc:'#f08a5d',soft:'#f7fbf9',f1:'Baloo 2',f2:'Nunito'},
 petlux:{bg:'#1f2a44',ink:'#f6efe6',acc:'#e9b872',soft:'#fbf8f3',f1:'Fraunces',f2:'Nunito',dark:1}
};
var t=T[S.theme]||T.pet;
var wa='https://wa.me/'+S.wa+'?text='+encodeURIComponent('Oi, vim pelo site e quero agendar um horário');
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var waIco='<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s1 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3z"/></svg>';
var paw='<svg viewBox="0 0 40 40" width="34" height="34" fill="currentColor"><circle cx="20" cy="24" r="9"/><circle cx="9" cy="14" r="4.5"/><circle cx="16" cy="7.5" r="4.5"/><circle cx="24" cy="7.5" r="4.5"/><circle cx="31" cy="14" r="4.5"/></svg>';
var art={
 bath:'<svg viewBox="0 0 520 400"><ellipse cx="260" cy="392" rx="230" ry="18" fill="rgba(0,0,0,.12)"/><g fill="#fff" opacity=".9"><circle class="bub" cx="90" cy="90" r="22"/><circle class="bub" cx="130" cy="50" r="12"/><circle class="bub" cx="430" cy="70" r="26"/><circle class="bub" cx="470" cy="140" r="12"/></g><ellipse cx="200" cy="150" rx="30" ry="58" fill="#8a5a3b" transform="rotate(25 200 150)"/><ellipse cx="330" cy="150" rx="30" ry="58" fill="#8a5a3b" transform="rotate(-25 330 150)"/><ellipse cx="265" cy="190" rx="92" ry="86" fill="#d9a073"/><ellipse cx="265" cy="232" rx="56" ry="42" fill="#f3d3b4"/><circle cx="232" cy="180" r="11" fill="#1d1a3a"/><circle cx="298" cy="180" r="11" fill="#1d1a3a"/><circle cx="236" cy="176" r="3.5" fill="#fff"/><circle cx="302" cy="176" r="3.5" fill="#fff"/><ellipse cx="265" cy="214" rx="17" ry="12" fill="#1d1a3a"/><path d="M244 238q21 22 42 0" stroke="#1d1a3a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M258 244q7 22 14 0z" fill="#ff5a5f"/><g fill="#fff"><circle cx="225" cy="112" r="26"/><circle cx="262" cy="98" r="32"/><circle cx="302" cy="112" r="25"/></g><g fill="#fff"><circle cx="62" cy="270" r="24"/><circle cx="110" cy="256" r="30"/><circle cx="420" cy="258" r="30"/><circle cx="462" cy="272" r="22"/><circle cx="170" cy="262" r="24"/><circle cx="360" cy="262" r="26"/></g><path d="M40 276h440v34c0 46-36 70-80 70H120c-44 0-80-24-80-70z" fill="ACC"/><path d="M40 276h440v16H40z" fill="#fff" opacity=".25"/><rect x="108" y="372" width="22" height="22" rx="6" fill="#1d1a3a"/><rect x="390" y="372" width="22" height="22" rx="6" fill="#1d1a3a"/><ellipse cx="200" cy="270" rx="22" ry="15" fill="#d9a073"/><ellipse cx="330" cy="270" rx="22" ry="15" fill="#d9a073"/></svg>',
 play:'<svg viewBox="0 0 520 400"><ellipse cx="260" cy="388" rx="240" ry="20" fill="rgba(0,0,0,.12)"/><path d="M0 330q130-40 260 0t260 0v70H0z" fill="#7cc79a"/><circle cx="430" cy="80" r="40" fill="#fff6c9"/><g><ellipse cx="170" cy="290" rx="70" ry="42" fill="#c98a5a"/><circle cx="110" cy="240" r="44" fill="#c98a5a"/><ellipse cx="80" cy="210" rx="16" ry="30" fill="#8a5a3b" transform="rotate(-20 80 210)"/><circle cx="100" cy="236" r="7" fill="#1d1a3a"/><ellipse cx="80" cy="252" rx="10" ry="7" fill="#1d1a3a"/><path d="M236 270q30-30 40-10" stroke="#c98a5a" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="120" y="318" width="16" height="40" rx="8" fill="#c98a5a"/><rect x="200" y="318" width="16" height="40" rx="8" fill="#c98a5a"/></g><g><ellipse cx="360" cy="300" rx="62" ry="38" fill="#f2f2f2"/><circle cx="414" cy="254" r="40" fill="#f2f2f2"/><ellipse cx="438" cy="222" rx="14" ry="28" fill="#3a3a52" transform="rotate(20 438 222)"/><circle cx="424" cy="250" r="7" fill="#1d1a3a"/><ellipse cx="446" cy="266" rx="9" ry="6" fill="#1d1a3a"/><rect x="320" y="326" width="15" height="36" rx="7" fill="#f2f2f2"/><rect x="390" y="326" width="15" height="36" rx="7" fill="#f2f2f2"/></g><circle cx="262" cy="214" r="22" fill="ACC"/><path d="M244 206q18 10 36 0" stroke="#fff" stroke-width="4" fill="none"/></svg>'
};
var css=':root{--bg:'+t.bg+';--ink:'+t.ink+';--acc:'+t.acc+';--soft:'+t.soft+'}'+
'*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--soft);color:#1d1a3a;font:17px/1.6 "'+t.f2+'",system-ui,sans-serif;overflow-x:clip}'+
'h1,h2,h3{font-family:"'+t.f1+'",serif;line-height:1.05;text-wrap:balance;margin:0}a{color:inherit}'+
'.band{padding:clamp(32px,5vw,72px) max(5vw,16px)}.wrap{max-width:1180px;margin:0 auto}'+
'.btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 24px;border-radius:999px;font-weight:800;text-decoration:none;font-size:17px}.wa{background:#25d366;color:#08311a}'+
'.demo{background:#14122a;color:#fff;font-size:13px;text-align:center;padding:8px 16px}.demo b{color:#ffcf3f}'+
'nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px max(5vw,16px);background:var(--bg);color:var(--ink)}'+
'.logo{font-family:"'+t.f1+'";font-weight:800;font-size:26px;display:flex;align-items:center;gap:8px;text-decoration:none}'+
'nav .l{display:flex;gap:22px;font-weight:800}nav .l a{text-decoration:none}@media(max-width:760px){nav .l{display:none}}'+
'.hero{background:var(--bg);color:var(--ink);padding-bottom:0;overflow:hidden}.hg{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(20px,4vw,56px);align-items:end}'+
'.chip{display:inline-flex;gap:8px;align-items:center;background:#fff;color:#1d1a3a;border-radius:999px;padding:6px 14px;font-weight:800;font-size:15px}.chip i{color:#f5a400;font-style:normal}'+
'.hero h1{font-size:clamp(38px,6vw,62px);margin:18px 0 14px}.hero p{font-size:19px;max-width:30em;margin:0 0 26px;opacity:.92}'+
'.cta{display:flex;flex-wrap:wrap;gap:12px;padding-bottom:clamp(32px,5vw,72px)}.gh{border:2px solid currentColor}'+
'.art svg{width:100%;height:auto;display:block}.bub{animation:up 5s ease-in-out infinite}@keyframes up{50%{transform:translateY(-12px)}}'+
'@media(max-width:800px){.hg{grid-template-columns:1fr}.cta{padding-bottom:8px}.art{max-width:460px;margin:0 auto}}'+
'h2{font-size:clamp(32px,4.5vw,46px);margin-bottom:10px}.sub{color:#5b5874;margin:0 0 30px;max-width:36em}'+
'.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}.svc{background:#fff;border:2px solid rgba(0,0,0,.07);border-radius:22px;padding:24px}'+
'.svc .n{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:var(--bg);color:var(--ink);font-weight:800;margin-bottom:14px}.svc h3{font-size:24px;margin-bottom:6px}.svc p{margin:0;color:#5b5874;font-size:16px}'+
'.how{background:#1d1a3a;color:#fff}.how .sub{color:#c9c5e6}.steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.step{border-top:4px solid var(--acc);padding-top:18px}.step b{font-family:"'+t.f1+'";font-size:46px;color:var(--acc);line-height:1}.step h3{font-size:23px;margin:6px 0}.step p{margin:0;color:#c9c5e6}@media(max-width:700px){.steps{grid-template-columns:1fr}}'+
'.where{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px}.box{background:#fff;border:2px solid rgba(0,0,0,.07);border-radius:22px;padding:26px}.box h3{font-size:24px;margin-bottom:12px}'+
'table{width:100%;border-collapse:collapse}td{padding:9px 0;border-bottom:1px solid rgba(0,0,0,.08)}td:last-child{text-align:right;font-weight:800;white-space:nowrap}.ad{font-size:19px;font-weight:800;margin:0 0 6px}.box .btn{margin-top:18px;background:var(--bg);color:var(--ink)}@media(max-width:760px){.where{grid-template-columns:1fr}}'+
'.fin{background:var(--acc);color:#fff;text-align:center}.fin p{margin:0 auto 26px;max-width:30em;font-size:18px}footer{padding:22px;text-align:center;font-size:14px;color:#5b5874}'+
'.fl{position:fixed;right:16px;bottom:16px;width:60px;height:60px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 6px 20px rgba(0,0,0,.25);z-index:9}'+
'@media (prefers-reduced-motion:reduce){*{animation:none!important}}';
var f=d.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family='+t.f1.replace(/ /g,'+')+':wght@600;800&family='+t.f2+':wght@400;700;800&display=swap';d.head.appendChild(f);
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
var h='<div class="demo"><b>Prévia</b> de site feita para '+esc(S.name)+'. Ainda não está no ar.</div>'+
'<nav><a class="logo" href="#topo">'+paw+esc(S.name)+'</a><div class="l"><a href="#servicos">Serviços</a><a href="#como">Como funciona</a><a href="#onde">Onde estamos</a></div></nav>'+
'<header class="band hero" id="topo"><div class="wrap hg"><div>'+
(S.rating?'<span class="chip">'+(S.stars===false?'':'<i>★★★★★</i> ')+esc(S.rating)+'</span>':'')+
'<h1>'+esc(S.h1)+'</h1><p>'+esc(S.lead)+'</p><div class="cta"><a class="btn wa" href="'+wa+'" target="_blank" rel="noopener">'+waIco+esc(S.cta||'Agendar pelo WhatsApp')+'</a><a class="btn gh" href="#servicos">Ver serviços</a></div></div>'+
'<div class="art" aria-hidden="true">'+(art[S.art]||art.bath).replace(/ACC/g,t.acc)+'</div></div></header>'+
'<section class="band" id="servicos"><div class="wrap"><h2>'+esc(S.svcTitle)+'</h2><p class="sub">'+esc(S.svcSub)+'</p><div class="grid">'+
S.svcs.map(function(s,i){return '<div class="svc"><div class="n">'+(i+1)+'</div><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p></div>'}).join('')+'</div></div></section>'+
'<section class="band how" id="como"><div class="wrap"><h2>'+esc(S.howTitle||'Agendar é simples')+'</h2><p class="sub">Sem ligar, sem esperar. Resolve tudo pelo celular.</p><div class="steps">'+
S.steps.map(function(s,i){return '<div class="step"><b>'+(i+1)+'</b><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p></div>'}).join('')+'</div></div></section>'+
'<section class="band" id="onde"><div class="wrap"><h2>Onde estamos</h2><p class="sub">'+esc(S.whereSub)+'</p><div class="where"><div class="box"><h3>Endereço</h3><p class="ad">'+esc(S.addr)+'</p><p style="margin:0;color:#5b5874">'+esc(S.addr2)+'</p><p style="margin:14px 0 0">WhatsApp: <b style="white-space:nowrap">'+esc(S.phone)+'</b></p><a class="btn" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(S.name+' '+S.addr+' Curitiba')+'" target="_blank" rel="noopener">Abrir no mapa</a></div>'+
'<div class="box"><h3>Horários</h3><table>'+S.hours.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>'}).join('')+'</table></div></div></div></section>'+
'<section class="band fin"><h2>'+esc(S.finTitle)+'</h2><p>'+esc(S.finSub)+'</p><a class="btn wa" href="'+wa+'" target="_blank" rel="noopener">'+waIco+esc(S.cta||'Agendar pelo WhatsApp')+'</a></section>'+
'<footer>'+esc(S.name)+' · '+esc(S.tag)+' · Curitiba, PR</footer><a class="fl" href="'+wa+'" target="_blank" rel="noopener" aria-label="WhatsApp">'+waIco+'</a>';
d.body.innerHTML=h;
})();
