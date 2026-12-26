(() => {
 const key="gj-essential-notice-v3";
 const getChoice=()=>{try{return localStorage.getItem(key)}catch{return null}};
 const saveChoice=()=>{try{localStorage.setItem(key,"seen")}catch{}};
 const banner=document.createElement("aside");
 banner.className="cookie-banner";banner.setAttribute("role","region");banner.setAttribute("aria-label","Informativa cookie");
 banner.hidden=!!getChoice();
 banner.classList.add("cookie-banner-ready");
 banner.innerHTML='<div><h2>Un sito leggero, senza tracciamento opzionale.</h2><p>Questo sito non attiva cookie pubblicitari o analytics. Può usare la memoria locale del browser per ricordare che hai chiuso questo avviso. Leggi la <a href="cookie-policy.html">Cookie Policy</a> e la <a href="privacy-policy.html">Privacy Policy</a>.</p></div><div class="cookie-actions"><button type="button" data-cookie-info>Dettagli</button><button type="button" class="cookie-primary" data-cookie-close>Va bene</button></div>';
 document.body.appendChild(banner);
 const settings=document.createElement("div");settings.className="cookie-settings";settings.hidden=true;settings.setAttribute("role","dialog");settings.setAttribute("aria-modal","true");settings.setAttribute("aria-labelledby","cookie-settings-title");
 settings.innerHTML='<div class="cookie-settings-card"><button type="button" class="settings-close" data-settings-close aria-label="Chiudi">×</button><h2 id="cookie-settings-title">Preferenze cookie</h2><p>Al momento non sono presenti categorie opzionali attive. Il sito non carica strumenti di profilazione o misurazione del pubblico.</p><div class="settings-row"><span>Memoria tecnica dell’avviso</span><strong>Solo funzionale</strong></div><div class="settings-row"><span>Analytics e pubblicità</span><strong>Non utilizzati</strong></div><button type="button" data-settings-close>Chiudi</button></div>';
 document.body.appendChild(settings);
 const close=()=>{saveChoice();banner.classList.remove("cookie-banner-visible");banner.hidden=true;settings.hidden=true};
 if(!banner.hidden){requestAnimationFrame(()=>banner.classList.add("cookie-banner-visible"));}
 banner.querySelector("[data-cookie-close]").addEventListener("click",close);
 banner.querySelector("[data-cookie-info]").addEventListener("click",()=>{location.href="cookie-policy.html"});
 settings.querySelectorAll("[data-settings-close]").forEach(b=>b.addEventListener("click",()=>settings.hidden=true));
 document.querySelectorAll("[data-open-cookie]").forEach(b=>b.addEventListener("click",()=>{banner.hidden=false;settings.hidden=false;requestAnimationFrame(()=>banner.classList.add("cookie-banner-visible"))}));
 const footer=document.querySelector(".site-footer");
 if(footer){
  const links=document.createElement("div");links.className="legal-footer-links";
  links.innerHTML='<a href="privacy-policy.html">Privacy</a><a href="cookie-policy.html">Cookie</a><a href="note-legali.html">Note legali</a><button type="button" data-reopen-cookie>Preferenze cookie</button>';
  footer.appendChild(links);
  const mail=document.createElement("a");mail.href="mailto:gabriel.jones@18f.it";mail.textContent="gabriel.jones@18f.it";mail.className="footer-email";footer.appendChild(mail);
  const credit=document.createElement("span");credit.className="powered";credit.textContent="Powered by 18F Group";footer.appendChild(credit);
  links.querySelector("button").addEventListener("click",()=>{banner.hidden=false;settings.hidden=false});
 }
 document.querySelectorAll("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
})();