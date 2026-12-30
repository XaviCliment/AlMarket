// La nota «Compra»: seccions i aliments per defecte. L'app els ordena alfabèticament.
// nom | quantitat | categoria de Mercadona | com es diu en castellà (per a buscar-lo al catàleg)
window.NOTA = {
fruita: `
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
Plàtans||fruita|platano
Kiwi||fruita|kiwi
Pomes||fruita|manzana
Espinacs||fruita|espinaca
Verdures||fruita|verdura
Xampinyó||fruita|champinon
Tomaques||fruita|tomate
Rúcula i canonges||fruita|rucula
Bajoquetes||fruita|judia verde
Espàrrecs||fruita|esparrago`,
congelat: `
Espinacs congelats||congelat|espinaca ultracongelada
Nuggets||congelat|nuggets
Deluxe||congelat|patatas ultracongeladas
Base pizza||congelat|bases pizza`,
frescos: `
Ous||ous|huevos
Lomo embuchao||xarcu|lomo iberico
Pavo||xarcu|pechuga pavo lonchas
Pavo redó||xarcu|maxi pavo
Jamon pavo||xarcu|jamon pavo
Salmó fumat||peix|salmon ahumado
Clares ou||ous|claras
Hummus||plats|hummus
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
Llonganissa pasqua||xarcu|longaniza pascua
Massa hojaldre amb mantequilla||plats|masa hojaldre
Massa pizza||plats|masa pizza
Caldo pollastre||conserves|caldo pollo`,
carn: `
Minihamburgueses||carn|hamburguesa
Hamburguesa pollastre||carn|hamburguesa pollo
Pavo en os||carn|chuletas pavo
Pavo sense os||carn|filetes pavo
Cuixa i bescuixa||carn|cuartos traseros
Pollastre||carn|pechuga pollo
Brochetes||carn|brocheta
Pavo||carn|pavo
Pollastre picat||carn|picada pollo
Ternera picada||carn|picada vacuno
Ternera||carn|vacuno
Pilotetes||carn|albondigas
Carn||carn|carne
Olives negres||aperitiu|aceitunas negras
Olives||aperitiu|aceitunas
Tramús||aperitiu|altramuces
Orenga||salses|oregano
All||salses|ajo
Pebre||salses|pimienta
Romer||salses|romero
Julivert||salses|perejil`,
pa: `
Integral||forn|pan integral
Espelta||forn|pan espelta
Pa sandvitx||forn|pan molde
Pa oli||forn|pan aceite
Rústic||forn|rustico
Rosquilletes||forn|rosquilletas
Tomate||forn|pan tomate
Piadines||plats|piadina
Tortes arròs||aperitiu|tortitas arroz
Tortes jamón||aperitiu|tortitas jamon
Tortes campesinas||aperitiu|tortitas campestre
Galetes avena||dolc|galletas avena
Galletes príncipe||dolc|galletas rellenas chocolate
Xocolate pastilla||dolc|chocolate negro
Xocolate pols||esmorzar|cacao polvo
Cola-cao||esmorzar|colacao
Manteca de cacahuet||esmorzar|crema cacahuete`,
picaeta: `
Galletes salaes||dolc|galletas saladas
Tortes de dacsa||aperitiu|tortitas maiz
Cerveses||alcohol|cerveza
Aigua 8l||beguda|agua mineral
Aigua xicoteta||beguda|agua mineral pequena
Trisquies||aperitiu|snack
Fritos||aperitiu|snack maiz
Gusanitos||aperitiu|snack maiz
Papes||aperitiu|patatas fritas
Palitos vegetales||aperitiu|sticks vegetales
Nous||aperitiu|nuez
Pistatxos||aperitiu|pistacho
Aigua||beguda|agua mineral
Llavors chia i lino||rebost|semillas`,
conserves: `
Tonyina||conserves|atun
Sal||salses|sal
Pa ratllat||forn|pan rallado
Farina força||rebost|harina fuerza
Salmó||peix|salmon
Alpro||ous|alpro
Begudets maduixa||iogurt|bebida lactea fresa
Rent||rebost|levadura
Special K||esmorzar|special k
Flocs avena 0%||esmorzar|copos avena
Flocs dacsa 0%||esmorzar|corn flakes
Sucre||esmorzar|azucar
Llet||ous|leche`,
pasta: `
Arròs||rebost|arroz
Paper WC||higiene|papel higienico
Servilletes||neteja|servilleta
Tomaca de pot||conserves|tomate frito
Quinoa||rebost|quinoa
Cous-cous||rebost|cous cous
Pasta integral||rebost|integral
Pasta llentilles||rebost|pasta lentejas
Pasta normal||rebost|pasta
Mocadors||higiene|panuelos
Cigrons||rebost|garbanzo
Llentilles||rebost|lenteja
Noodles||rebost|noodles
Oli spray||salses|aceite oliva virgen
Pimentó piquillo||conserves|piquillo
Tomaca tamizada||conserves|tomate tamizado`,
neteja: `
Film||neteja|film
Amoniac||neteja|amoniaco
Paper forn||neteja|papel vegetal
Paper alumini||neteja|papel aluminio
Aigua destil·lada||neteja|agua destilada
Bosses fem blanques||neteja|bolsa basura
Bosses fem grogues||neteja|bolsa basura envases
Bosses fem||neteja|bolsa basura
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
Motxo||neteja|fregona`
};
// Nom inicial de cada secció. Es pot canviar des de l'app; l'identificador no canvia mai.
window.NOM_SECCIO = { fruita: 'Fruita i verdura', congelat: 'Congelat', frescos: 'Fiambre i frescos', carn: 'Carn', pa: 'Pa i brioxeria', picaeta: 'Picaeta', conserves: 'Conserves, nevera i llet', pasta: 'Pasta i tovallons', neteja: 'Neteja i cuidat personal' };
// Secció on cau un producte afegit des del catàleg o amb la veu.
window.SECCIO_DE = { fruita: 'fruita', carn: 'carn', peix: 'frescos', xarcu: 'frescos', formatge: 'frescos', ous: 'conserves', iogurt: 'conserves', forn: 'pa', esmorzar: 'conserves', dolc: 'pa', rebost: 'pasta', conserves: 'conserves', salses: 'conserves', aperitiu: 'picaeta', plats: 'frescos', congelat: 'congelat', beguda: 'picaeta', alcohol: 'picaeta', neteja: 'neteja', higiene: 'neteja', bellesa: 'neteja', nado: 'neteja', mascota: 'neteja' };
// La llista per defecte anterior (nom|quantitat), per a passar les dades dels mòbils que encara la tenen.
window.NOTA_VELLA = `Amanida,Creïlles,Boniato,Cherry,Carabasseta,Carlota,Ceba,Ceba tendra,Maduixes,Frambueses,Acuacate,Bresquilla,Aràndans,Raïm,Plàtans|8,Kiwi|5,Pomes|5,Espinacs,Espinacs congelats,Verdures|2,Xampinyó,Tomaques,Rúcula i canonges|2,Bajoquetes,Espàrrecs,Ous|12,Lomo embuchao,Pavo,Pavo redó,Jamon pavo,Brochetes,Salmó fumat,Mozarella light,Mozarella,Formatge cottage,Formatge lonxa,Formatge semi,Formatge curat,Fuet,Pernil ibèric,Parmesano,Blanquet|2,Cuixa i bescuixa,Pechuga,Pavo (carn),Ternera,Pollastre picat,Ternera picada,Pilotetes,Llonganissa pasqua,Minihamburgueses,Pavo os,Hamburgues grosa,Galletes salaetes,Orenga,All pols,Julivert,Olives negres,Tramús,Massa hojaldre amb mantequilla,Caldo pollastre,Integral,Espelta,Pa oli,Rústic,Cerveses,Aigua 8l,Aigua xicoteta,Trisquies,Papes,Palitos vegetales,Nous,Pistatxos,Aigua,Llavors chia i lino,Clares ou,Hummus,Tonyina,Sal,Pa ratllat,Farina força,Salmó,Alpro,Begudets maduixa,Rent,Rosquilletes,Massa pizza prima,Massa llavors,Tortetes,Galletes avena i xoco,Arròs,Paper WC,Servilletes,Tomaca de pot,Quinoa,Cereals,Cornflakes,Special K,Llet,Mantequilla cacahuet,Pasta integral,Pasta llentilles,Mocadors,Cigrons,Llentilles,Noodles,Oli spray,Pimentó piquillo,Tomaca tamizada,Deluxe,Nuggets,Film,Amoniac,Paper forn,Paper alumini,Aigua destil·lada,Bosses blanques,Bosses congelat,Fregasuelos,Vinagre,Discos desmaquillants,Colònia,Abrillantador,Lleixiu groc,Lleixiu amb detergent,Líquid mobles,Pasta de dents,Ambientador,Salva slips,Compreses,Furgadents,Dentífric xiques,Líquid WC,Sabó mans,Gel,Xampú,Motxo,Secado ungles`;
window.NOM_NOU = { 'Pavo (carn)': 'Pavo', 'Pavo os': 'Pavo en os', 'Pechuga': 'Pollastre', 'Galletes salaetes': 'Galletes salaes', 'All pols': 'All', 'Massa pizza prima': 'Massa pizza', 'Galletes avena i xoco': 'Galetes avena', 'Mantequilla cacahuet': 'Manteca de cacahuet', 'Bosses blanques': 'Bosses fem blanques', 'Cornflakes': 'Flocs dacsa 0%' };
