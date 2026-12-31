/* A single local relief, lit in ivory or deep mineral green.
   The center of the composition stays quiet, and highlights trail the pointer. */
(()=>{
  'use strict';
  const $=s=>document.querySelector(s), targets=[...document.querySelectorAll('[data-finish]')];
  const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const nav=$('.top'),archive=$('.archive'),stage=$('.stage');
  const cv=!!$('.resume-page');
  const img=new Image();
  const texture=window.porcelainImage;
  if(!texture)return;
  root.style.setProperty('--porcelain','url('+texture+')');
  const vert='attribute vec2 aPos;varying vec2 uv; void main(){uv=vec2(aPos.x,-aPos.y)*.5+.5;gl_Position=vec4(aPos,0.,1.);}';
  const frag=`
    precision highp float;
    uniform sampler2D tex;
    uniform vec2 size;
    uniform float finish;
    uniform float fade;
    uniform float intro;
    uniform vec2 trail[5];
    varying vec2 uv;
    float sampleHeight(vec2 p){return texture2D(tex,p).g;}
    float square(float k){return k*k;}
    float nearPoint(vec2 u,vec2 p,vec2 aspect,float width){
      vec2 d=(u-p)*aspect;
      return 1./(1.+dot(d,d)*width);
    }
    void main(){
      vec2 u=uv;
      float ratio=size.x/size.y;
      float narrow=1.-smoothstep(.68,1.47,ratio);
      float dark=step(.5,finish),cv=step(1.5,finish);
      vec2 asp=vec2(ratio,1.);
      vec2 p=u;
      // Recompose tall screens in two parts to preserve the contours of the flight feathers.
      // Recompose opposite edges on portrait screens. Each cast ends on
      // the bare glaze, avoiding a smearing of petals at the center seam.
      float tall=1.-smoothstep(.61,1.52,ratio);
      float scaleY=clamp(ratio/1.66,.40,1.);
      float safe=1.;
      p.y=(u.y-.5)*(1.-.28*max(0.,min(1.,(ratio-1.85)/1.7)))+.5;
      if(ratio<1.56){
        p.x=.5+(u.x-.5)*mix(1.,.84,tall);
        float band=(u.y<.55)?mix(.0,.075,tall):1.-scaleY-.038*tall;
        p.y=(u.y-band)/scaleY;
        safe=mix(1.,smoothstep(0.,.14,p.y)*(1.-smoothstep(.90,1.,p.y)),smoothstep(.0,.44,tall))*smoothstep(.0,.13,abs(u.y-.55));
      }
      p=clamp(p,vec2(.001),vec2(.999));
      float upper=1.-smoothstep(.38,.62,u.y);
      float radius=26.-6.*narrow;
      float wake=nearPoint(u,trail[0],asp,radius);
      wake=max(wake,.92*nearPoint(u,trail[1],asp,radius*.86));
      wake=max(wake,.78*nearPoint(u,trail[2],asp,radius*.79));
      wake=max(wake,.55*nearPoint(u,trail[3],asp,radius*.75));
      wake=max(wake,.36*nearPoint(u,trail[4],asp,radius*.67));
      float pool=fade*smoothstep(.035,1.,wake);
      float rake=intro*1.40-.18;
      float sweep=(1.-smoothstep(.04,.39,abs(p.x-rake+.11*p.y)))*sin(intro*3.1415926);
      vec2 center=trail[1];
      vec2 shift=vec2(center-.5)*(.0025*fade);
      p=clamp(p+shift,vec2(.001),vec2(.999));
      float l=sampleHeight(p);
      vec2 t=vec2(.00085,.00151);
      vec2 slope=vec2(sampleHeight(p+vec2(t.x,0.))-sampleHeight(p-vec2(t.x,0.)),
        sampleHeight(p+vec2(0.,t.y))-sampleHeight(p-vec2(0.,t.y)));
      float detail=l-.885;
      vec2 d=(center-u)*asp;
      float bevel=dot(slope,normalize(d+vec2(.0001)));
      float shine=max(0.,bevel*1.5);
      float broad=fade*nearPoint(u,center,asp,4.);
      float edge=length(slope);
      float light=smoothstep(.016,.095,detail)+.36*edge;
      float quiet=smoothstep(.17,.37,abs(u.x-.5))*.78+.22;
      float border=1.-smoothstep(.005,.22,min(min(u.x,1.-u.x),min(u.y,1.-u.y)));
      float strength=(.38+.105*border)*mix(.73,1.,quiet);
      strength*=1.-.28*narrow;
      float reveal=pool+.24*broad+.38*sweep;
      strength+=1.05*reveal;
      float relief=(detail-.012)*strength+.34*bevel*reveal;
      float centerLight=1.-min(1.,4.*square(u.x-.5)+1.2*square(u.y-.4));
      vec3 ivory=mix(vec3(.868,.877,.856),vec3(.977,.972,.943),.47+.53*centerLight);
      ivory+=vec3(.94,.94,.88)*relief*safe;
      ivory+=vec3(.028,.04,.047)*broad;
      ivory+=vec3(.043,.024,.003)*light*(.3+reveal)*safe;
      ivory+=vec3(.16,.068,-.129)*reveal*min(1.,edge*2.8+shine)*safe;
      float vignette=.6+.4*quiet;
      vec3 deep=mix(vec3(.042,.079,.083),vec3(.126,.234,.222),.25*centerLight+.58*border);
      float sides=smoothstep(.18,.50,abs(u.x-.5));
      float fall=clamp(.24+1.4*sides+.38*upper+.56*reveal,0.,2.);
      float soft=clamp(fall*.84,.1,1.35);
      float cloud=nearPoint(u,vec2(.88,.13),asp,4.3);
      deep+=vec3(.018,.055,.057)*broad+vec3(.045,.068,.058)*cloud;
      deep+=vec3(.51,.66,.68)*(detail*.39+.2*reveal*bevel)*soft*safe;
      deep+=vec3(.14,.19,.17)*(light*.17)*soft*safe;
      deep+=vec3(.22,.178,.078)*reveal*min(1.,edge*1.4+shine)*safe;
      deep+=vec3(.05,.077,.052)*sweep;
      deep*=.90+.1*vignette;
      if(cv>.5){
        float focal=smoothstep(.35,.80,u.x)*(1.-smoothstep(.22,.55,u.y));
        deep+=vec3(.125,.116,.062)*focal*(.15+light*.55)*safe;
        deep+=vec3(.62,.59,.41)*(detail*.68+.14*bevel*reveal)*focal*safe;
      }
      vec3 outColor=mix(ivory,deep,dark);
      gl_FragColor=vec4(outColor,1.);
    }
  `;
  const frames=[];
  function mount(canvas){
    const inDetail=!!canvas.closest('dialog');
    const finish=['ivory','jade','biography'].indexOf(canvas.dataset.finish);
    const gl=canvas.getContext('webgl',{antialias:false,depth:false,stencil:false,alpha:false,preserveDrawingBuffer:false});
    if(!gl)return;
    function shader(kind,code){
      const s=gl.createShader(kind);gl.shaderSource(s,code);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
      return s;
    }
    const program=gl.createProgram();
    gl.attachShader(program,shader(gl.VERTEX_SHADER,vert));
    gl.attachShader(program,shader(gl.FRAGMENT_SHADER,frag));
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const pos=gl.getAttribLocation(program,'aPos');
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    const loc=k=>gl.getUniformLocation(program,k);
    const size=loc('size'),points=loc('trail[0]'),fade=loc('fade'),intro=loc('intro');
    gl.uniform1f(loc('finish'),finish);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    gl.uniform1i(loc('tex'),0);
    let visible=true,width=0,height=0,left=0,top=0;
    const data=new Float32Array(10);
    const frame={
      measure(){
        const rect=canvas.getBoundingClientRect();
        width=rect.width;height=rect.height;left=rect.left;top=rect.top;
        if(width<1||height<1)return;
        const ratio=Math.min(1.65,devicePixelRatio,2260/Math.max(1,width),1600/Math.max(1,height));
        const w=Math.max(1,Math.floor(width*ratio)),h=Math.max(1,Math.floor(height*ratio));
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
        gl.viewport(0,0,w,h);gl.uniform2f(size,w,h);
      },
      paint(energy,arrival,force){
        if(!width||!height||!visible&&!force||inDetail!==document.body.classList.contains('in-case'))return;
        if(finish===1){const r=canvas.getBoundingClientRect();left=r.left;top=r.top}
        for(let i=0;i<10;i+=2){
          data[i]=(lights[i]-left)/width;data[i+1]=(lights[i+1]-top)/height;
        }
        gl.uniform2fv(points,data);
        gl.uniform1f(fade,energy);gl.uniform1f(intro,arrival);
        gl.drawArrays(gl.TRIANGLES,0,3);
        canvas.classList.add('lit');
      }
    };
    frame.measure();frames.push(frame);
    canvas.addEventListener('webglcontextlost',()=>canvas.classList.remove('lit'));
    if(window.IntersectionObserver)new IntersectionObserver(([s])=>{
      visible=s.isIntersecting;
      if(visible){frame.measure();frame.paint(0,1,true);wake()}
    }).observe(canvas);
  }
  const lights=new Float32Array(10);
  let lastInput=-10000,lastFrame=0,arrivalStart=0,frameId=0,shine=0;
  for(let i=0;i<10;i+=2){lights[i]=innerWidth*.47;lights[i+1]=innerHeight*.5}
  function wake(){if(!frameId&&!document.hidden)frameId=requestAnimationFrame(frame)}
  function frame(now){
    frameId=0;
    const dt=Math.min(50,now-lastFrame||16);
    if(dt<15){wake();return}
    lastFrame=now;
    const age=now-lastInput;
    const arrival=reduce.matches?1:Math.min(1,Math.max(0,(now-arrivalStart)/1600));
    for(let j=2;j<10;j++)lights[j]+=(lights[j-2]-lights[j])*(1-Math.exp(-dt/(43+j*7)));
    shine+=((age<260?1:0)-shine)*(1-Math.exp(-dt/(age<260?118:460)));
    const power=reduce.matches?0:shine;
    frames.forEach(f=>f.paint(power,arrival,false));
    if(!reduce.matches&&(age<2700||arrival<1))wake();
  }
  let lastSample=-1000;
  function aim(e){
    if(reduce.matches)return;
    const stamp=performance.now();
    if(stamp-lastSample<10)return;
    lastSample=stamp;
    if(stamp-lastInput>2300){
      for(let i=2;i<10;i+=2){lights[i]=e.clientX;lights[i+1]=e.clientY}
    }
    lights[0]=e.clientX;lights[1]=e.clientY;
    lastInput=stamp;wake();
    if(stage&&!document.body.classList.contains("in-case")){
      const x=e.clientX/innerWidth,y=e.clientY/innerHeight;
      stage.style.setProperty('--facet',(92+130*x+44*y)+'deg');
      stage.style.setProperty('--beam',(100*x).toFixed(1)+'%');
    }
    const glass=e.target.closest?.('.print,.cover,.cv-body article');
    if(glass){
      const b=glass.getBoundingClientRect();
      glass.style.setProperty('--shine-x',((e.clientX-b.left)/b.width*100).toFixed(1)+'%');
      glass.style.setProperty('--shine-y',((e.clientY-b.top)/b.height*100).toFixed(1)+'%');
    }
  }
  function pin(){
    const night=cv||archive&&archive.getBoundingClientRect().top<48;
    nav.classList.toggle('night',!!night);
    if(archive){
      const top=archive.getBoundingClientRect().top;
      if(top>0&&top<innerHeight)wake();
    }
  }
  function resize(){frames.forEach(f=>{f.measure();f.paint(0,1,true)});pin();wake()}
  img.onload=()=>{
    targets.forEach(el=>{try{mount(el)}catch{el.classList.remove('lit')}});
    arrivalStart=performance.now();wake();
  };
  img.src=texture;
  const modal=$('#case');
  if(modal)new MutationObserver(()=>{shine=0;lastInput=-10000;resize()}).observe(modal,{attributes:true,attributeFilter:['open']});
  window.addEventListener('pointermove',aim,{passive:true});
  window.addEventListener('pointerdown',aim,{passive:true});
  window.addEventListener('scroll',pin,{passive:true});
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('pageshow',resize);reduce.addEventListener?.('change',resize);
  pin();
  // Generate a displacement field for a bevel that bends the cover back
  // toward the viewer along all four edges and continues around the corners.
  function polish(){
    if(!stage)return;
    const blocks=[];
    function edgeField(name,w,h,b,r,d,distort){
      const tile=document.createElement('canvas');tile.width=w;tile.height=h;
      const ct=tile.getContext('2d'),map=ct.createImageData(w,h);
      const put=map.data;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const i=(y*w+x)*4,dx=x-w*.5,dy=y-h*.5;
        const qx=Math.abs(dx)-w*.5+r,qy=Math.abs(dy)-h*.5+r;
        const fx=Math.max(qx,0),fy=Math.max(qy,0);
        const len=Math.hypot(fx,fy),sd=r-(len+Math.min(Math.max(qx,qy),0));
        const a=Math.min(1,Math.max(0,sd/b));
        const strength=distort?Math.pow(1-a,1.6)*.86+.065*(1-a):(.94*Math.pow(1-a,1.3)+.22*Math.sin(a*Math.PI));
        const nx=len>0?fx/len:qx>qy?1:0,ny=len>0?fy/len:qy>=qx?1:0;
        put[i]=Math.round(127.5-strength*127*nx*Math.sign(dx));put[i+1]=Math.round(127.5-strength*127*ny*Math.sign(dy));
        put[i+2]=128;put[i+3]=255;
      }
      ct.putImageData(map,0,0);
      blocks.push('<filter id="'+name+'" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage width="100%" height="100%" preserveAspectRatio="none" href="'+tile.toDataURL()+'" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="'+d+'" xChannelSelector="R" yChannelSelector="G"/></filter>');
    }
    edgeField('rim',560,319,4.3,22,12,false);
    edgeField('lens',96,96,32,48,30,true);
    const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
    el.setAttribute('aria-hidden','true');el.style.cssText='width:0;height:0;position:absolute;pointer-events:none;overflow:hidden';
    el.innerHTML='<defs>'+blocks.join('')+'</defs>';document.body.prepend(el);
    stage.classList.add('polished');
  }
  polish();
})();
