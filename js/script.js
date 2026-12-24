var P=[["Palestine School Project – Aysha",90000,"Education"],["Najeeb – Tent Project",65000,"Shelter"],["Jasmine – Palestine",34500,"Food"],["Shiham Sulaiman",30000,"Food"],["Nisma Badhwan",26000,"Food"],["Maisoonah Arjah",19500,"Food"],["Muna Hisham",19500,"Medicine"]];
var COL={Food:"var(--c-food)",Education:"var(--c-edu)",Shelter:"var(--c-shel)",Medicine:"var(--c-med)"};
var f=function(n){return "Rs. "+n.toLocaleString("en-US")};
var tot=0,c={Food:0,Education:0,Shelter:0,Medicine:0};
P.forEach(function(p){tot+=p[1];c[p[2]]+=p[1]});
var K=Object.keys(c).sort(function(a,b){return c[b]-c[a]});
var R=80,C=2*Math.PI*R,sel=null,off=0,h="";
K.forEach(function(k){var l=c[k]/tot*C;h+='<circle data-k="'+k+'" cx="100" cy="100" r="'+R+'" stroke="'+COL[k]+'" stroke-dasharray="'+(l-2)+' '+(C-l+2)+'" stroke-dashoffset="'+(-off)+'"/>';off+=l});
document.getElementById("ring").innerHTML=h;
document.getElementById("tabs").innerHTML=K.map(function(k){return '<button class="tab" data-k="'+k+'" aria-pressed="false"><i style="background:'+COL[k]+'"></i><span class="n">'+k+'</span><span class="a"><b>'+f(c[k])+'</b>'+(c[k]/tot*100).toFixed(1)+'%</span></button>'}).join("");
var D={Education:"Funds for a school in Palestine. The school held a children's programme and gave out book packages.",Shelter:"Tents so that families who lost their shelter have a safe place to stay.",Food:"Food support for people in need in Palestine.",Medicine:"Medical support for a person in need in Palestine."};
/* To add media later: M[projectNumber]=[{t:"img",s:"..."},{t:"video",s:"..."}] with the first project as 0 */
var M={1:[{t:"img",s:"images/najeeb-tent-1.jpg"},{t:"img",s:"images/najeeb-tent-2.jpg"},{t:"img",s:"images/najeeb-tent-3.jpg"}],0:[{t:"img",s:"images/school-1.jpg"},{t:"img",s:"images/school-2.jpg"},{t:"img",s:"images/school-3.jpg"}],2:[{t:"img",s:"images/jasmine-1.jpg"},{t:"img",s:"images/jasmine-2.jpg"},{t:"img",s:"images/jasmine-3.jpg"}],3:[{t:"img",s:"images/shiham-1.jpg"},{t:"img",s:"images/shiham-2.jpg"},{t:"img",s:"images/shiham-3.jpg"}],4:[{t:"img",s:"images/nisma-1.jpg"},{t:"img",s:"images/nisma-2.jpg"},{t:"img",s:"images/nisma-3.jpg"}],5:[{t:"img",s:"images/maisoonah-1.jpg"},{t:"img",s:"images/maisoonah-2.jpg"},{t:"img",s:"images/maisoonah-3.jpg"}],6:[{t:"img",s:"images/muna-hisham-1.jpg"},{t:"img",s:"images/muna-hisham-2.jpg"},{t:"img",s:"images/muna-hisham-3.jpg"}]};
document.getElementById("grid").innerHTML=P.map(function(p,i){var m=M[i]||[],t=m.map(function(x){return '<div class="tile">'+(x.t==="video"?'<video src="'+x.s+'" controls playsinline preload="metadata"></video>':'<img src="'+x.s+'" alt="'+p[0]+'" loading="lazy">')+'</div>'}).join("");if(!m.length){var ph='<div class="tile ph"><span>Photos and videos<br>coming soon</span></div>';t=ph+ph+ph}return '<div class="pj" data-k="'+p[2]+'"><button class="ar l" aria-label="Previous">&#8249;</button><button class="ar r" aria-label="Next">&#8250;</button><div class="strip"><div class="tile info" style="--cat:'+COL[p[2]]+'"><span class="chip"><i style="background:'+COL[p[2]]+'"></i>'+p[2]+'</span><h3>'+p[0]+'</h3><div class="amt cnt" data-n="'+p[1]+'" data-p="Rs. ">'+f(p[1])+'</div><p>'+D[p[2]]+'</p></div>'+t+'</div></div>'}).join("");
document.getElementById("grid").addEventListener("click",function(e){var b=e.target.closest(".ar");if(!b)return;var s=b.parentNode.querySelector(".strip");s.scrollBy({left:b.classList.contains("r")?300:-300,behavior:"smooth"})});
function bl(e){e.classList.remove("blur");void e.offsetWidth;e.classList.add("blur")}
function show(){
document.querySelectorAll("#ring circle").forEach(function(e){var on=sel&&e.dataset.k===sel;e.style.opacity=!sel||on?1:.25;e.style.strokeWidth=on?32:22});
document.querySelectorAll(".pj").forEach(function(e){var d=!!sel&&e.dataset.k!==sel;e.classList.toggle("dim",d);if(sel&&!d)bl(e)});
document.querySelectorAll(".tab").forEach(function(e){e.setAttribute("aria-pressed",e.dataset.k===sel)});
document.getElementById("mb").textContent=f(sel?c[sel]:tot);
document.getElementById("ml").textContent=sel?sel+" · "+(c[sel]/tot*100).toFixed(1)+"%":"All projects";
bl(document.querySelector(".mid"));
}
function pick(k){sel=sel===k?null:k;show()}
document.getElementById("tabs").addEventListener("click",function(e){var t=e.target.closest(".tab");if(t)pick(t.dataset.k)});
document.getElementById("ring").addEventListener("click",function(e){var t=e.target.closest("circle");if(t)pick(t.dataset.k)});
var links=document.querySelectorAll(".pill a");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-40% 0px -55% 0px"});
["home","impact","projects","contact"].forEach(function(id){io.observe(document.getElementById(id))});
function run(e){var n=+e.dataset.n,p=e.dataset.p||"",s=e.dataset.s||"",t0=null;function st(t){if(!t0)t0=t;var k=Math.min((t-t0)/1500,1),v=Math.round(n*(1-Math.pow(1-k,3)));e.textContent=p+v.toLocaleString("en-US")+s;if(k<1)requestAnimationFrame(st)}requestAnimationFrame(st)}
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var co=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){co.unobserve(x.target);if(!rm)run(x.target)}})},{threshold:.4});
document.querySelectorAll(".cnt").forEach(function(e){if(!rm)e.textContent=(e.dataset.p||"")+"0"+(e.dataset.s||"");co.observe(e)});
document.querySelector(".seg").addEventListener("click",function(e){var b=e.target.closest("button");if(!b||b.classList.contains("on"))return;
document.querySelectorAll(".seg button").forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",on)});
var cur=b.dataset.t==="cur";document.getElementById("past").hidden=cur;var c2=document.getElementById("cur");c2.hidden=!cur;
var t=document.getElementById(cur?"cur":"past");t.classList.remove("sb");void t.offsetWidth;t.classList.add("sb")});
document.querySelector(".pill").addEventListener("click",function(e){var a=e.target.closest("a");if(!a)return;var s=document.querySelector(a.getAttribute("href"));if(!s)return;setTimeout(function(){s.classList.remove("sb");void s.offsetWidth;s.classList.add("sb")},350)});
