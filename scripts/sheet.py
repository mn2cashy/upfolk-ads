import sys, glob, os
from PIL import Image, ImageDraw
d = sys.argv[1]; fs = sorted(glob.glob(os.path.join(d, 'f*.png')))
ims = [Image.open(f).convert('RGB') for f in fs]; w, h = ims[0].size
cols = min(len(ims), int(sys.argv[2]) if len(sys.argv) > 2 else 5); rows = (len(ims) + cols - 1) // cols
s = Image.new('RGB', (cols * w, rows * h), 'white')
for i, (im, f) in enumerate(zip(ims, fs)):
    s.paste(im, ((i % cols) * w, (i // cols) * h)); ImageDraw.Draw(s).text(((i % cols) * w + 6, (i // cols) * h + 6), os.path.basename(f), fill='yellow')
s.save(os.path.join(d, 'sheet.jpg'), quality=85); print(s.size)
