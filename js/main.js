(function(){
  var t=document.getElementById("mob-toggle"),d=document.getElementById("mob-drawer"),o=document.getElementById("mob-overlay"),c=document.getElementById("drawer-close");
  function openD(){d.removeAttribute("hidden");o.classList.add("visible");t.setAttribute("aria-expanded","true");t.setAttribute("aria-label","Close navigation menu");document.documentElement.style.overflow="hidden";}
  function closeD(){d.setAttribute("hidden","");o.classList.remove("visible");t.setAttribute("aria-expanded","false");t.setAttribute("aria-label","Open navigation menu");document.documentElement.style.overflow="";}
  if(t&&d&&o){
    t.addEventListener("click",function(){t.getAttribute("aria-expanded")==="true"?closeD():openD();});
    if(c)c.addEventListener("click",closeD);
    o.addEventListener("click",closeD);
    d.querySelectorAll("a").forEach(function(a){a.addEventListener("click",closeD);});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")closeD();});
    window.addEventListener("resize",function(){if(window.innerWidth>768&&t.getAttribute("aria-expanded")==="true")closeD();});
  }
  var gt=document.querySelectorAll(".drawer-toggle");
  gt.forEach(function(b){b.addEventListener("click",function(){
    var p=document.getElementById(b.getAttribute("aria-controls")),open=b.getAttribute("aria-expanded")==="true";
    b.setAttribute("aria-expanded",open?"false":"true");
    if(open){p.setAttribute("hidden","");}else{p.removeAttribute("hidden");}
  });});
  document.querySelectorAll(".faq-q").forEach(function(q){
    q.addEventListener("click",function(){
      var a=document.getElementById(q.getAttribute("aria-controls")),open=q.getAttribute("aria-expanded")==="true";
      q.setAttribute("aria-expanded",open?"false":"true");
      a.style.maxHeight=open?"0px":a.scrollHeight+"px";
    });
  });
  window.addEventListener("resize",function(){
    document.querySelectorAll(".faq-q[aria-expanded=true]").forEach(function(q){var a=document.getElementById(q.getAttribute("aria-controls"));a.style.maxHeight=a.scrollHeight+"px";});
  });
})();
