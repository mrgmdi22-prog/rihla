"""يجهّز ملفات الموقع للتطبيق: python3 tools/build-web.py <مجلد الموقع>"""
import sys,shutil,re,os
S=sys.argv[1];W='www';shutil.rmtree(W,ignore_errors=True);os.makedirs(W+'/step')
for f in ['words.js','art.js','icon-192.png','icon-512.png','step/data.js','step/app.js']: shutil.copy(f'{S}/{f}',f'{W}/{f}')
shutil.copy('node_modules/@capacitor/core/dist/capacitor.js',W+'/capacitor.js')
for f in ['pre.js','app.js','scan.js','step.js']: shutil.copy('native/'+f,f'{W}/native-{f}')
F='node_modules/@fontsource-variable/cairo/files/'
css=''
for n,u in [('latin',''),('arabic','unicode-range:U+0600-06FF,U+0750-077F,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE80-FEFC;')]:
    shutil.copy(f'{F}cairo-{n}-wght-normal.woff2',W); css+=f"@font-face{{font-family:Cairo;font-weight:200 1000;font-display:block;src:url(cairo-{n}-wght-normal.woff2) format('woff2');{u}}}\n"
AR='unicode-range:U+0600-06FF,U+0750-077F,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE80-FEFC;'
def face(fam,wt,src):
    global css
    n=os.path.basename(src);shutil.copy('node_modules/'+src,W);css+=f"@font-face{{font-family:'{fam}';font-weight:{wt};font-display:block;src:url({n}) format('woff2');{AR if 'arabic-4' in n or 'arabic-5' in n or 'arabic-6' in n or 'arabic-7' in n else ''}}}\n"
for s in ('latin','arabic'):
    for w in (600,700): face('El Messiri',w,f'@fontsource/el-messiri/files/el-messiri-{s}-{w}-normal.woff2')
    for w in (400,500,600,700): face('IBM Plex Sans Arabic',w,f'@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-{s}-{w}-normal.woff2')
face('Fraunces','100 900','@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2')
open(W+'/fonts.css','w').write(css)
def page(src,dst,up,last):
    h=open(src).read()
    h,n=re.subn(r'<link[^>]*(?:fonts\.googleapis\.com|fonts\.gstatic\.com|rel="manifest"|apple-touch-icon)[^>]*>','',h)
    assert n>=3,(src,n)
    h=h.replace('</title>',f'</title><link rel="stylesheet" href="{up}fonts.css"><script src="{up}capacitor.js"></script><script src="{up}native-pre.js"></script>',1)
    assert h.rstrip().endswith('</body></html>'),src
    i=h.rindex('</body>'); h=h[:i]+''.join(f'<script src="{up}native-{x}"></script>' for x in last)+h[i:]
    assert 'googleapis' not in h
    open(dst,'w').write(h)
page(S+'/index.html',W+'/index.html','',['app.js','scan.js']); page(S+'/step/index.html',W+'/step/index.html','../',['step.js'])
print('web ready')
