"""Check an encoded clip for visual holds, excluding the progress rule and footer.
Signals are candidates for manual review, not a measure of narrative quality.
"""
import subprocess
from pathlib import Path
import sys
from PIL import Image, ImageChops

def holds(path):
    fps=4
    size=480,246
    command=['ffmpeg','-v','error','-threads','1','-filter_threads','1','-i',str(path),'-vf',
             f'fps={fps},scale=480:270,crop=480:246:0:0,format=gray','-f','rawvideo','-']
    start=i=0
    prev=None
    result=[]
    with subprocess.Popen(command,stdout=subprocess.PIPE) as f:
        while True:
            data=f.stdout.read(size[0]*size[1])
            if not data:break
            cur=Image.frombytes('L',size,data)
            if prev is not None:
                diff=ImageChops.difference(cur,prev)
                if sum(diff.histogram()[12:])>=25:
                    if i-start>fps*4: result.append((start/fps,i/fps))
                    start=i
            prev=cur
            i+=1
    if f.returncode or not i:raise RuntimeError(str(path))
    if i-start>fps*4: result.append((start/fps,i/fps))
    print(path.name, i/fps, result,flush=True)

if __name__=='__main__':
    for name in sys.argv[1:]:
        holds(Path(name))
