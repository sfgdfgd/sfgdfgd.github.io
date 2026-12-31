'use strict';
(()=>{
  const chapters = {
    'ninth-beat':[
      [0,'踏上琴弦','沿着发光的音轨穿过琴弓'],
      [5.8,'跃过声波','跳过交错的光束，穿过金色大门'],
      [16.6,'乐器世界','钢琴、八音盒与钟楼接连亮相'],
      [21.4,'回声解谜','琴弦、鼓面与音符机关轮番切换'],
      [28.4,'双人合奏','机械乐师奏响琴键，两位调律师同台']
    ],
    stay:[
      [0,'水世界','海底隧道里，追兵越近，黄蛙笑得越响。'],
      [5,'机场','登机口前来一段「摇摆快步」，转身就跑。'],
      [9.5,'家具城','绕过立柱，用「翻掌弹步」逗一逗追兵。'],
      [14,'歌剧院','「原舞连跳」接起跳，感染者扑了个空。'],
      [19,'谢幕','冲上主舞台，再来一次捧腹大笑。']
    ],
    tone:[
      [0,'同图换光','海鸥人像从蓝天变为夕照'],
      [4.4,'手机选片','用手机选图，交给电脑处理'],
      [8,'风格比色','选择参考图、调整强度，对比 25 款风格'],
      [17,'人像补光','拖动分界线，对比侧光和逆光修图'],
      [32,'原图导出','用手机下载原尺寸 PNG 或 JPG']
    ],
    reed:[
      [0,'消息与灵感','群聊、日程和图片汇入 Reed'],
      [4,'群聊简报','从拍摄邀约中提取报名截止时间'],
      [12,'约定入历','将跟进建议加入日程'],
      [16,'审美图库','浏览参考图、色板和构图分析'],
      [24,'偏好修正','优先采用同一项目中的手动修改']
    ]
  };
  const $=(s,el)=>el.querySelector(s), all=(s,el)=>[...el.querySelectorAll(s)];
  const small=matchMedia('(prefers-reduced-motion:reduce)');
  const fmt=n=>String(Math.floor(n)).padStart(2,'0');
  const time=n=>fmt(n/60)+':'+fmt(n%60);
  const paths={
    flow:'<path d="M2.5 3.5h8v7h-8zM13.5 13.5h8v7h-8zM7 14v3h3m4-10h3v3"/>',
    movie:'<rect x="2.2" y="4.5" width="19.6" height="15" rx="3"/><path d="M10 9 15 12 10 15Z" fill="currentColor"/>',
    compare:'<path d="M12 2v20 M9 5H5Q3 5 3 7v10q0 2 2 2h4 M15 5h4q2 0 2 2v10q0 2-2 2h-4" /><path d="m8 10-2 2 2 2m8-4 2 2-2 2"/>',
    model:'<path d="M12 2 21 7v10l-9 5-9-5V7Z M3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
    stills:'<rect x="2.5" y="3.5" width="19" height="17" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="M3 18l5-5 3 3 5-6 5 6"/>',
    expand:'<path d="M14 4h6v6M10 20H4v-6M20 4l-6 6M4 20l6-6"/>',
    back:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>'
  };
  const svg=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.65">'+paths[n]+'</svg>';
  let modelScript;
  function ready(){
    if(window.mountTurntable)return Promise.resolve();
    if(!modelScript)modelScript=new Promise((resolve,reject)=>{
      const s=document.createElement('script');s.src='turntable.js';
      s.onload=resolve;s.onerror=()=>{modelScript=null;reject(new Error('model'))};document.head.append(s);
    });
    return modelScript;
  }
  function compare(box,under){
    const looks=[['after.jpg','大漠余晖','#a85e38'],['p3-10.jpg','深海蓝调','#25428f'],['p3-24.jpg','青港胶片','#567561'],['p3-21.jpg','蓝粉霓虹','#bd849e']];
    box.className='main-image grading';
    box.innerHTML='<div class="ambient"></div><div class="diptych"><img alt="海鸥人像原图" draggable="false" src="assets/before.png">'+looks.map(([file,title],i)=>'<img class="graded" alt="'+title+'" draggable="false" src="assets/'+file+'" style="opacity:'+(i?0:1)+'">').join('')+'<span class="split" aria-hidden="true"><i>'+svg('back')+svg('next')+'</i></span><small class="original">原图</small><small class="style-name"></small><input type="range" min="0" max="100" step=".1" value="44" aria-label="拖动比较原图和调色效果"></div>';
    const line=$('input',box), photo=$('.diptych',box),name=$('.style-name',box),og=$('.original',box);
    const split=()=>{
      photo.style.setProperty('--split',line.value+'%');
      og.style.opacity=line.value<21?0:1;name.style.opacity=line.value>66?0:1;
      line.setAttribute('aria-valuetext','原图占 '+Math.round(line.value)+'%');
    };
    line.oninput=split;split();
    function move(e){
      const b=line.getBoundingClientRect();
      line.value=100*(e.clientX-b.left)/b.width;split();
    }
    line.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;e.preventDefault();line.focus({preventScroll:true});line.setPointerCapture(e.pointerId);move(e)};
    line.onpointermove=e=>{if(line.hasPointerCapture(e.pointerId))move(e)};
    line.ondblclick=()=>{line.value=50;split()};
    under.innerHTML='<div class="presets">'+looks.map(([file,title,color])=>'<button style="--tint:'+color+'"><img src="assets/'+file+'" alt="">'+title+'</button>').join('')+'</div><p class="figcaption">左右拖动对照原图，点选色调切换样片。</p>';
    const buttons=all('button',under),imgs=all('.graded',photo);
    function apply(i){
      const [file,title,color]=looks[i];name.textContent=title;
      buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);imgs[j].style.opacity=Number(i===j)});
      box.style.setProperty('--tone',color);$('.ambient',box).style.backgroundImage='url(assets/'+file+')';
    }
    buttons.forEach((b,i)=>b.onclick=()=>apply(i));apply(0);
  }
  // A local, fixed illustration of the invitation workflow from the Reed film.
  function reed(box,under,anim){
    box.className='main-image workflow';
    const steps=[
      ['群聊邀请','群聊简报','<div class="talk"><i></i><div><b>海岸摄影社</b><p>周六去海边拍日落，今天 18:00 前报名。</p></div></div>','提取时间'],
      ['提取时间','这条消息有两个时间','<div class="times"><div><p>报名截止</p><b>今天 18:00</b></div><div><p>海边拍摄</p><b>周六日落</b></div></div>','排进示例日程'],
      ['日程预览','跟进日程','<div class="schedule"><div><span>今天</span><strong>18:00 前报名</strong></div><div><span>周六</span><strong>去海边拍日落</strong></div></div>','再看一遍']
    ];
    box.innerHTML='<div class="paper-deck">'+steps.map(([tag,h,body,action],i)=>
      '<div class="reed-sheet"><div class="reed-head"><b>Reed</b><span>0'+(i+1)+' / 03</span></div><h3>'+h+'</h3>'+body+'<button>'+action+' '+svg('next')+'</button></div>'
    ).join('')+'</div>';
    under.innerHTML='<div class="flow-steps" role="group" aria-label="邀约示例步骤">'+steps.map(([tag],i)=>'<button><small>0'+(i+1)+'</small>'+tag+'</button>').join('')+'</div><p class="figcaption">展示片中的邀约示例。仅在此页面演示，不会写入你的日历。</p>';
    const panels=all('.reed-sheet',box),buttons=all('button',under);
    let current=0;
    function step(n){
      current=n;
      box.dataset.scene=n;
      panels.forEach((panel,j)=>{
        buttons[j].setAttribute('aria-pressed',j===n);
        panel.inert=j!==n;panel.style.setProperty('--offset',j-n);panel.style.setProperty('--depth',Math.abs(j-n));
        panel.style.zIndex=3-Math.abs(j-n);
        panel.classList.toggle('forward',j===n);
        if(j===n)all('h3,.talk,.times div,.schedule div,button',panel).forEach((child,k)=>
          anim(child,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],500,115+44*k));
      });
    }
    panels.forEach((panel,j)=>$('button',panel).onclick=()=>{step((j+1)%3);$('button',panels[current]).focus({preventScroll:true})});
    buttons.forEach((b,i)=>b.onclick=()=>step(i));
    const holder=$('.paper-deck',box);
    let drag;
    holder.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
      drag=e.clientX;holder.setPointerCapture(e.pointerId);holder.classList.add('moving');
    };
    holder.onpointermove=e=>{
      if(drag===undefined)return;
      panels[current].style.translate=(e.clientX-drag)*.68+'px 0';
    };
    holder.onpointerup=holder.onpointercancel=e=>{
      if(drag===undefined)return;
      const d=drag-e.clientX;drag=undefined;holder.classList.remove('moving');
      panels[current].style.translate='';
      if(Math.abs(d)>38&&e.type==='pointerup')step(Math.min(2,Math.max(0,current+Math.sign(d))));
    };
    step(0);
    return {move:d=>{step((current+d+3)%3)}};
  }
  window.caseMedia=function(host,p,films,anim){
    let mode='',dispose,workflow,idx=0,zoomed=false;
    const gallery=p.gallery, movie=p.film||p.clip, cuts=chapters[p.id];
    const tabs=[];
    if(movie)tabs.push(['movie',p.id==='stay'?'实机演示':p.film?'展示片':'实机片段']);
    if(p.id==='ninth-beat')tabs.push(['model','3D 角色']);
    if(p.id==='tone')tabs.push(['compare','调色对比']);
    if(p.id==='reed')tabs.push(['flow','邀约演示']);
    tabs.push(['stills','图集']);
    host.innerHTML='<div class="visual-tabs" role="group" aria-label="项目展示">'+tabs.map(([id,name])=>'<button data-view="'+id+'">'+svg(id)+name+'</button>').join('')+'<span></span></div><div class="main-image"></div><div class="under"></div>';
    const bar=$('.visual-tabs',host),line=$('.visual-tabs span',host),box=$('.main-image',host),under=$('.under',host);
    const buttons=all('button',bar);
    function mark(){
      const focused=$('[aria-pressed=true]',bar);
      if(focused){line.style.width=focused.offsetWidth+'px';line.style.transform='translateX('+focused.offsetLeft+'px)'}
    }
    if(cuts)host.classList.add('feature-media');
    const ro=window.ResizeObserver?new ResizeObserver(mark):null;
    ro?.observe(bar);
    function film(){
      box.className='main-image theatre';
      const v=films.take(p,box,true);
      if(!cuts){
        under.innerHTML='<p class="figcaption">'+(p.id==='mistwood'?'早期版本 · 破晓结局片段':'实机片段')+'</p>';
        return ()=>films.put(v);
      }
      under.innerHTML='<div class="sequence" role="group" aria-label="影片章节">'+cuts.map(([s,t],i)=>
        '<button title="'+t+' · '+time(s)+'" aria-label="'+time(s)+' '+t+'"><span><img src="assets/chapters/'+p.id+'-'+i+'.webp" alt=""><time>'+time(s)+'</time><i></i></span>'+t+'</button>').join('')+'</div><div class="now-playing"><small></small><span></span></div>';
      const items=all('button',under),text=$('.now-playing span',under),count=$('.now-playing small',under);
      let last=-1;
      function tick(){
        const t=v.currentTime||0;
        let i=cuts.length-1;while(i>0&&cuts[i][0]>t)i--;
        if(i!==last){
          items.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.style.setProperty('--portion',j<i?1:0)});
          count.textContent=fmt(i+1)+' / '+fmt(cuts.length);
          text.textContent=cuts[i][2];last=i;
          anim(text,[{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],300);
        }
        const duration=(cuts[i+1]?.[0]||v.duration||60)-cuts[i][0];
        items[i].style.setProperty('--portion',Math.min(1,Math.max(0,(t-cuts[i][0])/duration)));
      }
      items.forEach((b,i)=>b.onclick=()=>{
        v.currentTime=cuts[i][0]+.01;tick();v.play().catch(()=>{});
      });
      tick();v.addEventListener('timeupdate',tick);
      return ()=>{v.removeEventListener('timeupdate',tick);films.put(v)};
    }
    function showImage(i){
      idx=(i+gallery.length)%gallery.length;
      const [url,title]=gallery[idx],f=$('.photo-view img',box);
      f.src='assets/'+url;f.alt=title;
      anim(f,[{opacity:.3,transform:'scale(1.035)'},{opacity:1,transform:'none'}],450);
      $('.figcaption',under).textContent=fmt(idx+1)+' / '+fmt(gallery.length)+'　'+title;
      const strip=$('.gallery-nav',under);
      all('.gallery-switch',under).forEach((b,j)=>{
        b.setAttribute('aria-pressed',j===idx);
        if(j===idx)strip.scrollTo({left:b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.offsetWidth)/2,behavior:small.matches?'instant':'smooth'});
      });
      if(zoomed)syncZoom();
    }
    function syncZoom(){
      const modal=$('.magnifier',host);
      const [file,title]=gallery[idx];
      const img=$('img',modal);
      img.src='assets/'+file;img.alt=title;img.classList.remove('actual-size');img.parentElement.scrollTo(0,0);
      $('small',modal).textContent=fmt(idx+1)+' / '+fmt(gallery.length)+'　'+title;
    }
    function photos(){
      box.className='main-image photos';
      box.innerHTML='<button class="photo-view" aria-label="放大图片"><img draggable="false" alt=""><span>'+svg('expand')+'</span></button>';
      const nav=gallery.length>1?'<button data-dir="-1" aria-label="上一张">'+svg('back')+'</button><button data-dir="1" aria-label="下一张">'+svg('next')+'</button>':'';
      under.innerHTML='<div class="gallery-nav">'+(gallery.length>1?gallery.map(([url,t])=>'<button class="gallery-switch" aria-label="'+t+'" title="'+t+'"><img alt="" src="assets/'+url+'"></button>').join(''):'')+'</div><p class="figcaption"></p><dialog class="magnifier" aria-label="大图浏览"><div><img alt="" draggable="false"></div><section>'+nav+'<small></small><button class="exit-image">收起大图</button></section></dialog>';
      const modal=$('dialog',under);
      const exit=()=>{zoomed=false;modal.close()};
      $('.photo-view',box).onclick=()=>{zoomed=true;syncZoom();modal.showModal()};
      $('.exit-image',modal).onclick=exit;
      $('img',modal).onclick=e=>e.target.classList.toggle('actual-size');
      modal.oncancel=e=>{e.preventDefault();exit()};modal.onclick=e=>{if(e.target===$('div',modal))exit()};
      all('[data-dir]',modal).forEach(b=>b.onclick=()=>showImage(idx+Number(b.dataset.dir)));
      all('.gallery-switch',under).forEach((b,i)=>b.onclick=()=>showImage(i));
      let x=0,y=0,until=0;
      const begin=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
      const end=e=>{
        const t=e.changedTouches[0],d=x-t.clientX;
        if(Math.abs(d)>40&&Math.abs(d)>1.3*Math.abs(y-t.clientY)&&!$('.actual-size',modal)){
          showImage(idx+Math.sign(d));until=performance.now()+400;
        }
      };
      for(const el of [$('.photo-view',box),$('div',modal)]){
        el.addEventListener('touchstart',begin,{passive:true});el.addEventListener('touchend',end,{passive:true});
        el.addEventListener('click',e=>{if(performance.now()<until)e.stopImmediatePropagation()},true);
      }
      showImage(idx);syncZoom();return ()=>{if(zoomed)exit()};
    }
    function model(){
      let gone=false,unload;
      box.className='main-image rig';
      box.innerHTML='<div class="model-host"><span>正在加载角色…</span></div>';
      const target=$('.model-host',box);
      under.innerHTML='<div class="rig-label"><b>拾音</b><span>《第九拍》的调律师</span></div><p class="figcaption">切换动作后可随时暂停，左右拖动查看姿态。</p>';
      ready().then(()=>{if(!gone){target.replaceChildren();unload=window.mountTurntable(target)}})
        .catch(()=>{if(!gone){target.innerHTML='<p>当前环境无法显示模型，<button>查看角色图集</button></p>';$('button',target).onclick=()=>switchTo('stills')}});
      return ()=>{gone=true;if(typeof unload==='function')unload()};
    }
    function switchTo(id){
      if(mode===id)return;
      dispose?.();mode=id;zoomed=false;box.replaceChildren();under.replaceChildren();
      buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===id));mark();
      if(id==='flow'){workflow=reed(box,under,anim);dispose=null}
      if(id==='movie')dispose=film();
      if(id==='model')dispose=model();
      if(id==='stills')dispose=photos();
      if(id==='compare')dispose=compare(box,under);
      anim(box,[{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],360);
      anim(under,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],420,75);
    }
    buttons.forEach(b=>b.onclick=()=>switchTo(b.dataset.view));
    const requested=new URLSearchParams(location.search).get('view');
    switchTo(tabs.some(([key])=>key===requested)?requested:p.id==='mistwood'?'stills':tabs[0][0]);
    return {
      key(d){if(mode==='flow'){workflow.move(d);return true}if(mode==='stills'&&gallery.length>1){showImage(idx+d);return true}},
      watch(){
        switchTo('movie');const v=$('video',box);if(!v)return;
        v.muted=false;v.play().catch(()=>{});
        if(v.requestFullscreen)v.requestFullscreen().catch(()=>{});else v.webkitEnterFullscreen?.();
      },
      destroy(){dispose?.();ro?.disconnect()}
    };
  };
})();
