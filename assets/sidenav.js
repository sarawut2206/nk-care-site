/* เมนูลัดด้านข้างของเว็บไซต์ กบข.นข. — แถบไอคอน (จอกว้าง) หรือแท็บมุมขวา (จอเล็ก) กดแล้วเด้งแผงรายการหัวข้อ · กดหัวข้อไหนก็เลื่อนไปหัวข้อนั้น
   ใช้: <script src="assets/sidenav.js" defer></script> (ต้องมี style.css ส่วน .sn) */
(function(){
  if(window.__nksn) return; window.__nksn = 1;
  var I = {
    top:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>',
    board:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a5 5 0 0 1 10 0v1"/><circle cx="17" cy="9" r="2.4"/><path d="M15.6 14.3A4.3 4.3 0 0 1 21 18.5V20"/>',
    about:'<path d="M12 20s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
    results:'<path d="M4 20h16"/><rect x="5" y="12" width="3" height="8" rx=".6"/><rect x="10.5" y="8" width="3" height="12" rx=".6"/><rect x="16" y="4" width="3" height="16" rx=".6"/>',
    flow:'<circle cx="5.5" cy="6" r="2"/><circle cx="18.5" cy="12" r="2"/><circle cx="5.5" cy="18" r="2"/><path d="M7.5 6h5a3.5 3.5 0 0 1 3.5 3.5V10M16.5 12h-6A3.5 3.5 0 0 0 7 15.5V16"/>',
    rules:'<rect x="5.5" y="4.5" width="13" height="16.5" rx="2.2"/><path d="M9 4.5V3h6v1.5"/><path d="m9 12.2 2 2 4-4.2"/><path d="M9 17.5h6"/>',
    trust:'<path d="M12 3 19 6v5.3c0 4.4-3 7.9-7 9.7-4-1.8-7-5.3-7-9.7V6z"/><path d="m8.8 12 2.4 2.4 4.2-4.6"/>',
    docs:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/>',
    join:'<circle cx="10" cy="8" r="3.2"/><path d="M4 20v-1a6 6 0 0 1 9.5-4.8"/><path d="M18 14.5v6M15 17.5h6"/>',
    member:'<rect x="3" y="5" width="18" height="14" rx="2.6"/><circle cx="9" cy="11" r="2"/><path d="M5.8 16.2c.7-1.6 1.9-2.4 3.2-2.4s2.5.8 3.2 2.4M14 10h4M14 13h3"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',
    x:'<path d="M6 6l12 12M18 6 6 18"/>'
  };
  var items = [
    ["top", "หน้าแรก", "กลับขึ้นด้านบนสุด", "#top"],
    ["board", "คณะกรรมการ", "ทีมคณะกรรมการบริหาร", "#board"],
    ["about", "เกี่ยวกับกลุ่ม", "ออม กู้ยืม ปันผลคืนสมาชิก", "#about"],
    ["results", "ผลประกอบการ", "ปันผลและเฉลี่ยคืนปี 2569", "#results"],
    ["flow", "ขั้นตอนดำเนินงาน", "กระบวนการกู้และออมของกลุ่ม", "#flow"],
    ["rules", "ระเบียบสินเชื่อ", "ดอกเบี้ยและเงื่อนไขการกู้", "#rules"],
    ["trust", "ความโปร่งใส", "ใครอนุมัติ ใครลงนามจ่ายเงิน", "#trust"],
    ["docs", "เอกสารกลุ่ม", "สาระสำคัญของข้อตกลง", "#docs"],
    ["join", "สมัครสมาชิก", "ฝากข้อมูลติดต่อเพื่อสมัคร", "#join"]
  ].filter(function(x){ return x[0] === "top" || document.getElementById(x[0]); });
  var svg = function(k, c){ return '<svg class="' + (c || "") + '" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + '</svg>'; };
  var root = document.createElement("aside"); root.className = "sn"; root.setAttribute("aria-label", "เมนูลัดของหน้าเว็บ");
  var rail = items.map(function(x){ return '<a class="sn-i" href="' + x[3] + '" data-k="' + x[0] + '" data-l="' + x[1] + '" aria-label="' + x[1] + '"><span class="sn-t">' + svg(x[0]) + '</span></a>'; }).join("");
  var list = items.map(function(x){ return '<a class="sn-r" href="' + x[3] + '" data-k="' + x[0] + '"><span class="sn-t">' + svg(x[0]) + '</span><span class="sn-x"><b>' + x[1] + '</b><small>' + x[2] + '</small></span></a>'; }).join("");
  root.innerHTML =
    '<div class="sn-col"><button type="button" class="sn-h" id="sn_h" aria-expanded="false" aria-controls="sn_p" aria-label="เปิดเมนูลัด" data-l="เมนูลัด">' + svg("menu") + '</button>' +
    '<nav class="sn-rail" aria-label="ไปยังหัวข้อ">' + rail + '</nav></div>' +
    '<div class="sn-bd" id="sn_bd" hidden></div>' +
    '<div class="sn-p" id="sn_p" role="dialog" aria-label="เมนูลัดของหน้าเว็บ" hidden>' +
      '<div class="sn-ph"><b>เมนูลัด</b><button type="button" class="sn-x2" id="sn_x" aria-label="ปิดเมนูลัด">' + svg("x") + '</button></div>' +
      '<nav class="sn-list" aria-label="หัวข้อในหน้านี้">' + list + '</nav>' +
      '<a class="sn-cta" href="portal/" data-portal><span class="sn-t">' + svg("member") + '</span><span class="sn-x"><b>เข้าสู่ระบบสมาชิก</b><small>ดูยอดหุ้น ใบเสร็จ ปันผลของฉัน</small></span></a>' +
    '</div>';
  document.body.appendChild(root);

  var $ = function(id){ return document.getElementById(id); }, h = $("sn_h"), p = $("sn_p"), bd = $("sn_bd"), opened = false, last = null;
  function open(on){
    if(on === opened) return; opened = on;
    p.hidden = bd.hidden = false; h.setAttribute("aria-expanded", on ? "true" : "false");
    requestAnimationFrame(function(){ root.classList.toggle("on", on); });
    if(on){ last = document.activeElement; var a = p.querySelector(".sn-r.cur") || p.querySelector(".sn-r"); if(a) a.focus({preventScroll:true}); }
    else { setTimeout(function(){ if(!opened){ p.hidden = bd.hidden = true; } }, 260); if(last && last.focus) try{ last.focus({preventScroll:true}); }catch(e){} }
  }
  h.addEventListener("click", function(){ open(!opened); });
  $("sn_x").addEventListener("click", function(){ open(false); });
  bd.addEventListener("click", function(){ open(false); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && opened) open(false); });

  /* กดหัวข้อ → เลื่อนไปหัวข้อนั้น แล้วไฮไลต์หัวข้อสั้น ๆ ให้เห็นว่ามาถึงแล้ว */
  function hl(sel){
    var t = document.querySelector(sel); if(!t) return; var hd = t.querySelector("h2") || t; hd.classList.remove("sn-hl"); void hd.offsetWidth; hd.classList.add("sn-hl");
    setTimeout(function(){ hd.classList.remove("sn-hl"); }, 1700);
  }
  root.addEventListener("click", function(e){
    var a = e.target.closest("a[href^='#']"); if(!a) return;
    var wasOpen = opened; if(wasOpen) open(false);
    var sel = a.getAttribute("href"); setTimeout(function(){ hl(sel); }, 450);
  });

  /* ไฮไลต์หัวข้อที่กำลังดูอยู่ */
  function cur(k){ root.querySelectorAll("[data-k]").forEach(function(a){ var on = a.getAttribute("data-k") === k; a.classList.toggle("cur", on); if(on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); }
  cur("top");
  if("IntersectionObserver" in window){
    var vis = {}, order = items.map(function(x){ return x[0]; }).filter(function(k){ return k !== "top"; });
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){ vis[en.target.id] = en.isIntersecting; });
      var k = "top"; order.forEach(function(id){ if(vis[id]) k = id; }); cur(k);
    }, {rootMargin:"-40% 0px -55% 0px"});
    order.forEach(function(id){ var s = $(id); if(s) io.observe(s); });
  }
})();
