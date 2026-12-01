import json
def kz_rings(path='wa/package/countries-10m.json'):
    t=json.load(open(path)); tr=t['transform']; sx,sy=tr['scale']; tx,ty=tr['translate']
    arcs=[]
    for a in t['arcs']:
        x=y=0; pts=[]
        for dx,dy in a: x+=dx;y+=dy; pts.append((x*sx+tx,y*sy+ty))
        arcs.append(pts)
    g=[g for g in t['objects']['countries']['geometries'] if g.get('id')=='398'][0]
    polys=g['arcs'] if g['type']=='MultiPolygon' else [g['arcs']]
    out=[]
    for poly in polys:
        for ring in poly:
            pts=[]
            for i in ring:
                a=arcs[i] if i>=0 else arcs[~i][::-1]
                pts+= a if not pts else a[1:]
            out.append(pts)
    return out
