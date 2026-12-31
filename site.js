'use strict';
(() => {
  const $=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>[...p.querySelectorAll(s)];
  const paths={
    grid:'<path fill="currentColor" stroke="none" d="M2 2h8.7v8.7H2zm11.3 0H22v8.7h-8.7zM2 13.3h8.7V22H2zm11.3 0H22V22h-8.7z"/>',
    list:'<path d="M3 5h18M3 12h18M3 19h18"/>',
    github:'<path fill="currentColor" stroke="none" d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6V20.6c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.3 1.2-3.2-.1-.2-.5-1.5.2-3.1 0 0 1-.3 3.2 1.2a11.7 11.7 0 0 1 5.9 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.6.3 2.9.2 3.1.8.9 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.5.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z"/>',
    play:'<path d="M6 3.8 Q6 2.5 7.5 3.25L21 11.2 Q22 12 21 12.8L7.5 20.75Q6 21.5 6 20.2Z" stroke="none" fill="currentColor"/>',
    previous:'<path d="m15 5-7 7 7 7"/>', next:'<path d="m9 5 7 7-7 7"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>',
    star:'<path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M4.2 19.8 19.8 4.2" stroke-width="3.4" stroke-linecap="butt"/>',
    award:'<circle cx="12" cy="8.4" r="6.3"/><path d="m7.9 13-1 9 5.1-3.4 5 3.4-1-9"/>',
    globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.6" ry="9.5"/><path d="M3 12h18"/>',
    detail:'<path d="M12 4v16M4 12h16"/>'
  };
  const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7">'+paths[k]+'</svg>';
  all('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
  const motion=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(hover: hover) and (pointer:fine)');
  const mod=(x,n)=>((x%n)+n)%n, clamp=(v,l,h)=>Math.min(Math.max(v,l),h), fmt=x=>String(x).padStart(2,'0');
  const anim=(el,frames,duration=420,delay=0,easing='cubic-bezier(.2,.78,.2,1)')=> {
    if(!motion.matches && el?.animate) return el.animate(frames,{duration,delay,easing,fill:'backwards'});
  };
  const header=$('.top');
  function pin(){header.classList.toggle('pinned',scrollY>40)}
  window.addEventListener('scroll',pin,{passive:true});pin();
  // The same project art peeks out of the résumé as a stack of prints.
  if(!$('#fan')){
    const projects=window.works||[];
    all('.cv-body section:first-child article h3 a').forEach((a,i)=>{
      const p=projects.find(p=>a.hash==='#'+p.id);if(!p)return;
      const article=a.closest('article'),deck=document.createElement('a');
      deck.className='folio-stack '+p.id;
      deck.href=a.href;deck.setAttribute('aria-label','查看'+p.title+'项目');deck.tabIndex=-1;
      const pics=p.gallery.slice(0,3).reverse();if(pics.length===1)pics.unshift(pics[0]);
      deck.innerHTML=pics.map(([file])=>'<img loading="lazy" src="assets/'+file+'" alt="">').join('');
      article.prepend(deck);
      anim(article,[{transform:'translateY(24px)',opacity:0},{transform:'none',opacity:1}],650,i*75);
    });
    return;
  }
  const audio=$('.notes');let synth=null,prevNote=0;
  function tone(i,soft=false){
    if(!synth||audio.getAttribute('aria-pressed')!=='true')return;
    const ts=synth.currentTime;
    if(ts-prevNote<.045&&ts>.1)return;
    prevNote=ts;
    const hz=220*Math.pow(2,[0,3,5,7,10,12,15,17,19,22,24][i%11]/12);
    [[1,.038,.74],[2,.010,.36],[3.002,.003,.2]].forEach(([m,vol,len])=>{
      const o=synth.createOscillator(),g=synth.createGain();
      o.type='sine';o.frequency.value=hz*m;
      g.gain.setValueAtTime(.0001,ts);g.gain.exponentialRampToValueAtTime(vol*(soft?.38:1),ts+.009);g.gain.exponentialRampToValueAtTime(.0001,ts+len);
      o.connect(g).connect(synth.destination);o.start(ts);o.stop(ts+len+.015);
      o.onended=()=>{o.disconnect();g.disconnect()};
    });
  }
  if(audio)audio.onclick=()=>{
    const on=audio.getAttribute('aria-pressed')!=='true';
    try{
      if(on){synth ||= new (window.AudioContext||window.webkitAudioContext)();synth.resume().catch(()=>{})}
      audio.setAttribute('aria-pressed',on);audio.title=on?'关闭交互音效':'开启交互音效';
      if(on)tone(current);
    }catch{audio.hidden=true}
  };


  const works=window.works, n=works.length, get=id=>works.find(p=>p.id===id);
  const ordered=['ninth-beat','tone','stay','cooky','shiftdesk','ling','mistwood','hunan','reed','makima'];
  const slides=ordered.map(get).filter(Boolean).concat(works.filter(p=>!ordered.includes(p.id)));
  const aLink=(p,cls='')=>{
    const [label,url,symbol]=p.action || [p.film?'观看影片':'查看设计','#'+p.id,p.film?'play':'detail'];
    return '<a class="access '+cls+'" href="'+url+'" '+(p.action?'target="_blank" rel="noopener noreferrer"':'data-case="'+p.id+'"')+' aria-label="'+p.title+'，'+label+'">'+icon(symbol)+'<span>'+label+'</span></a>';
  };
  // The public address is separate from the on-site screening. Keep
  // the domain visible while its launch status changes.
  function website(p){
    if(!p.site)return '';
    const {url,status}=p.site,host=new URL(url).hostname;
    const label=p.title+'官网，'+host+(status?'，'+status+'，暂未开放':'')+'，在新标签页打开';
    return '<span class="domain-entry"><a class="domain" href="'+url+'" target="_blank" rel="noopener noreferrer" aria-label="'+label+'" title="'+label+'">'+icon('globe')+'<span>'+host+'</span><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 12 12 2M3 2h9v9"/></svg></a>'+
      (status?'<span class="launch-state">'+status+'</span>':'')+'</span>';
  }
  const picture=(p,lazy=true)=>'<img alt="" draggable="false" '+(lazy?'loading="lazy" ':'')+'src="assets/'+p.cover+'">';
  const stage=$('.stage'), fan=$('#fan'), deck=$('.carousel'), detail=$('#case'), meter=$('.ticks');
  $('#total').textContent=fmt(n);$('.quantity').textContent=fmt(n);
  const ticks=slides.map((p,i)=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label','切换到'+p.title);meter.append(b);return b;
  });
  // A narrow piano roll opens onto the full index. Hide labels over the prints.
  const keyMap=document.createElement('span');keyMap.className='key-map';keyMap.setAttribute('aria-hidden','true');
  meter.parentElement.append(keyMap);
  let selectedKey=-1,heldKey=null,playedKey=-1;
  function lightKey(i){
    if(i===selectedKey)return;
    if(i>=0&&selectedKey!==i)tone(i,true);
    selectedKey=i;
    ticks.forEach((b,j)=>{
      const delta=i<0?9:Math.abs(i-j);b.style.setProperty('--lift',delta===0?1:delta===1?.62:delta===2?.23:0);
    });
    keyMap.classList.toggle('show',i>=0);
    if(i<0)return;
    keyMap.style.setProperty('--anchor',(i+.5)*100/n+'%');
    keyMap.innerHTML='<img src="assets/'+slides[i].cover+'" alt=""><strong>'+fmt(i+1)+'　'+slides[i].title+'</strong>';
  }
  function overKey(e){
    const r=meter.getBoundingClientRect();
    return clamp(Math.floor((e.clientX-r.x)/r.width*n),0,n-1);
  }
  ticks.forEach((b,i)=>{
    b.innerHTML='<i aria-hidden="true"></i>';
    b.style.setProperty('--level',[10,15,20,14,10,16,22,16,10,17,12][i]+'px');
    b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))lightKey(i)});
    b.onblur=()=>lightKey(-1);
    b.onclick=e=>{if(!e.detail)seek(i)};
  });
  meter.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    heldKey=e.pointerId;meter.setPointerCapture(heldKey);playedKey=overKey(e);
    lightKey(playedKey);seek(playedKey);
  };
  meter.onpointermove=e=>{
    const i=overKey(e);lightKey(i);
    if(e.pointerId===heldKey&&playedKey!==i){playedKey=i;seek(i)}
  };
  meter.onpointerup=meter.onpointercancel=e=>{heldKey=null;if(e.pointerType!=='mouse'||!meter.matches(':hover'))lightKey(-1)};
  meter.onpointerleave=()=>{if(heldKey===null)lightKey(-1)};
  // Reparent the same player as the image moves between gallery, screening, and case.
  const pool=new Map();
  const films={
    take(p,container,controls=false){
      if(!p.clip&&!p.film)return;
      let v=pool.get(p.id);
      if(!v){
        v=document.createElement('video');
        v.muted=true;v.loop=true;v.playsInline=true;v.preload='metadata';
        v.poster='assets/'+p.cover;
        v.addEventListener('timeupdate',()=>{
          if(!v.parentElement?.classList.contains('projection'))return;
          const ring=$('.cinema-key circle:last-child',cinema);
          if(ring&&v.duration)ring.style.strokeDashoffset=1-v.currentTime/v.duration;
        });
        v.src='assets/'+(p.film||p.clip);
        v.addEventListener('playing',()=>v.classList.add('show'));
        pool.set(p.id,v);
      }
      v.controls=controls;v.tabIndex=controls?0:-1;v.muted=true;
      v.setAttribute('aria-label',p.title+' · '+(p.film?'完整影片':'实机片段'));
      v.setAttribute('aria-hidden',!controls);
      if(controls)v.classList.remove('show');
      if(v.parentNode!==container){
        if(container.moveBefore&&v.isConnected&&container.isConnected)container.moveBefore(v,null);
        else container.append(v);
      }
      if(!motion.matches&&!document.hidden)v.play().catch(()=>{});
      return v;
    },
    put(v){
      if(!v)return;
      v.pause();v.muted=true;v.classList.remove('show');v.remove();
    }
  };
  function attachPreview(el,p){
    if(!p.clip&&!p.film){
      // Scrub across the print to leaf through related stills in the archive.
      if(p.gallery.length<2||!el.classList.contains('cover')||!fine.matches)return;
      const over=document.createElement('img'),bars=document.createElement('span');
      over.alt='';over.src='assets/'+p.cover;over.className='glimpse';over.draggable=false;bars.className='leaf-marks';
      bars.innerHTML=p.gallery.map(()=>'<i></i>').join('');
      el.insertBefore(over,el.lastChild);el.append(bars);
      let leaf=-1;
      const back=()=>{leaf=-1;over.classList.remove('shown');bars.classList.remove('visible')};
      el.onpointermove=e=>{
        if(motion.matches||mode!=='grid'||detail.open)return;
        const rect=el.getBoundingClientRect();
        const i=clamp(Math.floor((e.clientX-rect.x)/rect.width*p.gallery.length),0,p.gallery.length-1);
        if(i===leaf)return;
        leaf=i;bars.classList.add('visible');
        [...bars.children].forEach((it,j)=>it.classList.toggle('lit',i===j));
        if(i===0){over.classList.remove('shown');return}
        const url='assets/'+p.gallery[i][0],frame=new Image();frame.src=url;
        frame.decode().then(()=>{if(leaf===i){over.src=url;over.classList.add('shown')}}).catch(()=>{});
      };
      el.onpointerleave=back;el.addEventListener('preview-off',back);return;
    }
    const isCard=el.classList.contains('print'),holder=$('.shot',el)||el;
    let timer;
    function start(){
      clearTimeout(timer);
      if(motion.matches||!fine.matches||navigator.connection?.saveData)return;
      timer=setTimeout(()=>{
        if(!el.matches(':hover')||detail.open||el.hidden||isCard&&(el.tabIndex!==0||lastScreen>.01||drag))return;
        films.take(p,holder);
        if(el.classList.contains('cover'))holder.append($('.glass',holder));
      },380);
    }
    function stop(){
      clearTimeout(timer);
      const v=$('video',holder);
      if(!v)return;
      v.pause();v.classList.remove('show');
    }
    el.addEventListener('pointerenter',start);
    el.addEventListener('pointerleave',stop);
    el.addEventListener('preview-off',stop);
    el.addEventListener('preview-on',start);
  }
  const cards=slides.map((p,i)=>{
    const b=document.createElement('button');
    b.className='print '+p.id; b.type='button'; b.tabIndex=-1; 
    b.innerHTML='<span class="mount"><span class="shot">'+picture(p,false)+'</span></span>';
    b.addEventListener('click',()=>{if(performance.now()<ignoreUntil)return; if(i===current)openCase(p.id);else seek(i)});
    fan.append(b);attachPreview(b,p);return b;
  });

  let pos=0,target=0,current=-1,velocity=0,last=0,raf=0,drag=null,ignoreUntil=0,tiltX=0,tiltY=0,tx=0,ty=0,release=0;
  let roll=null;
  function brake(){
    if(!roll)return;
    roll=null;target=Math.round(pos);velocity=0;trigger();
  }
  const caption=$('.project-name'), counter=$('.current');
  const distance=(i,x)=>mod(i-x+n/2,n)-n/2;
  function select(index){
    if(index===current)return;
    const sign=Math.sign(distance(index,current))||1;
    if(current!==-1 && selectedKey<0)tone(index);
    stage.classList.remove('over-print');
    current=index;
    const p=slides[index];
    cards.forEach((card,i)=>{
      card.tabIndex=i===current?0:-1;
      card.setAttribute('aria-label',(i===current?'查看项目介绍，':'切换到')+slides[i].title);
      if(i!==current)card.dispatchEvent(new Event('preview-off'));
    });
    caption.innerHTML='<button class="title" data-case="'+p.id+'">'+p.title+'</button><span class="hair"></span>'+aLink(p)+website(p)+'<span class="project-hook">'+p.intro+'</span>';
    counter.textContent=fmt(current+1);
    ticks.forEach((b,i)=>b.setAttribute('aria-pressed',i===current));
    anim(counter,[{opacity:0,transform:'translateY('+sign*12+'px)'},{opacity:1,transform:'none'}],320);
    anim(caption,[{opacity:.1,transform:'translateY('+sign*10+'px)'},{opacity:1,transform:'none'}],400);
  }
  function seek(i){
    brake();
    target+=Math.round(distance(i,target));
    select(mod(target,n));trigger();if(lastScreen>0)updateStage();
  }
  function step(dir){seek(mod((roll?Math.round(pos):target)+dir,n))}
  function trigger(){if(!raf)raf=requestAnimationFrame(frame)}
  function frame(time){
    const dt=Math.min(34,Math.max(1,time-last||16.7))/1000;last=time;raf=0;
    if(!drag){
      if(roll&&!roll.settling&&time-roll.time>92){
        // A fast burst carries past release. A trackpad's slow native tail
        // or a single wheel notch simply snaps to the nearest work.
        const coast=roll.dir*clamp((roll.speed-5.5)*.12,0,1.4);
        target=Math.round(roll.goal+coast);roll.settling=true;
      }
      if(motion.matches){pos=target;velocity=0}
      else{
        // Critical damping keeps rapid clicks and touch flings continuous.
        const goal=roll&&!roll.settling?roll.goal:target;
        const x=pos-goal,k=roll?13:14,decay=Math.exp(-k*dt),u=(velocity+k*x)*dt;
        pos=goal+(x+u)*decay;velocity=(velocity-k*u)*decay;
        if(Math.abs(pos-goal)<.0006&&Math.abs(velocity)<.05){pos=goal;velocity=0}
      }
      if(roll){
        select(mod(Math.round(pos),n));
        if(motion.matches||roll.settling&&pos===target){
          roll=null;cards[current].dispatchEvent(new Event('preview-on'));
        }
      }
    }
    const blend=motion.matches?1:1-Math.exp(-dt*10);
    tiltX+=(tx-tiltX)*blend;tiltY+=(ty-tiltY)*blend;
    const mobile=innerWidth<720, tight=innerWidth<1050;
    const fanGap=mobile?57:tight?53:51;
    cards.forEach((el,i)=>{
      const d=distance(i,pos),a=Math.abs(d),sg=Math.sign(d);
      const visible=Math.min(4.65,n/2);
      const opacity=clamp((visible-a)*2.6,0,1);
      el.style.opacity=opacity;
      el.style.pointerEvents=opacity<.2?'none':'';
      const x=sg*(Math.min(a,1)*fanGap+Math.max(0,a-1)*(mobile?45:40)+Math.max(a-2,0)*9);
      const ang=sg*Math.min(22,a*(mobile?8.5:7.6));
      const y=Math.min(a,1)*6.2+Math.max(0,a-1)*14.5+Math.max(0,a-2)*8;
      const sc=1-.065*Math.min(a,2.8);
      const hot=Math.max(0,1-a);
      el.style.zIndex=String(1000-Math.round(a*150));
      el.style.transform='translate(-50%,-50%) translate3d('+x+'%,'+(y+release*(a*3+5))+'%,0) rotate('+ang+'deg) scale('+sc+') perspective(1000px) rotateY('+tiltX*hot*3+'deg) rotateX('+-tiltY*hot*3+'deg)';
    });
    if((!drag&&(roll||pos!==target))||Math.abs(tx-tiltX)>.001||Math.abs(ty-tiltY)>.001)trigger();
  }
  // Deal the portfolio from a single stack, then hand control to the spring.
  const entrances=new Set();
  select(0);frame(performance.now());
  cards.forEach((el,i)=>{
    const d=distance(i,0);
    if(Math.abs(d)>3.8)return;
    const pose=el.style.transform;
    const opening=anim(el,[{transform:'translate(-50%,-42%) rotate('+(-d*2)+'deg) scale(.92)'},{transform:pose}],870,95+Math.abs(d)*45,'cubic-bezier(.19,.76,.24,1)');
    if(opening){
      entrances.add(opening);
      const end=()=>opening.cancel();
      deck.addEventListener('pointerdown',end,{once:true});
      opening.finished.catch(()=>{}).finally(()=>{entrances.delete(opening);deck.removeEventListener('pointerdown',end)});
    }
  });
  $('.previous').onclick=()=>step(-1);$('.next').onclick=()=>step(1);
  deck.addEventListener('dragstart',e=>e.preventDefault());
  deck.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    brake();
    drag={x:e.clientX,y:e.clientY,origin:pos,t:e.timeStamp,last:e.clientX,v:0,id:e.pointerId,active:false,width:cards[0].offsetWidth};
    tx=ty=velocity=0;
  });
  deck.addEventListener('pointermove',e=>{
    if(drag&&e.pointerId===drag.id){
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.active){
        if(Math.abs(dx)<6 || Math.abs(dx)<Math.abs(dy))return;
        drag.active=true;deck.setPointerCapture(drag.id);
        deck.classList.add('dragging'); cards.forEach(c=>c.dispatchEvent(new Event('preview-off')));
      }
      const time=e.timeStamp;
      if(time>drag.t){drag.v=drag.v*.45+.55*(e.clientX-drag.last)/(time-drag.t);drag.t=time;drag.last=e.clientX}
      pos=drag.origin-dx/(drag.width*.62);
      select(mod(Math.round(pos),n));trigger();
    }else if(fine.matches&&!motion.matches){
      const b=cards[current].getBoundingClientRect();
      tx=clamp((e.clientX-b.left)/b.width-.5,-.7,.7);
      ty=clamp((e.clientY-b.top)/b.height-.5,-.7,.7);trigger();
    }
  });
  deck.addEventListener('pointerleave',()=>{tx=ty=0;trigger()});
  function releaseDrag(e){
    if(!drag || drag.id!==e.pointerId)return;
    if(drag.active){
      ignoreUntil=performance.now()+240;
      const speed=e.timeStamp-drag.t<90?-drag.v*1000/(drag.width*.62):0;
      velocity=clamp(speed,-5,5);target=Math.round(pos+velocity*.16);
      if(Math.abs(pos-drag.origin)>.16&&target===Math.round(drag.origin))target+=Math.sign(pos-drag.origin);
      select(mod(target,n));deck.classList.remove('dragging');
    }
    drag=null;trigger();
  }
  for(const k of ['pointercancel','pointerup','lostpointercapture'])window.addEventListener(k,releaseDrag);
  // Only take over the wheel while the gallery is parked at the page top.
  // A vertical gesture on a print remains a native, reversible page scroll.
  let reducedSum=0,reducedAt=0,zoomIntent=false,zoomTimer=0;
  let wheelCase=false,exitToIndex=false,edgeSum=0,edgeAt=0,guardUntil=0;
  function rollBy(delta,units,now){
    const dir=Math.sign(delta);
    const pixels=Math.abs(delta)*(units===1?32:units===2?100:1);
    const amount=dir*(pixels<72?pixels/110:pixels<=144?1:Math.min(pixels/120,3));
    lightKey(-1);
    if(motion.matches){
      if(now-reducedAt>155||Math.sign(reducedSum)!==dir)reducedSum=0;
      reducedAt=now;reducedSum+=amount;
      if(Math.abs(reducedSum)>=.72){step(dir);reducedSum=0}
      return;
    }
    if(roll&&roll.dir!==dir)brake();
    if(!roll||roll.settling){
      roll={goal:target,time:now,dir,speed:0,settling:false};
    }else{
      const speed=Math.min(16,Math.abs(amount)*1000/Math.max(12,now-roll.time));
      roll.speed+=(speed-roll.speed)*.52;
    }
    roll.goal=clamp(roll.goal+amount,pos-3.4,pos+3.4);
    roll.time=now;target=Math.round(roll.goal);trigger();
  }
  function cancelZoom(){
    zoomIntent=false;clearTimeout(zoomTimer);
  }
  // Keep the tail of a fast wheel gesture on the selected work. The
  // next gesture in the open project can still move on to the index.
  function stopAtProject(e){
    if(!zoomIntent||!e.cancelable||e.deltaY<=0)return false;
    const end=(stage.parentElement.offsetHeight-stage.offsetHeight)*.91;
    const dy=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1);
    if(end<1||scrollY+dy<end)return false;
    e.preventDefault();
    if(scrollY<end-1)window.scrollTo({top:end,behavior:'instant'});
    return true;
  }
  function afterZoom(){
    if(!zoomIntent)return;
    clearTimeout(zoomTimer);
    const span=stage.parentElement.offsetHeight-stage.offsetHeight;
    if(scrollY>span*1.09||motion.matches){cancelZoom();return}
    // Settle at the full-screen shot to enter the case.
    if(scrollY<span*.78)return;
    zoomTimer=setTimeout(()=>{
      cancelZoom();
      if(detail.open||motion.matches||document.hidden||
         scrollY<span*.78||scrollY>span*1.09)return;
      if(lastScreen<.96)remeasure();
      openCase(slides[current].id);
      wheelCase=detail.open;exitToIndex=false;edgeSum=0;edgeAt=0;
      guardUntil=performance.now()+400;
    },260);
  }
  function leaveWheelCase(e,now){
    if(!wheelCase||closing||now<guardUntil||document.fullscreenElement||
       $('dialog[open]',detail)||e.target.closest?.('input,select,textarea')||
       Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;
    const down=e.deltaY>0;
    const edge=down?scroll.scrollHeight-scroll.clientHeight-scroll.scrollTop<=1:scroll.scrollTop<=1;
    if(!edge){edgeSum=0;edgeAt=now;return}
    if(now-edgeAt>160||Math.sign(edgeSum)!==Math.sign(e.deltaY))edgeSum=0;
    edgeAt=now;edgeSum+=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?100:1);
    if(Math.abs(edgeSum)<62)return;
    e.preventDefault();exitToIndex=down;guardUntil=now+650;
    closeCase();
  }
  window.addEventListener('wheel',e=>{
    if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||drag||heldKey!==null)return;
    const now=performance.now();
    if(detail.open){leaveWheelCase(e,now);return}
    if(!e.deltaX&&!e.deltaY)return;
    const sideways=Math.abs(e.deltaX)>Math.abs(e.deltaY);
    const onRow=deck.contains(e.target);
    if(scrollY>1||lastScreen>.01){
      if(!sideways&&e.deltaY<0){cancelZoom();guardUntil=now+130}
      else if(zoomIntent&&!stopAtProject(e))afterZoom();
      return;
    }
    if(now<guardUntil&&!sideways&&e.deltaY<0){guardUntil=now+130;return}
    for(const animation of entrances)animation.cancel();
    if(!sideways&&onRow){
      brake();
      if(e.deltaY>0&&!motion.matches){zoomIntent=true;stopAtProject(e)}
      else cancelZoom();
      return;
    }
    if(!e.cancelable)return;
    cancelZoom();e.preventDefault();
    rollBy(sideways?e.deltaX:e.deltaY,e.deltaMode,now);
  },{passive:false});
  window.addEventListener('scroll',()=>{if(scrollY>1)brake();afterZoom()},{passive:true});
  for(const name of ['pointerdown','keydown','resize','blur'])window.addEventListener(name,cancelZoom);

  // Expand the selected print into an edge-to-edge screening as the page scrolls.
  const cinema=document.createElement('div');
  cinema.className='cinema';cinema.setAttribute('inert','');stage.append(cinema);
  let screening='',bounds={},lastScreen=0,stopped=false;
  function transport(p){
    if(!p.film&&!p.clip)return;
    const b=document.createElement('button');
    b.className='cinema-key';b.setAttribute('aria-label','暂停静音预览');
    b.innerHTML='<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" stroke="#ffffff6b" stroke-width="1" fill="none"/><circle cx="26" cy="26" r="24" stroke="currentColor" stroke-width="1.6" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 26 26)"/></svg><i></i>';
    b.onclick=()=>{
      const v=$('video',cinema);if(!v)return;
      stopped=!stopped;
      if(stopped)v.pause();else v.play().catch(()=>{});
      b.setAttribute('aria-label',stopped?'继续静音预览':'暂停静音预览');
      b.classList.toggle('paused',stopped);
    };
    $('.frame-actions',cinema).prepend(b);
  }
  function measure(){
    const W=stage.clientWidth,H=stage.clientHeight,cw=cards[0].offsetWidth,ch=cards[0].offsetHeight;
    bounds={x:(W-cw)/2,y:deck.offsetTop+(deck.offsetHeight-ch)/2,w:cw,h:ch,W,H};
  }
  function projectFilm(t){
    const p=slides[current],on=t>.008 && scrollY<stage.parentElement.offsetHeight && !motion.matches;
    if(on&&p.id!==screening){
      films.put($('video',cinema));screening=p.id;stopped=false;
      cinema.innerHTML='<div class="projection '+p.id+'">'+picture(p,false)+'</div><div class="frame-caption"><small>'+p.meta+'</small><h2>'+p.title+'</h2><p>'+p.intro+'</p><div class="frame-actions"><button data-case="'+p.id+'">查看项目</button>'+(p.action?aLink(p):'')+'</div></div>';
      transport(p);
      const title=$('.frame-caption h2',cinema);
      title.setAttribute('aria-label',p.title);title.innerHTML=[...p.title].map((c,i)=>'<span aria-hidden="true" style="--stagger:'+(i/p.title.length).toFixed(3)+'">'+(c===' '?'&nbsp;':c)+'</span>').join('');
    }
    if(!screening)return;
    const k=t*t*(3-2*t),{x,y,w,h,W,H}=bounds;
    const panel=$('.projection',cinema);
    if(!on||document.hidden||detail.open){
      const film=$('video',panel);
      if(film)film.pause();
    }else if((t>.18||$('video.show',cards[current])||$('video',panel))&&(p.clip||p.film)){
      if(!$('video',panel)){
        const v=films.take(p,panel);
        if(stopped)v.pause();
      }
      else {const v=$('video',panel);if(v.paused&&!stopped)v.play().catch(()=>{})}
    }
    if(t<=.008){
      films.put($('video',cinema));

      cinema.innerHTML='';cinema.removeAttribute('style');cinema.inert=true;screening='';
      if(!detail.open)cards[current].dispatchEvent(new Event('preview-on'));
      return;
    }
    cinema.style.cssText='left:'+x*(1-k)+'px;top:'+y*(1-k)+'px;width:'+(w+(W-w)*k)+'px;height:'+(h+(H-h)*k)+'px;opacity:'+clamp(t*18,0,1)+';border-radius:'+(1-t)*12+'px;--screen:'+clamp((t-.61)/.35,0,1);
    cinema.inert=t<.76;
    cinema.style.setProperty('--screen-dim',clamp((t-.44)/.42,0,1));
    cinema.style.setProperty('--poster','url("assets/'+p.cover+'")');
  }
  function updateStage(){
    const t=stageProgress;
    if(t<.008&&lastScreen>.008)stopped=false;
    projectFilm(t);
    if((t>.18)!==(lastScreen>.18)){
      for(const node of [deck,caption.parentElement,$('.stage-base')])node.inert=t>.18;
      if(t>.18)cards.forEach(c=>c.dispatchEvent(new Event('preview-off')));
    }
    lastScreen=t;
    stage.style.setProperty('--scroll',t);
    if(release!==t){release=t;trigger()}
  }
  let stageProgress=0,stageFrame=0,lastTime=0,offstage=false;
  const scrollTarget=()=>motion.matches?0:clamp(scrollY/Math.max((stage.parentElement.offsetHeight-stage.offsetHeight)*.8,1),0,1);
  function followScroll(time){
    stageFrame=0;
    const dt=clamp(time-lastTime,6,30),target=scrollTarget();
    lastTime=time;
    if(scrollY>=stage.parentElement.offsetHeight){
      if(offstage)return;

      offstage=true;
    }else offstage=false;
    stageProgress+=(target-stageProgress)*(1-Math.exp(-dt*.024));
    if(Math.abs(stageProgress-target)<.001||motion.matches||scrollY>stage.parentElement.offsetHeight)stageProgress=target;
    updateStage();
    if(stageProgress!==target)stageFrame=requestAnimationFrame(followScroll);
  }
  function remeasure(){measure();stageProgress=scrollTarget();updateStage()}
  window.addEventListener('resize',remeasure);
  window.addEventListener('scroll',()=>{
    if(!stageFrame){lastTime=performance.now()-12;stageFrame=requestAnimationFrame(followScroll)}
  },{passive:true});
  motion.addEventListener?.('change',remeasure);
  remeasure();
  $('.see-all').onclick=e=>{e.preventDefault();$('#archive').scrollIntoView({behavior:motion.matches?'instant':'smooth'});$('#archive-title').tabIndex=-1;$('#archive-title').focus({preventScroll:true})};
  $('[data-exhibit]').onclick=e=>{e.preventDefault();if(scrollY<10)$('#archive').scrollIntoView({behavior:motion.matches?'instant':'smooth'});else window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'})};

  const lens=document.createElement('span');lens.className='loupe';lens.setAttribute('aria-hidden','true');stage.append(lens);
  const lensLabel='<b>查看</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 19 19 5M6 5h13v13"/></svg>';
  lens.innerHTML=lensLabel;
  function resetLens(){stage.classList.remove('over-print')}
  deck.addEventListener('pointermove',e=>{
    if(!fine.matches||motion.matches||drag||lastScreen>.01||e.target.closest('.print')!==cards[current]){resetLens();return}
    const b=stage.getBoundingClientRect();
    lens.style.transform='translate3d('+(e.clientX-b.x)+'px,'+(e.clientY-b.y)+'px,0) translate(-50%,-50%)';
    stage.classList.add('over-print');
  });
  deck.addEventListener('pointerleave',resetLens);
  deck.addEventListener('pointerdown',resetLens);
  window.addEventListener('scroll',resetLens,{passive:true});
  all('.step,.close,.notes,.see-all,.pdf').forEach(el=>{
    el.addEventListener('pointermove',e=>{
      if(!fine.matches||motion.matches)return;
      const b=el.getBoundingClientRect();
      el.style.translate=(e.clientX-b.x-b.width/2)*.21+'px '+(e.clientY-b.y-b.height/2)*.24+'px';
    });
    el.addEventListener('pointerleave',()=>el.style.translate='');
  });
  // Seeded, multi-scale contour gives the transition a paper edge.
  const archive=$('.archive');
  const values=[.28,.53,.62,.23,.55,.71,.41,.52,.39,.59,.27,.68,.29];
  let seed=1983;
  function noise(){seed=seed*16807%2147483647;return seed/2147483647-.5}
  for(let pass=0;pass<6;pass++){
    for(let j=values.length-1;j>0;j--){
      values.splice(j,0,clamp((values[j-1]+values[j])/2+.31*noise()*Math.pow(.78,pass),.025,.93));
    }
  }
  archive.style.setProperty('--edge','polygon('+values.map((x,i)=>(i*100/(values.length-1)).toFixed(3)+'% '+(x*100).toFixed(1)+'%').join(',')+',100% 100%,0 100%)');
  const gallery=$('#cards'),filters=$('#filters');
  let category='全部',mode='grid';
  const groups=['全部',...new Set(works.map(p=>p.group))];
  const ink=document.createElement('span');ink.className='ink';filters.append(ink);
  function moveInk(){
    const b=$('button[aria-pressed="true"]',filters);
    if(b){ink.style.transform='translateX('+b.offsetLeft+'px)';ink.style.width=b.offsetWidth+'px'}
  }
  const buttons=groups.map(g=>{
    const b=document.createElement('button');b.textContent=g;b.onclick=()=>{if(category===g)return;category=g;refresh()};filters.append(b);return b;
  });
  const items=works.map(p=>{
    const a=document.createElement('article');a.className='work '+p.id;
    a.innerHTML='<button class="cover" data-case="'+p.id+'" aria-label="查看'+p.title+'项目介绍">'+picture(p)+'<span class="glass">查看项目</span></button>'+
      '<div class="info"><h3><button data-case="'+p.id+'">'+p.title+'</button></h3><p>'+p.intro+'</p><small>'+p.meta+'</small>'+website(p)+'</div>'+aLink(p);
    gallery.append(a);const cover=$('.cover',a);attachPreview(cover,p);
    cover.addEventListener('pointermove',e=>{
      if(!fine.matches||motion.matches||mode==='list')return;
      const b=cover.getBoundingClientRect();

      $('.glass',cover).style.translate=((e.clientX-b.left)-b.width*.5)*.69+'px '+((e.clientY-b.top)-b.height*.5)*.69+'px';
    });
    cover.addEventListener('pointerleave',()=>$('.glass',cover).style.translate='');return a;
  });
  function refresh(first=false){
    const anchor=window.scrollY;
    const prev=items.map(el=>el.getBoundingClientRect());
    gallery.className=mode;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',groups[i]===category));moveInk();
    all('.modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
    items.forEach((el,i)=>{el.hidden=category!=='全部'&&category!==works[i].group;if(el.hidden)$('.cover',el).dispatchEvent(new Event('preview-off'))});
    const rects=items.map(el=>el.getBoundingClientRect());
    let shown=0;
    items.forEach((el,i)=>{
      if(el.hidden)return;
      if(!first){
        const a=prev[i],b=rects[i];
        anim(el,[{transform:a.width?'translate('+(a.x-b.x)+'px,'+(a.y-b.y)+'px) scale('+clamp(a.width/b.width,.75,1.22)+')':'translateY(30px) scale(.93)',opacity:a.width?.6:0},{transform:'none',opacity:1}],500,shown*24);
      }
      shown++;
    });
    if(!first&&Math.abs(window.scrollY-anchor)>1)window.scrollTo({top:anchor,behavior:'instant'});
    $('#count').textContent=category+'，'+shown+' 个项目';
  }
  all('.modes button').forEach(b=>b.onclick=()=>{if(mode!==b.dataset.mode){mode=b.dataset.mode;refresh()}});
  refresh(true);window.addEventListener('resize',moveInk);document.fonts.ready.then(moveInk);
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){anim(e.target,[{opacity:0,transform:'translateY(45px)'},{opacity:1,transform:'none'}],700);io.unobserve(e.target)}}),{threshold:.03});
    items.forEach(el=>io.observe(el));
  }

  const scroll=$('.case-scroll',detail);
  let openId='',controller,returnFocus,closing=false;
  function renderCase(p){
    controller?.destroy();openId=p.id;
    const index=works.indexOf(p),next=works[(index+1)%n];
    // The PDF follows projects.js after the cover and index, independently of the fan order.
    const pdfPage=index+3;
    scroll.innerHTML='<div class="case-layout '+p.id+'"><div class="media"></div>'+
      '<article class="copy"><small>'+p.meta+'</small><h2 id="case-title">'+p.title+'</h2><div class="role">'+p.role+'</div>'+
      (p.award?'<div class="prize">'+icon('award')+p.award+'</div>':'')+
      (p.lead?'<h3 class="case-lead">'+p.lead+'</h3>':'')+
      p.story.map(t=>'<p>'+t+'</p>').join('')+(p.note?'<p class="play-note">'+p.note+'</p>':'')+
      website(p)+
      '<div class="case-links">'+(p.action?aLink(p,'solid'):p.film?'<button class="access solid watch">'+icon('play')+'全屏观看</button>':'<a href="portfolio.pdf#page='+pdfPage+'" target="_blank" rel="noopener" class="access solid" title="'+p.title+' · 作品集第 '+pdfPage+' 页">阅读案例 PDF</a>')+
      (p.id==='stay'?'<button class="access watch">'+icon('play')+'全屏观看</button>':'')+
      (p.source?'<a href="'+p.source+'" target="_blank" rel="noopener" class="access">'+icon('github')+'查看源码</a>':'')+'</div>'+
      '<button class="another" data-case="'+next.id+'">下一个项目 <b>'+next.title+'</b></button></article></div>';
    controller=window.caseMedia($('.media',scroll),p,films,anim);
    if($('.watch',scroll))$('.watch',scroll).onclick=()=>controller.watch();
    scroll.scrollTop=0;
    anim($('.copy',scroll),[{transform:'translateY(30px)',opacity:0},{opacity:1,transform:'none'}],550,130);
  }
  function openingBounds(id){
    const o=window.scrollY+innerHeight*.67>stage.parentElement.offsetHeight?$('.work.'+id+' .cover'):lastScreen>.6?cinema:cards[slides.findIndex(p=>p.id===id)];
    if(!o)return;
    const r=o.getBoundingClientRect();
    if(!r.height||r.bottom<=0||r.top>innerHeight||r.right<0||r.left>innerWidth)return;
    return r;
  }
  function aperture(b){
    const top=Math.max(0,b.top),left=Math.max(0,b.left),right=Math.max(0,innerWidth-b.right),bottom=Math.max(0,innerHeight-b.bottom);
    return 'inset('+top+'px '+right+'px '+bottom+'px '+left+'px round 9px)';
  }
  const full='inset(0px 0px 0px 0px round 0px)';
  function openCase(id,fromHistory=false){
    const p=get(id);if(!p||closing)return;
    brake();cancelZoom();
    const wasOpen=detail.open,origin=wasOpen||fromHistory?null:openingBounds(id);
    if(!wasOpen){
      stage.classList.remove('over-print');lightKey(-1);
      returnFocus=document.activeElement;
      all('video').forEach(v=>{if(pool.get(id)!==v){v.pause();v.classList.remove('show')}});
      detail.showModal();document.body.classList.add('in-case');
      anim(detail,[{clipPath:origin?aperture(origin):'inset(9% 9% 9% 9% round 14px)',opacity:.45},{clipPath:full,opacity:1}],580);
    }
    renderCase(p);
    const frame=$('.main-image',scroll),dest=frame.getBoundingClientRect();
    if(origin){
      const place='translate('+(origin.x+origin.width*.5-dest.x-dest.width*.5)+'px,'+(origin.y+origin.height*.5-dest.y-dest.height*.5)+'px) scale('+(origin.width/dest.width)+','+(origin.height/dest.height)+')';
      frame.getAnimations().forEach(a=>a.cancel());
      anim(frame,[{transform:place},{transform:'none'}],585);
    }else if(wasOpen){
      anim($('.media',scroll),[{opacity:.15,transform:'translateX(5%)'},{opacity:1,transform:'none'}],520);
    }
    if(!fromHistory){
      const back=wasOpen?!!history.state?.project:true;
      try{ history[wasOpen?'replaceState':'pushState'](back?{project:id}:null,'','#'+id) }
      catch { location.hash=id }
    }else{
      const index=slides.indexOf(p);target=pos=index;select(index);trigger();
    }
  }
  async function dismiss(){
    if(!detail.open||closing)return;closing=true;
    const fromWheel=wheelCase,toIndex=exitToIndex;
    wheelCase=false;exitToIndex=false;
    all('video',detail).forEach(v=>v.pause());
    const origin=openingBounds(openId);
    const leave=anim(detail,[{opacity:1,clipPath:full},{opacity:0,clipPath:origin?aperture(origin):'inset(3% 3% 3% 3% round 12px)'}],335);
    if(leave)await leave.finished.catch(()=>{});
    controller?.destroy();controller=null;detail.close();scroll.innerHTML='';document.body.classList.remove('in-case');closing=false;openId='';
    if(!returnFocus?.closest('[inert]'))returnFocus?.focus({preventScroll:true});
    updateStage();
    if(fromWheel){
      const behavior=motion.matches?'instant':'smooth';
      guardUntil=performance.now()+640;
      if(toIndex)$('#archive').scrollIntoView({behavior});
      else window.scrollTo({top:0,behavior});
    }
  }
  function closeCase(){
    if(history.state?.project)history.back();
    else{try{history.replaceState(null,'',location.href.split('#')[0])}catch{location.hash=''}dismiss()}
  }
  function route(){
    const name=location.hash.slice(1);
    if(get(name)){if(name!==openId)openCase(name,true)}else dismiss();
  }
  window.addEventListener('popstate',route);window.addEventListener('hashchange',route);
  detail.addEventListener('cancel',e=>{e.preventDefault();closeCase()});
  $('.close',detail).onclick=closeCase;
  document.addEventListener('click',e=>{
    const link=e.target.closest('[data-case]');

    if(!link)return;e.preventDefault();openCase(link.dataset.case);
  });
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.closest?.('video,input,select,textarea,.model-host'))return;
    const dir=e.key==='ArrowRight'?1:-1;
    if(detail.open){if(controller?.key(dir))e.preventDefault()}
    else if(scrollY<stage.parentElement.offsetHeight-stage.offsetHeight*.45){e.preventDefault();step(dir)}
  });
  window.addEventListener('pagehide',()=>{all('video').forEach(v=>v.pause())});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)all('video').forEach(v=>v.pause());
    else if(!detail.open)updateStage();
  });
  route();
})();
