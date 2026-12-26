import sys,glob,os
from PIL import Image,ImageDraw
d,out,cols,per=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
fs=sorted(glob.glob(d+'/*.png'))
if len(sys.argv)>5:
    from art import slug
    fs=[f for f in fs if any(os.path.basename(f).startswith(x) for x in sys.argv[5].split(','))]
for k in range(0,len(fs),per):
    g=fs[k:k+per];w,h=Image.open(g[0]).size;S=Image.new('RGB',(cols*w,((len(g)-1)//cols+1)*(h+14)),'white');D=ImageDraw.Draw(S)
    for i,f in enumerate(g):S.paste(Image.open(f).convert('RGB'),((i%cols)*w,(i//cols)*(h+14)));D.text(((i%cols)*w+3,(i//cols)*(h+14)+h),os.path.basename(f)[:-4][:30],fill='black')
    S.save(f'{out}{k//per}.png')
