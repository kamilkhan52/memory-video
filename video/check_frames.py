"""Capture cue frames and make contact sheets. Run niced from the repo root.
python3 video/check_frames.py [--audit] [--sheets-only] [--width 560] scene ...
Extra stills already in each scene's directory get refreshed as well.
"""
import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from render import ROOT, meta, open_scene, scene_list, sync_playwright
import json, math

BUILD = ROOT / 'build'

def stamp(path):
    return float(path.stem.removesuffix('s').lstrip('t'))

def stills(sc):
    return BUILD / ('stills_' + sc)

def sheet(sc, w):
    files = sorted(stills(sc).glob('*.png'), key=stamp)
    if not files:
        return
    cols = min(len(files), 3)
    h = round(w*9/16)
    folder = BUILD/'sheets'
    folder.mkdir(exist_ok=True)
    for old in folder.glob(sc+'-*.jpg'):
        old.unlink()
    for j in range(0,len(files),15):
        batch=files[j:j+15]
        out=Image.new('RGB', ((w+3)*cols, (h+22)*math.ceil(len(batch)/cols)), '#14213D')
        draw=ImageDraw.Draw(out)
        for i,path in enumerate(batch):
            x,y=(i%cols)*(w+3),(i//cols)*(h+22)
            with Image.open(path) as im:
                out.paste(im.resize((w,h), Image.Resampling.LANCZOS),(x,y+20))
            draw.text((x+6,y+3), f'{sc}   {path.stem} s', fill='white', font=ImageFont.truetype('/System/Library/Fonts/Menlo.ttc',14))
        out.save(folder/f'{sc}-{1+j//15}.jpg', quality=91)

# Use actual glyph spans, including HTML inside comparison strips. Geometric
# candidates require visual inspection (some superscripts and fades are fine).
PROBE = """t=>{
 window.seek(t);
 const boxes=[], flags=[], alpha=new Map();
 function opacity(el){
   if(!el)return 1;
   if(!alpha.has(el)){
     let css=getComputedStyle(el);
     alpha.set(el,css.visibility=='hidden'||css.display=='none'?0:opacity(el.parentElement)*Number(css.opacity))
   }
   return alpha.get(el)
 }
 const walk=document.createTreeWalker(document.querySelector('.stage'),NodeFilter.SHOW_TEXT);
 while(walk.nextNode()){
   let node=walk.currentNode,el=node.parentElement,txt=node.nodeValue.trim().slice(0,78);
   if(!txt||el.closest('script,style,defs,title,desc')||opacity(el)<.56)continue;
   let range=new Range();range.selectNodeContents(node);
   for (let b of range.getClientRects()){
    if(b.width<2||b.height<2) continue;
    if(b.left<0||b.right>1920.5||b.top<0||b.bottom>1080)flags.push(['offscreen',txt]);
    if(parseFloat(getComputedStyle(el).fontSize)<29.99)flags.push(['small',txt]);
    for(let [other,r] of boxes){
      let w=Math.min(b.right,r.right)-Math.max(b.left,r.left),h=Math.min(b.bottom,r.bottom)-Math.max(b.top,r.top);
      if(w>4 && h>Math.min(r.height,b.height)*.36)flags.push(['overlap',other,txt]);
    }
    boxes.push([txt,b])
   }
 }
 return flags;
}"""

def capture(browser, sc, audit):
    page=browser.new_page(viewport={'width':1920,'height':1080})
    errors=[]
    page.on('pageerror', lambda e:errors.append(str(e)))
    m=meta(sc)
    dur=open_scene(page,sc,m)
    folder=stills(sc)
    folder.mkdir(exist_ok=True)
    targets={stamp(p):p for p in folder.glob('*.png')}
    times=[min(c+2,dur-.05) for c in m['cues']] if m else [.35,.8,1.95,2.25]
    for t in times+[dur-.05]:
        t=round(t,3)
        if not any(abs(t-u)<.075 for u in targets):
            targets[t]=folder/f'{t:g}.png'
    failures={}
    for t in sorted(set(targets)|({i/2 for i in range(math.ceil(dur*2))} if audit else set())):
        if audit:
            for flag in page.evaluate(PROBE,t):
                failures.setdefault(' | '.join(flag),[]).append(t)
        else:
            page.evaluate('t=>window.seek(t)',t)
        if t in targets:
            page.screenshot(path=str(targets[t]))
    if errors: raise RuntimeError((sc,errors))
    page.close()
    print(f'{sc}  {dur:g}s   {len(targets)} frames   {len(failures)} geometry flags',flush=True)
    if audit:
        (BUILD/f'geometry_{sc}.json').write_text(json.dumps(failures,indent=1,ensure_ascii=False))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--audit',action='store_true')
    p.add_argument('--sheets-only',action='store_true')
    p.add_argument('--width',type=int,default=512)
    p.add_argument('scenes',nargs='*')
    args=p.parse_args()
    scenes=args.scenes or scene_list()
    if args.sheets_only:
        for sc in scenes:sheet(sc,args.width)
    else:
        with sync_playwright() as pw:
            b=pw.chromium.launch(channel='chrome')
            for sc in scenes:
                capture(b,sc,args.audit)
                sheet(sc,args.width)
            b.close()
