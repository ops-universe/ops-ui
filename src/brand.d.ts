export type BrandMode = 'light' | 'dark';
export type BrandKind = 'icon' | 'logo';
export interface ProductBrand {
  id: string; name: string; category: string; tagline: string; glyph: string;
  palette: { lightBackground:string; lightAccent:string; darkBackground:string; darkAccent:string; status:string };
}
export const brandCatalog: {schemaVersion:1;catalogCommit:string;products:ProductBrand[]};
export function getProductBrand(id:string):ProductBrand|undefined;
export function brandSvg(id:string,options?:{mode?:BrandMode;kind?:BrandKind}):string;
