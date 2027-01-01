/* רקע הפסים של עמוד הבית ו-About. המראה והתנועה ב-light.css */
(function(){
  function start(){
    var box=document.createElement('div');box.className='bg-stripes';box.setAttribute('aria-hidden','true');
    box.innerHTML='<i class="l"></i><i class="r"></i>';
    document.body.insertBefore(box,document.body.firstChild);
  }
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',start);else start();
})();
