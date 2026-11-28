import test from 'node:test';
import assert from 'node:assert/strict';
import {brandSvg,brandCatalog,getProductBrand} from '../src/brand.mjs';
import {palettes} from '../src/palettes.mjs';
test('51 canonical glyphs and taglines are independently unique',()=>{
 const p=brandCatalog.products;
 assert.equal(p.length,51);
 for(const field of ['id','name','tagline','glyph'])assert.equal(new Set(p.map(x=>x[field])).size,51);
 for(const x of p){
  assert.equal(getProductBrand(x.name).id,x.id);
  assert.match(x.name,/^[A-Za-z][A-Za-z0-9]*Ops$/);
  assert.match(x.glyph,/^[MmLlHhVvCcSsQqTtAaZz0-9 .,-]+$/);
  for(const mode of ['light','dark']){
   assert.equal(x.palette[mode+'Background'],palettes[x.id][mode].bg);
   assert.equal(x.palette[mode+'Accent'],palettes[x.id][mode].accent);
   for(const kind of ['logo','icon']){
    const svg=brandSvg(x.id,{mode,kind});
    assert.equal(svg,brandSvg(x.id,{mode,kind}));
    assert.match(svg,/<svg[^>]*>/);assert.match(svg,/<title>/);assert.ok(svg.includes(x.glyph));assert.ok(svg.includes(x.name));
    assert.doesNotMatch(svg,/<script|<foreignObject|href=|onload=/i);
   }
  }
 }
});
test('unknown IDs and invalid variants fail closed',()=>{
 assert.throws(()=>brandSvg('__proto__'));assert.throws(()=>brandSvg('agentOps',{mode:'unsafe'}));
});
