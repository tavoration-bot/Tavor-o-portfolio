/* עמוד ניסוי בלבד, לא מקושר מהאתר: רקע פסים בהיר (לבן 30%) שנושם 20 שניות ואז עומד.
   ?noblur בכתובת מבטל את הטשטוש של הגלולה, להשוואה */
(function(){
  function fade(v,h){var m='linear-gradient(to '+v+',#000 40%,transparent),linear-gradient(to '+h+',#000 70%,transparent)';return '-webkit-mask-image:'+m+';mask-image:'+m+';';}
  function lines(deg,w,p){return 'background-image:repeating-linear-gradient('+deg+'deg,rgba(255,255,255,.3) 0 '+w+'px,transparent '+w+'px '+p+'px);';}
  var css=document.createElement('style');
  css.textContent=
    '.bg-stripes{position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;overflow:hidden;z-index:-1;pointer-events:none}'+
    '.bg-stripes i{position:absolute;width:33.5%;height:80%;-webkit-mask-composite:source-in;mask-composite:intersect}'+
    '.bg-stripes .l{left:0;top:0;'+lines(90,5,18)+fade('bottom','right')+'}'+
    '.bg-stripes .r{right:0;bottom:0;'+lines(270,5,18)+fade('top','left')+'}'+
    '.bg-stripes.go i{animation:bg-breathe 4s ease-in-out 5}'+
    '@keyframes bg-breathe{50%{opacity:.2}}'+
    '@media (max-width:720px){.bg-stripes i{width:42%}.bg-stripes .l{'+lines(90,3.5,12)+'}.bg-stripes .r{'+lines(270,3.5,12)+'}}'+
    '@media (prefers-reduced-motion:reduce){.bg-stripes i{animation:none!important}}'+
    (/[?&]noblur/.test(location.search)?'.site-header::before,.site-header::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}':'');
  document.head.appendChild(css);
  function start(){
    var box=document.createElement('div');box.className='bg-stripes go';box.setAttribute('aria-hidden','true');
    box.innerHTML='<i class="l"></i><i class="r"></i>';
    document.body.insertBefore(box,document.body.firstChild);
    /* המעבר בין הבית ל-About נשאר בתוך עותקי התצוגה */
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
      var u=new URL(a.href),about=/\/about\/$/.test(u.pathname),home=/\/$/.test(u.pathname)&&!about&&!/\/work\//.test(u.pathname);
      if(u.origin!==location.origin||!(about||home))return;
      e.preventDefault();location.href=u.pathname+'index.stripes.html'+location.search+u.hash;
    },true);
  }
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',start);else start();
})();
