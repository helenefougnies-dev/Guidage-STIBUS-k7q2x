/* Suivi : signalements, statistiques anonymes et verrou administrateur */
(function(){
var URL_="https://script.google.com/macros/s/AKfycbx_bDWjDaCzyPJAMpdzQlGMfMNPEYgRPGZLHoWiGFZSU1otUtwQZ4Cx8XUHluk7pSbT/exec";            /* adresse du service (renseignée à la mise en place) */
var SV=window.SV={app:"appli",ver:"",ctx:function(){return{}}};
function g(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var id=g("sv_id",null);if(!id){id=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);s("sv_id",id)}
SV.url=function(){return URL_};
SV.nom=function(){var o=g("sv_nom",null);return o&&o.p&&o.n?o.p+" "+o.n:""};
SV.ev=function(type,o){o=o||{};var q=g("sv_q",[]);var e={t:Date.now(),app:SV.app,id:id,type:type,ver:SV.ver,nom:SV.nom()};for(var k in o)e[k]=o[k];q.push(e);if(q.length>200)q=q.slice(-200);s("sv_q",q);SV.flush()};
SV.flush=function(){if(!URL_||navigator.onLine===false)return;var q=g("sv_q",[]);if(!q.length)return;var b=q.slice(0,50);s("sv_q",q.slice(b.length));try{fetch(URL_,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(b)}).catch(function(){var r=g("sv_q",[]);s("sv_q",b.concat(r))})}catch(e){}};
window.addEventListener("online",function(){SV.flush()});setInterval(function(){SV.flush()},60000);
SV.ask=function(done){var m=modal('<h2>Bienvenue 👋</h2><div>Pour utiliser l\'appli, indique ton prénom et ton nom. Ils ne te seront demandés qu\'une seule fois et ne sont vus que par l\'administratrice de l\'appli, pour suivre l\'usage et traiter les problèmes signalés.</div><input id="svp" placeholder="Prénom" autocomplete="given-name" autocapitalize="words" style="width:100%;box-sizing:border-box;margin-top:.6em;padding:.6em;font-size:16px"><input id="svn" placeholder="Nom" autocomplete="family-name" autocapitalize="words" style="width:100%;box-sizing:border-box;margin-top:.4em;padding:.6em;font-size:16px"><div class="mut" id="svr" style="margin-top:.3em"></div><button id="svv" style="width:100%;margin-top:.6em">Valider</button>',true);
 m.onclick=null;m.addEventListener("click",function(e){if(e.target===m)e.stopImmediatePropagation()},true);
 m.querySelector("#svv").onclick=function(){var p=m.querySelector("#svp").value.trim(),n=m.querySelector("#svn").value.trim();if(p.length<2||n.length<2){m.querySelector("#svr").textContent="Merci d\'indiquer ton prénom et ton nom.";return}
  p=p.charAt(0).toUpperCase()+p.slice(1);n=n.toUpperCase();s("sv_nom",{p:p,n:n});m.remove();SV.ev("nom");done&&done()}};
SV.open=function(){if(!SV.nom()){if(!document.querySelector(".sv-ask")){SV.ask(function(){SV.open()});var a=document.body.lastChild;if(a&&a.classList)a.classList.add("sv-ask")}return}var d=new Date().toISOString().slice(0,10);if(g("sv_open","")!==d){s("sv_open",d);SV.ev("open")}else SV.flush()};
function esc(x){return String(x==null?"":x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function modal(html,top){var m=document.createElement("div");m.className="modal";m.innerHTML='<div class="sheet">'+html+'</div>';if(top){m.style.alignItems="flex-start";var sh=m.querySelector(".sheet");sh.style.borderRadius="0 0 20px 20px";sh.style.maxHeight="70vh"}m.addEventListener("click",function(e){if(e.target===m)m.remove()});document.body.appendChild(m);return m}
var CATS=["Tracé faux","Arrêt mal placé","Guidage / voix","GPS","Horaire","Autre"];
SV.report=function(pre,ctx){var c=ctx||SV.ctx()||{},cat=pre||"";
 var m=modal('<h2>Signaler un problème</h2><div class="mut">'+(c.line?'Ligne '+esc(c.line)+(c.course?' · course '+esc(c.course):''):'Aucune course en cours')+'</div><div id="svc" style="display:flex;flex-wrap:wrap;gap:.4em;margin:.5em 0">'+CATS.map(function(x){return'<button data-c="'+esc(x)+'">'+esc(x)+'</button>'}).join("")+'</div><textarea id="svm" rows="4" placeholder="Explique le problème (lieu, rue, arrêt…)" style="width:100%"></textarea><div style="display:flex;gap:.5em;margin-top:.5em"><button id="svs" style="flex:1">Envoyer</button><button id="svx" style="flex:1">Annuler</button></div><div class="mut" id="svr"></div>',true);
 function mark(){[].forEach.call(m.querySelectorAll("#svc button"),function(b){b.style.outline=b.dataset.c===cat?"3px solid #f2c230":"none"})}mark();
 m.querySelector("#svc").onclick=function(e){var b=e.target.closest("button");if(b){cat=b.dataset.c;mark()}};
 m.querySelector("#svx").onclick=function(){m.remove()};
 m.querySelector("#svs").onclick=function(){var t=m.querySelector("#svm").value.trim();if(!cat&&!t){m.querySelector("#svr").textContent="Choisis un type ou écris un message.";return}
  SV.ev("problem",{line:c.line,course:c.course,stop:c.stop,cat:cat||"Autre",msg:t});m.querySelector(".sheet").innerHTML='<h2>Merci !</h2><div>Ton signalement est envoyé'+(navigator.onLine===false?' dès que le réseau revient':'')+'.</div><button id="svk" style="width:100%;margin-top:.6em">Fermer</button>';m.querySelector("#svk").onclick=function(){m.remove()}}};
SV.endPrompt=function(c){c=c||SV.ctx()||{};var m=modal('<h2>Course terminée</h2><div>Un problème rencontré pendant cette course ?</div><div style="display:flex;gap:.5em;margin-top:.6em"><button id="sva" style="flex:1">⚠️ Signaler</button><button id="svb" style="flex:1">Non, tout va bien</button></div>');m.querySelector("#svb").onclick=function(){m.remove()};m.querySelector("#sva").onclick=function(){m.remove();SV.report("",c)}};
/* verrou administrateur : le code est vérifié par le service, il n'est jamais enregistré */
SV.admin=function(){return sessionStorage.getItem("sv_adm")==="1"};
SV.unlock=function(done){if(!URL_){alert("Espace administrateur non configuré.");return}var pin=prompt("Code administrateur :");if(!pin)return;
 fetch(URL_+"?action=check&pin="+encodeURIComponent(pin)).then(function(r){return r.json()}).then(function(j){if(j&&j.ok){sessionStorage.setItem("sv_adm","1");done&&done()}else alert("Code incorrect.")}).catch(function(){alert("Impossible de vérifier (réseau).")})};
SV.lock=function(){sessionStorage.removeItem("sv_adm")};

/* ===== Aide : mini-guide au premier lancement + vérification avant de partir ===== */
SV.guide=function(done){var P=[
 ["Bienvenue 👋","Cette appli te guide pour faire ta ligne, même si tu ne connais pas du tout le secteur : la carte et la voix te disent où aller, arrêt après arrêt."],
 ["1. Choisis ta course","Choisis ta ligne, puis ta course (l'horaire de départ). L'appli te montre le chemin depuis l'endroit où tu es jusqu'au premier arrêt, puis le trajet complet."],
 ["2. Écoute la voix","La voix annonce les virages, les ronds-points et les arrêts. Garde le son du téléphone allumé et la localisation activée."],
 ["3. Reste vigilant","⚠️ La bande rouge te le rappelle : vérifie toujours la route sur le terrain. Un tracé faux, un arrêt mal placé, une route impossible ? Va dans les Réglages puis « Signaler un problème »."]];
 var i=0,m=modal("");function draw(){var s=m.querySelector(".sheet");s.innerHTML="<h2>"+P[i][0]+"</h2><div style='font-size:1.05em;line-height:1.4'>"+P[i][1]+"</div><div class='mut' style='margin-top:.6em;text-align:center'>"+(i+1)+" / "+P.length+"</div><div style='display:flex;gap:.5em;margin-top:.6em'><button id='avp' style='flex:1'>Passer</button><button id='avn' style='flex:2'>"+(i<P.length-1?"Suivant ▶":"C'est compris ✔")+"</button></div>";
  s.querySelector("#avp").onclick=function(){m.remove();done&&done()};
  s.querySelector("#avn").onclick=function(){if(i<P.length-1){i++;draw()}else{m.remove();done&&done()}}}
 m.addEventListener("click",function(e){if(e.target===m)e.stopImmediatePropagation()},true);draw()};
SV.test=function(cb){var r={net:navigator.onLine!==false,pos:{s:"?"},carte:{n:-1},voix:{s:"?"}};
 try{if("speechSynthesis" in window){var v=speechSynthesis.getVoices();r.voix.s=v.length?(v.some(function(x){return/^fr/i.test(x.lang)})?"ok":"nofr"):"ok"}else r.voix.s="ko"}catch(e){}
 var p1=(window.caches?caches.open("ofm-carte-v1").then(function(c){return c.keys()}).then(function(k){r.carte.n=k.length}).catch(function(){}):Promise.resolve());
 var p2=new Promise(function(res){var fin=false;function ok(s,a){if(fin)return;fin=true;r.pos={s:s,a:a};res()}
  function go(){if(!navigator.geolocation){ok("ko");return}navigator.geolocation.getCurrentPosition(function(p){ok("ok",Math.round(p.coords.accuracy))},function(e){ok(e.code===1?"refuse":"signal")},{enableHighAccuracy:true,maximumAge:0,timeout:15000})}
  try{if(navigator.permissions&&navigator.permissions.query){navigator.permissions.query({name:"geolocation"}).then(function(q){if(q.state==="denied")ok("refuse");else go()},function(){go()})}else go()}catch(e){go()}
  setTimeout(function(){ok("signal")},17000)});
 Promise.all([p1,p2]).then(function(){cb(r)})};
SV.verif=function(auto){var m=modal("<h2>Vérification avant de partir</h2><div class='mut'>Vérification en cours… (jusqu'à 15 secondes)</div>");
 SV.test(function(r){var L=[],bad=0;
  function row(ic,t,h){L.push("<div style='display:flex;gap:.5em;margin:.45em 0'><div style='font-size:1.3em'>"+ic+"</div><div><b>"+t+"</b>"+(h?"<div class='mut'>"+h+"</div>":"")+"</div></div>")}
  if(r.pos.s==="ok")row("✅","Position trouvée","Précision environ "+r.pos.a+" m.");
  else if(r.pos.s==="refuse"){bad++;row("❌","Position refusée","Ouvre les Réglages du téléphone, puis Applications, puis ton navigateur (Chrome ou Samsung Internet), puis Autorisations, puis Position. Choisis « Autoriser pendant l'utilisation » et active « Utiliser la position exacte ». Vérifie aussi que la localisation est allumée dans le panneau du haut de l'écran, puis ferme et rouvre l'appli.")}
  else if(r.pos.s==="ko"){bad++;row("❌","Position non disponible sur ce téléphone","")}
  else row("⚠️","Position pas encore trouvée","Sors à l'extérieur ou approche-toi d'une fenêtre, et vérifie que la localisation du téléphone est allumée.");
  if(r.net)row("✅","Internet","Connecté.");else row("⚠️","Pas d'Internet","Les itinéraires calculés en ligne ne marcheront pas. Les tracés enregistrés restent disponibles.");
  if(r.carte.n>=30)row("✅","Carte enregistrée sur le téléphone","");else if(r.carte.n>=0){row("⚠️","Carte pas encore enregistrée","Ouvre l'appli en Wi-Fi et laisse-la quelques minutes pour que la carte se charge, afin de rouler sans Internet.")}
  if(r.voix.s==="ok")row("✅","Voix disponible","Vérifie que le son du téléphone est allumé.");else if(r.voix.s==="nofr")row("⚠️","Voix française absente","Installe « Synthèse vocale Google » et la voix française dans les Réglages du téléphone.");else row("⚠️","Voix non disponible","Le guidage sera affiché à l'écran sans annonce.");
  if(auto&&!bad){m.remove();return}
  m.querySelector(".sheet").innerHTML="<h2>Vérification avant de partir</h2>"+L.join("")+"<div style='display:flex;gap:.5em;margin-top:.6em'><button id='avr' style='flex:1'>Revérifier</button><button id='avf' style='flex:1'>Fermer</button></div>";
  m.querySelector("#avf").onclick=function(){m.remove()};m.querySelector("#avr").onclick=function(){m.remove();SV.verif()}});
 return m};
(function(){var o=SV.open,done=false;SV.open=function(){o.apply(this,arguments);if(done)return;setTimeout(function(){if(done||!SV.nom())return;done=true;
  if(!g("sv_guide",0)){s("sv_guide",1);SV.guide(function(){SV.verif()})}
  else{var t=g("sv_vt",0);if(Date.now()-t>6*3600*1000){s("sv_vt",Date.now());SV.verif(true)}}},2500)}})();
/* boutons dans les Réglages */
(function(){var tm=null;function inj(){tm=null;var bs=document.querySelectorAll("button");for(var i=0;i<bs.length;i++){var b=bs[i];if(/Signaler un problème/.test(b.textContent)&&b.parentNode&&!b.parentNode.querySelector("[data-sva]")){
  [["✅ Vérifier avant de partir",function(){SV.verif()}],["ℹ️ Aide : comment ça marche",function(){SV.guide()}]].forEach(function(d){var n=b.cloneNode(false);n.removeAttribute("id");n.removeAttribute("data-x");n.setAttribute("data-sva","1");n.textContent=d[0];n.onclick=function(e){e.stopPropagation();d[1]()};b.parentNode.insertBefore(n,b)})}}}
 new MutationObserver(function(){if(!tm)tm=setTimeout(inj,300)}).observe(document.documentElement,{childList:true,subtree:true})})();
})();
