(function(){
  var S = window.SITE;
  function wa(txt){ return "https://wa.me/"+S.whatsapp+"?text="+encodeURIComponent(txt||S.mensagemInicial); }

  // links de WhatsApp
  document.querySelectorAll("[data-wa]").forEach(function(a){
    a.href = wa(); a.target = "_blank"; a.rel = "noopener";
  });

  // formulário -> WhatsApp
  var form = document.getElementById("form");
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var d = new FormData(form), nome = (d.get("nome")||"").trim();
    if(!nome){ form.nome.focus(); return; }
    var t = "Olá, Costa Pinturas! Meu nome é "+nome+".\nServiço: "+d.get("servico")+
      (d.get("local") ? "\nLocal: "+d.get("local") : "")+
      (d.get("msg") ? "\nDetalhes: "+d.get("msg") : "");
    window.open(wa(t), "_blank", "noopener");
  });

  // revelar ao rolar
  var alvos = document.querySelectorAll(".sec-cab,.sobre-grade>*,.card,.depo-card,.local-grade>*,.contato-grade>*,.provas>div");
  alvos.forEach(function(el){ el.classList.add("rev"); });
  var io = new IntersectionObserver(function(es){
    es.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("vis"); io.unobserve(x.target); } });
  }, {threshold:.12});
  alvos.forEach(function(el){ io.observe(el); });

  // história: a rolagem "pinta" a fachada
  var pista = document.querySelector(".historia-pista");
  var c2 = document.querySelector(".c-2"), c3 = document.querySelector(".c-3");
  var rolo = document.querySelector(".rolo"), barra = document.querySelector(".cena-barra span");
  var passos = document.querySelectorAll(".passo");
  function clamp(v){ return Math.max(0, Math.min(1, v)); }
  function ease(t){ return t<.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2; }
  function tick(){
    var r = pista.getBoundingClientRect();
    var p = clamp(-r.top / (pista.offsetHeight - window.innerHeight));
    var a = ease(clamp((p-.10)/.35));        // 1 -> 2
    var b = ease(clamp((p-.55)/.35));        // 2 -> 3
    c2.style.clipPath = "inset(0 "+(100-a*100)+"% 0 0)";
    c3.style.clipPath = "inset(0 "+(100-b*100)+"% 0 0)";
    var pos = (b>0 && b<1) ? b : (a>0 && a<1 ? a : -1);
    if(pos>=0){ rolo.style.opacity = 1; rolo.style.left = "calc("+(pos*100)+"% - 5px)"; } else { rolo.style.opacity = 0; }
    barra.style.width = (p*100)+"%";
    var ativo = p<.34 ? 0 : (p<.72 ? 1 : 2);
    passos.forEach(function(el,i){ el.classList.toggle("ativo", i===ativo); });
  }
  window.addEventListener("scroll", tick, {passive:true});
  window.addEventListener("resize", tick);
  tick();

  // galeria arrastável
  var tr = document.getElementById("trilho"), down=false, sx=0, sl=0;
  tr.addEventListener("pointerdown", function(e){ if(e.pointerType==="touch") return; down=true; tr.classList.add("arrasta"); sx=e.clientX; sl=tr.scrollLeft; });
  window.addEventListener("pointerup", function(){ down=false; tr.classList.remove("arrasta"); });
  window.addEventListener("pointermove", function(e){ if(down){ tr.scrollLeft = sl - (e.clientX - sx); } });
})();
