/* おかねの図書館：通知を受け取るファイル（中身はサーバーの最新のお知らせを読む） */
var API='https://finbook-push.toasovie-unei888.workers.dev';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){
  e.waitUntil(fetch(API+'/latest',{cache:'no-store'}).then(function(r){return r.json()}).catch(function(){return{}}).then(function(m){
    return self.registration.showNotification(m.title||'おかねの図書館',{body:m.body||'新しいお知らせがあります',icon:'./icon180.png',tag:'fb-'+(m.id||'news'),renotify:true,silent:false,vibrate:[200,100,200],data:{url:m.url||'/finbook-standard-member'}});
  }));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();var u=new URL((e.notification.data||{}).url||'/finbook-standard-member',self.location.origin);
  if(u.origin!==self.location.origin)u=new URL('/finbook-standard-member',self.location.origin);
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if('focus' in l[i]){if(u.pathname.indexOf('/push')===0)l[i].postMessage('fb-news');return l[i].focus()}}return self.clients.openWindow(u.href)}));
});
