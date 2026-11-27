(function(){
var C=window.MD_CONFIG,$=function(s,r){return(r||document).querySelector(s)};
function esc(s){var d=document.createElement("div");d.textContent=s==null?"":String(s);return d.innerHTML}
var mb=$("#mb"),nv=$("#nv");if(mb){var setNav=function(o){nv.classList.toggle("on",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu")};mb.onclick=function(e){e.stopPropagation();setNav(!nv.classList.contains("on"))};document.addEventListener("click",function(e){if(!nv.contains(e.target))setNav(false)});nv.addEventListener("click",function(e){if(e.target.closest("a"))setNav(false)});document.addEventListener("keydown",function(e){if(e.key=="Escape")setNav(false)})}
var y=$("#y");if(y)y.textContent=new Date().getFullYear();
document.querySelectorAll(".wa").forEach(function(a){a.href="https://wa.me/"+String(C.WHATSAPP).replace(/\D/g,"")});
/* cookie consent: essential only by default; optional trackers may load ONLY inside apply() after consent */
var cb=$("#cb");function get(){try{return JSON.parse(localStorage.getItem("md_consent"))}catch(e){return null}}
function apply(c){/* if(c.analytics){load analytics here} if(c.marketing){load pixels here} -- none used currently */}
function save(a,m){var c={v:C.CONSENT_VERSION,t:new Date().toISOString(),essential:true,analytics:a,marketing:m};try{localStorage.setItem("md_consent",JSON.stringify(c))}catch(e){}cb.style.display="none";apply(c)}
var c0=get();if(!c0||c0.v!==C.CONSENT_VERSION)cb.style.display="block";else apply(c0);
function panel(){$("#cp").style.display="block";$("#cu").textContent="Save Preferences"}
$("#aa").onclick=function(){save(true,true)};$("#rj").onclick=function(){save(false,false)};
$("#cu").onclick=function(){if($("#cp").style.display=="block")save($("#ca").checked,$("#cm").checked);else panel()};
document.querySelectorAll(".cs").forEach(function(b){b.onclick=function(){var c=get()||{};$("#ca").checked=!!c.analytics;$("#cm").checked=!!c.marketing;panel();cb.style.display="block";$("#cu").focus()}});
/* enquiry form -> Google Apps Script (emails you + adds a dated row in Google Sheet) */
var f=$("#f");if(f){var t0=Date.now(),busy=false,pend=false;
 var q=new URLSearchParams(location.search).get("service");if(q)f.elements.s.value=q;
 f.onsubmit=function(e){e.preventDefault();if(busy)return;var ok=true,x=f.elements;
  function er(el,t){var s=el.type=="checkbox"?el.closest("label").nextElementSibling:el.closest("label").querySelector(".er");if(s)s.textContent=t;el.setAttribute("aria-invalid",!!t);if(t)ok=false}
  er(x.n,x.n.value.trim().length<2?"Please enter your full name.":"");
  er(x.e,/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x.e.value.trim())?"":"Please enter a valid email address.");
  er(x.s,x.s.value?"":"Please choose a service.");
  er(x.d,x.d.value.trim().length<10?"Please describe your project (at least 10 characters).":"");
  er(x.k,x.k.checked?"":"Consent is required to send your enquiry.");
  var m=$("#msg");m.innerHTML="";
  if(!ok){f.querySelector("[aria-invalid=true]").focus();return}
  if(x.hp.value)return;var left=3000-(Date.now()-t0);if(left>0){if(!pend){pend=true;m.innerHTML='<div class="ok">Sending…</div>';setTimeout(function(){pend=false;f.onsubmit({preventDefault:function(){}})},left+50)}return}
  if(!/^https:\/\/script\.google\.com\//.test(C.FORM_URL)){m.innerHTML='<div class="bad">The form is not connected yet. Please contact us on WhatsApp.</div>';return}
  var last=0;try{last=+localStorage.getItem("md_last")||0}catch(e){}if(Date.now()-last<60000){m.innerHTML='<div class="bad">Please wait a minute before sending another enquiry.</div>';return}
  busy=true;var btn=$("button[type=submit]",f);btn.disabled=true;btn.textContent="Sending…";
  fetch(C.FORM_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({name:x.n.value.trim(),email:x.e.value.trim(),phone:x.p.value.trim(),company:x.c.value.trim(),service:x.s.value,budget:x.b.value,message:x.d.value.trim(),consent:true,marketing:x.m.checked,consentVersion:C.CONSENT_VERSION,hp:x.hp.value})})
  .then(function(r){return r.json()}).then(function(j){if(!j.ok)throw 0;try{localStorage.setItem("md_last",Date.now())}catch(e){}f.reset();m.innerHTML='<div class="ok" tabindex="-1">Thank you! Your enquiry has been received. We will reply to the email you provided.</div>';m.firstChild.focus()})
  .catch(function(){m.innerHTML='<div class="bad">Sorry, something went wrong. Please try again or contact us on WhatsApp.</div>'})
  .finally(function(){btn.disabled=false;btn.textContent="Send Enquiry";setTimeout(function(){busy=false},4000)})}}
/* portfolio */
var pg=$("#projects");if(pg){var a=window.MD_PROJECTS||[];
 pg.innerHTML=a.length?a.map(function(p){var u=/^https?:\/\//.test(p.url||"")?p.url:"";return '<article class="c"><i></i><span class="chip">'+esc(p.category)+'</span>'+(p.concept?'<span class="chip">Concept project</span>':'')+'<h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><p class="meta" style="margin-top:10px">'+esc((p.technologies||[]).join(" · "))+'</p>'+(p.results?'<p style="margin-top:8px"><b>Results:</b> '+esc(p.results)+'</p>':'')+(u?'<p style="margin-top:10px"><a href="'+esc(u)+'" rel="noopener" target="_blank">View project ↗</a></p>':'')+'</article>'}).join(""):'<div class="c"><i></i><h3>Projects coming soon</h3><p>We only list real, verified work. Please check back shortly.</p></div>'}
/* blog list */
var bl=$("#posts");if(bl&&window.MD_POSTS){var all=(window.MD_POSTS||[]).slice().sort(function(a,b){return a.date<b.date?1:-1}),cs=[];all.forEach(function(p){if(cs.indexOf(p.category)<0)cs.push(p.category)});
 $("#bc").innerHTML='<option value="">All categories</option>'+cs.map(function(c){return '<option>'+esc(c)+'</option>'}).join("");
 function draw(){var s=($("#bs").value||"").toLowerCase(),cat=$("#bc").value;var a=all.filter(function(p){return(!cat||p.category==cat)&&(!s||(p.title+" "+p.excerpt).toLowerCase().indexOf(s)>-1)});
 bl.innerHTML=a.length?a.map(function(p){return '<article class="c post"><a href="blog-post.html?slug='+encodeURIComponent(p.slug)+'"><span class="chip">'+esc(p.category)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.excerpt)+'</p><p class="meta" style="margin-top:10px">'+esc(p.author)+' · '+new Date(p.date).toLocaleDateString("en-IN",{dateStyle:"medium"})+'</p></a></article>'}).join(""):'<div class="c"><p>No articles yet. Original content is coming soon.</p></div>'}
 $("#bs").oninput=draw;$("#bc").onchange=draw;draw()}
/* blog post */
var bp=$("#post");if(bp){var slug=new URLSearchParams(location.search).get("slug")||"",L=window.MD_POSTS||[],p=L.filter(function(x){return x.slug==slug})[0];
 if(!p)bp.innerHTML="<h1 style='color:var(--h)'>Article not found</h1><p><a href='blog.html'>Back to blog</a></p>";
 else{document.title=p.title+" | ManifestDigital";var rel=L.filter(function(x){return x.category==p.category&&x.slug!=p.slug}).slice(0,3);
  bp.innerHTML='<span class="chip">'+esc(p.category)+'</span><h1 style="color:var(--h)">'+esc(p.title)+'</h1><p class="meta">By '+esc(p.author)+' · '+new Date(p.date).toLocaleDateString("en-IN",{dateStyle:"long"})+'</p>'+String(p.body).split(/\n\s*\n/).map(function(t){return '<p>'+esc(t)+'</p>'}).join("")+'<p><a href="blog.html">← All articles</a></p>'+(rel.length?'<h2>Related articles</h2><div class="g">'+rel.map(function(x){return '<article class="c post"><a href="blog-post.html?slug='+encodeURIComponent(x.slug)+'"><h3>'+esc(x.title)+'</h3><p>'+esc(x.excerpt)+'</p></a></article>'}).join("")+'</div>':'')}}
})();
