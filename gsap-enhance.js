/* Unique identity animation — Night-Market Stall — sizzle pop, ticket slide-in. Safe: no-op without GSAP / reduced motion, never hides content in CSS, transform/opacity only. */
(function(){"use strict";if(window.__gsapEnhanceDone)return;window.__gsapEnhanceDone=true;
var gsap=window.gsap;if(!gsap)return;
if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var hasST=typeof window.ScrollTrigger!=="undefined";if(hasST)gsap.registerPlugin(window.ScrollTrigger);
function pop(sel,from,opts){
 var els=[].slice.call(document.querySelectorAll(sel)).filter(function(el){return el.getBoundingClientRect().height>0;});
 els.forEach(function(el,i){
  var o=Object.assign({},from,opts,{delay:(i%6)*((opts&&opts.stagger)||0.07),clearProps:"transform,opacity,visibility"});
  delete o.stagger;
  if(hasST)o.scrollTrigger={trigger:el,start:"top 94%",once:true};
  gsap.from(el,o);
 });
 setTimeout(function(){els.forEach(function(el){if(gsap.getProperty(el,"opacity")===0)gsap.set(el,{clearProps:"transform,opacity,visibility"});});},4500);
}
function run(){pop(".hud .pill,.hud .icon-btn",{y:-16,autoAlpha:0,scale:.8},{duration:.45,ease:"back.out(2.6)",stagger:.06});pop(".heat-panel,.controls>*",{y:22,autoAlpha:0},{duration:.5,ease:"back.out(2)",stagger:.08});pop(".how",{x:-26,autoAlpha:0},{duration:.6,ease:"power3.out",stagger:.1});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();
