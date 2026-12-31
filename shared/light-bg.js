/* עיגולי הרקע של עמוד הבית ו-About. עומדים במקומם, כדי שהמעבר בין הלשוניות יישאר חלק. בטלפון קומפוזיציה לאורך */
(function(){
  /* מרכז ורדיוס (מחשב), כיוון הגוון, מרכז ורדיוס (טלפון) */
  var circles=[
    [135,1137,834,-.02,.30,.58,.80,  60,1050,360],
    [800,1396,836,.14,.18,.62,.42,  330,1420,440],
    [1986,910,850,.14,.80,.80,.30,  760,800,420]];
  function gradient(x1,y1,x2,y2){
    var dx=x2-x1,dy=y2-y1,n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n,len=Math.abs(ux)+Math.abs(uy);
    function pos(x,y){return (((x-.5)*ux+(y-.5)*uy+len/2)/len*100).toFixed(2)+'%';}
    return 'linear-gradient('+(Math.atan2(dx,-dy)*180/Math.PI).toFixed(2)+'deg,#eeeffd '+pos(x1,y1)+',#d8daf3 '+pos(x2,y2)+')';
  }
  function start(){
    var box=document.createElement('div');box.className='bg-circles';box.setAttribute('aria-hidden','true');
    var els=circles.map(function(c){var el=document.createElement('i');el.style.background=gradient(c[3],c[4],c[5],c[6]);box.appendChild(el);return el;});
    document.body.insertBefore(box,document.body.firstChild);
    var narrow=matchMedia('(max-width:720px)'),last='';
    function layout(){
      var n=narrow.matches,vw=n?600:2000,vh=n?1300:889,W=box.clientWidth,H=box.clientHeight;
      var key=[W,H,n].join();if(key===last)return;last=key;
      var s=Math.max(W/vw,H/vh),ox=(W-vw*s)/2,oy=H-vh*s;
      circles.forEach(function(c,i){
        var el=els[i],r=c[n?9:2]*s,x=ox+c[n?7:0]*s,y=oy+c[n?8:1]*s;
        el.style.cssText+=';left:'+(x-r)+'px;top:'+(y-r)+'px;width:'+2*r+'px;height:'+2*r+'px';
      });
    }
    new ResizeObserver(layout).observe(box);layout();
  }
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',start);else start();
})();
