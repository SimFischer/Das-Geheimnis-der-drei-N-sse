// Image-relative coordinates. These arrows are spatial routes, never unlocks.
export const ROUTES={
 hall:[{label:'Arbeitszimmer',action:'studyDoor',x:77,y:85}],
 study:[{label:'Weihnachtshalle',action:'hall',x:3,y:85,back:true}],
 castle:[{label:'Weihnachtshalle',action:'hall',x:3,y:85,back:true}],
 wardrobe:[{label:'Weihnachtshalle',action:'hall',x:3,y:86,back:true},{label:'Waldlichtung',action:'clearing',x:77,y:86}],
 clearing:[{label:'Kleiderkammer',action:'wardrobe',x:3,y:87,back:true},{label:'Maskenball',action:'ballroom',x:78,y:87}],
 ballroom:[{label:'Waldlichtung',action:'clearing',x:3,y:87,back:true}],
 village:[{label:'Weihnachtshalle',action:'hall',x:3,y:91,back:true}],
 workshop:[{label:'Winterdorf',action:'village',x:3,y:88,back:true}],
 church:[{label:'Winterdorf',action:'village',x:3,y:88,back:true}],
 machine:[{label:'Winterdorf',action:'village',x:3,y:88,back:true},{label:'Weihnachtshalle',action:'hall',x:78,y:88,requires:'seal3'}]
};
export function guidance(state,selected=null){
 if(selected==='studyKey'&&state.scene==='hall')return {text:'Schlüssel in der Hand · Tippt auf den Weg zum Arbeitszimmer.',spot:'route-studyDoor'};
 if(selected)return {text:'Gegenstand in der Hand · Tippt auf seinen Platz im Raum.'};
 if(state.scene==='exterior')return {text:'Hinter der erleuchteten Tür wartet euer Weihnachtsabend.',spot:'entrance'};
 if(state.scene==='hall'){
  if(!state.flags.includes('letterRead'))return {text:'Auf dem Tisch liegt ein Brief von Sven und Simon.',spot:'letter'};
  if(state.nuts[0]==='closed')return {text:'Die erste Haselnuss schimmert im Kerzenschein.',spot:'nut1'};
  if(!state.flags.includes('studyOpen'))return {text:'Der Arbeitszimmerschlüssel liegt in eurer Tasche. Nehmt ihn heraus.',tool:'bag'};
  if(state.nuts[1]==='available')return {text:'Die zweite Haselnuss ist erwacht.',spot:'nut2'};
  if(state.nuts[2]==='available')return {text:'Die dritte Haselnuss ist erwacht.',spot:'nut3'};
  if(state.finale?.completed)return {text:'Euer Geschenk wartet in der Weihnachtskiste und im Notizbuch auf euch.'};
  if(state.seals.earned.includes('seal3'))return {text:'Drei goldene Siegel gehören euch. Die Weihnachtskiste wartet.',spot:'chest'};
  if(state.nuts[2]==='open')return {text:'Durch die dritte Haselnuss gelangt ihr ins Winterdorf.',spot:'nut3'};
  if(state.nuts[1]==='open')return {text:'Durch die zweite Haselnuss gelangt ihr zum Schloss.',spot:'nut2'};
 }
 return {text:'Nehmt euch Zeit. Die Laterne hilft, wenn ihr sie braucht.'};
}
