// Original canvases retained. Alpha >= 32 bounds measured from unchanged PNGs.
// Positions below use landmarks in the 1448x1086 room illustration, not screen pixels.
export const ROOM={width:1448,height:1086};
export const SPRITES={"fuchs":{"path":"assets/characters/gast-fuchs.png","size":[1024,1536],"bounds":[122,119,779,1333],"foot":[512,1451],"bands":[[371,613],[353,613],[368,605],[362,653],[348,670],[306,734],[283,743],[237,769],[225,792],[210,818],[191,826],[176,845],[164,871],[131,899],[122,900],[135,880]]},"hirsch":{"path":"assets/characters/gast-hirsch.png","size":[1024,1536],"bounds":[282,90,460,1362],"foot":[512,1451],"bands":[[377,645],[386,634],[414,604],[320,677],[309,689],[296,707],[288,726],[282,741],[285,741],[301,741],[297,702],[282,708],[316,664],[372,588],[370,610],[347,655]]},"schwan":{"path":"assets/characters/gast-schwan.png","size":[1024,1536],"bounds":[136,119,752,1333],"foot":[512,1451],"bands":[[382,652],[383,652],[421,624],[364,683],[350,699],[305,753],[302,762],[269,766],[241,795],[217,803],[197,842],[167,846],[158,864],[151,878],[136,887],[136,876]]},"eule":{"path":"assets/characters/gast-eule.png","size":[1024,1536],"bounds":[147,119,729,1334],"foot":[512,1452],"bands":[[399,632],[388,644],[437,626],[360,689],[354,694],[280,761],[262,782],[263,779],[213,823],[205,829],[185,837],[155,846],[147,855],[147,875],[147,875],[147,875]]},"rabe":{"path":"assets/characters/gast-rabe.png","size":[1024,1536],"bounds":[292,120,440,1332],"foot":[512,1451],"bands":[[409,604],[409,614],[346,629],[305,679],[300,681],[292,703],[292,730],[292,731],[299,731],[315,714],[297,712],[303,711],[356,603],[359,592],[352,626],[324,677]]},"schmetterling":{"path":"assets/characters/gast-schmetterling.png","size":[1024,1536],"bounds":[167,120,690,1333],"foot":[512,1452],"bands":[[375,620],[358,628],[373,610],[357,685],[351,692],[294,739],[268,765],[261,772],[245,802],[238,802],[216,818],[195,828],[179,840],[167,856],[167,856],[211,770]]},"eule-enttarnt":{"path":"assets/characters/gast-eule-enttarnt.png","size":[1024,1536],"bounds":[147,119,729,1334],"foot":[512,1452],"bands":[[399,627],[388,644],[437,626],[360,689],[354,694],[280,761],[262,782],[263,779],[213,823],[205,829],[185,837],[155,846],[147,855],[147,875],[147,875],[147,875]]},"letter":{"path":"assets/objects/brief-versiegelt.png","size":[1536,1024],"bounds":[147,137,1241,749],"foot":[767.5,885]},"book":{"path":"assets/objects/notizbuch-geschlossen.png","size":[1109,1419],"bounds":[150,118,808,1183],"foot":[554,1300]},"openBook":{"path":"assets/objects/notizbuch-offen.png","size":[1536,1024],"bounds":[128,85,1279,854],"foot":[767.5,938]},"fairytale":{"path":"assets/objects/maerchentruhe.png","size":[900,650],"bounds":[29,127,841,411],"foot":[449.5,537]},"safe":{"path":"assets/objects/tresor.png","size":[800,1000],"bounds":[50,90,701,821],"foot":[400.5,910]},"christmas":{"path":"assets/objects/weihnachtskiste.png","size":[1200,800],"bounds":[54,79,1092,642],"foot":[600,720]},"nut":{"path":"assets/objects/haselnuss-geschlossen.png","size":[512,512],"bounds":[97,90,317,331],"foot":[255.5,420]},"nutOpen":{"path":"assets/objects/haselnuss-offen.png","size":[512,512],"bounds":[57,92,397,328],"foot":[255.5,419]},"figure":{"path":"assets/characters/ankleidefigur.png","size":[1024,1536],"bounds":[147,14,723,1441],"foot":[512,1454]}};
export const BALL_GUESTS={
 A:{x:195,y:875,height:450}, // foreground, beside the hearth; clear of the mantel
 B:{x:475,y:755,height:390}, // farther back, under the left window
 C:{x:675,y:930,height:455}, // foreground conversation, central parquet
 D:{x:930,y:810,height:405}, // behind Rosalie, clear of the central sill
 E:{x:1125,y:750,height:400}, // farther back, near the right window
 F:{x:1290,y:940,height:460} // foreground right; the doorway remains visible
};
export const BALL_PROPS={
 wardrobeBook:{sprite:"book",x:225,y:420,height:70,shadow:.65},
 terraceLetter:{sprite:"letter",x:815,y:570,width:76,height:29,shadow:.85,tilt:-5},
 fairytale:{sprite:"fairytale",x:1035,y:1000,height:90,shadow:.9}
};
export const ROOM_PROPS={
 hall:{letter:{sprite:"letter",x:445,y:736,width:168,height:63,tilt:-7,shadow:.85},nut1:{sprite:"nut",x:625,y:740,height:32},nut2:{sprite:"nut",x:770,y:731,height:32},nut3:{sprite:"nut",x:910,y:725,height:32}},
 wardrobe:{costumeFigure:{sprite:"figure",actor:true,x:720,y:880,height:485,shadow:.72}},
 study:{safe:{sprite:"safe",x:1187,y:598,height:196,shadow:.88}},
 church:{musicMemory:{sprite:"openBook",x:280,y:875,width:90,height:30,tilt:-3,shadow:.85}}
};
export function spriteRect(sprite,placement){
 const [x,y,w,h]=sprite.bounds,width=placement.width??placement.height*w/h,height=placement.height??width*h/w;
 return {x:placement.x-(sprite.foot[0]-x)/w*width,y:placement.y-(sprite.foot[1]-y)/h*height,width,height,footX:(sprite.foot[0]-x)/w*100,footY:(sprite.foot[1]-y)/h*100};
}
export function hitPolygon(sprite){
 const [x,,w]=sprite.bounds,b=sprite.bands;if(!b)return null;
 const side=(index,reverse)=>{const a=[];b.forEach((v,i)=>{const xx=((v[index]-x)/w*100).toFixed(2);a.push(xx+"% "+(i/b.length*100)+"%",xx+"% "+((i+1)/b.length*100)+"%");});return reverse?a.reverse():a;};
 return "polygon("+[...side(0,false),...side(1,true)].join(",")+")";
}
