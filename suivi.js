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
SV.ask=function(done){var m=modal('<h2>Bienvenue 👋</h2><div>Pour utiliser l\'appli, indique ton prénom et ton nom. Ils ne te seront demandés qu\'une seule fois et ne sont vus que par l\'administratrice de l\'appli, pour suivre l\'usage et traiter les problèmes signalés.</div><input id="svp" placeholder="Prénom" autocomplete="given-name" autocapitalize="words" style="width:100%;box-sizing:border-box;margin-top:.6em;padding:.6em;font-size:16px"><input id="svn" placeholder="Nom" autocomplete="family-name" autocapitalize="words" style="width:100%;box-sizing:border-box;margin-top:.4em;padding:.6em;font-size:16px"><div class="mut" id="svr" style="margin-top:.3em"></div><button id="svv" style="width:100%;margin-top:.6em">Valider</button>');
 m.onclick=null;m.addEventListener("click",function(e){if(e.target===m)e.stopImmediatePropagation()},true);
 m.querySelector("#svv").onclick=function(){var p=m.querySelector("#svp").value.trim(),n=m.querySelector("#svn").value.trim();if(p.length<2||n.length<2){m.querySelector("#svr").textContent="Merci d\'indiquer ton prénom et ton nom.";return}
  p=p.charAt(0).toUpperCase()+p.slice(1);n=n.toUpperCase();s("sv_nom",{p:p,n:n});m.remove();SV.ev("nom");done&&done()}};
SV.open=function(){if(!SV.nom()){if(!document.querySelector(".sv-ask")){SV.ask(function(){SV.open()});var a=document.body.lastChild;if(a&&a.classList)a.classList.add("sv-ask")}return}var d=new Date().toISOString().slice(0,10);if(g("sv_open","")!==d){s("sv_open",d);SV.ev("open")}else SV.flush()};
function esc(x){return String(x==null?"":x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function modal(html){var m=document.createElement("div");m.className="modal";m.innerHTML='<div class="sheet">'+html+'</div>';m.addEventListener("click",function(e){if(e.target===m)m.remove()});document.body.appendChild(m);return m}
var CATS=["Tracé faux","Arrêt mal placé","Guidage / voix","GPS","Horaire","Autre"];
SV.report=function(pre,ctx){var c=ctx||SV.ctx()||{},cat=pre||"";
 var m=modal('<h2>Signaler un problème</h2><div class="mut">'+(c.line?'Ligne '+esc(c.line)+(c.course?' · course '+esc(c.course):''):'Aucune course en cours')+'</div><div id="svc" style="display:flex;flex-wrap:wrap;gap:.4em;margin:.5em 0">'+CATS.map(function(x){return'<button data-c="'+esc(x)+'">'+esc(x)+'</button>'}).join("")+'</div><textarea id="svm" rows="4" placeholder="Explique le problème (lieu, rue, arrêt…)" style="width:100%"></textarea><div style="display:flex;gap:.5em;margin-top:.5em"><button id="svs" style="flex:1">Envoyer</button><button id="svx" style="flex:1">Annuler</button></div><div class="mut" id="svr"></div>');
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
})();
