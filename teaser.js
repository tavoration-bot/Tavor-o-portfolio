/* Card teasers. In each card the window stays put and one panel comes out of it.
   A teaser plays TWICE, then rests on the first screen and nothing runs.
   One clock per teaser (t, in ms) drives everything through draw(), so any frame can be shown on its own. */
(function(){
  var RUNS=2,HOLD=700,OUT=600,LEAD=-250;
  var still=matchMedia('(prefers-reduced-motion: reduce)');
  function cl(v){return v<0?0:v>1?1:v}
  function io(v){return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2}
  function oq(v){return 1-Math.pow(1-v,4)}
  function mix(a,b,v){return a+(b-a)*v}

  /* The clock and the controls. skin(P) returns {end, layout(), draw(at,out)} */
  function Player(P,skin){
    var shot=P.querySelector('.shot'),btn=P.querySelector('.pause');
    var t=LEAD,out=0,left=0,leaving=false,playing=false,seen=true,raf=0,last=0,timer=0;
    function at(a,b){return cl((t-a)/(b-a))}
    function draw(){skin.draw(at,out)}
    function layout(){if(!P.hidden&&shot.offsetWidth)skin.layout()}
    function tick(now){
      raf=0;var d=Math.min(50,now-last);last=now;
      if(leaving){
        out=Math.min(1,out+d/OUT);
        if(out===1){leaving=false;out=0;left--;t=LEAD;if(left<=0){playing=false;label()}}
      }else if(playing)t=Math.min(skin.end,t+d);
      draw();
      if(leaving||playing&&t<skin.end)go();
      else if(playing)timer=setTimeout(function(){leaving=true;go()},HOLD);
    }
    function go(){if(!raf&&seen){last=performance.now();raf=requestAnimationFrame(tick)}}
    function halt(){cancelAnimationFrame(raf);raf=0;clearTimeout(timer)}
    function label(){btn.classList.toggle('off',!playing);btn.setAttribute('aria-label',playing?'Stop animation':'Play animation')}
    function start(n){if(P.hidden||playing&&!leaving)return;halt();leaving=false;out=0;t=LEAD;left=n||RUNS;playing=true;label();layout();draw();go()}
    function stop(){if(!playing)return;halt();left=1;leaving=true;go()}   /* whatever is open fades out */
    function reset(){halt();playing=leaving=false;out=0;t=LEAD;label();layout();draw()}
    function relay(){layout();draw()}
    btn.addEventListener('click',function(){playing?stop():start()});
    shot.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&!playing&&!still.matches)start(1)});
    if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[e.length-1].intersectionRatio>=.6;if(!seen)halt();else if(playing&&!raf){clearTimeout(timer);go()}},{threshold:[0,.6]}).observe(shot);   /* runs only while most of the window is on screen */
    addEventListener('resize',relay);if(document.fonts)document.fonts.ready.then(relay);
    P.querySelectorAll('img').forEach(function(im){if(!im.complete)im.addEventListener('load',relay)});
    label();relay();
    return{panel:P,start:start,reset:reset,halt:halt,seek:function(ms){halt();playing=true;leaving=false;out=0;t=ms;layout();draw()}};
  }
  /* how strongly a click shows: --hit rises and falls with it, --grow spreads */
  function hits(el,list,at){
    var h=0,g=0;
    list.forEach(function(c){var a=at(c-90,c+380);if(a>0&&a<1){h=Math.sin(Math.PI*Math.pow(a,.6));g=oq(a)}});
    el.style.setProperty('--hit',h);el.style.setProperty('--grow',g);
  }
  function place(el,box,x,y,s,fx,fy){var ox=el.offsetWidth*fx,oy=el.offsetHeight*fy;while(el!==box){ox+=el.offsetLeft;oy+=el.offsetTop;el=el.offsetParent}return[x+s*ox,y+s*oy]}

  /* DESKTOP SCREEN: a window with one panel that comes out of it.
     spec: end (ms), clicks (ms), button [x,y,w,h] on the 1440px screen that opens the panel,
     moves(pop) -> [[from,to,element,fx,fy],...] cursor stops inside the panel, swap [ms] when view 1 gives way to view 2,
     away [ms] (optional) when the cursor leaves, scene(pop) -> function(at) that draws what happens inside the panel */
  function Screen(P,spec){
    var $=function(s){return P.querySelector(s)},shot=$('.shot'),img=$('.screen'),veil=$('.veil'),press=$('.press'),pop=$('.pop'),cur=$('.cursor'),btn=$('.pause'),v1=pop.querySelector('.v1'),v2=pop.querySelector('.v2');
    var B=spec.button,moves=spec.moves(pop),scene=spec.scene(pop),g=null;
    return Player(P,{end:spec.end,
      layout:function(){
        var wide=innerWidth>980,L=shot.offsetLeft,T=shot.offsetTop,W=shot.offsetWidth,H=shot.offsetHeight;
        var k=W/1440,ph=pop.offsetHeight,s=wide?1.04*H/548:Math.min(.95,W*.8/440),x=L+W+(wide?-40:8)-440*s;
        var y=T+H+(wide?46:8)-ph*s;   /* wide: the panel hangs a little below the card; phone: it stops above the button */
        g={s:s,x:x,y:y,bx:L+(B[0]+B[2]/2)*k,by:T+(B[1]+B[3]/2)*k,sx:L+W*.56,sy:T+H*.86,pts:moves.map(function(m){return[m[0],m[1],place(m[2],pop,x,y,s,m[3],m[4])]})};
        press.style.cssText='left:'+(B[0]*k-2)+'px;top:'+(B[1]*k-2)+'px;width:'+(B[2]*k+4)+'px;height:'+(B[3]*k+4)+'px;opacity:0';
        btn.style.left=L+10+'px';btn.style.top=T+H-38+'px';
      },
      draw:function(at,out){
        if(!g)return;
        var o=1-io(out),m1=io(at(500,1500)),open=oq(at(1780,2580)),dip=1;
        spec.clicks.forEach(function(c){dip-=.14*Math.sin(Math.PI*at(c-120,c+120))});
        var x=mix(g.sx,g.bx+2,m1)-Math.sin(Math.PI*m1)*14,y=mix(g.sy,g.by+2,m1);
        g.pts.forEach(function(p){var m=io(at(p[0],p[1]));x=mix(x,p[2][0],m);y=mix(y,p[2][1],m)});
        cur.style.opacity=at(400,800)*o*(spec.away?1-at(spec.away,spec.away+300):1);
        cur.style.transform='translate('+x+'px,'+y+'px) scale('+dip+')';
        hits(cur,spec.clicks,at);
        press.style.opacity=Math.sin(Math.PI*at(1350,2250))*o;
        veil.style.opacity=.52*open*o;
        pop.style.opacity=cl(open*1.5)*o;
        pop.style.transform='translate('+mix(mix(g.bx,g.x,.8),g.x,open)+'px,'+(mix(mix(g.by,g.y,.8),g.y,open)+6*out)+'px) scale('+mix(.8,1,open)*g.s+')';
        var lv=at(spec.swap,spec.swap+210),sw=oq(at(spec.swap+190,spec.swap+640));
        v1.style.opacity=1-lv;v1.style.transform='translateX('+(-14*lv)+'px)';
        v2.style.opacity=sw;v2.style.transform='translateX('+(18*(1-sw))+'px)';
        scene(at);
      }
    });
  }

  /* PHONE: the middle phone grows and steps out of the window, and a finger taps through its screens.
     spec: end, slides [ms,...] when screen 2, 3, 4 slide in, taps [[ms,x,y],...] on the 375px screen (two more numbers: where the finger waits after it), scene(phone) -> function(at) */
  function Phone(P,spec){
    var $=function(s){return P.querySelector(s)},shot=$('.shot'),phone=$('.phone'),face=$('.phone__s'),scr=[].slice.call(P.querySelectorAll('.scr')),tap=$('.tap'),btn=$('.pause'),sl=$('.side--l'),sr=$('.side--r');
    var times=spec.taps.map(function(p){return p[0]}),scene=spec.scene(phone),g=null,first=spec.taps[0][0],end=spec.taps[spec.taps.length-1][0];
    return Player(P,{end:spec.end,
      layout:function(){
        var wide=innerWidth>980,L=shot.offsetLeft,T=shot.offsetTop,W=shot.offsetWidth,H=shot.offsetHeight,s=wide?.8*H/548:Math.max(.53,Math.min(.8,(H-16)/583));
        g={wide:wide,s:s,S:wide?s*1.08:s,mid:L+W/2,y:T+(wide?14:16),H:phone.offsetHeight};   /* s: size at rest, S: size when it is out */
        g.cut=Math.min(g.H,(T+H-g.y)/s);   /* how much of the phone shows while it stands in the window */
        btn.style.left=L+10+'px';btn.style.top=T+H-38+'px';
      },
      draw:function(at,out){
        if(!g)return;
        var o=1-io(out),up=io(at(0,650))*o,cut=mix(g.cut,g.H,g.wide?up:0),s=mix(g.s,g.S,up);
        phone.style.transform='translate('+(g.mid-375*s/2)+'px,'+g.y+'px) scale('+s+')';
        var rb=cut>=g.H-1?34:34*cl((cut-g.cut)/(g.H-g.cut||1)*3);
        face.style.clipPath='inset(0 0 '+(g.H-cut)+'px 0 round 34px 34px '+rb+'px '+rb+'px)';
        sl.style.opacity=sr.style.opacity=1-.55*up;
        sl.style.transform='translate('+(-8*up)+'px,'+10*up+'px)';sr.style.transform='translate('+8*up+'px,'+10*up+'px)';
        /* screens slide in from the left, the way a right-to-left app moves forward */
        scr.forEach(function(e,i){if(i){var v=oq(at(spec.slides[i-1],spec.slides[i-1]+520));e.style.transform='translateX('+(-103*(1-v))+'%)';e.style.opacity=o;e.style.visibility=v?'':'hidden'}
          if(i<scr.length-1)scr[i].firstElementChild.style.transform='translateX('+18*oq(at(spec.slides[i],spec.slides[i]+520))*o+'%)'});
        var x=250,y=560,dip=1;
        spec.taps.forEach(function(p,i){var a=i?Math.max(spec.taps[i-1][0]+180,p[0]-520):p[0]-800,m=io(at(a,p[0]-60));x=mix(x,p[1],m);y=mix(y,p[2],m);if(p[3]){m=io(at(p[0]+350,p[0]+950));x=mix(x,p[3],m);y=mix(y,p[4],m)}dip-=.22*Math.sin(Math.PI*at(p[0]-110,p[0]+130));});
        tap.style.opacity=at(first-800,first-500)*(1-at(end+200,end+500))*o;
        tap.style.transform='translate('+x+'px,'+y+'px) scale('+dip+')';hits(tap,times,at);
        scene(at);
      }
    });
  }

  /* CORO: the AI panel explains the threat, the user opens it, picks two of three actions and applies them */
  var coro=Screen(document.getElementById('panel-coro'),{
    end:8900,clicks:[1680,4680,6300,7250,8350],button:[1289,43,94,34],swap:4760,
    moves:function(p){var a=p.querySelectorAll('.act');return[[3500,4450,p.querySelector('.gap'),.66,.62],[5450,6200,a[1].firstChild,.6,.6],[6600,7150,a[2].firstChild,.6,.6],[7500,8250,p.querySelector('.apply'),.62,.6]]},
    scene:function(p){
      var lines=[].slice.call(p.querySelectorAll('.ln,.src')),acts=p.querySelectorAll('.act'),apply=p.querySelector('.apply');
      return function(at){
        lines.forEach(function(l,i){var v=oq(at(2250+i*170,2750+i*170));l.style.opacity=v;l.style.transform='translateY('+(1-v)*5+'px)'});
        p.style.setProperty('--hov',io(at(4250,4550)));
        acts[1].style.setProperty('--on',oq(at(6300,6550)));acts[2].style.setProperty('--on',oq(at(7250,7500)));
        apply.style.transform='scale('+(1-.025*Math.sin(Math.PI*at(8230,8600)))+')';
        apply.style.background=at(8000,8250)>0?'#4a4684':'';
      };
    }
  });

  /* PROCUREMENT DESK: a need in plain words, AI suggests the category, then the approval route runs step by step */
  var gov=Screen(document.getElementById('panel-gov'),{
    end:9300,   /* the full route stays on screen for a moment before it fades */
    clicks:[1680,2950,3900],button:[1258,88,150,36],swap:4850,away:4700,
    moves:function(p){return[[2350,2850,p.querySelector('.ask__f'),.2,.62],[3400,3800,p.querySelector('.ask__b'),.55,.62]]},
    scene:function(p){
      var typed=p.querySelector('.typed'),caret=p.querySelector('.caret'),ask=p.querySelector('.ask__b'),cat=p.querySelectorAll('.cat')[2];
      var nodes=p.querySelectorAll('.node'),rail=p.querySelectorAll('.rail i'),revs=p.querySelectorAll('.revs span');
      var TEXT='Structural works',STEP=[5550,7350,8500],LINE=[[5900,6450],[7700,8350]],REV=[6500,6730,6960];
      return function(at){
        var n=Math.round(TEXT.length*at(3030,3480)),s=TEXT.slice(0,n);
        if(typed.textContent!==s)typed.textContent=s;
        caret.style.opacity=at(2950,2960)-at(3900,3910);
        ask.style.background=at(3650,3800)>0&&at(4150,4250)<1?'#e6dbd8':'';
        ask.style.transform='scale('+(1-.05*Math.sin(Math.PI*at(3780,4150)))+')';
        cat.style.setProperty('--on',oq(at(4150,4500)));
        nodes.forEach(function(d,i){var a=STEP[i];d.style.setProperty('--on',oq(at(a,a+350)));d.style.setProperty('--ck',io(at(a+130,a+430)));d.style.setProperty('--ring',.3*Math.sin(Math.PI*at(a,a+650)))});
        rail.forEach(function(d,i){d.style.setProperty('--on',io(at(LINE[i][0],LINE[i][1])))});
        revs.forEach(function(d,i){d.style.setProperty('--on',oq(at(REV[i],REV[i]+320)))});
      };
    }
  });

  /* WELLCHECK: the inspector goes from today's plan to the facility, makes each check with one tap, and the report is sent */
  var well=Phone(document.getElementById('panel-well'),{
    end:8300,slides:[1750,3050,6250],taps:[[1600,187,399],[2900,187,260],[4050,290,241],[4700,290,364],[5350,275,487]],
    scene:function(p){
      var picks=p.querySelectorAll('.pick'),bars=p.querySelectorAll('.bar'),fwd=p.querySelector('.fwd'),shield=p.querySelector('.shield'),T=[4050,4700,5350];
      return function(at){
        picks.forEach(function(e,i){e.style.setProperty('--on',oq(at(T[i],T[i]+280)))});
        bars.forEach(function(e,i){e.style.setProperty('--on',io(at(5600+i*190,5850+i*190)))});
        fwd.style.setProperty('--on',at(5500,5750));
        var v=at(6550,7150),b=1+2.200*Math.pow(v-1,3)+1.200*Math.pow(v-1,2);   /* a small overshoot */
        shield.style.opacity=cl(v*3);shield.style.transform='scale('+(.55+.45*b)+')';
      };
    }
  });

  /* JUST SAY KNOW: how are you today? Two feelings, a few words of her own, and on to the next step */
  var jsk=Phone(document.getElementById('panel-jsk'),{
    end:7000,slides:[],taps:[[1550,111,154],[2500,310,231],[3450,92,500],[6150,70,560]],
    scene:function(p){
      var $=function(q){return p.querySelector(q)},roll=$('.roll'),chips=[$('.c1'),$('.c2')],line=$('.line'),typed=$('p span'),caret=$('u'),next=$('.next');
      var TEXT='אני קצת לחוצה מהערב',T=[1550,2500];
      return function(at){
        chips.forEach(function(e,i){e.style.setProperty('--on',oq(at(T[i],T[i]+300)));e.style.setProperty('--pop',Math.sin(Math.PI*at(T[i],T[i]+360)))});
        var s=TEXT.slice(0,Math.round(TEXT.length*at(3750,4950)));
        if(typed.textContent!==s)typed.textContent=s;
        line.style.opacity=at(3480,3600);caret.style.opacity=at(3550,3560)-at(5250,5260);
        roll.style.transform='translateY('+(-129*io(at(5050,5800)))+'px)';   /* the screen is longer than the phone: it scrolls down to the button */
        next.style.setProperty('--on',oq(at(6150,6400)));
      };
    }
  });

  /* BIT: the number is checked and the app says whose it is, then the transfer waits while the clock runs */
  var bit=Phone(document.getElementById('panel-bit'),{
    end:8000,slides:[1950,4900],taps:[[1700,250,300,285,470],[4650,250,555]],
    scene:function(p){
      var $=function(q){return p.querySelector(q)},p1=$('.press1'),p2=$('.press2'),banner=$('.banner'),ring=$('.ring'),clock=$('.clock');
      return function(at){
        p1.style.setProperty('--on',Math.sin(Math.PI*at(1650,2050)));p2.style.setProperty('--on',Math.sin(Math.PI*at(4600,5000)));
        var v=at(2500,3050),b=1+2.200*Math.pow(v-1,3)+1.200*Math.pow(v-1,2);
        banner.style.opacity=cl(v*2.5);banner.style.transform='scale('+(.86+.14*b)+')';
        ring.style.setProperty('--on',Math.sin(Math.PI*at(5450,6650)));
        var s='09:5'+(9-(at(6000,6001)+at(7000,7001)));
        if(clock.textContent!==s)clock.textContent=s;
      };
    }
  });

  var all=[coro,gov,well,jsk,bit];
  function of(panel){return all.filter(function(x){return x.panel===panel})[0]}
  window.cardTeasers={start:function(panel){var x=of(panel);if(x&&!still.matches)x.start()},reset:function(){all.forEach(function(x){x.reset()})},coro:coro,gov:gov,well:well,jsk:jsk,bit:bit};
  /* Choosing a tab brings the tabs and the whole card into view together. */
  document.querySelector('.tabs').addEventListener('click',function(e){
    if(!e.isTrusted||!e.target.closest('.tab'))return;
    var top=this.getBoundingClientRect().top,bottom=document.querySelector('.card').getBoundingClientRect().bottom,head=document.querySelector('.site-header'),under=(head?head.getBoundingClientRect().bottom:76)+12;
    if(bottom>innerHeight&&top>under)scrollBy({top:Math.min(top-under,bottom-innerHeight+16),behavior:still.matches?'auto':'smooth'});
  });

  /* Pictures of the tabs that are not open load after the page itself is done. */
  function rest(){document.querySelectorAll('.panel img[loading="lazy"]').forEach(function(im){im.loading='eager'})}
  function idle(){'requestIdleCallback' in window?requestIdleCallback(rest,{timeout:3000}):setTimeout(rest,1200)}
  if(document.readyState==='complete')idle();else addEventListener('load',idle);

  /* CLICK: the screen in the card grows into the first screen of the case study. The browser does it (view transition between pages,
     styled in shared/header.css); here the screen only gets its name. Where that is missing, the link simply opens. */
  var root=document.documentElement,named=null;
  all.forEach(function(x){
    var P=x.panel,screen=P.querySelector('.phone__s')||P.querySelector('.screen'),warm=false;
    P.querySelectorAll('a.open,a.go').forEach(function(a){
      a.addEventListener('pointerenter',function(){if(warm)return;warm=true;var l=document.createElement('link');l.rel='prefetch';l.href=a.href;document.head.appendChild(l)});
      a.addEventListener('click',function(e){
        if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||still.matches||!('onpageswap' in window))return;
        x.reset();named=screen;screen.style.viewTransitionName='case-screen';root.setAttribute('data-zoom','');
        try{sessionStorage.setItem('case-zoom','1')}catch(err){}
      });
    });
  });
  addEventListener('pageshow',function(){root.removeAttribute('data-zoom');if(named)named.style.viewTransitionName='';named=null;try{sessionStorage.removeItem('case-zoom')}catch(err){}});
})();
