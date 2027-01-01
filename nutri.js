// Ingredient reader. Food values: New Zealand FOODfiles 2024, unaltered, per 100 g.
(function(root){
// [pattern, NZ food id or 0 (no energy counted), grams per cup, grams each, flags: p=closest match, d=drain a tin, dry]
const R=[
['(skewers?|toothpicks?|baking paper|pan juices|chicken (frame|carcass)|filling guide|serving suggestion|^note|other recipes)','0'],
['sun.?dried tomato|semi.?dried tomato|sundried','X295',54,5],['tuna','K1007',151,95],['butter or cannellini|butter or white|(butter|cannellini).*beans','X1149',219,0,'d'],
['protein powder','F1071',170,30],['(lentil|chickpea|pulse|protein|bean) (pasta|orzo|penne|fusilli)','X10032',95,0,'p'],['filo|phyllo|wonton|dumpling wrappers|gyoza','A1179',0,18,'p'],['udon|fresh noodles|hokkien','E1055',0,150],['gnocchi','E1055',160,0,'p'],
['shanks?','M1100',0,220],['lamb (chops|cutlets)|cutlets','M1101',0,70],['whole chicken|rotisserie chicken|roast chicken|size \\d+ chicken','M10055',140,650],
['feijoa|radicchio|mixed salad|salad$','X307',60,60,'p'],['shortbread|savoiardi|biscuits|sweets|marshmallow','A1206',100,10,'p'],['orecchiette','E1063',95,0],['cous cous','E1067',211,0],['pinenuts','Q1043',164,0],['brocoli|brocol','X1020',83,300],['pitta','A1097',0,60],['currents','L49',154,0],['caraway|fenugreek|cardamon|maca|spirulina|liver powder|blend|latte powder|hot choc|bee pollen|balsamic','0'],['yams','X1054',130,80,'p'],['bolognese sauce|enchilada sauce|adobo','S1008',250,0,'p'],['coconut mil','Q1015',250,0],
['peanut butter','Q1020',270,19],['(almond|cashew|nut|hazelnut) butter','Q1020',270,19,'p'],['tahini','Q27',256,16],['butter ?beans?|butterbeans?|lima','X1149',219,0,'dp'],
['coconut (oil)','J1039',230,0],['sesame oil','J1037',238,0],['(olive|vegetable|neutral|avocado|sunflower|rapeseed|canola|cooking|chilli|truffle|garlic|flavourless|light) oil|^oil\\b|oil (for|or)|ghee|oil\\/butter|chilli crisp|oil$','J10001',233,0],
['coconut (sugar)|brown sugar|muscovado|palm sugar','W19',186,0],['\\bsugar(?! snap)','W24',247,0],['maple|agave|date syrup|brown rice syrup','S39',333,20],['pomegranate molasses|molasses|balsamic (glaze|reduction)','W70',328,0],['honey','W1019',380,24],
['coconut cream','Q1014',255,0],['coconut water','C1130',254,0],['coconut milk','Q1015',250,0],['coconut (yogh?urt)','Q1035',246,0],['coconut flour','E1087',134,0],['(desiccated|shredded|dried) coconut|coconut (chips|flakes|threads|shreds)|^coconut','Q1055',84,0],['coconut aminos','S1014',280,0],
['soy yogh?urt|soya yogh?urt|plant.*yogh?urt|dairy.free yogh?urt','E43',250,0],['yogh?urt|yogurt|labneh|tzatziki','F10027',252,0],
['cacao nibs','W1026',130,0,'p'],['cacao|cocoa','C1036',100,0],['dark chocolate|chocolate chips|chocolate','W1026',170,10],['protein powder','F1071',88,30,'p'],['collagen|gelatine?','P10017',0,0],
['hemp','Q1042',143,0],['chia','Q1026',198,0],['flax|linseed','Q1027',180,0],['sesame seeds?|dukkah|furikake|everything bagel','Q1031',161,0],['pumpkin seeds|pepitas','Q1029',176,0],['sunflower seeds','Q1028',163,0],['poppy|nigella','Q1031',145,0,'p'],['mixed seeds|seeds of choice|seed mix|^seeds','Q1029',160,0,'p'],
['(almond) (meal|flour)|ground almonds','E1085',101,0],['(almond|oat|soy|soya|plant|nut|dairy.free).*milk|milk alternative','C29',255,0,'p'],['flaked almonds|slivered almonds','Q1041',100,1.1],['almonds?','Q1041',155,1.2],['cashew','Q1056',131,2],['walnut','Q1024',115,4],['pecan','Q1044',119,2],['pine nuts','Q1043',164,0],['pistachio','Q1046',137,.6],['hazelnut','Q1023',150,1.1],['macadamia','Q1045',159,2.9],['brazil','Q10005',148,3.4],['peanuts?','Q1062',146,.8],['mixed nuts|^nuts|nuts of','Q1041',145,0,'p'],
['smoked tofu|silken tofu|tofu','X1151',230,300],['tempeh','X10030',152,200],['miso','P75',276,0],['tamari|soy sauce|shoyu|liquid aminos','S1014',290,0],['edamame','X1248',160,0],
['chickpea flour|besan|gram flour','E1086',132,0],['chickpeas?|garbanzo','X1147',190,0,'dp'],['black bean sauce','S43',275,0],['black beans|black turtle','X10046',193,0,'d'],['kidney beans','X1147',215,0,'d'],['cannellini|haricot|white beans|borlotti|pinto|mixed beans|navy|flageolet','X1149',219,0,'d'],['broad beans|fava','X6',158,0],
['red (split )?lentils|split red lentils|red lentil','X10032',194,0],['(tin|tinned|can|canned|cooked|pouch|precooked|pre-cooked|ready).*lentils|lentils.*(tin|can|cooked|pouch|drained)','X10044',163,0,'D'],['lentil pasta|chickpea pasta|protein pasta','E1065',95,0,'p'],['lentils?|dahl|dal\\b','X10034',210,0,'L'],
['nutritional yeast','P13',80,0,'p'],['yeast','P13',0,7],['marmite|vegemite','P1004',0,0],['kimchi','S1005',150,0],['sauerkraut','X1279',123,0],
['couscous','E1067',211,0],['bulg[hu]+r|freekeh|farro|spelt grain','E51',150,0,'p'],['quinoa flour','E1098',128,0],['quinoa','E1024',180,0,'Q'],['barley','E4',211,0],['buckwheat flour','E10011',127,0],['buckwheat groats','E10013',180,0],['rice cakes?','U1009',0,10,'p'],
['rice (wine|vinegar)','P59',245,0],['cauliflower rice','X1128',110,0],['rice flour','E1081',171,0],['rice noodles?|vermicelli|pad thai noodles|rice paper','E1051',0,50],['(soba|udon|ramen|egg|chow mein|hokkien|wheat|stir.?fry)?.*noodles?','E115',0,60,'p'],['brown rice|wild rice','E1079',193,0,'B'],['rice bran oil','J10001',233,0],['rice','E1077',210,0,'W'],
['gnocchi','X1055',160,0,'p'],['pasta water','0'],['wholemeal pasta|wholewheat pasta','E1065',95,0],['pasta|spaghetti|orzo|penne|rigatoni|lasagne|lasagna|linguine|fettuccine|pappardelle|macaroni|fusilli|tagliatelle','E1063',95,20],
['breadcrumbs?|bread crumbs|panko|crumbs','A1206',100,0],['pita','A1097',0,60],['naan','A1124',0,110],['flatbreads?','A1179',0,65],['tortillas?|wraps?\\b|tacos?\\b','A1179',0,40],['taco shells?','E1054',0,14],['bagel','A1121',0,94],['ciabatta|baguette|focaccia|turkish','A1138',0,60],['burger buns?|brioche|buns?\\b|bread rolls?|rolls?\\b','A1125',0,65],['sourdough|bread|toast|crouton|crostini','A1187',45,40],
['puff pastry|pastry|filo|phyllo','R10007',0,150],['oat flour|oats?\\b|oatmeal|porridge','E1075',100,0],['granola|muesli','E1075',110,0,'p'],['spelt flour','E1097',140,0],['wholemeal flour|whole.?wheat flour','E1091',140,0],['corn ?flour|cornstarch|corn starch|tapioca|arrowroot|potato starch|custard powder','E6',140,0,'p'],['polenta|cornmeal','E99',150,0],['flour','E1088',140,0],['popcorn','U1009',11,0],['corn chips|tortilla chips|nachos|nacho','U1014',30,2.5],['crackers','A1206',0,5,'p'],
['cottage cheese','F10004',239,0],['cream cheese','F10012',240,0],['hall?oumi|paneer','F1091',118,200],['feta','F1088',150,200],['goat.?s? ?(cheese|curd)|chevre|boursin','F1090',158,150],['ricotta','F1093',250,0],['mozzarella|burrata|bocconcini|stracciatella','F17',105,125],['parmesan|parmigiano|pecorino|grana','F1092',82,0],['blue cheese|gorgonzola','F4',130,0],['camembert|brie','F5',0,125],['cheddar|cheese|gruyere|tasty|edam|mascarpone','F1014',119,25],
['sour cream|creme fraiche|cr.me fra.che','F10002',252,0],['mayo|aioli|kewpie','S45',245,0],['ice ?cream','F29',141,64],['(whipping|thickened|double|single|heavy|fresh|pouring)? ?\\bcream\\b','F10009',252,0],['buttermilk|^milk|\\bmilk','F1110',253,0],['butter\\b','F1046',227,0],
['egg ?plants?|aubergines?','X1083',82,324],['egg whites?','G1025',0,33],['egg yolks?','G1017',0,16],['eggs?\\b','G1016',0,50],
['chicken (thighs?|tenders)|thighs?','M10055',0,110],['chicken (breasts?|tenderloins?|schnitzel|fillets?)|chicken breast','M10007',140,200],['chicken drumsticks?|drumsticks?|chicken wings?|nibbles','M10051',0,82],['chicken mince','M1152',230,0],['(rotisserie|roast|cooked|shredded|whole|free.range)?.*chicken(?! (stock|broth|bone|salt|seasoning))','M10055',140,1000,'p'],
['(chicken|beef|veg(etable)?|bone|fish|miso|mushroom).*(stock|broth)|^stock|broth|\\bstock\\b|bouillon','N46',250,0],
['lamb mince|minced lamb','M1102',225,0],['lamb','M1100',0,120],['beef mince|minced beef|mince\\b(?!.*(pork|chicken|lamb))','M1232',207,0],['scotch|rib.?eye|eye fillet|sirloin|rump|steak|beef|flank|skirt|short rib|brisket|chuck|blade','M1167',0,180],['venison','M186',0,150],
['pork mince','M537',215,0],['chorizo','N1039',130,100,'p'],['salami|prosciutto|pancetta|parma ham|jam.n','N1039',0,12,'p'],['bacon','N1040',183,40],['ham\\b','N65',140,29],['sausages?','N1016',0,80],['pork belly','M84',148,0],['pork','M527',0,150],
['(smoked) salmon|lox','K1023',160,0],['salmon','K1017',190,160],['tuna','K1007',151,0],['prawns?|shrimps?','T1028',145,15],['mussels?','T1024',0,25],['scallops?','T11',0,14],['squid|calamari','T13',0,150],['anchov','K1011',0,4,'p'],['(white )?fish (fillets?|of)|white fish|^fish$|snapper|tarakihi|gurnard|hoki|cod|monkfish|trevally|kingfish','K1034',180,150],
['fish sauce','S1007',290,0],['sweet chilli','S1016',300,0],['sriracha|chilli sauce|hot sauce|tabasco|gochujang|chipotle (sauce|paste)|harissa|sambal','S22',275,0],['oyster sauce|hoisin|teriyaki|bbq|barbecue|plum sauce','S23',245,0],['worcester','S14',290,0],['ketchup|tomato sauce|relish|chutney','S1008',310,0],['hummus','S73',250,0],['pesto','S1004',241,0],['curry paste|laksa paste|tikka paste','S61',260,0],['mustard seeds?','P41',0,0],['mustard','S33',253,0],
['tomato paste|tomato pur|tomato concentrate','X1079',250,0],['passata','X1078',254,0],['sun.?dried tomato|semi.?dried tomato|sundried','X295',54,5],['(tin|tinned|can|canned|chopped|crushed|diced|plum).*tomato|tomatoes.*(tin|can)','X1124',275,0],['cherry tomato|baby tomato|grape tomato|small tomato','X1215',165,12],['tomato','X1213',180,128],
['garlic (powder|granules|salt)|onion (powder|granules|salt)|spice|seasoning|herb salt','P2',0,0,'p'],['garlic','X260',144,3],['ginger.*(ground|powder)|ground ginger','P10011',0,0],['ginger|galangal','X310',100,15],['lemongrass','0'],
['spring onion|scallion|green onion','X1132',70,15],['crispy (shallots?|onions?)|fried (shallots?|onions?)','U1014',60,0,'p'],['pickled (pink |red )?onions?','X146',195,10],['red onion','X1269',110,137],['shallots?','X1269',110,40],['onions?|brown onion','X63',115,120],['leeks?','X1161',106,180],
['(kumara|k.mara|sweet potato)','X1055',130,219],['beetroot|beets?\\b','X1165',167,150],['carrots?','X1114',105,100],['celery','X1091',110,50],['celeriac|parsnip|swede|turnip','X1114',110,250,'p'],['potato(es)?|agria','X88',140,150],['radish','X1274',120,15],['daikon','X1274',120,300,'p'],
['pumpkin|squash|butternut','X10026',120,1000],['capsicums?|(red|yellow|green|orange|bell|roasted|sweet|romano).* peppers?|peppers$','X1048',130,160],['zucchinis?|courgettes?','X1058',115,150],['cucumbers?','X1052',140,300],['gherkins?|dill pickle|pickles?|cornichon','X1044',150,19,'p'],
['cauliflower','X1128',134,700],['broccolini|tenderstem|broccoli','X1020',83,300],['red cabbage','X1257',86,900],['brussels?','X1093',90,15],['bok choy|pak choi|choy sum|asian greens','X1038',77,120],['cabbage|slaw|coleslaw','X1102',64,900],['kale|cavolo','X1163',43,100],['silverbeet|chard','X1111',33,200],['spinach','X1045',30,50],['rocket|arugula|watercress','X1018',20,40],['lettuce|cos\\b|mesclun|salad leaves|mixed leaves|salad greens|leafy greens|greens|salad mix|microgreens|romaine|little gem','X307',40,150],
['green beans?|runner beans','X1108',110,6],['asparagus','X1105',118,15],['fennel seeds?','P36',0,0],['fennel','X10013',82,200],['(corn|sweetcorn)','X1159',155,130],['(snow|sugar snap|snap) peas|mange','X79',80,3,'p'],['peas','X1134',160,0],['mushrooms?|shiitake|oyster mush','X1187',90,15],['bean sprouts?|mung bean|alfalfa|sprouts','X1285',90,0],['okra','X10021',100,10],['artichoke','X1105',150,30,'p'],['seaweed|nori|wakame','X1013',0,2.3],
['avocado|guacamole','L1159',200,140],['olives?','L1020',150,2.7],['capers?|caper brine','0'],
['preserved lemon','0'],['lemons?|limes?','L91',256,35],['oranges?|mandarin|clementine','L1155',190,149],['apple cider|vinegar|verjuice','P59',240,0],['apples?\\b','L1151',132,150],['pears?\\b','L1015',174,140],['banana','L1101',154,105],['mango','L10091',160,200],['pineapple','L144',164,0],['pomegranate','L156',150,100,'p'],['blueberr|berries|berry|cherr|raspberr|blackberr|strawberr','L1050',150,0],['grapes?|melon|peach|nectarine|plum|stone fruit|figs?|kiwi','L217',150,100,'p'],['dried apricot|apricot','L1156',160,7],['cranberr','L1023',128,0],['currants','L49',154,0],['raisins|sultanas|mixed dried fruit','L161',140,0],['prunes?','L157',170,8],['dates?\\b','L1161',176,16],['jam|preserve|marmalade','W14',312,0],['coffee|espresso','C1045',250,30],['wine|sherry|mirin|sake','B1028',250,0],['orange juice|apple juice|juice','L113',258,0],
['basil','P1006',25,.5],['mint|dill|parsley|chives|coriander seeds?|coriander|herbs?|thyme|rosemary|oregano|sage\\b|tarragon|bay leaf|bay leaves|curry leaves|kaffir','P1010',30,0],
['baking (powder|soda)|salt|pepper\\b|water|ice\\b|ice cubes|vanilla|cinnamon|turmeric|paprika|cumin|cardamom|nutmeg|clove|allspice|sumac|za.?atar|garam|curry powder|five spice|cayenne|star anise|saffron|chill?i|jalape|stevia|matcha|spray|psyllium|baobab|creatine|food colou?r|zest|liquid smoke|kala namak|ras el hanout|spices?|sprinkles|activated','0'],
];
const RX=R.map(r=>[new RegExp(/^\^|^\(\(|\\b/.test(r[0])?r[0]:'\\b(?:'+r[0]+')','i'),r]);
const FR={'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3,'⅛':.125,'⅜':.375,'⅝':.625,'⅞':.875};
const WN={half:.5,one:1,two:2,three:3,four:4,a:1,an:1};
const norm=s=>s.replace(/(\d)\s*([½¼¾⅓⅔⅛⅜⅝⅞])/g,(m,a,b)=>String(+a+FR[b])).replace(/[½¼¾⅓⅔⅛⅜⅝⅞]/g,c=>String(+FR[c].toFixed(4))).replace(/(\d+)\s+(\d)\/(\d)/g,(m,a,b,c)=>String(+a+b/c)).replace(/(^|[^\d.])(\d)\/(\d)(?!\d)/g,(m,p,b,c)=>p+String(+(b/c).toFixed(4))).replace(/[–—]/g,'-').replace(/[’]/g,"'");
const UN='kg|g|gm|gms|grams?|ml|l|litres?|liters?|cups?|tbsps?|tbs|tablespoons?|tsps?|teaspoons?|tins?|cans?|can\\(s\\)|jars?|cloves?|clove\\(s\\)|handfuls?|bunch(?:es)?|bunch\\(es\\)|pinch(?:es)?|packets?|packs?|pkts?|bags?|slices?|slice\\(s\\)|heads?|head\\(s\\)|sprigs?|stalks?|sticks?|pouch(?:es)?|blocks?|drizzles?|dash(?:es)?|splash(?:es)?|squeezes?|sprinkles?|knobs?|cm|scoops?|rounds?|fillets?|sheets?|serves?|servings?|portions?|dollops?|punnets?|pottles?|bulbs?|cubes?|inch';
const QN='(\\d*\\.?\\d+)(?:\\s*(?:-|to|or)\\s*(\\d*\\.?\\d+))?';
function read(text){
  let s=norm(text).toLowerCase().trim().replace(/butter or cannellini beans?/,'cannellini beans').replace(/kidney bean\(s\)/,'kidney beans').replace(/^size (\d+) whole chicken/,(m,n)=>(n*60)+'g whole chicken'),rough=false;
  if(/^\?|\s\?\s*(cup|cucumber)/.test(s)||/^\?/.test(s)){s=s.replace(/\?/,'0.5');rough=true}
  const par=(s.match(/\(([^)]*)\)/g)||[]).join(' ');
  let q=null,u=null,rest=s.replace(/\((?!s\)|es\))[^)]*\)/g,' ');
  rest=rest.replace(/^\W*(approx\.?|about|around|roughly|~|optional:?)\s*/,'').replace(/^(a |an )?(large |small |big |good |generous |heaped |little |tiny )+(?=handful|bunch|pinch|drizzle|dash|splash|knob|squeeze|dollop|clove|sprinkle)/,'$1');
  let m=rest.match(/^[^\da-z]*(half|one|two|three|four|an?)\b\s*(?:(?:of )?an? )?/);
  if(m){q=WN[m[1]];rest=rest.slice(m[0].length)}
  m=rest.match(new RegExp('^[^\\da-z]*'+QN+'\\s*(?:x\\s*)?'));
  if(m){q=m[2]&&+m[2]>+m[1]?(+m[1]+ +m[2])/2:+m[1];rest=rest.slice(m[0].length)}
  let size=1;{const z=rest.match(/^(small|baby|mini|large|big|medium)\b/);if(z)size=/small|baby|mini/.test(z[1])?.7:/large|big/.test(z[1])?1.3:1}let heap=/^\W*heaped/.test(rest)?1.5:1;
  rest=rest.replace(/^(heaped|level|large|small|medium|big|ripe|generous|scant|full|flat|thumb.sized|cm)\s+/,'').replace(/^(heaped|level)\s*/,'');
  // "2 x 400g tins", "0.67 400g can(s)"
  m=rest.match(/^(?:x\s*)?(\d+(?:\.\d+)?)\s*-?\s*(g|ml|kg)\s*(tins?|cans?|can\(s\)|packets?|packs?|jars?|blocks?|bags?|pouch(?:es)?|cartons?|punnets?|fillets?|steaks?|pieces?)?\s*/);
  if(m&&q!=null){q*=+m[1]*(m[2]=='kg'?1000:1);u='g';if(/tin|can/.test(m[3]||''))u='gtin';rest=rest.slice(m[0].length)}
  else{m=rest.match(new RegExp('^('+UN+')\\b\\.?\\)?\\s*(?:of\\s+)?'))||rest.match(new RegExp('^('+UN+')(?=\\s|$)\\s*(?:of\\s+)?'));if(m){u=m[1].replace(/\(.*\)/,'');rest=rest.slice(m[0].length);if(q==null)q=1}}
  m=null;if(!/^(g|kg|ml|l|gtin)$/.test(u||'')&&(m=par.match(/\((?:about |approx\.? |~|around )?(\d+(?:\.\d+)?)\s*(g|ml|kg)\b(?! ?(protein|each))/))&&!/\bor\b/.test(par.slice(0,6))){const w=+m[1]*(m[2]=='kg'?1000:1);if(w>=10){q=/tin|can/.test(u||'')?q*w:(w);u=/tin|can/.test(u||'')?'gtin':'g'}}
  if(u==null&&q!=null&&q>=50&&!/calorie/.test(s))u='g';
  if(u==null&&q!=null)q*=size;if(heap>1&&/^(tb|te|ts)/.test(u||''))q*=heap;
  return {q,u,rest:rest.trim(),full:s,rough}
}
function match(rest,full){
  const a=rest.split(/,| - /)[0].replace(/\b(?:or|\/)\b.*$/,'').trim()||rest;
  for(const t of [a,rest,full])for(const [x,r] of RX)if(x.test(t))return r;
  return null
}
const HAND={'leaf':20};
function grams(p,r){
  const q=p.q,u=(p.u||'').replace(/s$/,'');if(q==null)return null;
  const cup=r[2]||0,each=r[3]||0,f=r[4]||'',d=/d/.test(f);
  switch(true){
    case u==='gtin':return q*(d||/D/.test(f)?.6:1);
    case /^(g|gm|gram)$/.test(u):return q;case u==='kg':return q*1000;
    case u==='ml':return cup?q*cup/250:q;case /^(l|litre|liter)$/.test(u):return 1000*(cup?q*cup/250:q);
    case u==='cup':return q*(cup||150);
    case /^(tbsp|tb|tablespoon)$/.test(u):return q*(cup?cup/16.67:12);
    case /^(tsp|teaspoon)$/.test(u):return q*(cup?cup/50:4);
    case /^(tin|can)$/.test(u):return q*(d||/D/.test(f)?240:400);case u==='jar':return q*300;
    case u==='clove':return q*3;case u==='handful':return q*(cup?Math.min(cup*.3,40):20);
    case /^bunch/.test(u):return q*(each>50?each:each?each*6:30);case u==='pinch'||u==='pinche':return q*.4;
    case /^(packet|pack|pkt|bag|pouch|pottle|punnet)/.test(u):return q*(each>90?each:cup&&cup<60?100:200);
    case u==='slice':return q*(each&&each<90?each:20);case u==='head':return q*(each||400);
    case u==='sprig':return q*2;case u==='stalk'||u==='stick':return q*(each&&each<130?each:each?50:10);
    case u==='block':return q*(each||200);case /^(drizzle|splash|dash|dashe|squeeze|knob)/.test(u):return q*6;case /^sprinkle/.test(u):return q*3;
    case u==='dollop':return q*25;case u==='scoop':return q*30;case u==='cm'||u==='inch':return q*4;case u==='sheet':return q*(each||20);case u==='bulb':return /garlic/.test(p.full)?q*35:q*(each||100);
    case u==='cube':return q*5;case u==='fillet':return q*(each||150);case /^(serve|serving|portion)/.test(u):return q*(each||cup||30);
    default:return each?q*each:cup&&cup<70?q*2:null}
}
// pasta and grains given as cooked weight are turned back into dry weight
const COOK={E1077:.37,E1079:.43,E1024:.36,E1063:.43,E1065:.43,E115:.42,E1051:.38,E1067:.45,X10034:.4,X10032:.37,E51:.33,E4:.35};
function line(item,foods,opt){
  const o=opt||{},t=(item.text||item).replace(/smoked tofu/ig,m=>/^S/.test(m)?'Tofu':'tofu');if(item.heading)return {text:t,heading:true};
  const p=read(t),r=match(p.rest,p.full);if(!r)return /\d/.test(t)&&!/^serves/i.test(t)?{text:t,status:'unknown'}:/fruit|nuts|seeds/i.test(t)?{text:t,status:'none',v:[0,0,0,0,0]}:{text:t,heading:true};
  if(r[1]==='0')return {text:t,status:'free',g:0,v:[0,0,0,0,0]};
  let r2=r;if(r[1]==='X10034'&&/^(gtin|tins?|cans?|pouch(es)?)$/.test(p.u||''))r2=['','X10044',163,0,'d'];
  return fin(r2);function fin(r){const fd=foods[r[1]];if(!fd)return {text:t,status:'unknown',miss:r[1]};
  let g=item.g!=null?item.g:grams(p,r),status='ok';
  if(item.g==null){
    if(item.ask&&/fat/.test(item.ask)&&/^(J|F1046)/.test(r[1])){g=o.fat!=null?o.fat:14;status='guess'}
    else if(g==null){if(/^(J|F1046)/.test(r[1])&&!/\boptional\b/.test(p.full)){g=o.fat||14;status='guess'}else status=(fd.v[0]<60||/stock|spice|powder/i.test(fd.n))?'free':'none'}
    else if(p.rough)status='guess';
    if(g!=null&&COOK[r[1]]&&/\b(cooked|pouch|leftover|pre-?cooked|microwave)/.test(p.rest))g*=COOK[r[1]]*(/^cups?$/.test(p.u||'')?.75:1);
    if(g!=null&&/^M/.test(r[1])&&/bone.?in/.test(p.full))g*=.72;
    if(g!=null&&/leg|shoulder/.test(p.full)&&/^M1100/.test(r[1])&&!/boneless|boned|diced/.test(p.full)&&g>1000&&!/bone.?in/.test(p.full))g*=.72;
  }
  const v=status==='none'?[0,0,0,0,0]:fd.v.map(x=>x*g/100);
  return {text:t,status,g:g==null?null:Math.round(g*10)/10,food:fd.n,id:r[1],close:/p/.test(r[4]||''),v}}
}
function recipe(rec,foods,opt){
  const fix=(opt&&opt.fix)||{};
  const L=rec.ingredients.map((i,n)=>line(fix[n]!=null?{...i,g:fix[n]}:i,foods,{fat:rec.amountsFor===1?7:14}));
  const tot=[0,0,0,0,0];for(const l of L)if(l.v)l.v.forEach((x,k)=>tot[k]+=x);
  const n=L.filter(l=>!l.heading);
  return {lines:L,total:tot,guess:n.filter(l=>l.status==='guess').length,none:n.filter(l=>l.status==='none').length,unknown:n.filter(l=>l.status==='unknown').length,count:n.length}
}
root.Nutri={read,match,grams,line,recipe,ids:[...new Set(R.map(r=>r[1]))]};
})(typeof window!=='undefined'?window:globalThis);
