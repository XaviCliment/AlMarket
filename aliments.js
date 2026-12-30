// Diccionari per a reconéixer aliments en dietes, receptes i dictats.
// nom a la llista | categoria | com es pot dir (castellà i valencià, sense accents, separat per comes)
// '*' davant del nom: bàsic de rebost, ix desmarcat perquè segurament ja en tens.
window.ALIMENTS = `
Amanida|fruita|ensalada,amanida,mezclum,ensalada variada
Lletuga|fruita|lechuga,lletuga,encisam,cogollo,escarola
Creïlles|fruita|patata,creilla,papa
Boniato|fruita|boniato,batata,moniato
Cherry|fruita|cherry,tomate cherry,tomaca cherry,tomatito,tomate cereza
Carabasseta|fruita|calabacin,carabasseta,carabassi,carabasso
Carabassa|fruita|calabaza,carabassa
Carlota|fruita|zanahoria,carlota,safanoria,pastanaga
Ceba|fruita|cebolla,ceba,chalota
Ceba tendra|fruita|cebolleta,cebolla tierna,ceba tendra,cebolla china
Maduixes|fruita|fresa,freson,maduixa
Frambueses|fruita|frambuesa,frambuesas,gerd
Acuacate|fruita|aguacate,acuacate,alvocat,avocado
Bresquilla|fruita|melocoton,bresquilla,pressec,nectarina,paraguaya
Aràndans|fruita|arandano,arandan,nabiu,blueberry
Fruits rojos|fruita|frutos rojos,fruits rojos,frutas del bosque,fruits del bosc
Raïm|fruita|uva,raim
Plàtans|fruita|platano,platan,banana
Kiwi|fruita|kiwi
Pomes|fruita|manzana,poma
Pera|fruita|pera
Taronges|fruita|naranja,taronja,zumo de naranja,suc de taronja
Mandarines|fruita|mandarina,clementina
Llima|fruita|limon,llima,llimona,zumo de limon,suc de llima,ralladura de limon,lima
Meló|fruita|melon,melo
Meló d'Alger|fruita|sandia,melo d'alger,meló de moro
Pinya|fruita|piña,pina,pinya
Mango|fruita|mango
Papaia|fruita|papaya,papaia
Cireres|fruita|cereza,cirera
Prunes|fruita|ciruela,pruna
Albercocs|fruita|albaricoque,albercoc
Granada|fruita|granada,magrana
Figues|fruita|higo,figa
Caqui|fruita|caqui
Dàtils|aperitiu|datil
Fruita variada|fruita|pieza de fruta,peça de fruita,fruta de temporada,fruita de temporada,fruta fresca
Espinacs|fruita|espinaca,espinac
Bledes|fruita|acelga,bleda
Verdures|fruita|verdura,verdura al vapor,hortaliza
Xampinyó|fruita|champiñon,champinon,xampinyo,seta,bolet,portobello,shiitake
Tomaques|fruita|tomate,tomaca,tomaquet
Rúcula i canonges|fruita|rucula,canonigo,canonge
Bajoquetes|fruita|judia verde,bajoqueta,bajoca,mongeta tendra,mongeta verda,ejote
Espàrrecs|fruita|esparrago,esparrec,esparrago triguero,triguero
Bròcoli|fruita|brocoli,brocul,broquil
Coliflor|fruita|coliflor,arroz de coliflor
Col|fruita|repollo,col lombarda,lombarda,col de bruselas,kale,col rizada
Pimentó|fruita|pimiento,pimento,pebrera,pimiento rojo,pimiento verde,pimento roig,pimento verd
Albergina|fruita|berenjena,alberginia,albergina
Cogombre|fruita|pepino,cogombre
Porro|fruita|puerro,porro
Api|fruita|apio,api
All|fruita|ajo,diente de ajo,gra d'all,dent d'all,all picat,alls
Remolatxa|fruita|remolacha,remolatxa
Carxofes|fruita|alcachofa,carxofa
Pésols|congelat|guisante,pesol
Edamame|congelat|edamame
Dacsa|conserves|maiz,maiz dulce,dacsa,blat de moro,panis
Gingebre|fruita|jengibre,gingebre
Alfàbega|fruita|albahaca,alfabega
Coriandre|fruita|cilantro,coriandre
Ous|ous|huevo,ou,ous,huevo entero,huevo cocido,huevo duro,ou dur,yema,tortilla francesa,truita francesa,huevos revueltos,egg
Clares ou|ous|clara,clara de huevo,clara d'ou,claras,clares ou
Llet|ous|leche,llet,leche desnatada,leche semidesnatada,leche entera,llet desnatada
Beguda d'avena|ous|bebida de avena,leche de avena,llet d'avena,beguda d'avena
Beguda d'ametla|ous|bebida de almendras,leche de almendras,llet d'ametla,beguda d'ametla
Beguda de soja|ous|bebida de soja,leche de soja,llet de soja,beguda de soja,bebida vegetal,beguda vegetal
Llet de coco|conserves|leche de coco,llet de coco
Mantequilla|ous|mantequilla,mantega
Nata|ous|nata para cocinar,nata,crema de leche,nata liquida
Iogurt|iogurt|yogur,iogurt,yogurt,yogur natural,yogur griego,iogurt grec,skyr,yogur proteico
Quefir|iogurt|kefir,quefir
Alpro|ous|alpro,yogur de soja
Brochetes|carn|brocheta,broqueta
Salmó fumat|peix|salmon ahumado,salmo fumat
Mozarella light|formatge|mozzarella light,mozarella light
Mozarella|formatge|mozzarella,mozarella,burrata
Formatge cottage|formatge|cottage,queso cottage,formatge cottage,requeson
Formatge fresc|formatge|queso fresco,formatge fresc,queso burgos,queso fresco batido,queso batido,formatge batut
Formatge untar|formatge|queso crema,queso de untar,philadelphia,formatge crema
Formatge lonxa|formatge|queso en lonchas,loncha de queso,formatge lonxa,queso havarti
Formatge semi|formatge|queso semicurado,formatge semi,queso,formatge
Formatge curat|formatge|queso curado,formatge curat,queso manchego
Formatge ratllat|formatge|queso rallado,formatge ratllat
Feta|formatge|feta,queso feta,queso de cabra
Parmesano|formatge|parmesano,queso parmesano,parmigiano,grana padano
Lomo embuchao|xarcu|lomo embuchado,lomo embuchao,llom embotit
Jamon pavo|xarcu|jamon de pavo,fiambre de pavo,pavo en lonchas,lonchas de pavo,jamon pavo,pechuga de pavo en lonchas,pernil de pavo,pernil dolç,jamon cocido,jamon york
Pernil ibèric|xarcu|jamon,jamon serrano,jamon iberico,pernil,pernil iberic,pernil serra
Fuet|xarcu|fuet
Bacó|xarcu|bacon,beicon,baco
Xoriço|xarcu|chorizo,xoriço
Blanquet|xarcu|blanquet
Pollastre|carn|pechuga,pechuga de pollo,pit de pollastre,pollo,pollastre,filete de pollo,chicken
Cuixa i bescuixa|carn|muslo de pollo,contramuslo,muslo,cuixa,bescuixa,cuixa i bescuixa
Pavo|carn|pavo,pechuga de pavo,titot,filete de pavo
Pollastre picat|carn|pollo picado,pollastre picat,carne picada de pollo
Ternera picada|carn|ternera picada,carne picada,carn picada,carne picada de ternera
Ternera|carn|ternera,vedella,filete de ternera,solomillo de ternera,entrecot,bistec
Porc|carn|cerdo,porc,lomo de cerdo,solomillo de cerdo,llom de porc,lomo,llom,cinta de lomo,solomillo
Conill|carn|conejo,conill
Corder|carn|cordero,corder
Hamburgueses|carn|hamburguesa,burger
Hamburguesa pollastre|carn|hamburguesa de pollo,hamburguesa de pollastre,burger de pollo
Minihamburgueses|carn|minihamburguesa,mini hamburguesa
Pilotetes|carn|albondiga,pilota,piloteta,mandonguilla
Salmó|peix|salmon,salmo
Lluç|peix|merluza,lluç,lluc
Bacallà|peix|bacalao,bacalla
Llobarro|peix|lubina,llobarro
Orada|peix|dorada,orada
Sépia|peix|sepia,calamar,sipia,pulpo,polp,chipiron
Gambes|peix|gamba,langostino,gambeta,llagosti,gambon
Musclos|peix|mejillon,musclo,clotxina,almeja
Peix blanc|peix|pescado blanco,peix blanc,pescado,peix,pescado azul,peix blau
Tonyina|conserves|atun,tonyina,atun al natural,lata de atun
Sardines|conserves|sardina,caballa
Anxoves|conserves|anchoa,anxova
Integral|forn|pan integral,pa integral,tostada integral,tostada de pan integral
Pa|forn|pan,pa,tostada,torrada,llesca,rebanada de pan
Espelta|forn|pan de espelta,pa d'espelta
Pa sandvitx|forn|pan de molde,pan de sandwich,pa de motle,pa sandvitx
Piadines|plats|piadina
Rosquilletes|forn|rosquilleta
Tortilles de blat|forn|tortilla de trigo,wrap,fajita,tortilla integral,tortilla de maiz
Pa d'hamburguesa|forn|pan de hamburguesa,pa d'hamburguesa,pan brioche
Pa ratllat|forn|pan rallado,pa ratllat,panko
Tortes de dacsa|aperitiu|tortita de maiz,torta de dacsa,torteta de dacsa
Tortes arròs|aperitiu|tortita de arroz,torta d'arros,torteta d'arros,torteta,tortetes,tortita
Flocs avena 0%|esmorzar|avena,copos de avena,civada,flocs d'avena,harina de avena,farina d'avena,oats
Flocs dacsa 0%|esmorzar|flocs de dacsa,corn flakes,cornflakes,copos de maiz
Cereals|esmorzar|cereales,cereals,granola,muesli
Café|esmorzar|cafe,cafe solo
Infusió|esmorzar|infusion,infusio,te verde,te negro,te verd,manzanilla
Cacau|esmorzar|cacao,cacau,cacao puro,cacao en polvo
Mel|esmorzar|miel,mel
Edulcorant|esmorzar|edulcorante,stevia,eritritol,edulcorant
Manteca de cacahuet|esmorzar|manteca de cacahuet,crema de cacahuete,mantequilla de cacahuete,mantequilla de cacahuet,crema de cacauet
Melmelada|esmorzar|mermelada,melmelada
Proteïna en pols|higiene|proteina en polvo,whey,proteina whey,proteina en pols,batido de proteinas
Xocolate pastilla|dolc|chocolate,chocolate negro,xocolate,xocolate negre
Galetes avena|dolc|galeta avena,galleta avena,galletas de avena,galletes avena i xoco
Arròs|rebost|arroz,arros,arroz integral,arroz basmati,arros integral,rice
Quinoa|rebost|quinoa
Cous-cous|rebost|cuscus,couscous,cous cous
Pasta integral|rebost|pasta integral,macarron integral,espagueti integral
Pasta normal|rebost|pasta,pasta normal,macarron,espagueti,spaghetti,espaguetis,tallarin
Pasta llentilles|rebost|pasta de lentejas,pasta de llentilles,pasta de legumbres
Noodles|rebost|noodle,fideos de arroz,fideo
Fideus|rebost|fideua,fideus
Nyoquis|rebost|gnocchi,ñoquis
Cigrons|rebost|garbanzo,cigro,cigrons
Llentilles|rebost|lenteja,llentilla,llentia
Fesols|rebost|alubia,judia blanca,judia pinta,fesol,mongeta,frijol
Llegums|rebost|legumbre,llegum
Farina força|rebost|harina de fuerza,farina força,farina forca
Farina|rebost|harina,farina,harina integral,harina de trigo
Rent|rebost|levadura,rent,llevat,polvo de hornear,impulsor
Llavors chia i lino|rebost|chia,semillas de chia,lino,llavors,semilla,llavors chia i lino,semillas de lino,llavors de chia
Soja texturitzada|rebost|soja texturizada,soja texturitzada
Tomaca de pot|conserves|tomate frito,tomaca fregida,salsa de tomate,tomaca de pot
Tomaca tamizada|conserves|tomate triturado,tomate tamizado,passata,tomaca tamizada,tomaca triturada
Caldo pollastre|conserves|caldo,caldo de pollo,brou,caldo pollastre,caldo de verduras
Pimentó piquillo|conserves|pimiento del piquillo,piquillo,pimento piquillo
Hummus|plats|hummus,humus
Guacamole|plats|guacamole
Tofu|plats|tofu,seitan,tempeh
Gaspatxo|plats|gazpacho,gaspatxo,salmorejo
Massa pizza|plats|masa de pizza,massa pizza
Base pizza|congelat|base de pizza,base pizza
Massa hojaldre amb mantequilla|plats|hojaldre,masa de hojaldre,massa hojaldre,pasta de full
Nous|aperitiu|nuez,nous,anou
Ametles|aperitiu|almendra,ametla,ametlla
Pistatxos|aperitiu|pistacho,pistatxo
Anacards|aperitiu|anacardo,anacard
Avellanes|aperitiu|avellana
Cacauets|aperitiu|cacahuete,cacauet,cacahuet
Fruits secs|aperitiu|frutos secos,fruits secs,fruta seca
Olives|aperitiu|aceituna,oliva
Olives negres|aperitiu|aceituna negra,oliva negra,olives negres
Tramús|aperitiu|altramuz,tramus
Coco ratllat|aperitiu|coco rallado,coco ratllat,coco
Panses|aperitiu|pasas,uva pasa,pansa
Papes|aperitiu|patatas fritas,papes
Cerveses|alcohol|cerveza,cervesa
Vi blanc|alcohol|vino blanco,vi blanc
Salsa de soja|salses|salsa de soja,salsa soja
Mostassa|salses|mostaza,mostassa
Maionesa|salses|mayonesa,maionesa
Quètxup|salses|ketchup,quetxup
Tahina|salses|tahini,tahina
Pesto|salses|pesto
*Oli d'oliva|salses|aceite,aceite de oliva,aove,oli,oli d'oliva,aceite de oliva virgen extra,oli d'oliva verge extra
*Sal|salses|sal
*Pebre|salses|pimienta,pebre,pimienta negra,pebre negre
*Pimentó en pols|salses|pimenton,pimenton dulce,pebre roig
*Orenga|salses|oregano,orenga
*All|salses|ajo en polvo,all en pols,ajo granulado,all pols
*Romer|salses|romero,romer
*Julivert|salses|perejil,julivert
*Canella|salses|canela,canella
*Cúrcuma|salses|curcuma
*Curri|salses|curry,curri
*Comí|salses|comino
*Vinagre|salses|vinagre,vinagre balsamico,vinagre de modena,vinagre de manzana
*Sucre|esmorzar|azucar,sucre,panela
*Aigua|beguda|agua,aigua
*Espècies|salses|especias,especies,laurel,llorer,tomillo,timo`;
