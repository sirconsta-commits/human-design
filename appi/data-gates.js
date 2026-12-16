// nro|nimi|avainsana|kuvaus|vahvuus|varjopuoli (linjat: data-lines.js)
(function(root){
const raw=`1|Luova itseilmaisu|omaperäisyys|Haluat ilmaista ainutlaatuista itseäsi ja tulla nähdyksi siitä, mitä vain sinä teet. Vaikutat esimerkillä.|Luova itseilmaisu ja yksilöllisyys|Ahdistus, kun luova tarve jää täyttymättä
-
2|Suunnan taju|vastaanottavuus|Tiedät, minne ollaan menossa, vaikka et osaisi perustella. Suunta tulee, kun et pakota.|Voimavarojen vakaa hoitaminen|
-
3|Alun järjestys|uudistuminen|Uusi alkaa aina sekaisin. Haluat tuoda siihen järjestyksen, ja opit sen vaikeuksien kautta.|Uuden ja muutoksen tuominen|Oudot reaktiot työhön, kun sopeutuminen ei onnistu
-
4|Vastausten etsijä|selitys|Mielesi vastaa epäilyyn kaavalla jo ennen todisteita. Vastaus on ehdotus, joka pitää vielä testata.|Ratkaisut ja mahdollisuudet|Vastausten hyväksyminen ilman todisteita
-
5|Omat rytmit|tottumus|Elämäsi kantaa, kun pidät kiinni omasta rytmistäsi. Jaksat odottaa oikeaa hetkeä.|Rytmi ja johdonmukaisuus|Päivä hajoaa, kun rutiini katkeaa
-
6|Läheisyyden portti|rajat|Säätelet, kuka pääsee lähelle ja milloin. Kitka kertoo, onko hetki oikea.|Tunteiden läheisyys|Tunkeileva voima, joka ylittää muiden rajat
-
7|Roolin ottaja|johtaminen|Toimit oppaana ja näytät suuntaa tulevaan. Johdat demokraattisesti, yhdessä ryhmän kanssa.|Demokraattinen, palveleva johtajuus|Johtajuuden pakottaminen
-
8|Oma panos|näkyminen|Annat oman yksilöllisen panoksesi ja seisot sen takana, millä on väliä.|Vaikutuksen tekeminen ja muutoksen luominen|Pysähtyminen, kun ajoitus tai tunnustus puuttuu
-
9|Yksityiskohtien voima|keskittyminen|Pystyt keskittymään pieneen, kunnes iso liikkuu.|Tarkka keskittyminen yksityiskohtiin|Pakonomainen ajattelu ja tekeminen
-
10|Itsensä rakastaminen|käytös|Rakastat itseäsi ja pysyt omana itsenäsi paineenkin alla. Tapasi olla on suurin viestisi.|Muiden voimaannuttaminen omalla esimerkillä|Muiden syyttely ja uhrin asema
-
11|Ideoiden virta|mielikuvat|Sinussa liikkuu paljon ideoita. Ne on tarkoitettu jaettaviksi ja iloksi, ei kaikkia toteutettaviksi.|Loputtomat luovat ideat|Uupuminen ideoihin, joita on enemmän kuin ehtii toteuttaa
-
12|Harkittu puhe|varovaisuus|Sanoillasi on voimaa, kun mielentila on oikea. Muulloin hiljaisuus on viisasta.|Rohkeus, kun mieliala on oikea|Ujous, kun mieliala ei ole oikea
-
13|Kuuntelija|todistaminen|Ihmiset kertovat sinulle asioitaan. Keräät tarinoita ja pohdit, mitä menneestä voi oppia.|Tarinoiden kertominen ja salaisuuksien säilyttäminen|
-
14|Työn voima|resurssit|Osaat suunnata voimavaroja ja taitoa arvokkaaseen työhön. Voimasi kasvaa osaamisesta.|Voimavarojen ja vaurauden tuottaminen|
-
15|Ääripäät|inhimillisyys|Rakastat ihmisiä kaikkine ääripäineen, ja oma rytmisi vaihtelee laidasta laitaan.|Vahva ja omaleimainen rytmi|Rytmin vaihtelu, joka koettelee suhteita
-
16|Taitojen innostus|harjoittelu|Innostuksesi vie mestaruuteen, kun toistat ja harjoittelet. Tunnistat lahjakkuuden muissakin.|Innostus ja luontainen lahjakkuus|Innostus ilman syvyyttä
-
17|Näkemykset|mielipide|Näet kuvioita, etsit niiden logiikkaa ja muodostat mielipiteen. Se on arvokas, kun joku kysyy.|Ideoiden liikkeelle paneminen uteliaasti|
-
18|Korjaaja|parantaminen|Huomaat, mikä on pielessä. Lahja on korjaaminen, ei syyttäminen.|Intuitiivinen pyrkimys täydellisyyteen|Pelko, ettei mikään ole täydellistä, ja lamaantuminen
-
19|Tarpeiden aistija|herkkyys|Aistit herkästi yhteisön tarpeet: hyväksynnän, voimavarat ja läheisyyden.|Tunneherkkyys, joka ohjaa, mihin panostat|Läheisyyden sulkeutuminen, kun suhteessa on jotain vialla
-
20|Tässä hetkessä|läsnäolo|Ilmaiset sen, mikä on totta juuri nyt. Voimasi on valppaudessa.|Läsnäolo ja toiminta tässä hetkessä|
-
21|Hallinta|määrätietoisuus|Haluat hallita omaa aluettasi ja voimavarojasi omilla ehdoillasi. Se on oikein, kun alue on sinun.|Aineellisten voimavarojen huolellinen hallinta|Kontrollointi ja vastustus, kun joku hallitsee sinua
-
22|Suloinen avoimuus|tunteiden ilmaisu|Vaikutat ihmisiin tunteellasi, kun olet oikealla tuulella.|Sulo, viehätys ja sisäinen kauneus|
-
23|Selkeyttäjä|yksinkertaistus|Muutat oudon oivalluksen ymmärrettäväksi. Ajoitus ratkaisee, kuunnellaanko.|Oivallus, jota arvostetaan oikeaan aikaan|Leimautuminen oudoksi, kun ajoitus on väärä
-
24|Palaava ajatus|pohdinta|Mielesi palaa samaan, kunnes oivallus syntyy. Sitä ei voi kiirehtiä.|Eteneminen laajenemisen ja supistumisen kautta|
-
25|Viattomuus|ehdoton hyväksyntä|Kohtaat elämän avoimin mielin, myös koettelemukset.|Lempeä ja rakastava läsnäolo|Hämmennys rakkaudettomuuden edessä, jota et voi muuttaa
-
26|Vaikuttaja|vakuuttaminen|Osaat myydä ja vakuuttaa, ja voit venyttää totuutta saadaksesi kaupan. Lahja palvelee, kun sisältö on tosi.|Kauppojen päättäminen ja unelmien myyminen|Myyminen vain myymisen vuoksi
-
27|Hoivaaja|huolenpito|Pidät huolta siitä, mikä on heikkoa tai arvokasta. Aloita itsestäsi.|Hoivaaminen, opettaminen ja muista huolehtiminen|
-
28|Merkityksen etsijä|riski|Kamppailet löytääksesi tarkoituksen ja panostat siihen, mikä tekee elämästä elämisen arvoista.|Merkityksen löytäminen oikeasta haasteesta|Pelko, ettei elämällä ole tarkoitusta
-
29|Sitoutuja|kyllä|Sanot kyllä ja pysyt siinä. Siksi jokainen kyllä on arvokas.|Määrätietoinen ja sitoutunut loppuun vieminen|Kyllä kaikkeen ja liiat sitoumukset
-
30|Kaipuun tuli|halu|Sinussa palaa halu ja kaipuu. Ne ruokkivat haaveitasi ja vievät uusiin kokemuksiin.|Intohimo, joka malttaa odottaa oikeaa aikaa|Kiihko, joka polttaa muut loppuun
-
31|Kuultu ääni|vaikutusvalta|Johdat puheella, kun sinut on valittu. Ryhmä antaa äänellesi painon.|Palveleva ja luontainen johtajuus|
-
32|Kestävyys|jatkuvuus|Vaistoat, mikä kestää ja mikä ei. Pidät arvokkaan hengissä.|Vaisto siitä, mikä kestää|
-
33|Vetäytyjä|yksityisyys|Vetäydyt sulattamaan kokemuksia ja pidät osan omana tietonasi. Niin muisto muuttuu viisaudeksi.|Muistojen säilyttäminen ja jakaminen oikeaan aikaan|Menneeseen takertuminen ja pelko, että se toistuu
-
34|Voima|itsenäinen toiminta|Sinussa on valtava voima työhön, johon kehosi todella vastaa. Se on terveintä, kun teet omaasi.|Voimakas ja toimelias elinvoima|
-
35|Kokemusten janoaja|vaihtelu|Janoat edistystä ja uusia kokemuksia, vaikka olet nähnyt jo paljon. Muutos on opettajasi.|Kypsä oppiminen kokemuksesta|Kyllästyminen kaiken jo nähneenä
-
36|Kriisin läpikulku|uudet tunteet|Syöksyt kokemuksiin, joita et ole ennen kokenut, ja kohtaat kriisin, jonka ne tuovat. Kypsyys syntyy läpi kulkemalla.|Uusien kokemusten kaipuu|Syöksyminen kaaokseen odottamatta
-
37|Yhteisön lämpö|ystävyys|Pidät yhteisön koossa ystävyydellä, lämmöllä ja hiljaisilla sopimuksilla.|Sovun ja rauhan etsiminen|
-
38|Taistelija|vastustus|Taistelet sen puolesta, millä on merkitystä, ja vastustat turhaa. Taistelu antaa voimaa, kun syy on oikea.|Sitkeä sitoutuminen tarkoitukseen|
-
39|Herättelijä|provokaatio|Haastat muita löytämään henkensä ja intohimonsa. Tarkoitus on vapauttaa, ei satuttaa.|Leikkisä ja intohimoinen luovuuden herättäminen|Kielteisten tunteiden ja pelon lietsominen
-
40|Yksinolon voima|lepo ja tahto|Teet lujasti töitä yhteisösi hyväksi ja tarvitset yksinoloa, jotta lepo on oikeaa lepoa.|Oman joukon etsiminen|Syvä yksinäisyys
-
41|Kuvittelun alku|odotus|Tunnet haaveiden paineen ja toivot, että uusi kokemus alkaisi. Jokainen kokemus alkaa kuvitelmasta.|Kuvittelu ja toiminta, kun ajoitus on oikea|
-
42|Loppuun viejä|kasvu|Viet kierroksen loppuun ja kypsyt jokaisella kerralla. Vasta loppu antaa kokemukselle arvon.|Muidenkin aloittamien asioiden vieminen loppuun|Syvä turhautuminen, kun et pääse loppuun
-
43|Äkillinen oivallus|sisäinen tieto|Tiedät yhtäkkiä, mutta et osaa heti selittää. Odota, että joku haluaa kuulla.|Läpimurto ja sisäinen tieto|
-
44|Muistava vaisto|kuvioiden tunnistus|Vaistosi tunnistaa menneet kuviot, ja sinulla on nenä muiden lahjoille.|Vaisto ja taito saada asiat näyttämään hyviltä|
-
45|Kokoaja|omistaminen|Kokoat ihmisiä ja voimavaroja yhteen ja puhut koko joukon puolesta.|Vaivaton ja luontainen johtajuus|
-
46|Kehon ilo|onni|Rakastat kehoasi ja olet oikeassa paikassa oikeaan aikaan. Onni seuraa siitä.|Sulava ja kehossa läsnä oleva olemus|
-
47|Ymmärryksen etsijä|merkityksen kokoaminen|Mieli etsii merkitystä menneestä. Ymmärrys tulee, kun lopetat pakottamisen.|Luottamus siihen, että vastaus tulee|Mielen paine
-
48|Syvyys|osaaminen|Sinussa on syvä kaivo ymmärrystä. Pelko riittämättömyydestä ajaa sinua kohti mestaruutta.|Mestaruus ja syvä tieto|Pelko, ettet koskaan osaa tarpeeksi
-
49|Periaatteet|vallankumous|Periaatteesi ratkaisevat, kuka kuuluu joukkoon. Olet valmis kumoamaan sopimuksen, joka on rikottu.|Läheisyyden periaatteet suhteissa|Torjunta
-
50|Arvojen vartija|vastuu|Vaalit arvoja ja sääntöjä, jotka suojelevat, ja pidät ryhmän niiden tasolla. Vastuu on lahja, kun se on jaettu.|Yhteisön arvot, hoiva ja tuki|Yhteisön pakottaminen samaan muottiin
-
51|Herättävä isku|rohkeus|Haluat mennä ensimmäisenä sinne, minne muut eivät uskalla. Yllätys herättää sinut ja muut.|Alulle paneminen ja leikkisä herättely|Kilpailun tuominen kaikkeen
-
52|Vuoren hiljaisuus|paikallaan pysyminen|Pysyt paikallasi ja keskityt, kunnes näet kokonaisuuden. Vasta sitten astut eteenpäin.|Pitkä ja hiljainen keskittyminen|
-
53|Alkujen paine|aloittaminen|Sinulla on paine aloittaa uutta. Aloita vain se, minkä haluat kokea loppuun.|Hyvät aikeet ja uusien asioiden aloittaminen|Keskeneräisiksi jäävät hankkeet
-
54|Kunnianhimo|nousu|Haluat nousta ja muuttua, ja tavoittelet sekä aineellista että henkistä. Saat siihen voimaa suhteista.|Kova työ kohti tunnustusta|Työnteko romahdukseen asti
-
55|Tunteiden runsaus|henki|Mielialasi vaihtelevat runsaudesta haikeuteen. Usko löytyy tunteen aallon sisältä, ja siitä syntyy luovuutta.|Runsaus ja tunteiden syvyys|
-
56|Tarinankertoja|virikkeet|Kerrot hyvän tarinan ja herätät muut ideoilla ja uskolla. Sisältö on tunteessa.|Opettaminen vertauksilla ja tarinoilla|
-
57|Kirkas intuitio|kuulo|Intuitiosi on tarkka ja puhuu hiljaa juuri tässä hetkessä. Se on porteista intuitiivisin.|Selvä tieto juuri tässä hetkessä|
-
58|Elämänilo|elinvoima|Sinussa on ilo, joka haluaa tehdä asioista parempia.|Iloinen elinvoima, kun elät strategiasi mukaan|
-
59|Muurien murtaja|läheisyys|Murrat suojamuurit, jotta syntyy läheisyys ja jotain uutta.|Elinvoima ja läheisyyden tutkiminen|Tieto, joka jää teoriaksi eikä muutu kokemukseksi
-
60|Rajojen hyväksyjä|rajoitus|Hyväksyt rajan ja löydät sen sisältä uuden. Muutos tulee sykähdyksittäin.|Toimivaksi todetun säilyttäminen|Muutoksen vastustaminen
-
61|Sisäinen totuus|mysteeri|Tunnet paineen tietää sitä, mitä ei voi tietää. Sisäinen totuus vetää sinua puoleensa.|Tieto ilman logiikkaa|
-
62|Yksityiskohtien mestari|täsmällisyys|Järjestät yksityiskohdat ja faktat käyttökelpoiseen muotoon, jotta muut ymmärtävät.|Täsmällisyys ja järjestelmällinen ajattelu|
-
63|Epäilijä|kysymys|Kyseenalaistat jokaisen kuvion ja etsit logiikkaa. Epäily on työkalu, ei totuus.|Looginen innoitus ja todisteiden vaatiminen|Epäily ja epäluulo
-
64|Mielikuvien sekamelska|hämmennys|Mielessäsi virtaa käsittelemättömiä kuvia menneestä, ja ne etsivät ratkaisua. Merkitys tulee ajallaan.|Suuret ja äkilliset inspiraation purkaukset|
-`;
const G={};const L=raw.split('\n');
for(let i=0;i<L.length;i+=2){const f=L[i].split('|');G[+f[0]]={n:+f[0],name:f[1],key:f[2],desc:f[3],gift:f[4],shadow:f[5],lines:L[i+1].split('|')}}
if(typeof module!=='undefined'&&module.exports)module.exports=G;else root.GATES=G;
})(typeof window!=='undefined'?window:globalThis);
