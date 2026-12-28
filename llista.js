// La nota «Compra», tal com estava: seccions, orde i quantitats.
// nom | quantitat | categoria de Mercadona | com es diu en castellà (per a buscar-lo al catàleg)
window.NOTA = {
'Fruita i verdura': `
Amanida||fruita|ensalada
Creïlles||fruita|patata
Boniato||fruita|batata
Cherry||fruita|tomate cherry
Carabasseta||fruita|calabacin
Carlota||fruita|zanahoria
Ceba||fruita|cebolla
Ceba tendra||fruita|cebolla tierna
Maduixes||fruita|freson
Frambueses||fruita|frambuesa
Acuacate||fruita|aguacate
Bresquilla||fruita|melocoton
Aràndans||fruita|arandanos
Raïm||fruita|uva
Plàtans|8|fruita|platano
Kiwi|5|fruita|kiwi
Pomes|5|fruita|manzana
Espinacs||fruita|espinaca
Espinacs congelats||congelat|espinaca ultracongelada
Verdures|2|fruita|verdura
Xampinyó||fruita|champinon
Tomaques||fruita|tomate
Rúcula i canonges|2|fruita|rucula
Bajoquetes||fruita|judia verde
Espàrrecs||fruita|esparrago`,
'Fiambre, picaeta i carn': `
Ous|12|ous|huevos
Lomo embuchao||xarcu|lomo iberico
Pavo||xarcu|pechuga pavo lonchas
Pavo redó||xarcu|maxi pavo
Jamon pavo||xarcu|jamon pavo
Brochetes||carn|brocheta
Salmó fumat||peix|salmon ahumado
Mozarella light||formatge|mozzarella light
Mozarella||formatge|mozzarella
Formatge cottage||formatge|cottage
Formatge lonxa||formatge|queso lonchas
Formatge semi||formatge|queso semicurado
Formatge curat||formatge|queso curado
Fuet||xarcu|fuet
Pernil ibèric||xarcu|jamon iberico
Parmesano||formatge|grana padano
Blanquet|2|xarcu|botifarron
Cuixa i bescuixa||carn|cuartos traseros
Pechuga||carn|pechuga pollo
Pavo (carn)||carn|pavo
Ternera||carn|vacuno
Pollastre picat||carn|picada pollo
Ternera picada||carn|picada vacuno
Pilotetes||carn|albondigas
Llonganissa pasqua||xarcu|longaniza pascua
Minihamburgueses||carn|hamburguesa
Pavo os||carn|pavo
Hamburgues grosa||carn|hamburguesa
Galletes salaetes||dolc|galletas saladas
Orenga||salses|oregano
All pols||salses|ajo granulado
Julivert||salses|perejil
Olives negres||aperitiu|aceitunas negras
Tramús||aperitiu|altramuces
Massa hojaldre amb mantequilla||plats|masa hojaldre
Caldo pollastre||conserves|caldo pollo`,
'Pa': `
Integral||forn|pan integral
Espelta||forn|pan espelta
Pa oli||forn|pan aceite
Rústic||forn|rustico`,
'Picaeta': `
Cerveses||alcohol|cerveza
Aigua 8l||beguda|agua mineral
Aigua xicoteta||beguda|agua mineral pequena
Trisquies||aperitiu|snack
Papes||aperitiu|patatas fritas
Palitos vegetales||aperitiu|sticks vegetales
Nous||aperitiu|nuez
Pistatxos||aperitiu|pistacho
Aigua||beguda|agua mineral
Llavors chia i lino||rebost|semillas`,
'Altres': `
Clares ou||ous|claras
Hummus||plats|hummus
Tonyina||conserves|atun
Sal||salses|sal
Pa ratllat||forn|pan rallado
Farina força||rebost|harina fuerza
Salmó||peix|salmon
Alpro||ous|alpro
Begudets maduixa||iogurt|bebida lactea fresa
Rent||rebost|levadura
Rosquilletes||forn|rosquilletas
Massa pizza prima||plats|masa pizza
Massa llavors||plats|masa
Tortetes||aperitiu|tortitas
Galletes avena i xoco||dolc|galletas avena chocolate
Arròs||rebost|arroz
Paper WC||higiene|papel higienico
Servilletes||neteja|servilleta
Tomaca de pot||conserves|tomate frito
Quinoa||rebost|quinoa
Cereals||esmorzar|cereales
Cornflakes||esmorzar|corn flakes
Special K||esmorzar|special k
Llet||ous|leche
Mantequilla cacahuet||esmorzar|crema cacahuete
Pasta integral||rebost|integral
Pasta llentilles||rebost|pasta lentejas
Mocadors||higiene|panuelos
Cigrons||rebost|garbanzo
Llentilles||rebost|lenteja
Noodles||rebost|noodles
Oli spray||salses|aceite oliva virgen
Pimentó piquillo||conserves|piquillo
Tomaca tamizada||conserves|tomate tamizado
Deluxe||congelat|patatas ultracongeladas
Nuggets||congelat|nuggets`,
'Neteja i altres': `
Film||neteja|film
Amoniac||neteja|amoniaco
Paper forn||neteja|papel vegetal
Paper alumini||neteja|papel aluminio
Aigua destil·lada||neteja|agua destilada
Bosses blanques||neteja|bolsas
Bosses congelat||neteja|bolsas congelacion
Fregasuelos||neteja|friegasuelos
Vinagre||salses|vinagre
Discos desmaquillants||bellesa|discos
Colònia||bellesa|colonia
Abrillantador||neteja|abrillantador
Lleixiu groc||neteja|lejia
Lleixiu amb detergent||neteja|lejia detergente
Líquid mobles||neteja|muebles
Pasta de dents||higiene|dentifrico
Ambientador||neteja|ambientador
Salva slips||higiene|protegeslip
Compreses||higiene|compresa
Furgadents||neteja|palillos
Dentífric xiques||higiene|dentifrico
Líquid WC||neteja|wc
Sabó mans||higiene|jabon manos
Gel||higiene|gel bano
Xampú||bellesa|champu
Motxo||neteja|fregona
Secado ungles||bellesa|unas secado`
};
// Secció de la nota on cau un producte afegit des del catàleg.
window.SECCIO_DE = { fruita: 0, carn: 1, peix: 1, xarcu: 1, formatge: 1, ous: 4, iogurt: 4, forn: 2, esmorzar: 4, dolc: 4, rebost: 4, conserves: 4, salses: 4, aperitiu: 3, plats: 4, congelat: 4, beguda: 3, alcohol: 3, neteja: 5, higiene: 5, bellesa: 5, nado: 5, mascota: 5 };
