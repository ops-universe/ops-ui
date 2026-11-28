import {test,expect} from '@playwright/test';
import {brandCatalog,brandSvg} from '../src/brand.mjs';
test('all 204 product asset variants decode and have nonempty bounded geometry',async({page})=>{
 const assets=brandCatalog.products.flatMap(p=>['light','dark'].flatMap(mode=>['icon','logo'].map(kind=>({id:p.id,mode,kind,svg:brandSvg(p.id,{mode,kind})}))));
 expect(assets).toHaveLength(204);
 await page.setContent('<main></main>');
 const results=await page.evaluate(async assets=>{
   const main=document.querySelector('main');
   return Promise.all(assets.map(async a=>{
     const img=new Image();
     img.alt=a.id+' '+a.mode+' '+a.kind;
     img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(a.svg);
     await img.decode();
     const d=new DOMParser().parseFromString(a.svg,'image/svg+xml');
     const svg=document.importNode(d.documentElement,true);
     main.append(svg);
     const path=svg.querySelector('path');
     const bounds=path.getBBox(),length=path.getTotalLength();
     const result={id:a.id,mode:a.mode,kind:a.kind,width:img.naturalWidth,height:img.naturalHeight,length,bounds:[bounds.x,bounds.y,bounds.x+bounds.width,bounds.y+bounds.height],parseError:!!d.querySelector('parsererror')};
     svg.remove();
     return result;
   }));
 },assets);
 for(const r of results){expect(r.parseError,r.id).toBe(false);expect(r.width,r.id).toBeGreaterThan(0);expect(r.height,r.id).toBeGreaterThan(0);expect(r.length,r.id).toBeGreaterThan(10);expect(r.bounds[0],r.id).toBeGreaterThanOrEqual(0);expect(r.bounds[1],r.id).toBeGreaterThanOrEqual(0);expect(r.bounds[2],r.id).toBeLessThanOrEqual(64);expect(r.bounds[3],r.id).toBeLessThanOrEqual(64);}
});
