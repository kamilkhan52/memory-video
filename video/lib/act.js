/* A 2.5 s silent chapter break. A miniature wiring diagram takes the place
   of the underline. The glyphs are thematic, with no numerical scale. */
window.DUR = 2.5;
window.build = tl => {
  const stage = document.querySelector('.stage'), n = +stage.dataset.act;
  const svg = P.svg(stage,1920,1080,{class:'fig',style:'left:0;top:0'});
  const g = P.g(svg,{transform:'translate(110,670)'});
  const ink=P.col('--cell'), blue=P.col('--ddr'), orange=P.col('--gddr'),
        teal=P.col('--lp'), plum=P.col('--hbmc'), amber=P.col('--cxl'), violet=P.col('--sram');
  const trace=(d,c,t=.37,w=5,dur=.74)=>{
    const p=P.el('path',{d,stroke:c,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round',fill:'none'},g);
    tl.draw(p,{at:t,dur,ease:'inout'});return p;
  };
  const block=(x,y,w,h,c,at)=>{
    const e=P.el('rect',{x,y,width:w,height:h,rx:Math.min(h/3,5),fill:c},g);
    tl.add(e,{preset:'fadeIn',at,dur:.32});
  };
  if(n===1){
    for(let i=0;i<10;i++){
      let x=24+i*50;
      trace('M'+x+',-40 v78','#c5c9d0',.3+i*.04,3,.45);
      block(x-12,-10,24,24,ink,.47+i*.065);
    }
    trace('M0,-23 H498',ink,.35,5,.82);
    trace('M224,15 V51 H570',ink,1.08,5,.62);
    block(554,35,32,32,amber,1.53);
  } else if(n===2){
    block(0,-28,66,56,ink,.22);
    trace('M66,0 H570',blue);
    for(let i=0;i<4;i++){
      const x=186+i*128;
      trace('M'+x+',0 V42',blue,.68+i*.14,5,.32);
      block(x-37,40,74,42,blue,.89+i*.14);
    }
  } else if(n===3){
    block(0,-48,86,96,ink,.22);
    for(const [i,c] of [orange,teal].entries()){
      const k=i?1:-1;
      trace('M86,'+k*14+' h126 l32,'+k*32+' h236',c,.32+.18*i);
      block(480,k*46-24,76,48,c,.9+.18*i);
    }
  } else if(n===4){
    block(0,-66,148,112,ink,.22);
    for(let i=0;i<6;i++){
      const x=70+13*i,depth=98-8*i;
      trace('M'+x+',46 V'+depth+' H'+(414-i*13)+' V46',plum,.35+i*.048,4,.63);
    }
    block(336,30,176,16,P.col('--grey'),.7);
    for(let i=0;i<7;i++)block(348,15-i*15,152,11,plum,.83+i*.083);
  } else if(n===5){
    block(0,-50,130,100,ink,.24);
    block(18,-31,42,62,violet,.45);
    for(let i=-1;i<=1;i+=2)trace('M130,'+i*8+' H475',amber,.39);
    block(475,-32,48,64,amber,.92);
    for(let i=0;i<3;i++){
      trace('M523,'+(i-1)*20+' h65',blue,1+i*.06,4,.36);
      block(588,(i-1)*38-15,56,30,blue,1.21+i*.06);
    }
  } else {
    block(0,-74,90,148,ink,.25);
    [plum,teal,blue,amber].forEach((c,i)=>{
      const y=(i-1.5)*40, x=234+i*125;
      trace('M90,'+y+' H'+x,c,.3+i*.11,6,.52+i*.095);
      block(x,y-13,72,26,c,.73+i*.19);
    });
  }
  tl.add('.actno',{preset:'fadeIn',at:.06,dur:.36});
  tl.add('.acttitle',{kf:[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],at:.12,dur:.54});
  tl.add('.stage > *',{preset:'fadeOut',at:2.12,dur:.36,fill:'forwards'});
};
