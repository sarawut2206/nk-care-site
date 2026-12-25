var C = "nkp-v1", OFF = "/portal/offline.html";
self.addEventListener("install", function(e){ e.waitUntil(caches.open(C).then(function(c){ return c.add(OFF); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== C; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch", function(e){ var r = e.request; if(r.mode !== "navigate") return; e.respondWith(fetch(r).catch(function(){ return caches.match(OFF); })); });

/* แจ้งเตือนในมือถือ: เซิร์ฟเวอร์ส่งสัญญาณปลุกมา (ไม่มีรายละเอียด) → แสดงข้อความกลาง ๆ · แตะแล้วเปิดแอปอ่านรายละเอียด */
self.addEventListener("push", function(e){
  var t = "กบข.นข. · มีเรื่องใหม่", b = "มีประกาศ ข่าว ใบเสร็จ หรือปันผลใหม่ แตะเพื่อเปิดอ่านในแอป";
  try{ if(e.data){ var j = e.data.json(); if(j && j.t) t = String(j.t); if(j && j.b) b = String(j.b); } }catch(x){}
  e.waitUntil(self.registration.showNotification(t, {body:b, icon:"/portal/icon-192.png", tag:"nkcare-new", renotify:true, data:{url:"/portal/"}})
    .then(function(){ try{ if(self.navigator && self.navigator.setAppBadge) return self.navigator.setAppBadge(); }catch(x){} }));
});
self.addEventListener("notificationclick", function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(function(L){
    for(var i = 0; i < L.length; i++){ if(L[i].url.indexOf("/portal/") >= 0 && "focus" in L[i]) return L[i].focus(); }
    return self.clients.openWindow("/portal/");
  }));
});
