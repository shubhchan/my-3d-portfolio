"""Run with Python and Pillow to refresh local timing data and reference strips."""
from pathlib import Path
from hashlib import sha256
import json
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parents[1]
out=root/'docs/cat-motion'
out.mkdir(parents=True,exist_ok=True)
files=sorted((root/'public/gifs').glob('*.gif'))
sheet=Image.new('RGB',(1200,len(files)*125),'#101722')
draw=ImageDraw.Draw(sheet)
records={}
for row,file in enumerate(files):
    with Image.open(file) as image:
        starts=[]
        elapsed=0
        indices=[round(v*(image.n_frames-1)/9) for v in range(10)]
        for i in range(image.n_frames):
            image.seek(i)
            starts.append(elapsed)
            if i in indices:
                x=indices.index(i)*120
                y=125*row
                thumb=image.convert('RGB')
                thumb.thumbnail((119,96))
                sheet.paste(thumb,(x,y))
                draw.text((x,y+97),f'{i} / {elapsed}ms',fill='#e3f3ff')
            elapsed+=image.info['duration']
        records[file.name]=dict(size_px=image.size,frames=image.n_frames,duration_ms=elapsed,
             frame_start_ms=starts,strip_frames=indices,sha256=sha256(file.read_bytes()).hexdigest())
(out/'timings.json').write_text(json.dumps(records,indent=2)+'\n')
sheet.save(out/'reference-strips.webp',quality=92)
