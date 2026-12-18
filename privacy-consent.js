/* Shared consent gate for Google Analytics and Metricool. */
(function consentRuntime(){
 "use strict";
 var home=document.currentScript&&document.currentScript.hasAttribute("data-home");
 var id="G-19SEZ77VF6", key="indochil_cookie_choice_v1", ttl=180*86400000, production=location.hostname==="indochil.in";
 var choice=null,loaded=false,banner,settingsButton;
 var denied={analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
 window.dataLayer=window.dataLayer||[];
 function gtag(){window.dataLayer.push(arguments);}
 function read(){try{var x=JSON.parse(localStorage.getItem(key));return x&&(x.choice==="reject"||x.scope==="ga4-metricool")&&["accept","reject"].indexOf(x.choice)!==-1&&Number.isFinite(x.at)&&Date.now()-x.at>=0&&Date.now()-x.at<ttl?x.choice:null;}catch(e){return null;}}
 function save(v){try{localStorage.setItem(key,JSON.stringify({choice:v,at:Date.now(),scope:"ga4-metricool"}));}catch(e){}}
 function clean(){document.cookie.split(";").forEach(function(raw){var n=raw.split("=")[0].trim();if(!/^(_ga(?:_|$)|_gid$|_gat(?:_|$))/.test(n))return;["","; Domain=indochil.in","; Domain=.indochil.in"].forEach(function(d){document.cookie=n+"=; Max-Age=0; Path=/"+d+"; SameSite=Lax; Secure";});});}
 // Old acceptances covered GA4 only. Existing rejections remain valid.
 function metricoolPageAllowed(){
   // Allow named page anchors and simple campaign tags, never arbitrary form/query values.
   if(location.hash && !document.getElementById(location.hash.slice(1))) return false;
   var safe=true;
   new URLSearchParams(location.search).forEach(function(value,name){
     if(!/^utm_(source|medium|campaign|content)$/.test(name) ||
        !/^[a-z][a-z0-9_-]{0,63}$/i.test(value) || /[0-9]{7}/.test(value)) safe=false;
   });
   return safe;
 }
 function startMetricool(){
   if(!production || choice!=="accept" || document.getElementById("ic-metricool")) return;
   if(!metricoolPageAllowed()) return;
   var script=document.createElement("script");
   script.id="ic-metricool";
   script.async=true;
   script.referrerPolicy="no-referrer";
   script.src="https://tracker.metricool.com/resources/be.js";
   script.onload=function(){
     if(choice!=="accept" || !metricoolPageAllowed()) return;
     if(window.beTracker && typeof window.beTracker.t==="function"){
       window.beTracker.t({hash:"1318a61fcd1f3ae27a5812d3c8cd176e"});
     }
   };
   document.head.appendChild(script);
 }
 function start(){if(!production||loaded||choice!=="accept")return;loaded=true;window["ga-disable-"+id]=false;gtag("consent","default",denied);gtag("consent","update",Object.assign({},denied,{analytics_storage:"granted"}));gtag("js",new Date());gtag("config",id,{page_location:location.origin+location.pathname,allow_google_signals:false,allow_ad_personalization_signals:false});var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(id);document.head.appendChild(s);startMetricool();}
 function stop(){window["ga-disable-"+id]=true;if(loaded)gtag("consent","update",denied);clean();}
 function track(name,params){if(production&&loaded&&choice==="accept")gtag("event",name,params||{});}
 window.indochilTrack=track;
 document.addEventListener("click",function(event){
   var link=event.target.closest && event.target.closest('a[data-booking-placement]');
   if(!link)return;
   var placement=link.getAttribute("data-booking-placement");
   if(["header","hero","contact"].includes(placement))track("click_booking",{link_location:placement});
 });
 function hide(){if(banner)banner.hidden=true;if(settingsButton)settingsButton.setAttribute("aria-expanded","false");}
 function show(focus){if(!banner)return;banner.hidden=false;if(settingsButton)settingsButton.setAttribute("aria-expanded","true");if(focus){banner.scrollIntoView({block:"center"});banner.querySelector("button").focus({preventScroll:true});}}
 function set(v){var was=loaded;choice=v;save(v);if(v==="accept"){start();hide();}else{stop();hide();if(was)location.reload();}if(settingsButton)settingsButton.focus({preventScroll:true});}
 choice=read();if(choice==="accept")start();else stop();
 var css=document.createElement("style");css.textContent="#ic-consent[hidden]{display:none!important}#ic-consent{position:fixed;z-index:10000;left:50%;top:max(12px,env(safe-area-inset-top));transform:translateX(-50%);width:min(680px,calc(100% - 24px));box-sizing:border-box;max-height:calc(100dvh - 110px);overflow:auto;background:#fff;color:#142b3e;border:1px solid #d3dee6;border-radius:16px;padding:18px 20px;box-shadow:0 12px 42px #10273738;font:400 14px/1.55 Manrope,Arial,sans-serif}#ic-consent h2{font:700 19px/1.3 Manrope,Arial,sans-serif;color:#142b3e;margin:0 0 8px}#ic-consent p{color:#294252;margin:0 0 12px}#ic-consent a{color:#145b78;text-decoration:underline}#ic-consent .ic-actions{display:flex;gap:10px;flex-wrap:wrap}#ic-consent button{flex:1;min-width:130px;min-height:44px;border:1px solid #17465e;border-radius:9px;background:#fff;color:#17465e;font:700 14px Manrope,Arial,sans-serif;cursor:pointer;padding:9px 12px}#ic-consent button[data-choice=accept]{background:#17465e;color:#fff}#ic-consent button:focus-visible,.ic-privacy-links button:focus-visible{outline:3px solid #168da5;outline-offset:3px}.ic-privacy-links{display:flex!important;position:static!important;top:auto!important;left:auto!important;right:auto!important;justify-content:center;align-items:center;flex-wrap:wrap;gap:10px 18px;background:#102737;color:#fff;padding:12px 16px;font:500 13px/1.5 Manrope,Arial,sans-serif;text-align:center}.ic-privacy-links a,.ic-privacy-links button{color:#fff!important;text-decoration:underline;background:none;border:0;font:inherit;cursor:pointer;padding:5px 2px}.ic-privacy-links button{min-height:44px}@media(max-width:767px){#ic-consent{position:fixed;left:8px;right:8px;top:auto;bottom:calc(71px + env(safe-area-inset-bottom,0px));transform:none;width:auto;margin:0;max-height:88px;overflow:hidden;padding:6px 10px;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:\"heading links\" \"copy copy\" \"actions actions\";align-items:center;gap:2px 8px;font-size:10px;line-height:1.2}#ic-consent h2{grid-area:heading;font-size:12px;line-height:1.2;margin:0}#ic-consent p:first-of-type{grid-area:copy;font-size:10px;line-height:1.2;margin:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;max-height:24px}#ic-consent p:nth-of-type(2){grid-area:links;display:flex;gap:5px;align-items:center;white-space:nowrap;font-size:9px;line-height:1;margin:0}#ic-consent .ic-actions{grid-area:actions;display:flex;gap:8px;flex-wrap:nowrap;margin:0}#ic-consent button{flex:1;min-width:0;min-height:32px;padding:5px 8px;font-size:11px;line-height:1.1}.ic-privacy-links{padding-bottom:90px}}";
 css.textContent += "#ic-consent:not([hidden]){position:relative;inset:auto;transform:none;z-index:auto;width:100%;margin:0;display:grid;grid-template-columns:1fr auto;grid-template-areas:'heading actions' 'copy actions' 'links actions';align-items:center;gap:3px 18px;padding:12px max(18px,calc((100% - 1180px)/2));max-height:none;overflow:visible;background:#f0f8fa;border:0;border-bottom:1px solid #cadfe6;border-radius:0;box-shadow:none;scroll-margin-top:150px;text-align:left}#ic-consent h2{grid-area:heading;font-size:15px;margin:0}#ic-consent p:first-of-type{grid-area:copy;display:block;max-height:none;overflow:visible}#ic-consent p:nth-of-type(2){grid-area:links;display:flex;gap:8px;flex-wrap:wrap;white-space:normal}#ic-consent p,#ic-consent p:first-of-type,#ic-consent p:nth-of-type(2){margin:0;font:400 13px/1.4 Arial,sans-serif}#ic-consent .ic-actions{grid-area:actions;display:flex;margin:0;gap:8px}#ic-consent button{min-width:142px;min-height:44px;font-size:13px;padding:7px} @media(max-width:800px){#ic-consent:not([hidden]){padding:12px 16px;grid-template-columns:1fr;grid-template-areas:'heading' 'copy' 'links' 'actions';gap:5px}#ic-consent button{min-width:0;flex:1}#ic-consent .ic-actions{margin-top:3px}}";
 document.head.appendChild(css);
 banner=document.createElement("section");banner.id="ic-consent";banner.setAttribute("aria-labelledby","ic-consent-title");banner.hidden=true;banner.innerHTML='<h2 id="ic-consent-title">Your privacy choices</h2><p>Google Analytics uses cookies and Metricool measures visits without cookies. Both are optional. Calls, WhatsApp and services work either way.</p><p><a href="/privacy-policy/">Privacy Policy</a> · <a href="/cookie-policy/">Cookie Policy</a></p><div class="ic-actions"><button type="button" data-choice="reject">Reject optional</button><button type="button" data-choice="accept">Accept analytics</button></div>';
 var main=document.querySelector('main');if(main&&main.parentNode)main.parentNode.insertBefore(banner,main);else document.body.appendChild(banner);
 var links=document.createElement("div");links.className="ic-privacy-links";links.setAttribute("role","navigation");links.setAttribute("aria-label","Privacy links");links.innerHTML='<a href="/privacy-policy/">Privacy Policy</a><a href="/cookie-policy/">Cookie Policy</a><button type="button" aria-controls="ic-consent" aria-expanded="false">Cookie settings</button>';
 function placePrivacyLinks(){
  const footer=document.querySelector("footer,.sp-footer");
  (footer||document.body).appendChild(links);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",placePrivacyLinks,{once:true});
 else placePrivacyLinks();
 settingsButton=links.querySelector("button");settingsButton.addEventListener("click",function(){if(banner.hidden)show(true);else hide();});
 banner.querySelectorAll("[data-choice]").forEach(function(b){b.addEventListener("click",function(){set(b.getAttribute("data-choice"));});});
 banner.addEventListener("keydown",function(e){if(e.key==="Escape"&&choice){hide();settingsButton.focus();}});
 if(!choice)show(false);
 window.addEventListener("storage",function(e){if(e.key!==key&&e.key!==null)return;var next=read();if(next===choice)return;choice=next;if(choice==="accept"){start();hide();}else{var was=loaded;stop();if(was)location.reload();else if(!choice)show(false);else hide();}});
 if(!home)document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"",n=h.indexOf("tel:")===0?"click_call":h.indexOf("https://wa.me/")===0?"click_whatsapp":h.indexOf("mailto:")===0?"click_email":"";if(n)track(n,{link_location:location.pathname});});
})();
