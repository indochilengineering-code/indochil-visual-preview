/* ===== EASY CONFIG: verify, edit, re-upload ===== */
var CFG={phone:"+918668434674",whatsapp:"918668434674",email:"service@indochil.in",ga:location.hostname==="indochil.in"?"G-19SEZ77VF6":""}; /* = +91 86684 34674. ga = your EXISTING GA4 Measurement ID. */
/* ===== BUSINESS LINKS: all belong to INDOCHIL ENGINEERING. Edit links here only. ===== */
var LINKS={
instagram:"https://www.instagram.com/indochilengineering/",
facebook:"https://www.facebook.com/profile.php?id=100628798778220",
youtube:"https://www.youtube.com/channel/UCnQAJ0L1ZsU1GQHGLENzHPw",
linkedin:"https://www.linkedin.com/company/indochil-engineering/",
maps:"https://maps.google.com/maps?cid=13703929296774073763", /* button label: View our Google Business Profile */
review:"https://search.google.com/local/writereview?placeid=ChIJzXGpypXHwjsRo41JwRYjLr4"};
/* Service-area business: no map-route link or button on purpose. */
/* ===== CUSTOMER REVIEWS: same format as the future reviews.json. Add a new {...} block; the newest date shows first. ===== */
var REVIEWS=[
  {
    "name": "Md rehan",
    "date": "2026-12-10",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Amit Mula",
    "date": "2026-12-07",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Kadir Hussann",
    "date": "2026-12-07",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Shyam Kumar Jha",
    "date": "2026-12-05",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Mr Krish",
    "date": "2026-12-03",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Mana Mandal",
    "date": "2026-11-30",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Sahil Shaikh",
    "date": "2026-11-30",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Istiyaque Alam",
    "date": "2026-11-29",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Devidas Solunke",
    "date": "2026-11-25",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Tabassum Shaikh",
    "date": "2026-11-19",
    "rating": 5,
    "source": "Google review"
  },
  {
    "name": "Debasis Behera",
    "date": "2026-11-16",
    "rating": 5,
    "source": "Google review",
    "text": "I had a great experience with INDOCHIL ENGINEERING for my Samsung Split AC removal and reinstallation service.\n\nThe technician handled the AC dismantling and installation work professionally and carefully. I am happy with the overall service experience.\n\nI would recommend INDOCHIL ENGINEERING to anyone looking for Split AC removal, reinstallation, or AC installation services in Pune and Pimpri-Chinchwad (PCMC).\n\nThank you, INDOCHIL ENGINEERING!"
  },
  {
    "name": "Ashraf Imam",
    "date": "2026-11-11",
    "rating": 5,
    "source": "Google review",
    "text": "I recently hired \"Indochil Engineering\" for Samsung Split AC removal and reinstallation in Pune. Their team handled both the indoor and outdoor AC units carefully and completed the work professionally.\n\nThe technicians were experienced, cooperative, and knowledgeable about Split AC installation and AC shifting. The installation was neat, and the service quality was excellent.\n\nIf you are looking for reliable Split AC Installation, AC Removal, AC Reinstallation, AC Shifting, or HVAC Services in Pune and Pimpri-Chinchwad, I would recommend \"Indochil Engineering\".\n\nThank you for the professional service!"
  },
  {
    "name": "Kasim Shaikh",
    "date": "2026-11-03",
    "rating": 5,
    "source": "Google review",
    "text": "Great 👍🏻"
  },
  {
    "name": "Ata Hussain",
    "date": "2026-11-02",
    "rating": 5,
    "source": "Google review",
    "text": "Excellent service! The AC cooling is much better than before, and the technician was very polite and professional. He arrived on time and did the job neatly. Highly recommended!"
  },
  {
    "name": "Faizan Ahmad",
    "date": "2026-10-30",
    "rating": 5,
    "source": "Google review",
    "text": "The installation has been done well, and the work is perfect."
  }
];

/* ================================================ */
var $=function(s){return document.querySelectorAll(s)};
/* Preview only: logo is embedded. In the final ZIP this is a normal file: images/logo-320.webp */
var LOGO="assets/logo.webp";
$("img[data-logo]").forEach(function(i){i.src=LOGO});
$("[data-call]").forEach(function(a){a.href="tel:"+CFG.phone});
function wa(t){return"https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent(t)}
$("[data-wa]").forEach(function(a){a.href=wa("Hello INDOCHIL ENGINEERING, I need help with my AC/HVAC.")});
var nav=$("#nav")[0],mb=$("#menu")[0];
function tog(o){nav.classList.toggle("open",o);mb.setAttribute("aria-expanded",o)}
mb.onclick=function(){tog(!nav.classList.contains("open"))};
$("#nav a").forEach(function(a){a.onclick=function(){tog(false)}});
document.addEventListener("keydown",function(e){if(e.key==="Escape")tog(false)});
$("#yr")[0].textContent=new Date().getFullYear();
function wa2(n,t){return"https://wa.me/"+n+"?text="+encodeURIComponent(t)}
function setLink(a,u){if(u){a.href=u;a.target="_blank";a.rel="noopener"}else{a.href="#";a.classList.add("pending");a.title="Link will be added";a.addEventListener("click",function(e){e.preventDefault()})}}
$("[data-link]").forEach(function(a){setLink(a,LINKS[a.dataset.link])});

$(".fc .soc").forEach(function(c){var any=false;c.querySelectorAll("a").forEach(function(x){if(x.style.display!=="none")any=true});if(!any)c.style.display="none"});
$("#enq")[0].addEventListener("submit",function(e){e.preventDefault();var f=e.target;
if(!f.checkValidity()){f.reportValidity();return}
var v=function(i){return $("#"+i)[0].value.trim()};
var t="Hello INDOCHIL ENGINEERING, I would like to enquire.\nName: "+v("n")+"\nPhone: "+v("p")+"\nService: "+v("s")+"\nArea: "+v("a")+"\nMessage: "+(v("m")||"-");
var u=wa(t);
function openWhatsApp(){window.open(u,"_blank","noopener")}
openWhatsApp();
track("start_whatsapp_enquiry",{method:"whatsapp_form",service:v("s")});
var status=$("#st")[0],retry=document.createElement("button");
retry.type="button";
retry.textContent="Open WhatsApp again";
retry.addEventListener("click",openWhatsApp);
status.textContent="Press Send in WhatsApp to submit your enquiry. If WhatsApp did not open, ";
status.appendChild(retry);
});
/* Customer reviews: on web, read reviews.json. For offline local preview use embedded fallback. */
(function(){
 var tr=document.getElementById("track"),dots=document.getElementById("dots"),cnt=document.getElementById("cnt"),pv=document.getElementById("prev"),nx=document.getElementById("next"),sc=document.getElementById("score");
 if(!tr||!dots||!cnt||!pv||!nx||!sc)return;
 var R=[],pages=1;
 function esc(t){return String(t).replace(/[&<>\"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
 function stars(n){var h='<span class="stars" aria-hidden="true">';for(var i=0;i<5;i++)h+='<svg class="st'+(i<n?'':' off')+'" viewBox="0 0 24 24"><use href="#i-star"/></svg>';return h+'</span>'}
 function fd(d){var t=new Date(d+"T00:00:00");return isNaN(t)?d:t.toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}
 function step(){var c=tr.querySelector(".rc");return c?c.offsetWidth+(parseFloat(getComputedStyle(tr).columnGap)||16):1}
 function vis(){return Math.max(1,Math.round(tr.clientWidth/step()))}
 function upd(){var s=step(),i=Math.max(0,Math.min(pages-1,Math.round(tr.scrollLeft/s)));
  pv.disabled=tr.scrollLeft<=2;nx.disabled=tr.scrollLeft>=tr.scrollWidth-tr.clientWidth-2;
  Array.prototype.forEach.call(dots.children,function(b,k){if(k===i)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")});
  var a=i+1,z=Math.min(R.length,i+vis());cnt.textContent=a===z?"Review "+a+" of "+R.length:"Showing reviews "+a+"–"+z+" of "+R.length;}
 function build(){pages=Math.max(1,R.length-vis()+1);var h="";for(var i=0;i<pages;i++)h+='<button type="button" data-i="'+i+'" aria-label="Go to review '+(i+1)+'"></button>';dots.innerHTML=h;upd()}
 if(document.body.classList.contains("home-premium")){
  step=function(){return 1;};
  upd=function(){return;};
  build=function(){dots.textContent="";cnt.textContent="";pv.disabled=nx.disabled=true;};
 }
 function show(list){
  R=list.slice().filter(function(r){return r&&r.name&&Number(r.rating)>=1&&Number(r.rating)<=5}).sort(function(a,b){return (a.date||"")<(b.date||"")?1:(a.date||"")>(b.date||"")?-1:0});
  if(!R.length){tr.innerHTML='<p class="note">Customer reviews are available on our Google Business Profile.</p>';sc.textContent="";dots.innerHTML="";cnt.textContent="";pv.disabled=nx.disabled=true;return;}
  tr.innerHTML=R.map(function(r){
   return '<article class="rc" aria-label="Google review by '+esc(r.name)+', '+Number(r.rating)+' out of 5 stars"><div class="top"><div><h3>'+esc(r.name)+'</h3><div>'+stars(Number(r.rating))+'<span class="sr">'+Number(r.rating)+' out of 5 stars</span></div></div></div></article>';
  }).join("");
  var avg=R.reduce(function(sum,r){return sum+Number(r.rating)},0)/R.length;
  sc.innerHTML='<span class="review-g" aria-hidden="true">G</span><b>'+avg.toFixed(1)+'</b><div>'+stars(Math.round(avg))+'<div class="sm">Google Reviews · '+R.length+' ratings shown</div></div>';
  tr.scrollLeft=0;build();
 }
 dots.onclick=function(e){var b=e.target.closest("button");if(b)tr.scrollTo({left:+b.dataset.i*step(),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})};
 pv.onclick=function(){tr.scrollBy({left:-step(),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})};nx.onclick=function(){tr.scrollBy({left:step(),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})};
 tr.addEventListener("keydown",function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d){e.preventDefault();tr.scrollBy({left:d*step(),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}else if(e.key==="Home"){e.preventDefault();tr.scrollTo({left:0})}else if(e.key==="End"){e.preventDefault();tr.scrollTo({left:tr.scrollWidth})}});
 var raf;tr.addEventListener("scroll",function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(upd)},{passive:true});
 window.addEventListener("resize",build);window.addEventListener("load",build);
 show(REVIEWS);
 if(window.fetch){
  var loadReviews=function(){
   fetch("reviews.json",{cache:"no-store"}).then(function(r){
    if(!r.ok)throw new Error("Reviews unavailable");
    return r.json();
   }).then(function(data){
    if(Array.isArray(data))show(data);
   }).catch(function(){});
  };
  if("IntersectionObserver" in window){
   var reviewObserver=new IntersectionObserver(function(entries){
    if(entries.some(function(entry){return entry.isIntersecting})){
     reviewObserver.disconnect();
     loadReviews();
    }
   },{rootMargin:"350px"});
   reviewObserver.observe(tr);
  }else{
   loadReviews();
  }
 }
})();
/* GA4 events are gated by the shared privacy script. */
function track(n,p){if(typeof window.indochilTrack==="function")window.indochilTrack(n,p||{})}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(!a||a.classList.contains("pending"))return;
var h=a.getAttribute("href")||"",el=a.closest("[id]"),sec=el?el.id:"page";
if(h.indexOf("tel:")===0)track("click_call",{link_location:sec});
else if(h.indexOf("wa.me")>-1)track("click_whatsapp",{link_location:sec});
else if(h.indexOf("mailto:")===0)track("click_email",{link_location:sec});
else if(a.dataset.link)track("click_"+a.dataset.link,{link_location:sec})});
var dock=$("#dock")[0],seen=new Set();
var io2=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?seen.add(e.target):seen.delete(e.target)});dock.classList.toggle("hide",seen.size>0)});
$("#contact,#team,footer").forEach(function(el){io2.observe(el)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08});
$(".rv").forEach(function(el){io.observe(el)});
