/* Titik masuk aplikasi: inisialisasi, pemuatan data, loading screen */
function setMode(){
  var el=$("mode");if(!el)return;
  el.textContent=MODE=="live"?(META.partial?"Gempa live · ":"Live · ")+new Date(META.generated_at||Date.now()).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"}):META.cached_at?"Offline · BMKG "+tw(new Date(META.cached_at)):"Arsip 29 Okt 2026";
  el.className="pill "+MODE;
}
function renderAll(){drawKpi();drawHero();drawTicker();drawHS();drawSrc();setDate();refresh();setMode();nfBadge();if(window.NAEVAC)NAEVAC.update()}
var LS=["Memuat data gempa BMKG","Memuat peringatan dini cuaca","Memuat peringatan kekeringan dan hujan","Memuat status gunung api","Memuat laporan karhutla dan banjir BNPB","Menyiapkan peta dunia","Menyiapkan peta jalur evakuasi"];
/* Bersihkan sisa kunci/pengaturan AI eksternal dari versi sebelumnya */
try{["aik","aim","aip","aik_openai","aik_gemini","aim_openai","aim_gemini"].forEach(function(k){localStorage.removeItem(k)})}catch(e){}
(function(){
  var lt=$("ldt");lt.innerHTML=lt.textContent.split("").map(function(c,i){return'<span class="'+(c=="-"?"hy":"")+'" style="animation-delay:'+(i*60)+'ms">'+c+"</span>"}).join("");
  initMap();
  wire();bindNotif();renderAll();
  var live=loadLive().then(function(ok){if(ok)renderAll()});
  /* tanpa jeda buatan: tampilkan segera */
  $("ld").remove();document.body.classList.remove("busy");document.body.classList.add("ready");
})();
setInterval(function(){if(document.hidden)return;loadLive().then(function(ok){if(ok)renderAll()})},CONFIG.REFRESH_MS);
