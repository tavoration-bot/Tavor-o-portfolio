/* עיגולי הרקע של עמוד הבית ו-About. בטלפון קומפוזיציה לאורך */
(function(){
  var circles=[['c1',135,1137,834,-.02,.30,.58,.80,60,1050,360],['c2',800,1396,836,.14,.18,.62,.42,330,1420,440],['c3',1986,910,850,.14,.80,.80,.30,760,800,420]];
  function start(){
    document.body.insertAdjacentHTML('afterbegin','<svg class="bg-circles" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>'+
      circles.map(function(c){return '<linearGradient id="bg-'+c[0]+'" x1="'+c[4]+'" y1="'+c[5]+'" x2="'+c[6]+'" y2="'+c[7]+'"><stop offset="0" class="s0"/><stop offset="1" class="s1"/></linearGradient>'}).join('')+
      '</defs>'+circles.map(function(c){return '<circle class="'+c[0]+'" fill="url(#bg-'+c[0]+')"/>'}).join('')+'</svg>');
    var svg=document.querySelector('.bg-circles'),narrow=matchMedia('(max-width:720px)');
    function layout(){
      var n=narrow.matches;
      svg.setAttribute('viewBox',n?'0 0 600 1300':'0 0 2000 889');
      circles.forEach(function(c){var el=svg.querySelector('circle.'+c[0]);el.setAttribute('cx',c[n?8:1]);el.setAttribute('cy',c[n?9:2]);el.setAttribute('r',c[n?10:3])});
    }
    narrow.addEventListener('change',layout);layout();
  }
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',start);else start();
})();
