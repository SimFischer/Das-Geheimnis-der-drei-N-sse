import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inflateSync} from 'node:zlib';
export function inspectPng(path){
 const b=readFileSync(path),w=b.readUInt32BE(16),h=b.readUInt32BE(20);if(b[24]!==8||b[25]!==6||b[28]!==0)throw Error('RGBA8 required: '+path);
 const chunks=[];for(let p=8;p<b.length;){const n=b.readUInt32BE(p),type=b.toString('ascii',p+4,p+8);if(type==='IDAT')chunks.push(b.subarray(p+8,p+8+n));p+=n+12;}
 const raw=inflateSync(Buffer.concat(chunks)),stride=w*4,pixels=new Uint8Array(h*stride);let p=0;
 const paeth=(a,b,c)=>{const v=a+b-c,aa=Math.abs(v-a),bb=Math.abs(v-b),cc=Math.abs(v-c);return aa<=bb&&aa<=cc?a:bb<=cc?b:c;};
 let x0=w,y0=h,x1=0,y1=0;
 for(let y=0;y<h;y++){const f=raw[p++];for(let x=0;x<stride;x++){const a=x>=4?pixels[y*stride+x-4]:0,up=y?pixels[(y-1)*stride+x]:0,c=y&&x>=4?pixels[(y-1)*stride+x-4]:0;pixels[y*stride+x]=(raw[p++]+(f===0?0:f===1?a:f===2?up:f===3?Math.floor((a+up)/2):paeth(a,up,c)))&255;}for(let x=0;x<w;x++)if(pixels[(y*w+x)*4+3]>=32){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}
 let sum=0,n=0;for(let y=Math.max(y0,y1-10);y<=y1;y++)for(let x=x0;x<=x1;x++)if(pixels[(y*w+x)*4+3]>=96){sum+=x;n++;}
 const bands=[];for(let i=0;i<16;i++){const lo=Math.floor(y0+(y1-y0+1)*i/16),hi=Math.min(y1,Math.floor(y0+(y1-y0+1)*(i+1)/16));let left=x1,right=x0;for(let y=lo;y<=hi;y++)for(let x=x0;x<=x1;x++)if(pixels[(y*w+x)*4+3]>=32){left=Math.min(left,x);right=Math.max(right,x);}bands.push([Math.max(x0,left-12),Math.min(x1,right+12)]);}
 return {path,size:[w,h],bounds:[x0,y0,x1-x0+1,y1-y0+1],foot:[Math.round(sum/n),y1],bands};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)console.log(JSON.stringify(process.argv.slice(2).map(inspectPng),null,2));
