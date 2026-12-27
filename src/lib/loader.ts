/**
 * Runs before React, while the page is still arriving. It counts four things as they
 * finish (the page started, the page arrived, the fonts, the main photo) and marks
 * <html> as it goes. The styles are under "Loader" in globals.css:
 * - data-panes="0…4": how many panes of the logo are lit.
 * - data-slow: this is taking a while, so show the logo.
 * - data-ready: lift the cover and let the opening animations play.
 * - data-photo: the main photo is here.
 */
const WAIT = 400; // Faster than this, nobody sees a loader.
const LEAST = 800; // Once shown, stay long enough not to flicker.
const LAST_PANE = 450; // Let the last pane finish lighting.
const MOST = 4000; // Never hold the page back longer than this.

export const loaderScript = `(function(){
var h=document.documentElement,n=0,shown=0,over=0;
function lift(){h.setAttribute("data-ready","")}
function finish(){if(over)return;over=1;clearTimeout(slow);
if(!shown)return lift();
setTimeout(lift,Math.max(${LAST_PANE},${LEAST}-(Date.now()-shown)))}
function step(){h.setAttribute("data-panes",++n);if(n>3)finish()}
function photo(){h.setAttribute("data-photo","");step()}
var slow=setTimeout(function(){shown=Date.now();h.setAttribute("data-slow","")},${WAIT});
setTimeout(finish,${MOST});
step();
document.addEventListener("DOMContentLoaded",function(){
step();
document.fonts?document.fonts.ready.then(step,step):step();
var i=document.querySelector("main img");
if(!i||i.complete||i.loading==="lazy")photo();
else{i.addEventListener("load",photo,{once:true});i.addEventListener("error",photo,{once:true})}
})})()`;
