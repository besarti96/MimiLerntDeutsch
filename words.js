/* =====================================================================
   Wörter-Training: nur Wörter, keine Sätze.
   Eine Kategorie = { id, emoji, color, sq, de, nouns, words }
   nouns: [Artikel, Wort, Albanisch]  -> Bedeutung, Hören, Schreiben, der/die/das
   words: [Deutsch, Albanisch]        -> Bedeutung, Hören, Schreiben
   Neue Kategorie? Einfach unten anhängen.
   ===================================================================== */

const WORDS = [
{
  id:'w-hallo', emoji:'🙋‍♀️', color:'#F2545B', added:'2026-10-27T08:00', sq:'Përshëndetjet & formulari', de:'Begrüssung & Formular',
  nouns:[['der','Vorname','emri'],['der','Familienname','mbiemri'],['die','Strasse','rruga'],['die','Hausnummer','numri i shtëpisë'],['die','Postleitzahl','kodi postar'],
    ['die','Stadt','qyteti'],['das','Land','shteti'],['das','Telefon','telefoni'],['die','Sprache','gjuha'],
    ['das','Formular','formulari','2026-11-06T11:15'],
    ['die','Person','personi','2026-12-05T01:16'],['der','Anruf','telefonata','2026-12-05T01:16']],
  words:[['Guten Morgen!','Mirëmëngjes!'],['Guten Tag!','Mirëdita!'],['Guten Abend!','Mirëmbrëma!'],['Gute Nacht!','Natën e mirë!'],['Auf Wiedersehen!','Mirupafshim!'],
    ['Tschüs!','Mirupafshim! (me miq)'],['Wie geht es Ihnen?','Si jeni?'],['Danke, gut.','Faleminderit, mirë.'],['Freut mich.','Gëzohem.'],
    ['Tut mir leid.','Më vjen keq.'],['Einen Moment, bitte.','Një moment, ju lutem.'],['Entschuldigung!','Më falni!'],['aber','por'],
    ['Gute Besserung!','Shërim të shpejtë!','2026-11-06T11:15'],['leider','fatkeqësisht','2026-11-06T11:15'],['hoffentlich','shpresoj','2026-11-06T11:15'],['toll','super','2026-11-06T11:15'],
    ['Auf Wiederhören!','Mirupafshim! (në telefon)','2026-11-06T11:34'],
    ['Wie geht es dir?','Si je?','2026-12-05T01:16'],['Es geht.','Ashtu-kështu.','2026-12-05T01:16'],['Nicht so gut.','Jo shumë mirë.','2026-12-05T01:16'],['Und dir?','Po ti?','2026-12-05T01:16'],['Bis später!','Shihemi më vonë!','2026-12-05T01:16'],['Schönes Wochenende!','Fundjavë të këndshme!','2026-12-05T01:16'],['Gleichfalls!','Po ashtu!','2026-12-05T01:16'],['Hier spricht …','Këtu flet …','2026-12-05T01:16'],['Wie bitte?','Si? (nuk dëgjova)','2026-12-05T01:16'],['Langsamer, bitte!','Më ngadalë, ju lutem!','2026-12-05T01:16'],
    ['Wie war dein Wochenende?','Si ishte fundjava jote?','2026-12-06T00:13'],['Kein Problem!','Asnjë problem!','2026-12-06T00:13'],['Könnten Sie …?','A do të mundeshit …?','2026-12-06T00:13']]
},
{
  id:'w-essen', emoji:'🍎', color:'#F2545B', sq:'Ushqimi & pijet', de:'Essen & Trinken',
  nouns:[['der','Apfel','molla'],['die','Birne','dardha'],['die','Orange','portokalli'],['die','Wassermelone','shalqini'],['die','Banane','banania'],
    ['die','Erdbeere','luleshtrydhja'],['die','Traube','rrushi'],['die','Tomate','domatja'],['die','Kartoffel','patatja'],['die','Gurke','kastraveci'],
    ['das','Brot','buka'],['das','Brötchen','simitja'],['der','Käse','djathi'],['das','Ei','veza'],['die','Milch','qumështi'],
    ['das','Wasser','uji'],['der','Kaffee','kafeja'],['der','Tee','çaji'],['der','Saft','lëngu'],['das','Fleisch','mishi'],
    ['der','Fisch','peshku'],['der','Reis','orizi'],['der','Salat','sallata'],['der','Kuchen','ëmbëlsira'],['die','Pizza','pica'],
    ['die','Schokolade','çokollata'],['der','Zucker','sheqeri'],['das','Salz','kripa'],
    ['die','Lebensmittel','ushqimet','2026-11-07T15:12'],
    ['die','Bratwurst','salsiçja e pjekur','2026-11-19T21:55'],
    ['das','Würstchen','salsiçja e vogël','2026-11-22T20:56'],['die','Pommes frites','patatet e skuqura','2026-11-22T20:56'],['die','Spaghetti','shpagetat','2026-11-22T20:56'],
    ['die','Zwiebel','qepa','2026-12-06T00:13'],['der','Knoblauch','hudhra','2026-12-06T00:13'],['die','Karotte','karota','2026-12-06T00:13'],['der','Pfeffer','piperi','2026-12-06T00:13'],['das','Gramm','grami','2026-12-06T00:13'],['der','Liter','litri','2026-12-06T00:13'],['die','Suppe','supa','2026-12-06T00:13']],
  words:[['dick','i trashë','2026-11-07T15:12'],['wenig','pak','2026-11-07T15:12'],
    ['schneiden','pres','2026-12-06T00:13'],['braten','skuq','2026-12-06T00:13'],['dazugeben','shtoj','2026-12-06T00:13']]
},
{
  id:'w-bestellen', emoji:'🍽️', color:'#EE7A0C', sq:'Në restorant', de:'Bestellen & Restaurant',
  nouns:[['das','Restaurant','restoranti'],['die','Speisekarte','menuja'],['die','Rechnung','llogaria'],['der','Kellner','kamarieri'],['die','Kellnerin','kameriera'],
    ['das','Glas','gota'],['die','Tasse','filxhani'],['der','Teller','pjata'],['die','Gabel','piruni'],['das','Messer','thika'],['der','Löffel','luga'],
    ['das','Frühstück','mëngjesi (ushqimi)'],['das','Mittagessen','dreka'],['das','Abendessen','darka'],
    ['das','Croissant','briosha','2026-12-05T01:16'],['das','Mineralwasser','uji mineral','2026-12-05T01:16'],['das','Trinkgeld','bakshishi','2026-12-05T01:16'],['das','Stück','copa','2026-12-05T01:16']],
  words:[['bestellen','porosis'],['bezahlen','paguaj'],['nehmen','marr'],['möchten','do të doja'],['trinken','pi'],['essen','ha'],
    ['lecker','i shijshëm'],['hungrig','i uritur'],['durstig','i etur'],['Guten Appetit!','Ju bëftë mirë!'],['Prost!','Gëzuar!'],['bitte','të lutem'],['danke','faleminderit'],
    ['Zahlen, bitte!','Llogarinë, ju lutem!','2026-12-05T01:16'],['zusammen','bashkë','2026-12-05T01:16'],['getrennt','veç e veç','2026-12-05T01:16'],['Stimmt so!','Mbaje kusurin!','2026-12-05T01:16'],['bar','me para në dorë','2026-12-05T01:16'],['mit Karte','me kartë','2026-12-05T01:16']]
},
{
  id:'w-wohnung', emoji:'🛋️', color:'#2E86DE', sq:'Banesa & mobiljet', de:'Wohnung & Möbel',
  nouns:[['das','Zimmer','dhoma'],['die','Küche','kuzhina'],['das','Wohnzimmer','dhoma e ndenjjes'],['das','Schlafzimmer','dhoma e gjumit'],['das','Bad','banjoja'],
    ['der','Flur','korridori'],['der','Balkon','ballkoni'],['der','Garten','kopshti'],['der','Schrank','dollapi'],['der','Tisch','tavolina'],
    ['der','Arbeitstisch','tavolina e punës'],['der','Stuhl','karrigia'],['das','Sofa','divani'],['das','Bett','shtrati'],['das','Regal','rafti'],
    ['der','Teppich','qilimi'],['die','Lampe','llamba'],['der','Spiegel','pasqyra'],['das','Fenster','dritarja'],['die','Tür','dera'],
    ['die','Waschmaschine','lavatriçja'],['der','Kühlschrank','frigoriferi'],['der','Herd','shporeti'],['der','Fernseher','televizori'],['die','Wohnung','banesa'],
    ['der','Stock','kati','2026-11-06T11:15'],
    ['die','Sachen','gjërat','2026-11-06T11:34'],
    ['die','Miete','qiraja','2026-12-06T00:13'],['die','Nebenkosten','shpenzimet shtesë','2026-12-06T00:13'],['der','Quadratmeter','metri katror','2026-12-06T00:13'],['der','Vermieter','qiradhënësi','2026-12-06T00:13'],['der','Nachbar','fqinji','2026-12-06T00:13'],['die','Nachbarin','fqinja','2026-12-06T00:13'],['das','Paket','pakoja','2026-12-06T00:13'],['das','Treppenhaus','shkallët e pallatit','2026-12-06T00:13'],['der','Zettel','shënimi','2026-12-06T00:13'],['die','Blume','lulja','2026-12-06T00:13'],['die','Wäsche','rrobat për larje','2026-12-06T00:13'],['der','Müll','plehrat','2026-12-06T00:13'],['die','Hausarbeit','punët e shtëpisë','2026-12-06T00:13'],['der','Staubsauger','fshesa elektrike','2026-12-06T00:13']],
  words:[['möbliert','e mobiluar'],['gross','i madh'],['klein','i vogël'],['hell','me dritë'],['dunkel','i errët'],['neu','i ri'],['alt','i vjetër'],
    ['leise','i qetë','2026-10-30T21:56'],['laut','me zë të lartë','2026-10-30T21:56'],['ziemlich','mjaft','2026-10-30T21:56'],
    ['ruhig','i qetë','2026-11-07T15:12'],
    ['frei','i lirë','2026-12-06T00:13'],['ab sofort','që tani','2026-12-06T00:13'],['giessen','ujis','2026-12-06T00:13'],['putzen','pastroj','2026-12-06T00:13'],['waschen','laj','2026-12-06T00:13'],['abwaschen','laj enët','2026-12-06T00:13'],['aufhängen','var','2026-12-06T00:13'],['staubsaugen','fshij me fshesë elektrike','2026-12-06T00:13'],['den Müll rausbringen','nxjerr plehrat','2026-12-06T00:13']]
},
{
  id:'w-zeit', emoji:'🕐', color:'#7650F0', sq:'Ora & koha', de:'Uhrzeit & Zeit',
  nouns:[['die','Uhr','ora (sahati)'],['die','Stunde','ora (60 minuta)'],['die','Minute','minuta'],['der','Morgen','mëngjesi'],['der','Mittag','mesdita'],
    ['der','Abend','mbrëmja'],['die','Nacht','nata'],['der','Tag','dita'],['die','Woche','java'],['das','Wochenende','fundjava'],
    ['das','Jahr','viti'],['der','Monat','muaji'],
    ['der','Vormittag','paradita'],['der','Nachmittag','pasditja'],
    ['der','Alltag','jeta e përditshme','2026-11-07T15:12'],
    ['die','Mittagspause','pushimi i drekës','2026-11-11T21:52'],
    ['die','Zeit','koha','2026-12-05T01:16']],
  words:[['halb','gjysmë'],['Viertel','çerek'],['nach','pas (ora)'],['vor','para (ora)'],['früh','herët'],['spät','vonë'],
    ['heute','sot'],['morgen','nesër'],['gestern','dje'],['jetzt','tani'],['immer','gjithmonë'],['oft','shpesh'],['nie','asnjëherë'],
    ['morgens','në mëngjes'],['abends','në mbrëmje'],['im Moment','tani për tani'],['zurzeit','aktualisht'],['ungefähr','përafërsisht'],['gerade','sapo'],['zuerst','fillimisht'],['jeden Tag','çdo ditë'],['seit','prej'],
    ['nun','tani'],
    ['montags','çdo të hënë','2026-10-30T21:56'],['vormittags','çdo paradite','2026-10-30T21:56'],['bald','së shpejti','2026-10-30T21:56'],['danach','pastaj','2026-10-30T21:56'],['zum Schluss','në fund','2026-10-30T21:56'],['für einen Monat','për një muaj','2026-10-30T21:56'],['für ein Jahr','për një vit','2026-10-30T21:56'],['Für wie lange?','Për sa kohë?','2026-10-30T21:56'],
    ['täglich','çdo ditë','2026-11-06T11:15'],['wie oft','sa shpesh','2026-11-06T11:15'],['dreimal','tri herë','2026-11-06T11:15'],
    ['zweimal','dy herë','2026-11-07T15:12'],
    ['vor dem Kurs','para kursit','2026-11-11T21:52'],['nach dem Kurs','pas kursit','2026-11-11T21:52'],['beim Training','gjatë stërvitjes','2026-11-11T21:52'],['gleich','menjëherë','2026-11-11T21:52'],
    ['ab','që nga','2026-11-11T21:52'],['bis','deri','2026-11-11T21:52'],['in einer Woche','pas një jave','2026-11-11T21:52'],['Wie lange?','Sa kohë?','2026-11-11T21:52'],['Ab wann?','Që kur?','2026-11-11T21:52'],['Bis wann?','Deri kur?','2026-11-11T21:52'],
    ['halb sieben','6:30','2026-12-05T01:16'],['später','më vonë','2026-12-05T01:16'],
    ['dann','pastaj','2026-12-06T00:13'],
    ['morgen früh','nesër në mëngjes','2026-12-06T00:28'],['heute Morgen','sot në mëngjes','2026-12-06T00:28']]
},
{
  id:'w-tage', emoji:'📅', color:'#0E9F8E', sq:'Ditët e javës', de:'Die Wochentage',
  nouns:[['der','Montag','e hëna'],['der','Dienstag','e marta'],['der','Mittwoch','e mërkura'],['der','Donnerstag','e enjtja'],
    ['der','Freitag','e premtja'],['der','Samstag','e shtuna'],['der','Sonntag','e diela'],['der','Sonnabend','e shtuna (në veri)'],
    ['der','Wochentag','dita e javës','2026-11-22T20:56']],
  words:[['am Montag','të hënën'],['am Freitag','të premten'],['am Wochenende','në fundjavë']]
},
{
  id:'w-zahlen', emoji:'🔢', color:'#E3A008', sq:'Numrat', de:'Die Zahlen',
  nouns:[['die','Zahl','numri']],
  words:[['eins','1 · një'],['zwei','2 · dy'],['drei','3 · tre'],['vier','4 · katër'],['fünf','5 · pesë'],['sechs','6 · gjashtë'],
    ['sieben','7 · shtatë'],['acht','8 · tetë'],['neun','9 · nëntë'],['zehn','10 · dhjetë'],['elf','11 · njëmbëdhjetë'],['zwölf','12 · dymbëdhjetë'],
    ['dreizehn','13 · trembëdhjetë'],['vierzehn','14 · katërmbëdhjetë'],['fünfzehn','15 · pesëmbëdhjetë'],['sechzehn','16 · gjashtëmbëdhjetë'],
    ['siebzehn','17 · shtatëmbëdhjetë'],['achtzehn','18 · tetëmbëdhjetë'],['neunzehn','19 · nëntëmbëdhjetë'],['zwanzig','20 · njëzet'],
    ['dreissig','30 · tridhjetë'],['vierzig','40 · dyzet'],['fünfzig','50 · pesëdhjetë'],['hundert','100 · njëqind'],
    ['sechzig','60 · gjashtëdhjetë'],['siebzig','70 · shtatëdhjetë'],['achtzig','80 · tetëdhjetë'],['neunzig','90 · nëntëdhjetë'],['tausend','1000 · një mijë'],
    ['einundzwanzig','21 · njëzet e një'],['fünfunddreissig','35 · tridhjetë e pesë'],['siebenundvierzig','47 · dyzet e shtatë'],['siebenundsechzig','67 · gjashtëdhjetë e shtatë'],
    ['null','0 · zero']]
},
{
  id:'w-wetter', emoji:'🌦️', color:'#2E86DE', added:'2026-10-22T18:58', sq:'Moti & drejtimet', de:'Wetter & Himmelsrichtungen',
  nouns:[['das','Wetter','moti'],['die','Sonne','dielli'],['der','Regen','shiu'],['der','Schnee','bora'],['die','Wolke','reja'],['der','Wind','era'],
    ['der','Grad','grada'],['der','Norden','veriu'],['der','Süden','jugu'],['der','Westen','perëndimi'],['der','Osten','lindja']],
  words:[['es regnet','bie shi'],['es schneit','bie borë'],['die Sonne scheint','ka diell'],['bewölkt','vranët'],['windig','me erë'],['warm','ngrohtë'],['kalt','ftohtë'],['heiss','shumë nxehtë'],
    ['regnen','bie shi'],['schneien','bie borë'],['scheinen','shkëlqen (dielli)'],['liegen','ndodhet']]
},
{
  id:'w-einkaufen', emoji:'🛒', color:'#EE7A0C', added:'2026-10-22T18:58', sq:'Në supermarket', de:'Einkaufen',
  nouns:[['der','Supermarkt','supermarketi'],['die','Packung','paketa'],['die','Dose','kanoçja'],['die','Flasche','shishja'],['das','Kilo','kilogrami'],
    ['das','Obst','frutat'],['das','Gemüse','perimet'],['der','Joghurt','jogurti'],['das','Öl','vaji'],['die','Wurst','salsiçja'],['der','Wein','vera'],['das','Mehl','mielli'],
    ['die','Kasse','arka','2026-11-06T11:15'],
    ['der','Gemüseladen','dyqani i perimeve','2026-11-06T11:34'],
    ['der','Einkaufswagen','karroca','2026-12-06T00:13'],['die','Tüte','qesja','2026-12-06T00:13'],['der','Kassenbon','kuponi','2026-12-06T00:13']],
  words:[['brauchen','më duhet'],['kaufen','blej'],['schmecken','ka shije'],['noch','akoma'],['Wie viel kostet das?','Sa kushton kjo?'],
    ['Was brauchen wir?','Çfarë na duhet?'],
    ['verkaufen','shes','2026-11-06T11:34'],
    ['Noch etwas?','Diçka tjetër?','2026-12-05T01:16'],['Das ist alles.','Kaq.','2026-12-05T01:16'],
    ['im Angebot','në ofertë','2026-12-06T00:13'],['Wo finde ich …?','Ku e gjej …?','2026-12-06T00:13'],['Bar oder mit Karte?','Me para apo me kartë?','2026-12-06T00:13']]
},
{
  id:'w-hobbys', emoji:'🎨', color:'#D6409F', sq:'Hobi-t', de:'Hobbys & Freizeit',
  nouns:[['das','Hobby','hobi'],['die','Freizeit','koha e lirë'],['die','Musik','muzika'],['das','Kino','kinemaja'],['der','Ausflug','ekskursioni'],
    ['der','Klub','klubi','2026-11-06T11:15'],['das','Lied','kënga','2026-11-06T11:15'],
    ['das','Picknick','pikniku','2026-11-06T11:34'],['das','Treffen','takimi','2026-11-06T11:34'],
    ['der','Wald','pylli','2026-11-07T15:12'],['der','Bauernhof','ferma','2026-11-07T15:12'],['der','Treffpunkt','vendi i takimit','2026-11-07T15:12'],['das','Seminar','seminari','2026-11-07T15:12'],['das','Fitness-Studio','palestra','2026-11-07T15:12'],
    ['das','Training','stërvitja','2026-11-11T21:52'],
    ['der','Witz','shaka','2026-11-22T20:56'],['das','Buch','libri','2026-11-22T20:56'],['der','Film','filmi','2026-11-22T20:56'],['der','Filmabend','mbrëmja me filma','2026-11-22T20:56'],
    ['die','Verabredung','takimi (me shokë)','2026-12-05T01:16'],['die','Party','festa','2026-12-05T01:16'],['die','Idee','ideja','2026-12-05T01:16']],
  words:[['schwimmen','notoj'],['tanzen','kërcej'],['wandern','eci në natyrë'],['joggen','vrapoj'],['lesen','lexoj'],['singen','këndoj'],
    ['malen','pikturoj'],['zeichnen','vizatoj'],['reiten','kalëroj'],['kochen','gatuaj'],['backen','pjek'],['fotografieren','fotografoj'],
    ['klettern','ngjitem'],['Fahrrad fahren','vozis biçikletë'],['Ski fahren','bëj ski'],['Fussball spielen','luaj futboll'],
    ['Gitarre spielen','luaj kitarë'],['Musik hören','dëgjoj muzikë'],['fernsehen','shikoj televizor'],['spazieren gehen','shëtis'],['surfen','bëj surf'],
    ['lustig','i gëzuar','2026-11-06T11:15'],
    ['Hast du Zeit?','A ke kohë?','2026-12-05T01:16'],['Gern!','Me qejf!','2026-12-05T01:16'],['Gute Idee!','Ide e mirë!','2026-12-05T01:16'],['Bis dann!','Shihemi atëherë!','2026-12-05T01:16'],
    ['feiern','festoj','2026-12-06T00:13']]
},
{
  id:'w-verben', emoji:'🏃‍♀️', color:'#16A34A', sq:'Foljet', de:'Wichtige Verben',
  nouns:[],
  words:[['essen','ha'],['trinken','pi'],['schlafen','fle'],['gehen','shkoj (në këmbë)'],['fahren','shkoj (me mjet)'],['kommen','vij'],
    ['wohnen','banoj'],['arbeiten','punoj'],['lernen','mësoj'],['sprechen','flas'],['machen','bëj'],['kaufen','blej'],['nehmen','marr'],
    ['helfen','ndihmoj'],['spielen','luaj'],['lieben','dua (dashuroj)'],['mögen','më pëlqen'],['können','di, mund'],['wollen','dua (të bëj)'],
    ['aufstehen','ngrihem'],['suchen','kërkoj'],['finden','gjej'],['sehen','shoh'],['hören','dëgjoj'],['sagen','them'],['fragen','pyes'],
    ['schreiben','shkruaj'],['rennen','vrapoj shpejt'],['üben','ushtroj'],['schwimmen','notoj'],['kennen','njoh'],['leben','jetoj'],
    ['denken','mendoj'],['lachen','qesh'],['treffen','takoj'],['heissen','quhem'],
    ['müssen','duhet','2026-10-30T21:56'],['ausfüllen','plotësoj','2026-10-30T21:56'],['mitbringen','sjell me vete','2026-10-30T21:56'],['wählen','zgjedh','2026-10-30T21:56'],['auswählen','përzgjedh','2026-10-30T21:56'],['stempeln','vulos','2026-10-30T21:56'],['funktionieren','funksionon','2026-10-30T21:56'],['abholen','marr (dikë)','2026-10-30T21:56'],['erklären','shpjegoj','2026-10-30T21:56'],['schliessen','mbyll','2026-10-30T21:56'],['öffnen','hap','2026-10-30T21:56'],['zuhören','dëgjoj','2026-10-30T21:56'],['warten','pres','2026-10-30T21:56'],
    ['dürfen','lejohet','2026-11-06T11:15'],['geben','jap','2026-11-06T11:15'],['telefonieren','flas në telefon','2026-11-06T11:15'],['benutzen','përdor','2026-11-06T11:15'],['beantragen','aplikoj për','2026-11-06T11:15'],['wiederholen','përsëris','2026-11-06T11:15'],
    ['beobachten','vëzhgoj','2026-11-07T15:12'],['vereinbaren','lë (takim)','2026-11-07T15:12'],['ändern','ndryshoj','2026-11-07T15:12'],['verschieben','shtyj','2026-11-07T15:12'],
    ['duschen','bëj dush','2026-11-11T21:52'],['stören','shqetësoj','2026-11-11T21:52'],['nähen','qep','2026-11-11T21:52'],['sortieren','rendit, sistemoj','2026-11-11T21:52'],
    ['frieren','kam ftohtë','2026-11-19T21:55'],
    ['gehören','i përket','2026-11-22T20:56'],['glauben','besoj','2026-11-22T20:56'],
    ['sich treffen','takohem','2026-12-05T01:16'],['umsteigen','ndërroj (tren, autobus)','2026-12-05T01:16'],['buchstabieren','gërmëzoj','2026-12-05T01:16'],['zurückrufen','marr përsëri në telefon','2026-12-05T01:16'],
    ['gegangen','shkuar (gehen)','2026-12-06T00:13'],['gefahren','shkuar me mjet (fahren)','2026-12-06T00:13'],['gekommen','ardhur (kommen)','2026-12-06T00:13'],['geflogen','fluturuar (fliegen)','2026-12-06T00:13'],['geblieben','ndenjur (bleiben)','2026-12-06T00:13'],['aufgestanden','ngritur (aufstehen)','2026-12-06T00:13'],['geschlafen','fjetur (schlafen)','2026-12-06T00:13'],['getroffen','takuar (treffen)','2026-12-06T00:13'],['gesehen','parë (sehen)','2026-12-06T00:13'],
    ['wissen','di (një fakt)','2026-12-06T00:28']]
},
{
  id:'w-trennbar', emoji:'⏰', color:'#7650F0', added:'2026-10-26T08:00', sq:'Foljet e ndashme', de:'Trennbare Verben',
  nouns:[],
  words:[['aufstehen','ngrihem'],['anrufen','telefonoj'],['aufräumen','rregulloj'],['einkaufen','bëj pazar'],['fernsehen','shikoj televizor'],
    ['mitkommen','vij bashkë'],['anfangen','filloj'],['Ich stehe auf.','Ngrihem.'],['Ich rufe dich an.','Të telefonoj.'],['Ich kaufe ein.','Bëj pazar.'],
    ['ausmachen','fik','2026-11-06T11:15'],['abgeben','dorëzoj','2026-11-06T11:15'],['mitnehmen','marr me vete','2026-11-06T11:15'],['stattfinden','zhvillohet','2026-11-06T11:15'],['kennenlernen','njoh','2026-11-06T11:15'],['ausfallen','nuk mbahet','2026-11-06T11:15'],
    ['aufpassen','kujdesem','2026-11-07T15:12'],['absagen','anuloj','2026-11-07T15:12'],['vorbeikommen','kaloj (pa takim)','2026-11-07T15:12']]
},
{
  id:'w-berufe', emoji:'👩‍⚕️', color:'#0E9F8E', added:'2026-10-27T08:00', sq:'Profesionet & puna', de:'Berufe & Arbeit (Buch 2)',
  nouns:[['der','Beruf','profesioni'],['die','Arbeit','puna'],['die','Praxis','klinika'],['die','Ausbildung','trajnimi profesional'],['das','Praktikum','praktika'],
    ['die','Firma','firma'],['das','Büro','zyra'],['die','Stelle','vendi i punës'],['der','Job','puna (job)'],['der','Chef','shefi'],['die','Chefin','shefja'],
    ['der','Patient','pacienti'],['die','Patientin','pacientja'],['der','Arzt','mjeku'],['die','Ärztin','mjekja'],['der','Hausmeister','kujdestari i ndërtesës'],
    ['die','Physiotherapeutin','fizioterapistja'],['die','Arzthelferin','asistentja e mjekut'],['der','Ingenieur','inxhinieri'],['die','Polizistin','policja'],
    ['die','Hausfrau','amvisja'],['der','Krankenpfleger','infermieri'],['die','Krankenschwester','infermierja'],['der','Journalist','gazetari'],['die','Studentin','studentja'],
    ['die','Ingenieurin','inxhinierja'],['der','Polizist','polici'],['der','Hausmann','burri shtëpiak'],['der','Student','studenti'],['das','Interview','intervista'],['die','Zeitung','gazeta'],['das','Diplom','diploma'],['die','Abteilung','departamenti'],['der','Abteilungsleiter','drejtuesi i departamentit'],['die','Bewerbung','aplikimi për punë'],
    ['die','Journalistin','gazetarja'],['der','Verkäufer','shitësi'],['die','Verkäuferin','shitësja'],['der','Schüler','nxënësi'],['die','Schülerin','nxënësja'],
    ['die','Architektin','arkitektja'],['der','Physiotherapeut','fizioterapeuti'],['die','Berufserfahrung','përvoja e punës'],['der','Kunde','klienti'],['der','Kollege','kolegu'],
    ['der','Stress','stresi'],['das','Kaufhaus','dyqani i madh'],
    ['die','Anzeige','njoftimi','2026-10-30T21:56'],['die','Praktikumsstelle','vendi i praktikës','2026-10-30T21:56'],['der','Praktikant','praktikanti','2026-10-30T21:56'],['die','Praktikantin','praktikantja','2026-10-30T21:56'],['die','Arbeitszeit','orari i punës','2026-10-30T21:56'],['die','Vergütung','pagesa','2026-10-30T21:56'],['der','Bereich','fusha','2026-10-30T21:56'],['die','Gastronomie','gastronomia','2026-10-30T21:56'],['die','Konzertagentur','agjencia e koncerteve','2026-10-30T21:56'],
    ['die','Mitarbeiterin','punonjësja','2026-11-06T11:15'],['die','Kollegin','kolegia','2026-11-06T11:15'],
    ['die','Mode','moda','2026-11-06T11:34'],['das','Reisebüro','agjencia e udhëtimeve','2026-11-06T11:34'],['der','Reiseführer','guida turistike','2026-11-06T11:34'],['die','Reiseführerin','guida turistike (grua)','2026-11-06T11:34'],['die','Erfahrung','përvoja','2026-11-06T11:34'],['der','Tourismus','turizmi','2026-11-06T11:34'],
    ['die','Stewardess','stjuardesa','2026-11-22T20:56'],['das','Model','modeli (personi)','2026-11-22T20:56'],['der','Sportlehrer','mësuesi i sportit','2026-11-22T20:56'],['der','Kindergärtner','edukatori i kopshtit','2026-11-22T20:56'],['die','Wirtschaft','ekonomia','2026-11-22T20:56']],
  words:[['arbeiten als','punoj si'],['selbstständig','i vetëpunësuar'],['angestellt','i punësuar'],['arbeitslos','i papunë'],['studieren','studioj'],['dauern','zgjat'],
    ['vor zehn Jahren','para dhjetë vitesh'],['seit vier Jahren','prej katër vitesh'],['wie lange','sa kohë'],['seit wann','që kur'],
    ['beruflich','në punë'],['Was sind Sie von Beruf?','Çfarë profesioni keni?'],['Mit freundlichen Grüssen','Me respekt'],['Sehr geehrter Herr …','I nderuar zotëri …'],
    ['berufstätig','punon, ka punë'],['war','isha / ishte'],['hatte','kisha / kishte'],['früher','më parë'],['schlecht','keq'],['professionell','profesional'],
    ['einfach','i lehtë'],['ich glaube','mendoj'],['fotogen','fotogjenik'],['eigene','i/e vet'],
    ['mindestens','të paktën','2026-10-30T21:56'],['normalerweise','zakonisht','2026-10-30T21:56'],['schriftlich','me shkrim','2026-10-30T21:56'],['per E-Mail','me e-mail','2026-10-30T21:56'],['pro Monat','në muaj','2026-10-30T21:56'],['Ist die Stelle noch frei?','A është ende i lirë vendi?','2026-10-30T21:56']]
},
{
  id:'w-unterwegs', emoji:'🚌', color:'#0E9F8E', added:'2026-10-30T21:56', sq:'Në rrugë & zyrat', de:'Unterwegs & Ämter',
  nouns:[['der','Führerschein','patenta','2026-10-30T21:56'],['das','Amt','zyra shtetërore','2026-10-30T21:56'],['die','Autovermietung','agjencia e makinave me qira','2026-10-30T21:56'],['der','Bus','autobusi','2026-10-30T21:56'],['die','Fahrkarte','bileta','2026-10-30T21:56'],['der','Fahrkartenautomat','automati i biletave','2026-10-30T21:56'],['die','Fahrt','udhëtimi','2026-10-30T21:56'],['der','Antrag','kërkesa (formulari)','2026-10-30T21:56'],['der','Ausweis','letërnjoftimi','2026-10-30T21:56'],['der','Personalausweis','letërnjoftimi','2026-10-30T21:56'],['der','Reisepass','pasaporta','2026-10-30T21:56'],['die','Kreditkarte','karta e kreditit','2026-10-30T21:56'],['das','Ziel','destinacioni','2026-10-30T21:56'],['das','Wechselgeld','kusuri','2026-10-30T21:56'],['der','Laden','dyqani','2026-10-30T21:56'],['der','Flughafen','aeroporti','2026-10-30T21:56'],
    ['der','Pass','pasaporta','2026-11-06T11:15'],['das','Gepäck','bagazhi','2026-11-06T11:15'],['das','Fahrrad','biçikleta','2026-11-06T11:15'],['der','Fernbus','autobusi ndërqytetës','2026-11-06T11:15'],['der','Parkplatz','parkingu','2026-11-06T11:15'],['die','Bushaltestelle','stacioni i autobusit','2026-11-06T11:15'],
    ['das','Papier','dokumenti (letra)','2026-11-06T11:34'],['der','Radweg','rruga e biçikletave','2026-11-06T11:34'],
    ['das','Gleis','binari','2026-12-05T01:16'],['die','Abfahrt','nisja','2026-12-05T01:16'],['die','Ankunft','mbërritja','2026-12-05T01:16'],['die','Verspätung','vonesa','2026-12-05T01:16'],['die','Durchsage','njoftimi me zë','2026-12-05T01:16'],['der','Schalter','sporteli','2026-12-05T01:16'],
    ['das','Geburtsdatum','data e lindjes','2026-12-06T00:13'],['der','Geburtsort','vendi i lindjes','2026-12-06T00:13'],['die','Staatsangehörigkeit','shtetësia','2026-12-06T00:13'],['der','Familienstand','gjendja civile','2026-12-06T00:13'],['die','Unterschrift','nënshkrimi','2026-12-06T00:13']],
  words:[['mieten','marr me qira','2026-10-30T21:56'],['gültig','i vlefshëm','2026-10-30T21:56'],['ausländisch','i huaj','2026-10-30T21:56'],['international','ndërkombëtar','2026-10-30T21:56'],['zu jung','shumë i ri','2026-10-30T21:56'],['Na los!','Hajde!','2026-10-30T21:56'],['Sieh mal!','Shiko pak!','2026-10-30T21:56'],['Komm mit!','Eja me mua!','2026-10-30T21:56'],
    ['erlaubt','e lejuar','2026-11-06T11:15'],['verboten','e ndaluar','2026-11-06T11:15'],['parken','parkoj','2026-11-06T11:15'],['langsam','ngadalë','2026-11-06T11:15'],
    ['unterschreiben','nënshkruaj','2026-11-06T11:34'],
    ['Seien Sie leise!','Bëni qetësi!','2026-11-10T16:32'],
    ['hin und zurück','vajtje-ardhje','2026-12-05T01:16'],['der nächste Zug','treni i radhës','2026-12-05T01:16'],['direkt','direkt','2026-12-05T01:16'],
    ['sich anmelden','regjistrohem','2026-12-06T00:13'],['dabei haben','kam me vete','2026-12-06T00:13']]
},
{
  id:'w-verkehr', emoji:'🚦', color:'#16A34A', added:'2026-11-10T16:32', sq:'Trafiku & drejtimet', de:'Verkehr & Wegbeschreibung',
  nouns:[['die','Werkstatt','servisi i makinave','2026-11-10T16:32'],['das','Auto','makina','2026-11-10T16:32'],['der','Autoschlüssel','çelësi i makinës','2026-11-10T16:32'],['das','Navi','navigatori','2026-11-10T16:32'],['die','Autobahn','autostrada','2026-11-10T16:32'],['die','Tankstelle','pika e karburantit','2026-11-10T16:32'],['die','Brücke','ura','2026-11-10T16:32'],['die','Ampel','semafori','2026-11-10T16:32'],
    ['die','S-Bahn','treni i qytetit','2026-11-10T16:32'],['die','U-Bahn','metroja','2026-11-10T16:32'],['die','Strassenbahn','tramvaji','2026-11-10T16:32'],['der','Zug','treni','2026-11-10T16:32'],['das','Flugzeug','aeroplani','2026-11-10T16:32'],['das','Taxi','taksia','2026-11-10T16:32'],['der','Lkw','kamioni','2026-11-10T16:32'],['das','Verkehrsmittel','mjeti i transportit','2026-11-10T16:32'],
    ['die','Station','stacioni','2026-11-10T16:32'],['der','Bahnhof','stacioni i trenit','2026-11-10T16:32'],['der','Hauptbahnhof','stacioni qendror i trenit','2026-11-10T16:32'],['der','Weg','rruga (udha)','2026-11-10T16:32'],['der','Meter','metri','2026-11-10T16:32'],['die','Nähe','afërsia','2026-11-10T16:32']],
  words:[['links','majtas','2026-11-10T16:32'],['rechts','djathtas','2026-11-10T16:32'],['geradeaus','drejt','2026-11-10T16:32'],['in der Nähe','afër','2026-11-10T16:32'],['zu Fuss','në këmbë','2026-11-10T16:32'],['weit','larg','2026-11-10T16:32'],['fremd','i huaj (nuk e njoh vendin)','2026-11-10T16:32'],['schnell','shpejt','2026-11-10T16:32'],['fliegen','fluturoj','2026-11-10T16:32'],
    ['mit dem Bus','me autobus','2026-11-10T16:32'],['mit der U-Bahn','me metro','2026-11-10T16:32'],['die erste Strasse','rruga e parë','2026-11-10T16:32'],['die zweite Strasse','rruga e dytë','2026-11-10T16:32'],['die dritte Strasse','rruga e tretë','2026-11-10T16:32'],['Ich bin nicht von hier.','Nuk jam prej këtu.','2026-11-10T16:32'],['Alles im grünen Bereich!','Gjithçka në rregull!','2026-11-10T16:32'],
    ['an','te, buzë','2026-11-10T16:32'],['auf','mbi, në','2026-11-10T16:32'],['hinter','pas, prapa','2026-11-10T16:32'],['neben','pranë','2026-11-10T16:32'],['über','sipër','2026-11-10T16:32'],['unter','nën, poshtë','2026-11-10T16:32'],['zwischen','midis','2026-11-10T16:32'],['zu Hause','në shtëpi (jam)','2026-11-10T16:32'],['nach Hause','në shtëpi (shkoj)','2026-11-10T16:32']]
},
{
  id:'w-schule', emoji:'🏫', color:'#0E9F8E', added:'2026-10-26T08:00', sq:'Shkolla, puna & kafshët', de:'Schule, Beruf & Tiere',
  nouns:[['die','Schule','shkolla'],['das','Lieblingsfach','lënda e preferuar'],['die','Mathematik','matematika'],['die','Physik','fizika'],['die','Chemie','kimia'],
    ['der','Lehrer','mësuesi'],['die','Lehrerin','mësuesja'],['die','Bank','banka'],['der','Koch','kuzhinieri'],['die','Köchin','kuzhinierja'],
    ['das','Tier','kafsha'],['der','Hund','qeni'],['die','Katze','macja'],['der','Goldfisch','peshku i kuq'],['das','Eis','akullorja'],['der','See','liqeni'],['der','Park','parku'],
    ['die','Sprachschule','shkolla e gjuhëve'],['das','Schwimmbad','pishina'],['das','Café','kafeneja'],
    ['das','Studium','studimet','2026-10-30T21:56'],['die','Universität','universiteti','2026-10-30T21:56'],['die','Hausaufgabe','detyra e shtëpisë','2026-10-30T21:56'],['der','Text','teksti','2026-10-30T21:56'],['das','Handy','celulari','2026-10-30T21:56'],
    ['die','Anmeldung','regjistrimi','2026-11-06T11:15'],['die','Kursgebühr','tarifa e kursit','2026-11-06T11:15'],['der','Unterricht','mësimi','2026-11-06T11:15'],['die','Regel','rregulli','2026-11-06T11:15'],['der','Termin','takimi','2026-11-06T11:15'],['die','Nachricht','mesazhi','2026-11-06T11:15'],['der','Laptop','laptopi','2026-11-06T11:15'],
    ['die','Übung','ushtrimi','2026-11-06T11:34'],['der','Test','testi','2026-11-06T11:34'],
    ['der','Kursleiter','drejtuesi i kursit','2026-11-07T15:12'],['die','Kursleiterin','drejtuesja e kursit','2026-11-07T15:12'],['die','Sommerferien','pushimet verore','2026-11-07T15:12'],
    ['der','Kurs','kursi','2026-11-11T21:52']],
  words:[['arbeiten','punoj'],['gern','me qejf'],['oft','shpesh'],['manchmal','ndonjëherë'],['lange','gjatë'],
    ['pünktlich','i përpiktë','2026-11-06T11:34']]
},
{
  id:'w-laender', emoji:'🌍', color:'#16A34A', added:'2026-10-22T19:10', sq:'Shtetet & gjuhët', de:'Länder & Sprachen',
  nouns:[['die','Hauptstadt','kryeqyteti'],
    ['der','Amerikaner','amerikani','2026-11-06T11:34'],
    ['das','Ausland','jashtë shtetit','2026-11-22T20:56']],
  words:[['Deutschland','Gjermania'],['die Schweiz','Zvicra'],['Österreich','Austria'],['Italien','Italia'],['Griechenland','Greqia'],['China','Kina'],
    ['der Libanon','Libani'],['Albanien','Shqipëria'],['der Kosovo','Kosova'],['Deutsch','gjermanisht'],['Englisch','anglisht'],['Französisch','frëngjisht'],
    ['Italienisch','italisht'],['Spanisch','spanjisht'],['Chinesisch','kinezisht'],['Albanisch','shqip'],['aus der Schweiz','nga Zvicra'],['Woher kommst du?','Nga vjen?'],
    ['die Hauptstadt','kryeqyteti']]
},
{
  id:'w-familie', emoji:'👨‍👩‍👧', color:'#F2545B', sq:'Familja', de:'Die Familie',
  nouns:[['die','Mutter','nëna'],['der','Vater','babai'],['die','Eltern','prindërit'],['der','Bruder','vëllai'],['die','Schwester','motra'],
    ['das','Kind','fëmija'],['der','Sohn','djali'],['die','Tochter','vajza'],['die','Oma','gjyshja'],['der','Opa','gjyshi'],
    ['der','Mann','burri'],['die','Frau','gruaja'],['der','Freund','shoku, i dashuri'],['die','Freundin','shoqja, e dashura'],['das','Baby','foshnja'],
    ['die','Geschwister','vëllezërit e motrat'],['die','Grosseltern','gjyshërit'],['die','Enkelin','mbesa'],['der','Enkel','nipi'],
    ['die','Ehefrau','bashkëshortja','2026-11-06T11:15']],
  words:[['verheiratet','i/e martuar'],['allein','vetëm'],
    ['geschieden','i/e divorcuar','2026-11-06T11:34'],
    ['ledig','beqar','2026-11-07T15:12'],['alleinerziehend','prind i vetëm','2026-11-07T15:12'],
    ['unser','yni / jona','2026-11-10T16:32'],['euer','juaji / juaja','2026-11-10T16:32']]
},
{
  id:'w-koerper', emoji:'🧍‍♀️', color:'#7650F0', sq:'Pjesët e trupit', de:'Körperteile',
  nouns:[['der','Kopf','koka'],['die','Haare','flokët'],['das','Gesicht','fytyra'],['die','Stirn','balli'],['das','Auge','syri'],
    ['die','Augenbraue','vetulla'],['die','Nase','hunda'],['der','Mund','goja'],['die','Lippe','buza'],['der','Zahn','dhëmbi'],
    ['die','Zunge','gjuha'],['das','Ohr','veshi'],['die','Wange','faqja'],['das','Kinn','mjekra'],['der','Hals','qafa'],
    ['die','Schulter','supi'],['der','Arm','krahu'],['der','Ellbogen','bërryli'],['die','Hand','dora'],['der','Finger','gishti i dorës'],
    ['der','Daumen','gishti i madh'],['die','Brust','gjoksi'],['der','Bauch','barku'],['der','Rücken','shpina'],['der','Po','të ndenjurat 🍑'],
    ['das','Bein','këmba'],['das','Knie','gjuri'],['der','Fuss','shputa e këmbës'],['die','Zehe','gishti i këmbës']],
  words:[]
},
{
  id:'w-farben', emoji:'🌈', color:'#0E9F8E', sq:'Ngjyrat', de:'Die Farben',
  nouns:[],
  words:[['rot','e kuqe'],['blau','blu'],['grün','e gjelbër'],['gelb','e verdhë'],['schwarz','e zezë'],['weiss','e bardhë'],
    ['braun','kafe'],['grau','gri'],['rosa','rozë'],['orange','portokalli (ngjyra)'],['lila','lejla']]
},
{
  id:'w-gesundheit', emoji:'🏥', color:'#F2545B', added:'2026-11-06T11:15', sq:'Shëndeti & spitali', de:'Gesundheit & Krankheit',
  nouns:[['die','Gesundheit','shëndeti','2026-11-06T11:15'],['die','Krankheit','sëmundja','2026-11-06T11:15'],['die','Notaufnahme','urgjenca','2026-11-06T11:15'],['das','Krankenhaus','spitali','2026-11-06T11:15'],['der','Unfall','aksidenti','2026-11-06T11:15'],['der','Schmerz','dhimbja','2026-11-06T11:15'],['die','Schmerztablette','tableta kundër dhimbjes','2026-11-06T11:15'],['der','Kinderarzt','mjeku i fëmijëve','2026-11-06T11:15'],['der','Wartebereich','dhoma e pritjes','2026-11-06T11:15'],['die','Zigarette','cigarja','2026-11-06T11:15'],
    ['der','Husten','kolla','2026-11-07T15:12'],['der','Schnupfen','rrufa','2026-11-07T15:12'],['das','Fieber','temperatura','2026-11-07T15:12'],['die','Kopfschmerzen','dhimbja e kokës','2026-11-07T15:12'],['die','Halsschmerzen','dhimbja e fytit','2026-11-07T15:12'],['die','Bauchschmerzen','dhimbja e barkut','2026-11-07T15:12'],['der','Sonnenbrand','djegia nga dielli','2026-11-07T15:12'],['die','Medizin','ilaçi','2026-11-07T15:12'],['die','Salbe','kremi (pomada)','2026-11-07T15:12'],['die','Arztpraxis','ordinanca e mjekut','2026-11-07T15:12'],['die','Zahnschmerzen','dhimbja e dhëmbit','2026-11-07T15:12'],['der','Zahnarzt','dentisti','2026-11-07T15:12'],['der','Tipp','këshilla','2026-11-07T15:12'],
    ['die','Erkältung','ftohja','2026-11-10T16:32'],['das','Medikament','ilaçi','2026-11-10T16:32'],['der','Hypochonder','hipokondriaku','2026-11-10T16:32'],
    ['die','Tablette','tableta','2026-12-05T01:16'],['der','Hustensaft','shurupi i kollës','2026-12-05T01:16'],['das','Pflaster','fashat ngjitëse','2026-12-05T01:16'],['das','Rezept','receta','2026-12-05T01:16']],
  words:[['schlimm','i rëndë','2026-11-06T11:15'],['kühlen','ftoh','2026-11-06T11:15'],['wehtun','dhemb','2026-11-06T11:15'],['gesund','i shëndetshëm','2026-11-06T11:15'],['krank','i sëmurë','2026-11-06T11:15'],['rauchen','pi duhan','2026-11-06T11:15'],
    ['sollen','duhet (sipas dikujt)','2026-11-07T15:12'],['müde','i lodhur','2026-11-07T15:12'],['trainieren','stërvitem','2026-11-07T15:12'],['verwenden','përdor','2026-11-07T15:12'],['warm halten','mbaj ngrohtë','2026-11-07T15:12'],['dringend','urgjent','2026-11-07T15:12'],
    ['Was tut weh?','Çfarë të dhemb?','2026-11-10T16:32'],
    ['einmal täglich','një herë në ditë','2026-12-05T01:16'],['dreimal täglich','tri herë në ditë','2026-12-05T01:16'],['nach dem Essen','pas ngrënies','2026-12-05T01:16'],['vor dem Essen','para ngrënies','2026-12-05T01:16']]
},
{
  id:'w-hotel', emoji:'🏨', color:'#D6409F', added:'2026-11-06T11:15', sq:'Hoteli', de:'Im Hotel',
  nouns:[['das','Doppelzimmer','dhoma dyshe','2026-11-06T11:15'],['das','Einzelzimmer','dhoma teke','2026-11-06T11:15'],['die','Klimaanlage','kondicioneri','2026-11-06T11:15'],['die','Lage','vendndodhja','2026-11-06T11:15'],['das','Haustier','kafsha shtëpiake','2026-11-06T11:15'],['die','Halbpension','mëngjes + darkë','2026-11-06T11:15'],['die','Vollpension','pension i plotë','2026-11-06T11:15'],['der','Schlüssel','çelësi','2026-11-06T11:15'],['die','Rezeption','recepsioni','2026-11-06T11:15'],['der','Lift','ashensori','2026-11-06T11:15']],
  words:[['kostenlos','falas','2026-11-06T11:15'],['inklusive','i përfshirë','2026-11-06T11:15'],['zentral','në qendër','2026-11-06T11:15'],['günstig','i lirë','2026-11-06T11:15'],['reservieren','rezervoj','2026-11-06T11:15'],['buchen','prenotoj','2026-11-06T11:15'],['auschecken','lëshoj dhomën','2026-11-06T11:15'],['fertig','gati','2026-11-06T11:15']]
},
{
  id:'w-stadt', emoji:'🏰', color:'#E3A008', added:'2026-11-06T11:15', sq:'Qyteti & turizmi', de:'Stadt & Tourismus',
  nouns:[['die','Sehenswürdigkeit','vendi për t’u parë','2026-11-06T11:15'],['der','Stadtrundgang','shëtitja nëpër qytet','2026-11-06T11:15'],['die','Führung','vizita me guidë','2026-11-06T11:15'],['der','Eintritt','hyrja (bileta)','2026-11-06T11:15'],['die','Ermässigung','zbritja','2026-11-06T11:15'],['der','Komponist','kompozitori','2026-11-06T11:15'],['das','Geburtshaus','shtëpia e lindjes','2026-11-06T11:15'],['das','Museum','muzeu','2026-11-06T11:15'],['der','Dom','katedralja','2026-11-06T11:15'],['das','Konzert','koncerti','2026-11-06T11:15'],['die','Oper','opera','2026-11-06T11:15'],['die','Auskunft','informacioni','2026-11-06T11:15'],['der','Stadtplan','harta e qytetit','2026-11-06T11:15'],['die','Einkaufsstrasse','rruga e pazarit','2026-11-06T11:15'],['der','Einwohner','banori','2026-11-06T11:15'],['die','Broschüre','broshura','2026-11-06T11:15'],['die','Altstadt','qyteti i vjetër','2026-11-06T11:15'],
    ['der','Stadtteil','lagjja','2026-11-07T15:12'],
    ['die','Post','posta','2026-11-10T16:32'],['der','Kiosk','kioska','2026-11-10T16:32'],['die','Buchhandlung','libraria','2026-11-10T16:32'],['die','Bücherei','biblioteka','2026-11-10T16:32'],['die','Bäckerei','furra e bukës','2026-11-10T16:32'],['der','Baum','pema','2026-11-10T16:32'],['der','Kindergarten','kopshti i fëmijëve','2026-11-10T16:32'],['der','Fussballplatz','fusha e futbollit','2026-11-10T16:32'],['die','Apotheke','barnatorja','2026-11-10T16:32'],['die','Fussgängerzone','zona e këmbësorëve','2026-11-10T16:32'],
    ['die','Landschaft','peizazhi','2026-11-19T21:55'],['der','Berg','mali','2026-11-19T21:55'],['das','Meer','deti','2026-11-19T21:55'],['der','Strand','plazhi','2026-11-19T21:55'],
    ['das','Dorf','fshati','2026-11-19T21:55'],['der','Hafen','porti','2026-11-19T21:55'],['die','Nordsee','Deti i Veriut','2026-11-19T21:55']],
  words:[['besichtigen','vizitoj','2026-11-06T11:15'],['spazieren','shëtis','2026-11-06T11:15'],['berühmt','i famshëm','2026-11-06T11:15'],['geboren','i lindur','2026-11-06T11:15'],['geöffnet','i hapur','2026-11-06T11:15']]
},
{
  id:'w-brief', emoji:'✉️', color:'#E3A008', added:'2026-11-07T15:12', sq:'Letra & e-maili', de:'Brief & E-Mail',
  nouns:[['die','Anfrage','kërkesa','2026-11-07T15:12'],['das','Angebot','oferta','2026-11-07T15:12'],['der','Absender','dërguesi','2026-11-07T15:12'],['der','Empfänger','marrësi','2026-11-07T15:12'],['der','Betreff','tema (subjekti)','2026-11-07T15:12'],['die','Anrede','përshëndetja në fillim','2026-11-07T15:12'],['der','Gruss','përshëndetja në fund','2026-11-07T15:12'],['das','Datum','data','2026-11-07T15:12'],['der','Ort','vendi (qyteti)','2026-11-07T15:12']],
  words:[]
},
{
  id:'w-service', emoji:'🛍️', color:'#D6409F', added:'2026-11-11T21:52', sq:'Dyqani & riparimi', de:'Kundenservice & Reparatur',
  nouns:[['die','Tasche','çanta','2026-11-11T21:52'],['die','Plastiktüte','qeseja plastike','2026-11-11T21:52'],['die','Reparatur','riparimi','2026-11-11T21:52'],['der','Service','shërbimi','2026-11-11T21:52'],
    ['der','Kundenservice','shërbimi i klientit','2026-11-11T21:52'],['das','Kleid','fustani','2026-11-11T21:52'],['die','Kamera','kamera','2026-11-11T21:52'],['der','Techniker','tekniku','2026-11-11T21:52'],
    ['das','Tablet','tableti','2026-11-11T21:52'],['das','Modell','modeli','2026-11-11T21:52'],['das','Gerät','pajisja, aparati','2026-11-11T21:52'],['die','Garantie','garancia','2026-11-11T21:52']],
  words:[['kaputt','i prishur','2026-11-11T21:52'],['reparieren','riparoj, rregulloj','2026-11-11T21:52'],['zurückbekommen','e marr prapa','2026-11-11T21:52'],['teuer','i shtrenjtë','2026-11-11T21:52'],['sauer','i nxehur, i inatosur','2026-11-11T21:52'],
    ['unfreundlich','i pasjellshëm','2026-11-11T21:52'],['freundlich','i sjellshëm','2026-11-11T21:52'],['nachsehen','kontrolloj, shikoj','2026-11-11T21:52'],['jemand','dikush','2026-11-11T21:52'],['vorbeibringen','e sjell (deri këtu)','2026-11-11T21:52']]
},
{
  id:'w-kleidung', emoji:'👗', color:'#F2545B', added:'2026-11-19T21:55', sq:'Rrobat', de:'Kleidung',
  nouns:[['die','Jacke','xhaketa','2026-11-19T21:55'],['die','Regenjacke','xhaketa e shiut','2026-11-19T21:55'],['der','Mantel','palltoja','2026-11-19T21:55'],['die','Bluse','bluza','2026-11-19T21:55'],
    ['das','T-Shirt','bluza me mëngë të shkurtra','2026-11-19T21:55'],['die','Hose','pantallonat','2026-11-19T21:55'],['der','Pullover','pulovra','2026-11-19T21:55'],['die','Jeans','xhinset','2026-11-19T21:55'],
    ['der','Rock','fundi','2026-11-19T21:55'],['das','Hemd','këmisha','2026-11-19T21:55'],['der','Anzug','kostumi','2026-11-19T21:55'],['der','Schuh','këpuca','2026-11-19T21:55'],['der','Stiefel','çizmja','2026-11-19T21:55'],
    ['die','Socke','çorapja','2026-11-19T21:55'],['der','Strumpf','çorapja e gjatë','2026-11-19T21:55'],['der','Gürtel','rripi','2026-11-19T21:55'],['das','Tuch','shalli','2026-11-19T21:55'],['der','Schirm','çadra','2026-11-19T21:55'],
    ['die','Sonnenbrille','syzet e diellit','2026-11-19T21:55'],['die','Brille','syzet','2026-11-19T21:55'],['die','Farbe','ngjyra','2026-11-19T21:55'],['die','Lieblingsjacke','xhaketa e preferuar','2026-11-19T21:55'],
    ['die','Uniform','uniforma','2026-11-22T20:56'],['die','Designerkleidung','rrobat e stilistëve','2026-11-22T20:56'],['die','Jogginghose','tuta','2026-11-22T20:56'],['der','Koffer','valixhja','2026-11-22T20:56'],['der','Sportschuh','atleta','2026-11-22T20:56'],['die','Grösse','masa','2026-11-22T20:56']],
  words:[['dünn','i hollë','2026-11-19T21:55'],
    ['tragen','vesh, mbaj','2026-11-22T20:56'],['anziehen','vesh','2026-11-22T20:56'],['anprobieren','provoj (rrobat)','2026-11-22T20:56']]
},
{
  id:'w-gefallen', emoji:'💬', color:'#7650F0', added:'2026-11-19T21:55', sq:'Më pëlqen! Përemrat mir, dir', de:'Gefallen & Pronomen im Dativ',
  nouns:[['das','Kompliment','komplimenti','2026-11-19T21:55']],
  words:[['gefallen','pëlqej','2026-11-19T21:55'],['passen','rri mirë (masa)','2026-11-19T21:55'],['stehen','shkon (pamja)','2026-11-19T21:55'],['aussehen','dukem','2026-11-19T21:55'],['perfekt','i përsosur','2026-11-19T21:55'],
    ['schön','i bukur','2026-11-19T21:55'],['hässlich','i shëmtuar','2026-11-19T21:55'],['langweilig','i mërzitshëm','2026-11-19T21:55'],['Wie findest du …?','Si të duket …?','2026-11-19T21:55'],
    ['mir','mua (më)','2026-11-19T21:55'],['dir','ty (të)','2026-11-19T21:55'],['ihm','atij (i)','2026-11-19T21:55'],['ihr','asaj (i)','2026-11-19T21:55'],['uns','neve (na)','2026-11-19T21:55'],['euch','juve (ju)','2026-11-19T21:55'],['ihnen','atyre (u)','2026-11-19T21:55'],
    ['Mir auch.','Edhe mua.','2026-11-19T21:55'],['Mir auch nicht.','As mua.','2026-11-19T21:55'],['Mir schon.','Mua po.','2026-11-19T21:55'],['Mir nicht.','Mua jo.','2026-11-19T21:55'],
    ['noch nie','kurrë (deri tani)','2026-11-19T21:55'],['eigentlich','në fakt','2026-11-19T21:55'],['Ist das kalt heute!','Sa ftohtë që është sot!','2026-11-19T21:55'],
    ['besser','më mirë','2026-11-22T20:56'],['am besten','më së miri','2026-11-22T20:56'],['lieber','më me qejf','2026-11-22T20:56'],['am liebsten','më së shumti me qejf','2026-11-22T20:56'],['mehr','më shumë','2026-11-22T20:56'],['am meisten','më së shumti','2026-11-22T20:56'],['welcher','cili','2026-11-22T20:56'],['dieser','ky','2026-11-22T20:56'],['wichtig','i rëndësishëm','2026-11-22T20:56']]
},
{
  id:'w-kaufhaus', emoji:'🏬', color:'#D6409F', added:'2026-11-22T20:56', sq:'Në dyqanin e madh', de:'Im Kaufhaus',
  nouns:[['das','Obergeschoss','kati i sipërm','2026-11-22T20:56'],['das','Erdgeschoss','kati përdhes','2026-11-22T20:56'],['das','Untergeschoss','kati nëntokësor','2026-11-22T20:56'],['der','Eingang','hyrja','2026-11-22T20:56'],['der','Ausgang','dalja','2026-11-22T20:56'],
    ['die','Information','sporteli i informacionit','2026-11-22T20:56'],['die','Drogerie','dyqani i artikujve të higjienës','2026-11-22T20:56'],['der','Schmuck','stolitë','2026-11-22T20:56'],['die','Zeitschrift','revista','2026-11-22T20:56'],['die','Spielwaren','lodrat','2026-11-22T20:56'],
    ['der','Drucker','printeri','2026-11-22T20:56'],['die','Seife','sapuni','2026-11-22T20:56'],['die','Zahnbürste','furça e dhëmbëve','2026-11-22T20:56'],['die','Zahnpasta','pasta e dhëmbëve','2026-11-22T20:56']],
  words:[['Wo gibt es …?','Ku gjej …?','2026-11-22T20:56']]
},
{
  id:'w-klein', emoji:'🧩', color:'#0E9F8E', added:'2026-12-05T01:16', sq:'Fjalë të vogla, të rëndësishme', de:'Kleine wichtige Wörter',
  nouns:[],
  words:[['nicht','nuk, jo','2026-12-05T01:16'],['kein','asnjë, nuk (me emër)','2026-12-05T01:16'],['doch','po (pas mohimit)','2026-12-05T01:16'],['ein bisschen','pak','2026-12-05T01:16'],
    ['schon','tashmë','2026-12-05T01:16'],['noch nicht','ende jo','2026-12-05T01:16'],['nicht mehr','jo më','2026-12-05T01:16'],['gegen','kundër','2026-12-05T01:16'],
    ['nichts','asgjë','2026-12-06T00:28']]
},
{
  id:'w-feste', emoji:'🎉', color:'#D6409F', added:'2026-12-06T00:13', sq:'Urime & feste', de:'Glückwünsche & Feste',
  nouns:[['der','Geburtstag','ditëlindja','2026-12-06T00:13'],['die','Prüfung','provimi','2026-12-06T00:13'],['die','Reise','udhëtimi','2026-12-06T00:13'],['das','Geschenk','dhurata','2026-12-06T00:13']],
  words:[['Herzlichen Glückwunsch!','Urime!','2026-12-06T00:13'],['Frohe Weihnachten!','Gëzuar Krishtlindjet!','2026-12-06T00:13'],['Guten Rutsch!','Gëzuar Vitin e Ri! (para Vitit të Ri)','2026-12-06T00:13'],['Viel Glück!','Shumë fat!','2026-12-06T00:13'],['Gute Reise!','Rrugë të mbarë!','2026-12-06T00:13'],['Viel Spass!','Kalofsh mirë!','2026-12-06T00:13'],['einladen','ftoj','2026-12-06T00:13']]
},
{
  id:'w-gefuehle', emoji:'😊', color:'#7650F0', added:'2026-12-06T00:13', sq:'Ndjenjat', de:'Gefühle',
  nouns:[['die','Angst','frika','2026-12-06T00:13'],['die','Lust','qejfi, dëshira','2026-12-06T00:13'],['das','Gefühl','ndjenja','2026-12-06T00:13']],
  words:[['froh','i gëzuar','2026-12-06T00:13'],['glücklich','i lumtur','2026-12-06T00:13'],['traurig','i trishtuar','2026-12-06T00:13'],['nervös','nervoz','2026-12-06T00:13'],['Mir ist langweilig.','Më mërzitet.','2026-12-06T00:13'],['Keine Angst!','Mos ki frikë!','2026-12-06T00:13'],['Das schaffst du!','Do t’ia dalësh!','2026-12-06T00:13']]
}

];
