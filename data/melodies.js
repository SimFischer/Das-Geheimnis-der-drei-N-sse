// Traditional Christmas melodies (public domain), written for a synthesized music box.
// Token: NOTE:beats, optional /BASS. "-" is a rest.
export const SONGS={
 // Chapter I · Morgen kommt der Weihnachtsmann
 morgen:{beat:.56,score:'C5:1/C4 C5:1 G5:1/E4 G5:1 A5:1/F4 A5:1 G5:2/E4 F5:1/F4 F5:1 E5:1/C4 E5:1 D5:1/G3 D5:1 C5:2/C4 '+
  'G5:1/E4 G5:1 F5:1/F4 F5:1 E5:1/C4 E5:1 D5:2/G3 G5:1/E4 G5:1 F5:1/F4 F5:1 E5:1/C4 E5:1 D5:2/G3 '+
  'C5:1/C4 C5:1 G5:1/E4 G5:1 A5:1/F4 A5:1 G5:2/E4 F5:1/F4 F5:1 E5:1/C4 E5:1 D5:1/G3 D5:1 C5:3/C4'},
 // Chapter II · O Tannenbaum
 tannenbaum:{beat:.6,score:'G4:1 C5:.75/C4 C5:.25 C5:1.5 D5:.5 E5:.75/C4 E5:.25 E5:1.5 E5:.5 D5:.5/G3 E5:.5 F5:1 B4:1 D5:1/G3 C5:1/C4 G5:.5 G5:.5 '+
  'E5:1/C4 A5:.75 G5:.25 G5:.5 F5:.5 F5:1.5/G3 F5:.5 D5:.5 G5:.5 F5:.75/G3 F5:.25 E5:1/C4 G4:1 '+
  'C5:.75/C4 C5:.25 C5:1.5 D5:.5 E5:.75/C4 E5:.25 E5:1.5 E5:.5 D5:.5/G3 E5:.5 F5:1 B4:1 D5:1/G3 C5:3/C4'},
 // Chapter III · Jingle Bells (refrain)
 schlitten:{beat:.46,score:'E5:1/C4 E5:1 E5:2 E5:1/C4 E5:1 E5:2 E5:1/C4 G5:1 C5:1.5 D5:.5 E5:4/C4 '+
  'F5:1/F4 F5:1 F5:1.5 F5:.5 F5:1/C4 E5:1 E5:1 E5:.5 E5:.5 E5:1/G3 D5:1 D5:1 E5:1 D5:2/G3 G5:2 '+
  'E5:1/C4 E5:1 E5:2 E5:1/C4 E5:1 E5:2 E5:1/C4 G5:1 C5:1.5 D5:.5 E5:4/C4 '+
  'F5:1/F4 F5:1 F5:1 F5:1 F5:1/C4 E5:1 E5:1 E5:.5 E5:.5 G5:1/G3 G5:1 F5:1 D5:1 C5:4/C4'}
};
export const SCENE_SONG={exterior:'morgen',hall:'morgen',study:'morgen',castle:'tannenbaum',wardrobe:'tannenbaum',clearing:'tannenbaum',ballroom:'tannenbaum',village:'schlitten',workshop:'schlitten'};
// Short motifs: [seconds, note]
export const MOTIFS={
 wrong:[[0,'E5'],[.32,'C5']],
 soft:[[0,'G5'],[.22,'D6']],
 step:[[0,'E5'],[.15,'G5'],[.3,'C6']],
 solve:[[0,'C5'],[.13,'E5'],[.26,'G5'],[.39,'C6'],[.56,'E6']],
 treasure:[[0,'G5'],[.11,'C6'],[.22,'E6'],[.33,'G6'],[.5,'C7'],[.72,'E6']],
 item:[[0,'E6'],[.17,'C6'],[.34,'E6'],[.51,'C6'],[.75,'G6']],
 seal:[[0,'G5'],[.42,'C6'],[.74,'C6'],[.86,'C6'],[1.4,'D6'],[1.72,'E6'],[1.84,'E6'],[1.96,'E6'],[2.5,'G6'],[2.5,'C6']],
 chapter:[[0,'C5'],[.28,'G5'],[.56,'C6'],[.84,'E6'],[1.12,'G6'],[1.55,'C7']]
};
