/* Simulatore: mappe concettuali al posto dei riassunti (aggiunta 13/12/2026) */
(function(){
if(!/\/simulatore\//.test(location.pathname)||window.__wkCM)return;window.__wkCM=1;
var N=["Mediazione e professione", "Contratti e obbligazioni", "Diritti reali e proprietà", "Successioni e donazioni", "Locazioni", "Società e impresa", "Titoli di credito", "Fisco e imposte", "Altro normativa", "Catasto", "Condominio", "Estimo", "Urbanistica ed edilizia", "Ipoteche, trascrizioni e mutui", "Altro tecnica"],COL=["#16423a", "#7a4be0", "#0f9b8e", "#d4572a", "#c2185b", "#2e7d32", "#5d6bd8", "#b8860b", "#00838f", "#1565c0", "#6a1b9a", "#00897b", "#ef6c00", "#ad1457", "#455a64"],LK='sim-km',CSS=".cm{margin:4px 0 6px}\n.cm-how{margin:0 0 6px;font-size:14px;color:var(--mute);line-height:1.45}\n.cm-ov{display:block;width:100%;max-width:440px;height:auto;margin:0 auto 12px}\n.cm-ov line{stroke:var(--c);stroke-width:2.5;opacity:.55}\n.cm-ovr{fill:var(--c)}\n.cm-ov text{text-anchor:middle;font-family:Figtree,system-ui,sans-serif}\n.cm-ove{font-size:24px;dominant-baseline:middle}\n.cm-ovt{fill:#fff;font-size:11.5px;font-weight:800}\n.cm-ovb{cursor:pointer}\n.cm-ovb rect{fill:color-mix(in srgb,var(--c) 13%,var(--card));stroke:var(--c);stroke-width:2}\n.cm-ovb text{fill:var(--ink);font-size:12px;font-weight:700}\n.cm-ovb:active rect{fill:color-mix(in srgb,var(--c) 28%,var(--card))}\n.cm-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px}\n.cm-prog{flex:1;min-width:170px;display:flex;align-items:center;gap:10px;font-size:14px;color:var(--mute)}\n.cm-prog b{color:var(--ink)}\n.cm-prog .pbar{flex:1;margin:0}\n.cm-mode{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 14px;font:700 14px Figtree,system-ui,sans-serif;cursor:pointer}\n.cm.hide .cm-mode{border-color:var(--c);background:color-mix(in srgb,var(--c) 12%,var(--card))}\n.cm-tip{margin:-4px 0 12px;font-size:14px;color:var(--mute)}\n.cm-root{display:flex;gap:12px;align-items:center;background:var(--c);color:#fff;border-radius:18px;padding:14px 16px;position:relative}\n.cm-big{font-size:34px;line-height:1;flex:none;width:44px;text-align:center}\n.cm-root b{display:block;font-size:19px;line-height:1.2}\n.cm-root p{margin:3px 0 0;font-size:14.5px;line-height:1.4;opacity:.92}\n.cm-brs{margin-left:31px}\n.cm-br{position:relative;padding:12px 0 6px 18px;scroll-margin-top:70px}\n.cm-br::before{content:\"\";position:absolute;left:0;top:0;bottom:0;border-left:3px solid var(--line)}\n.cm-br:last-child::before{bottom:auto;height:61px}\n.cm-br::after{content:\"\";position:absolute;left:0;top:59px;width:18px;border-top:3px solid var(--line)}\n.cm-lk{height:18px;line-height:18px;font-size:13px;font-style:italic;color:var(--mute);margin:0 0 4px 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.cm-hd{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;background:color-mix(in srgb,var(--c) 11%,var(--card));border:2px solid var(--c);border-radius:16px;padding:5px 12px 5px 5px;text-align:left;color:var(--ink);font:inherit;cursor:pointer;transition:background .2s}\n.cm-br.flash .cm-hd{background:color-mix(in srgb,var(--c) 30%,var(--card))}\n.cm-e{width:40px;height:40px;border-radius:50%;background:var(--c);display:grid;place-items:center;font-size:20px;flex:none}\n.cm-t{flex:1;min-width:0}\n.cm-t b{display:block;font-size:16.5px;line-height:1.2}\n.cm-t small{display:block;font-size:12.5px;color:var(--mute);margin-top:1px}\n.cm-ck{color:var(--ok);font-weight:800;font-size:18px}\n.cm-ch{font-size:22px;color:var(--mute);transform:rotate(90deg);transition:transform .2s;line-height:1}\n.cm-br.closed .cm-ch{transform:none}\n.cm-br.done .cm-hd{border-color:var(--ok)}\n.cm-kids{margin:0 0 0 26px}\n.cm-n{position:relative;display:flex;align-items:center;gap:6px;padding:8px 0 0 20px}\n.cm-n::before{content:\"\";position:absolute;left:0;top:0;bottom:0;border-left:2px solid color-mix(in srgb,var(--c) 50%,transparent)}\n.cm-n:last-child::before{bottom:auto;height:calc(50% + 4px)}\n.cm-n::after{content:\"\";position:absolute;left:0;top:calc(50% + 4px);width:14px;border-top:2px solid color-mix(in srgb,var(--c) 50%,transparent)}\n.cm-v{flex:0 0 31%;font-size:13px;font-style:italic;color:var(--mute);line-height:1.25}\n.cm-v::after{content:\" →\";font-style:normal;color:color-mix(in srgb,var(--c) 70%,var(--mute))}\n.cm-box{flex:1;min-width:0;background:var(--card);border:1.5px solid color-mix(in srgb,var(--c) 38%,var(--line));border-radius:12px;padding:8px 11px;font-size:15px;line-height:1.35;color:var(--ink)}\n.cm-box b{font-weight:650;transition:color .15s}\n.cm-box em{display:inline-block;font-style:normal;font-size:12px;font-weight:700;line-height:1.5;padding:0 7px;border-radius:99px;background:color-mix(in srgb,var(--c) 13%,transparent);color:var(--mute);white-space:nowrap}\n.cm.hide .cm-box{cursor:pointer}\n.cm.hide .cm-box b{color:transparent;background:color-mix(in srgb,var(--c) 16%,transparent);border-radius:6px;box-decoration-break:clone;-webkit-box-decoration-break:clone}\n.cm.hide .cm-box.show b{color:inherit;background:none}\n.cm-foot{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 4px 26px}\n.cm-r{flex:1;min-width:150px;background:#fff1b8;color:#3d3200;border-radius:10px;padding:6px 10px;font-size:13.5px;font-weight:700}\n.cm-ok{border:2px solid var(--line);background:transparent;color:var(--ink);border-radius:999px;padding:6px 12px;font:700 13.5px Figtree,system-ui,sans-serif;cursor:pointer}\n.cm-br.done .cm-ok{background:var(--okbg);border-color:var(--ok);color:var(--ok)}\n.cm-br.closed .cm-kids,.cm-br.closed .cm-foot{display:none}\n.cm.hide .cm-r{opacity:0}\n",D=[{"e":"🤝","t":"Mediatore","d":"Mette in contatto le parti per concludere un affare (art. 1754 c.c.)","b":[{"e":"🌉","t":"Chi è","s":"","l":"è","r":"Art. 1754 c.c.","n":[["mette in","relazione le parti","art. 1754"],["non è","dipendente né rappresentante",""],["resta","imparziale verso tutti",""]]},{"e":"💰","t":"Provvigione","s":"","l":"ha diritto alla","r":"Art. 1755 c.c. · prescrizione 1 anno (art. 2950)","n":[["spetta se","l'affare si conclude per suo intervento","art. 1755"],["la paga","ciascuna parte","salvo patto"],["misura","accordo → usi → giudice",""],["si prescrive in","1 anno","art. 2950"]]},{"e":"📋","t":"Obblighi","s":"","l":"deve rispettare","r":"Informare = art. 1759 c.c.","n":[["informare su","circostanze rilevanti","art. 1759"],["registrare","le scritture, in solido","DPR 131/1986"],["applicare","l'antiriciclaggio","d.lgs. 231/2007"],["avere","polizza RC professionale",""],["contanti","vietati oltre 5.000 €",""]]},{"e":"🎓","t":"Abilitazione","s":"","l":"per lavorare serve","r":"Verifica dinamica ogni 4 anni","n":[["regolata da","L. 39/1989 e d.lgs. 59/2010",""],["si presenta","SCIA al Registro imprese / REA","ComUnica"],["richiede","requisiti morali e professionali",""],["verifica dinamica","ogni 4 anni",""]]},{"e":"🚨","t":"Sanzioni","s":"","l":"se sbaglia rischia","r":"Abusivo = 7.500–15.000 €","n":[["se abusivo","7.500–15.000 € e restituisce le provvigioni",""],["se recidivo","reato","art. 348 c.p."],["disciplinari","sospensione, inibizione",""]]}]},{"e":"✍️","t":"Contratto","d":"Accordo per costituire, regolare o estinguere un rapporto patrimoniale (art. 1321 c.c.)","b":[{"e":"🧩","t":"Elementi","s":"","l":"è formato da","r":"Manca un essenziale = nullo","n":[["essenziali","accordo, causa, oggetto, forma","se richiesta"],["accidentali","condizione, termine, modo",""],["se manca un essenziale","è nullo",""]]},{"e":"📨","t":"Formazione","s":"","l":"nasce con la","r":"Art. 1326 c.c.","n":[["si conclude con","proposta + accettazione","art. 1326"],["è concluso quando","il proponente conosce l'accettazione",""],["non si ritirano","proposta irrevocabile, opzione",""],["nelle trattative","buona fede","art. 1337"]]},{"e":"🩹","t":"Invalidità","s":"","l":"può avere","r":"Annullabilità 5 anni · rescissione 1 anno","n":[["","nullità: insanabile e imprescrittibile",""],["annullabilità per","incapacità, errore, dolo, violenza","5 anni"],["rescissione per","stato di pericolo o di bisogno","1 anno"]]},{"e":"🔚","t":"Scioglimento","s":"","l":"finisce per","r":"Tre casi di risoluzione di diritto","n":[["","mutuo consenso",""],["risoluzione per","inadempimento, impossibilità, eccessiva onerosità",""],["","recesso",""],["risoluzione di diritto","clausola risolutiva, diffida, termine essenziale",""]]},{"e":"📝","t":"Preliminare","s":"","l":"può essere preceduto dal","r":"Art. 2932 = esecuzione in forma specifica","n":[["obbliga a","stipulare il definitivo",""],["forma","uguale al definitivo","art. 1351"],["si trascrive se","autenticato dal notaio","art. 2645-bis"],["se uno non firma","sentenza che vale da contratto","art. 2932"]]},{"e":"🛡️","t":"Garanzie","s":"","l":"si rafforza con","r":"Caparra confirmatoria ≠ penitenziale","n":[["caparra","confirmatoria o penitenziale",""],["","clausola penale",""],["garanzie","fideiussione, pegno, ipoteca",""]]}]},{"e":"🏠","t":"Diritti reali","d":"Potere diretto su un bene, valido verso tutti; solo quelli previsti dalla legge","b":[{"e":"👑","t":"Proprietà","s":"","l":"il più ampio è la","r":"Art. 832 c.c.","n":[["permette di","godere e disporre pienamente","art. 832"],["è","imprescrittibile","si perde solo per usucapione altrui"],["ha","limiti pubblici e privati",""]]},{"e":"🍰","t":"Godimento su cosa altrui","s":"","l":"poi i diritti di","r":"5 diritti di godimento","n":[["","superficie",""],["","enfiteusi",""],["","usufrutto",""],["","uso e abitazione",""],["","servitù",""]]},{"e":"🔐","t":"Garanzia","s":"","l":"garantiscono un debito","r":"Pegno = consegna · ipoteca = iscrizione","n":[["pegno su","beni mobili","con consegna"],["ipoteca su","immobili e mobili registrati","con iscrizione"]]},{"e":"🛍️","t":"Modi di acquisto","s":"","l":"si acquistano a titolo","r":"Usucapione = modo originario","n":[["originario","usucapione, occupazione, accessione, invenzione, specificazione",""],["derivativo","contratto, successione",""]]},{"e":"🙋","t":"Possesso","s":"","l":"da non confondere con il","r":"Inquilino = detentore","n":[["possessore","si comporta da titolare",""],["detentore","riconosce il diritto altrui","inquilino, comodatario"],["tutelato con","azioni di reintegrazione e manutenzione",""]]},{"e":"👫","t":"Comunione","s":"","l":"se i titolari sono più","r":"Patto di indivisione max 10 anni","n":[["quote","presunte uguali",""],["scioglimento","sempre possibile","patto max 10 anni"],["tra coniugi","comunione legale",""]]}]},{"e":"📜","t":"Successione","d":"Passaggio del patrimonio dopo la morte, per legge o per testamento","b":[{"e":"🚪","t":"Apertura","s":"","l":"si apre","r":"Luogo = ultimo domicilio","n":[["al momento della","morte",""],["nel luogo dell'","ultimo domicilio",""],["poi","chiamata all'eredità",""],["il chiamato","accetta o rinuncia",""]]},{"e":"✅","t":"Accettazione","s":"","l":"richiede l'","r":"10 anni per accettare","n":[["può essere","espressa o tacita",""],["oppure","con beneficio d'inventario","debiti solo con i beni ereditati"],["si prescrive in","10 anni",""],["si trascrive se","riguarda immobili",""]]},{"e":"🔀","t":"Tipi di successione","s":"","l":"può essere","r":"Legittimari = quota garantita","n":[["legittima","senza testamento: decide la legge",""],["testamentaria","decide il testamento",""],["necessaria","quota riservata ai legittimari",""]]},{"e":"🖊️","t":"Testamento","s":"","l":"si fa con il","r":"Olografo = tutto a mano","n":[["olografo","tutto a mano, datato e firmato",""],["pubblico","notaio + 2 testimoni",""],["","segreto",""],["è sempre","revocabile","vietato il congiuntivo"]]},{"e":"🎁","t":"Donazione","s":"","l":"in vita si usa la","r":"Donazione = atto pubblico + 2 testimoni","n":[["forma","atto pubblico + 2 testimoni",""],["solo","beni presenti",""],["si revoca per","ingratitudine o figli sopravvenuti",""],["rischio","azione di riduzione","legittimari"]]}]},{"e":"🔑","t":"Locazione","d":"Il locatore fa godere un immobile al conduttore per un tempo, in cambio del canone (art. 1571 c.c.)","b":[{"e":"🏡","t":"Abitativo","s":"L. 431/1998","l":"per le case","r":"L. 431/1998 · 4+4 e 3+2","n":[["canone libero","4 + 4 anni",""],["canone concordato","3 + 2 anni",""],["transitorio","da 1 a 18 mesi",""],["studenti","da 6 a 36 mesi",""]]},{"e":"🏪","t":"Uso diverso","s":"L. 392/1978","l":"per negozi e uffici","r":"L. 392/1978 · 6+6 e 9+9","n":[["commerciale","6 + 6 anni",""],["alberghiero","9 + 9 anni",""],["disdetta del locatore","12 mesi (18 alberghi)",""],["a chi lascia","indennità di avviamento",""]]},{"e":"🧾","t":"Forma e fisco","s":"","l":"richiede","r":"Registrare entro 30 giorni","n":[["forma","scritta, a pena di nullità",""],["registrazione","entro 30 giorni",""],["imposta","registro 2% o cedolare secca",""]]},{"e":"🙋","t":"Diritti del conduttore","s":"","l":"l'inquilino ha","r":"Gravi motivi = 6 mesi di preavviso","n":[["recesso per gravi motivi","6 mesi di preavviso",""],["sul deposito","interessi",""],["nel commerciale","prelazione",""]]}]},{"e":"🏢","t":"Impresa","d":"Attività economica organizzata, esercitata in modo professionale (art. 2082 c.c.)","b":[{"e":"👷","t":"Imprenditore","s":"","l":"la svolge l'","r":"Agricolo = art. 2135","n":[["","commerciale","art. 2195"],["","agricolo","art. 2135"],["piccolo","coltivatore diretto, artigiano, piccolo commerciante","art. 2083"],["","impresa familiare","art. 230-bis"]]},{"e":"🧰","t":"Azienda","s":"","l":"con l'","r":"Divieto di concorrenza 5 anni","n":[["è","beni organizzati per l'impresa","art. 2555"],["vale anche per","l'avviamento",""],["si cede con","atto scritto, deposito in 30 giorni",""],["chi vende","non fa concorrenza per 5 anni",""]]},{"e":"🧑‍🤝‍🧑","t":"Società di persone","s":"","l":"anche in","r":"S.n.c. = responsabilità illimitata","n":[["s.s.","non commerciale",""],["s.n.c.","responsabilità illimitata e solidale",""],["s.a.s.","accomandatari e accomandanti",""],["autonomia","imperfetta",""]]},{"e":"🏦","t":"Società di capitali","s":"","l":"oppure in","r":"S.p.A. min. 50.000 €","n":[["S.p.A.","capitale minimo 50.000 €",""],["","S.r.l. e S.r.l.s.",""],["hanno","personalità giuridica, autonomia perfetta",""],["organi","assemblea, amministratori, sindaci",""]]},{"e":"📉","t":"Crisi d'impresa","s":"","l":"se va in crisi","r":"Fallimento → liquidazione giudiziale","n":[["regolata dal","Codice della crisi","d.lgs. 14/2019"],["presupposto","insolvenza",""],["procedura","liquidazione giudiziale","ex fallimento"],["oppure","concordato preventivo",""]]}]},{"e":"🧾","t":"Titoli di credito","d":"Documenti che incorporano un diritto, ad esempio a ricevere una somma","b":[{"e":"🔍","t":"Caratteri","s":"","l":"hanno 4","r":"Quattro caratteri","n":[["letteralità","vale ciò che è scritto",""],["autonomia","ogni possessore ha un diritto suo",""],["astrattezza","non conta il perché","cambiale, assegno"],["incorporazione","il diritto sta nel documento",""]]},{"e":"🔄","t":"Circolazione","s":"","l":"passano di mano","r":"All'ordine = girata","n":[["al portatore","con la consegna",""],["all'ordine","con la girata",""],["nominativi","con l'intestazione",""]]},{"e":"📃","t":"Cambiale","s":"","l":"i principali: la","r":"Pagherò = promessa","n":[["tratta","ordine al trattario di pagare",""],["pagherò","promessa di chi la firma",""],["si garantisce con","l'avallo","circola con la girata"],["se non pagata","protesto",""]]},{"e":"🏦","t":"Assegno","s":"","l":"e l'","r":"Da 1.000 € = non trasferibile","n":[["bancario","ordine alla banca di pagare",""],["circolare","emesso dalla banca, copertura garantita",""],["da 1.000 € in su","non trasferibile",""]]}]},{"e":"🧮","t":"Fisco","d":"Tributi secondo la capacità contributiva, sistema progressivo (art. 53 Cost.)","b":[{"e":"🏛️","t":"Tributi","s":"","l":"comprende","r":"Tassa = servizio richiesto","n":[["imposte","nessuna controprestazione",""],["tasse","per un servizio richiesto",""],["contributi","per un vantaggio specifico",""]]},{"e":"💼","t":"Imposte dirette","s":"","l":"colpiscono il reddito","r":"IRES 24% · IRAP 3,9%","n":[["","IRPEF progressiva",""],["","IRES 24%","società"],["","IRAP 3,9%",""],["","IMU",""]]},{"e":"🛒","t":"Imposte indirette","s":"","l":"colpiscono gli atti","r":"IVA e registro sono indirette","n":[["","IVA",""],["","registro",""],["","ipotecaria e catastale",""],["","bollo",""]]},{"e":"🏘️","t":"Compravendite","s":"","l":"quando si compra casa","r":"Prima casa da privato = 2%","n":[["da privato","registro 9% (2% prima casa)",""],["da impresa","IVA 4%, 10% o 22%",""],["prezzo-valore","imposte sul valore catastale",""]]},{"e":"⭐","t":"Prima casa","s":"","l":"agevolazione","r":"18 mesi residenza · 5 anni","n":[["solo se","non di lusso","no A/1, A/8, A/9"],["residenza","entro 18 mesi",""],["se vendi entro 5 anni","decadenza","salvo riacquisto"]]},{"e":"🔎","t":"Accertamento","s":"","l":"controlli e liti","r":"Ravvedimento = correggi da solo","n":[["strumenti","adesione, acquiescenza, autotutela",""],["correggi da solo","ravvedimento operoso","paghi meno"],["giudice","Corti di giustizia tributaria",""]]}]},{"e":"⚖️","t":"Basi del diritto","d":"Nozioni trasversali che ricorrono in tutta la banca dati","b":[{"e":"🪜","t":"Fonti","s":"","l":"le regole vengono da","r":"In cima: Costituzione","n":[["al vertice","Costituzione e leggi costituzionali",""],["poi","leggi, d.lgs., decreti-legge",""],["poi","regolamenti","fonti secondarie"],["infine","usi",""]]},{"e":"🧒","t":"Persone","s":"","l":"riguardano le","r":"Capacità di agire = 18 anni","n":[["capacità giuridica","dalla nascita",""],["capacità di agire","a 18 anni",""],["tutele","interdetto, inabilitato, amministrazione di sostegno",""],["","residenza e domicilio",""]]},{"e":"📦","t":"Beni","s":"","l":"e i","r":"Demaniali = inalienabili","n":[["","immobili e mobili",""],["","mobili registrati","auto, barche, aerei"],["demaniali","inalienabili",""],["accessori","frutti e pertinenze",""]]},{"e":"💥","t":"Responsabilità","s":"","l":"chi causa danni ha","r":"Art. 2043 = danno ingiusto","n":[["contrattuale","contratto non rispettato","art. 1218"],["extracontrattuale","danno ingiusto con dolo o colpa","art. 2043"],["precontrattuale","durante le trattative","art. 1337"]]},{"e":"📂","t":"Documenti","s":"","l":"si prova con","r":"Atto pubblico = piena prova","n":[["atto pubblico","fa piena prova",""],["","scrittura privata autenticata",""],["pubblicità","dichiarativa, costitutiva, notizia",""]]},{"e":"🛍️","t":"Consumatore","s":"","l":"tutela del","r":"Recesso 14 giorni","n":[["clausole vessatorie","nulle",""],["recesso","14 giorni","fuori dai locali o a distanza"],["dati personali","privacy","GDPR"]]}]},{"e":"🗺️","t":"Catasto","d":"Inventario degli immobili con la rendita a fini fiscali","b":[{"e":"🔍","t":"Caratteri","s":"","l":"è","r":"Non prova la proprietà","n":[["","geometrico e particellare",""],["non","probatorio: non prova la proprietà",""],["serve a fini","fiscali: rendite e redditi",""],["","pubblico: visure per tutti",""]]},{"e":"📍","t":"Identificativi","s":"","l":"trova l'immobile con","r":"Comune → foglio → particella → sub","n":[["1.","Comune",""],["2.","foglio di mappa",""],["3.","particella (mappale)",""],["4.","subalterno","la singola unità"]]},{"e":"🏢","t":"Fabbricati","s":"","l":"censisce i","r":"Rendita = consistenza × tariffa","n":[["ordinari","gruppi A, B, C",""],["speciali","gruppi D, E",""],["fittizi","gruppo F",""],["rendita =","consistenza × tariffa",""]]},{"e":"🌾","t":"Terreni","s":"","l":"e i","r":"Dominicale = proprietario","n":[["","qualità di coltura",""],["","classe di produttività",""],["redditi","dominicale (proprietario) e agrario (chi coltiva)",""],["misure","ettari, are, centiare",""]]},{"e":"🛠️","t":"Procedure","s":"","l":"si aggiorna con","r":"Prima PREGEO, poi DOCFA","n":[["DOCFA","fabbricati",""],["PREGEO","mappa: tipo mappale, frazionamento","prima di DOCFA"],["voltura","cambio di intestatario",""],["documenti","visure, planimetrie, estratti di mappa",""]]}]},{"e":"🏬","t":"Condominio","d":"Edificio con parti di proprietà esclusiva e parti comuni (art. 1117 c.c.)","b":[{"e":"🧱","t":"Parti comuni","s":"art. 1117","l":"ha","r":"Art. 1117 c.c.","n":[["","suolo, fondazioni, muri maestri",""],["","tetti, lastrici, scale, portoni, cortili",""],["","impianti comuni",""],["salvo","diverso titolo",""]]},{"e":"🧑‍💼","t":"Amministratore","s":"","l":"è gestito dall'","r":"Più di 8 condomini","n":[["obbligatorio","oltre 8 condomini",""],["incarico","1 anno, poi si rinnova",""],["rendiconto","entro 180 giorni",""],["contro i morosi","entro 6 mesi",""]]},{"e":"🗳️","t":"Assemblea","s":"","l":"decide l'","r":"Impugnazione 30 giorni","n":[["convocata","almeno 5 giorni prima",""],["vota con","doppia maggioranza: teste e millesimi",""],["impugnazione","entro 30 giorni",""]]},{"e":"📘","t":"Regolamento","s":"","l":"segue il","r":"Più di 10 condomini","n":[["obbligatorio","oltre 10 condomini",""],["può essere","assembleare o contrattuale",""]]},{"e":"💶","t":"Spese","s":"","l":"divide le","r":"Lastrico 1/3 e 2/3","n":[["regola generale","millesimi di proprietà","art. 1123"],["scale e ascensore","metà millesimi, metà altezza","art. 1124"],["solai","metà sopra, metà sotto","art. 1125"],["lastrico esclusivo","1/3 chi lo usa, 2/3 gli altri","art. 1126"]]}]},{"e":"📏","t":"Estimo","d":"Giudizio motivato sul valore più probabile di un bene","b":[{"e":"🧭","t":"Principi","s":"","l":"segue i","r":"Lo scopo decide il valore","n":[["il criterio dipende dallo","scopo della stima",""],["ordinarietà","si stima ciò che è normale",""],["","permanenza delle condizioni attuali",""],["metodo","comparazione",""]]},{"e":"💎","t":"Aspetti economici","s":"","l":"cerca uno dei 6 valori","r":"Sei aspetti economici","n":[["","di mercato",""],["","di costo","produzione o ricostruzione"],["","di trasformazione",""],["","complementare",""],["","di surrogazione",""],["","di capitalizzazione",""]]},{"e":"🛤️","t":"Procedimenti","s":"","l":"con procedimenti","r":"Sintetico = confronto","n":[["sintetici","monoparametrico, MCA, a vista","confronto"],["analitici","capitalizzazione del reddito, computo metrico",""]]},{"e":"🎚️","t":"Correzioni","s":"","l":"poi aggiusta con","r":"Comodi e scomodi","n":[["","comodi e scomodi",""],["","aggiunte e detrazioni",""],["","saggio più alto o più basso",""]]},{"e":"🧰","t":"Usi pratici","s":"","l":"serve per","r":"Cinque usi pratici","n":[["","compravendita",""],["","usufrutto e nuda proprietà",""],["","sopraelevazione",""],["","esproprio",""],["","danni e assicurazione",""]]}]},{"e":"🏗️","t":"Urbanistica ed edilizia","d":"Come si usa il territorio e quali titoli servono per costruire","b":[{"e":"🪆","t":"Pianificazione","s":"","l":"si decide con i piani","r":"In Lombardia = PGT","n":[["Regione","piano territoriale e paesaggistico",""],["Provincia","PTCP",""],["Comune","PRG (in Lombardia PGT)",""],["attuativi","lottizzazione, particolareggiati, PEEP, recupero",""]]},{"e":"📚","t":"Leggi chiave","s":"","l":"regolata da","r":"DPR 380/2001 = Testo unico","n":[["","L. 1150/1942","legge urbanistica"],["","L. 10/1977","Bucalossi"],["","L. 47/1985","condono"],["","DPR 380/2001","Testo unico edilizia"],["","DM 1444/1968","zone e standard"]]},{"e":"🔨","t":"Interventi","s":"art. 3 DPR 380/2001","l":"distingue gli","r":"Art. 3 DPR 380/2001","n":[["","manutenzione ordinaria e straordinaria",""],["","restauro e risanamento conservativo",""],["","ristrutturazione edilizia",""],["","nuova costruzione",""],["","ristrutturazione urbanistica",""]]},{"e":"📄","t":"Titoli","s":"dal più leggero","l":"richiedono i","r":"Dal più leggero al più pesante","n":[["","edilizia libera","nessun titolo"],["","CILA",""],["","SCIA",""],["","SCIA alternativa","super-SCIA"],["","permesso di costruire",""]]},{"e":"✅","t":"Regolarità","s":"","l":"per vendere serve","r":"Art. 46 = nullità dell'atto","n":[["","stato legittimo",""],["se manca","sanatoria","artt. 36 e 36-bis"],["agibilità","segnalazione certificata (SCA)",""],["atto nullo se","non cita il titolo edilizio","art. 46"],["ammesse","tolleranze costruttive","art. 34-bis"]]}]},{"e":"🏦","t":"Pubblicità immobiliare e mutui","d":"Chi è titolare, quali gravami pesano e come si finanzia l'acquisto","b":[{"e":"📒","t":"Formalità","s":"","l":"si fa con tre","r":"Iscrizione = ipoteca","n":[["trascrizione","dichiarativa",""],["iscrizione","costitutiva: fa nascere l'ipoteca",""],["annotazione","modifica o cancella",""]]},{"e":"🏁","t":"Trascrizione","s":"","l":"la più usata è la","r":"Art. 2644 = chi prima trascrive","n":[["riguarda","atti sugli immobili","art. 2643"],["prevale","chi trascrive prima","art. 2644"],["serve la","continuità delle trascrizioni","art. 2650"],["anche","il preliminare","art. 2645-bis"]]},{"e":"⚓","t":"Ipoteca","s":"","l":"si iscrive l'","r":"20 anni","n":[["può essere","legale, giudiziale, volontaria",""],["grado =","ordine di iscrizione",""],["dura","20 anni, poi va rinnovata",""],["dopo il mutuo","cancellazione automatica","L. 40/2007"]]},{"e":"💶","t":"Mutuo","s":"","l":"garantisce il","r":"Fondiario max 80%","n":[["fondiario","fino all'80% del valore",""],["tasso","fisso (IRS) o variabile (Euribor + spread)",""],["ammortamento","alla francese: rata costante",""],["imposta sostitutiva","0,25% (o 2%)",""]]},{"e":"🛟","t":"Tutele","s":"","l":"chi ha il mutuo ha","r":"Surroga gratuita","n":[["","portabilità (surroga) gratuita",""],["","estinzione anticipata",""],["","accollo e frazionamento",""],["oltre la soglia d'usura","tasso vietato",""]]}]},{"e":"🏛️","t":"Nozioni tecniche","d":"Com'è fatto un edificio: tipologie, requisiti, impianti e misure","b":[{"e":"🧱","t":"Edificio","s":"","l":"è composto da","r":"Tramezzi = muri interni","n":[["","fondazioni e strutture portanti",""],["","solai e coperture",""],["muri","tamponamenti (esterni) e tramezzi (interni)",""],["","scale e impianti",""]]},{"e":"🏘️","t":"Tipologie","s":"","l":"si presenta in","r":"A schiera = case in fila","n":[["unifamiliari","isolata, abbinata, a schiera",""],["plurifamiliari","in linea, a torre, a blocco",""],["","casa a ballatoio",""],["","duplex: su due piani",""]]},{"e":"📐","t":"Requisiti igienici","s":"DM 5/7/1975","l":"deve avere","r":"DM 5/7/1975 · 2,70 m","n":[["altezza","2,70 m (2,40 bagni e corridoi)",""],["finestre","almeno 1/8 del pavimento",""],["monolocale","almeno 28 mq (38 per due)",""]]},{"e":"⚡","t":"Impianti e sicurezza","s":"","l":"richiede","r":"DM 37/2008","n":[["conformità","dichiarazione degli impianti","DM 37/2008"],["","messa a terra","DPR 462/2001"],["","barriere architettoniche","L. 13/1989"],["energia","APE","prestazione energetica"]]},{"e":"📏","t":"Misure","s":"","l":"si misura con","r":"Ettaro = 10.000 mq","n":[["scale grafiche","1:50, 1:100, 1:200, 1:2000",""],["1 ettaro","10.000 mq",""],["1 ara","100 mq",""]]}]}];
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var CMUI={hide:false,closed:{}};
function cmWrap(t,n){var w=String(t).split(' '),L=[],cur='';for(var i=0;i<w.length;i++){var x=cur?cur+' '+w[i]:w[i];if(x.length>n&&cur){L.push(cur);cur=w[i];}else cur=x;}if(cur)L.push(cur);return L.slice(0,3);}
function cmOv(m,c,COL,esc){var n=m.b.length,W=340,H=n>5?330:300,cx=170,cy=H/2,rx=112,ry=H/2-40,bw=118,s='',g='';
 for(var k=0;k<n;k++){var a=(-90+360*k/n)*Math.PI/180,L=[m.b[k].e+' '+cmWrap(m.b[k].t,13)[0]].concat(cmWrap(m.b[k].t,13).slice(1)),h=L.length*16+14,
  x=Math.max(bw/2+2,Math.min(W-bw/2-2,cx+rx*Math.cos(a))),y=Math.max(h/2+2,Math.min(H-h/2-2,cy+ry*Math.sin(a)));
  s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" style="--c:'+COL[(c+k+1)%COL.length]+'"/>';
  g+='<g class="cm-ovb" data-b="'+k+'" style="--c:'+COL[(c+k+1)%COL.length]+'"><rect x="'+(x-bw/2).toFixed(1)+'" y="'+(y-h/2).toFixed(1)+'" width="'+bw+'" height="'+h+'" rx="12"/>'+
   L.map(function(t,i){return '<text x="'+x.toFixed(1)+'" y="'+(y-h/2+20+i*16).toFixed(1)+'">'+esc(t)+'</text>';}).join('')+'</g>';}
 var R=cmWrap(m.t,12);
 return '<svg class="cm-ov" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Mappa d\'insieme: '+esc(m.t)+'">'+s+'<circle class="cm-ovr" cx="'+cx+'" cy="'+cy+'" r="50"/><text class="cm-ove" x="'+cx+'" y="'+(cy-(R.length>1?14:8))+'">'+m.e+'</text>'+
  R.map(function(t,i){return '<text class="cm-ovt" x="'+cx+'" y="'+(cy+(R.length>1?6:14)+i*14)+'">'+esc(t)+'</text>';}).join('')+g+'</svg>';}
function cmBuild(D,c,COL,esc,isDone){var m=D[c];if(!m)return '';var n=m.b.length,d=0;for(var k=0;k<n;k++)if(isDone(k))d++;
 return '<div class="cm'+(CMUI.hide?' hide':'')+'" data-cc="'+c+'" style="--c:'+COL[c%COL.length]+'">'+
 '<p class="cm-how">Leggi seguendo le frecce: <b>concetto</b> → <i>legame</i> → <b>concetto</b>. Tocca un ramo qui sotto per andarci.</p>'+cmOv(m,c,COL,esc)+
 '<div class="cm-bar"><div class="cm-prog"><span><b>'+d+'</b> di '+n+' rami capiti</span><div class="pbar"><i style="width:'+Math.round(d/n*100)+'%"></i></div></div><button type="button" class="cm-mode">'+(CMUI.hide?'👀 Mostra tutto':'🙈 Ripasso: nascondi')+'</button></div>'+
 '<p class="cm-tip"'+(CMUI.hide?'':' hidden')+'>Prova a ricordare cosa c\'è in ogni riquadro, poi toccalo per controllare.</p>'+
 '<div class="cm-root"><span class="cm-big">'+m.e+'</span><div><b>'+esc(m.t)+'</b><p>'+esc(m.d)+'</p></div></div><div class="cm-brs">'+
 m.b.map(function(b,k){var ok=isDone(k),cl=CMUI.closed[c+'.'+k];return '<div class="cm-br'+(ok?' done':'')+(cl?' closed':'')+'" data-bi="'+k+'" style="--c:'+COL[(c+k+1)%COL.length]+'">'+
  '<div class="cm-lk">'+esc(b.l)+'</div><button type="button" class="cm-hd" aria-expanded="'+(cl?'false':'true')+'"><span class="cm-e">'+b.e+'</span><span class="cm-t"><b>'+esc(b.t)+'</b>'+(b.s?'<small>'+esc(b.s)+'</small>':'')+'</span><span class="cm-ck">'+(ok?'✓':'')+'</span><span class="cm-ch">›</span></button>'+
  '<div class="cm-kids">'+b.n.map(function(x){return '<div class="cm-n">'+(x[0]?'<span class="cm-v">'+esc(x[0])+'</span>':'')+'<div class="cm-box"><b>'+esc(x[1])+'</b>'+(x[2]?' <em>'+esc(x[2])+'</em>':'')+'</div></div>';}).join('')+'</div>'+
  '<div class="cm-foot"><span class="cm-r">🧠 '+esc(b.r)+'</span><button type="button" class="km-ok cm-ok" data-km="'+k+'">'+(ok?'✓ Capito!':'Ho capito')+'</button></div></div>';}).join('')+'</div></div>';}
function cmBind(el,c,onOk){if(!el||el.__cmb)return;el.__cmb=1;el.addEventListener('click',function(e){var t=e.target,o=t.closest('.cm-ovb');
 if(o){var br=el.querySelector('.cm-br[data-bi="'+o.getAttribute('data-b')+'"]');if(br){br.classList.remove('closed');delete CMUI.closed[c+'.'+br.getAttribute('data-bi')];br.querySelector('.cm-hd').setAttribute('aria-expanded','true');br.scrollIntoView({behavior:'smooth',block:'start'});br.classList.add('flash');setTimeout(function(){br.classList.remove('flash');},900);}return;}
 var h=t.closest('.cm-hd');if(h){var b=h.parentNode,on=b.classList.toggle('closed'),key=c+'.'+b.getAttribute('data-bi');if(on)CMUI.closed[key]=1;else delete CMUI.closed[key];h.setAttribute('aria-expanded',on?'false':'true');return;}
 if(t.closest('.cm-mode')){CMUI.hide=el.classList.toggle('hide');var bx=el.querySelectorAll('.cm-box.show');for(var i=0;i<bx.length;i++)bx[i].classList.remove('show');t.closest('.cm-mode').textContent=CMUI.hide?'👀 Mostra tutto':'🙈 Ripasso: nascondi';el.querySelector('.cm-tip').hidden=!CMUI.hide;return;}
 var x=t.closest('.cm-box');if(x&&el.classList.contains('hide')){x.classList.toggle('show');return;}
 var k=t.closest('.cm-ok');if(k&&onOk){e.stopPropagation();onOk(+(k.getAttribute('data-km')||k.getAttribute('data-k')),k);}});}
function cmMark(el,k,on){var b=el.querySelector('.cm-br[data-bi="'+k+'"]');b.classList.toggle('done',on);b.querySelector('.cm-ck').textContent=on?'✓':'';b.querySelector('.cm-ok').textContent=on?'✓ Capito!':'Ho capito';
 var all=el.querySelectorAll('.cm-br'),d=el.querySelectorAll('.cm-br.done').length;el.querySelector('.cm-prog').innerHTML='<span><b>'+d+'</b> di '+all.length+' rami capiti</span><div class="pbar"><i style="width:'+Math.round(d/all.length*100)+'%"></i></div>';}

function st(){try{return JSON.parse(localStorage.getItem(LK)||'{}')||{};}catch(e){return {};}}
function scan(){var d=document,body=d.getElementById('tBody');
 var hn=d.querySelectorAll('#tHome .note');for(var i=0;i<hn.length;i++)if(/schede di sintesi/.test(hn[i].textContent))hn[i].textContent='Studia un capitolo alla volta: mappa concettuale, numeri da ricordare e poi il quiz.';
 if(!body)return;var mm=body.querySelector('.mm:not(.cm-done)');if(!mm||body.querySelector('.cm'))return;
 if(!d.getElementById('cmcss')){var y=d.createElement('style');y.id='cmcss';y.textContent=CSS;d.head.appendChild(y);}
 var h=body.querySelector('h2'),c=h?N.indexOf(h.textContent.trim()):-1;if(c<0||!D[c])return;
 var anchor=mm.closest('.km-old')||mm,km=body.querySelector('.km'),t=(km||anchor).previousElementSibling;if(t&&t.tagName==='H2')t.textContent='\ud83e\udde0 Mappa concettuale';
 var s=st(),w=d.createElement('div');w.innerHTML=cmBuild(D,c,COL,esc,function(k){return !!s[c+'.'+k];});var box=w.firstChild;var ob=box.querySelectorAll('.cm-ok');for(var q=0;q<ob.length;q++){ob[q].setAttribute('data-k',ob[q].getAttribute('data-km'));ob[q].removeAttribute('data-km');}anchor.parentNode.insertBefore(box,km||anchor);
 if(km)km.parentNode.removeChild(km);anchor.parentNode.removeChild(anchor);
 var hs=body.querySelectorAll('h2');for(var j=0;j<hs.length;j++)if(/^Schede di studio/.test(hs[j].textContent.trim())){var x=hs[j].nextElementSibling;while(x&&x.tagName==='DETAILS'){var nx=x.nextElementSibling;x.parentNode.removeChild(x);x=nx;}hs[j].parentNode.removeChild(hs[j]);}
 cmBind(box,c,function(k){var s=st(),key=c+'.'+k,on=!s[key];if(on)s[key]=1;else delete s[key];try{localStorage.setItem(LK,JSON.stringify(s));}catch(e){}cmMark(box,k,on);});}
setInterval(scan,500);
})();
/* Spese (aggiunta 2/1/2027): icona nella home e nella barra delle app */
(function(){
if(window.WK_MODE!=='web'||window.__wkSpese)return;window.__wkSpese=1;
var ICO="<svg class=\"ic\" viewBox=\"0 0 62 62\" aria-hidden=\"true\"><rect width=\"62\" height=\"62\" rx=\"15\" fill=\"#123f4d\"/><g fill=\"none\" stroke-width=\"9\"><circle cx=\"31\" cy=\"31\" r=\"16\" stroke=\"#f3f4f1\" pathLength=\"100\"/><circle cx=\"31\" cy=\"31\" r=\"16\" stroke=\"#f2a63b\" pathLength=\"100\" stroke-dasharray=\"30 70\" transform=\"rotate(-90 31 31)\"/><circle cx=\"31\" cy=\"31\" r=\"16\" stroke=\"#e2672e\" pathLength=\"100\" stroke-dasharray=\"20 80\" transform=\"rotate(18 31 31)\"/></g><text x=\"31\" y=\"36\" text-anchor=\"middle\" font-family=\"Figtree,system-ui,sans-serif\" font-weight=\"800\" font-size=\"14\" fill=\"#fff\">€</text></svg>";
var inApp=/\/apps\//.test(location.pathname),qui=/\/apps\/spese\//.test(location.pathname);if(qui)return;
function stato(){try{var s=JSON.parse(localStorage.getItem('workapp-stato')||'null');return s&&s.state||{};}catch(e){return {};}}
function home(){var g=document.getElementById('grid'),pl=document.getElementById('plus');if(!g||!pl)return false;if(g.querySelector('[data-id=spese]'))return true;
  if(!g.querySelector('.del'))return false;   /* aspetta che la home sia pronta */
  var S=stato(),ord=Array.isArray(S.order)?S.order:[],nome=S.names&&S.names.spese||'Spese',a=document.createElement('a');
  a.className='app';a.dataset.id='spese';a.dataset.orig='Spese';a.href='./apps/spese/';a.innerHTML=ICO+'<span class="lbl"></span>';a.querySelector('.lbl').textContent=nome;a.hidden=(S.hidden||[]).indexOf('spese')>=0;
  var d=document.createElement('span');d.className='del';d.setAttribute('role','button');d.setAttribute('aria-label','Togli '+nome);d.textContent='−';a.appendChild(d);
  var i=ord.indexOf('spese'),prima=null;if(i<0)prima=g.querySelector('[data-id=partita-iva]');else for(i--;i>=0&&!prima;i--)prima=g.querySelector('[data-id="'+String(ord[i]).replace(/["\\]/g,'')+'"]');
  if(prima)prima.after(a);else if(ord.indexOf('spese')===0)g.prepend(a);else g.insertBefore(a,pl);return true;}
function barra(){var w=document.querySelector('#wks .wkg');if(!w)return false;if(w.querySelector('[data-wkid=spese]'))return true;
  var a=document.createElement('a');a.className='wkt';a.dataset.wkid='spese';a.href='../spese/';a.innerHTML=ICO.replace('class="ic"','class="wki"')+'<span></span>';var n=stato().names;a.querySelector('span').textContent=n&&n.spese||'Spese';w.appendChild(a);return true;}
var n=0,t=setInterval(function(){if((inApp?barra():home())||++n>1200)clearInterval(t);},250);
})();
/* Work App — archivio comune su Supabase, cifrato.
   Modalità "web": app indipendente (accesso con email e password, chiamate dirette).
   Modalità "claude": app dentro Claude (passa dal connettore Supabase).
   I dati partono già cifrati con la tua chiave; la chiave è nell'archivio solo chiusa con la tua password. */
(function(){
'use strict';
if(window.WKSYNC){if(window.WKSYNC.rinfresca)window.WKSYNC.rinfresca();return;}
var SB='https://fpoyzadfiklmtimgqoyh.supabase.co',KEY='sb_publishable_XLKWqKIs-VKvZxmyrRI3ag_cJDicGLE',PID='fpoyzadfiklmtimgqoyh';
var MODE=window.WK_MODE||'web',PFX=window.WK_PREFIX||[];
var SKIP=/^(wk-sb-|wk-sync-)|-t$|^workapp-cal-vista$|^lz(Rate|Voice)$|^wk-tema$|^wk-cerca$/;
var PLAIN=/^(wk-push-|wk-chiave)/;   /* restano in chiaro: iscrizioni alle notifiche, agenda dei promemoria, chiave chiusa */
var ENC='enc1:',DEL='\u0000eliminato',KW='wk-chiave-w',KL='wk-chiave';
var LS;try{LS=window.localStorage;LS.getItem('x');}catch(e){return;}
var P=Storage.prototype,oSet=P.setItem,oRem=P.removeItem,oGet=P.getItem;
function rd(k,d){try{var v=JSON.parse(oGet.call(LS,k)||'null');return v==null?d:v;}catch(e){return d;}}
function wr(k,v){try{oSet.call(LS,k,JSON.stringify(v));}catch(e){}}
var meta=rd('wk-sync-meta',{}),dirty=rd('wk-sync-dirty',{}),since=rd('wk-sync-since','1970-01-01T00:00:00Z');
function save(){wr('wk-sync-meta',meta);wr('wk-sync-dirty',dirty);}
function mine(k){if(k===KL||k===KW)return true;if(!PFX.length)return true;for(var i=0;i<PFX.length;i++)if(k.indexOf(PFX[i])===0)return true;return false;}
function ok(k){return typeof k==='string'&&k!==KL&&k!==KW&&!SKIP.test(k)&&(MODE==='web'||mine(k));}
var tm=null;function sched(){clearTimeout(tm);tm=setTimeout(push,1500);}
function mark(k,t){meta[k]=t;dirty[k]=t;save();stato(st==='off'?'off':'wait');sched();}
/* cestino: quello che elimini resta 30 giorni (chiavi 'wk-cestino:<dati>') */
var CEST=/^(crm-immo-v1$|workapp-cal$|workapp-note$|radar-v2$|piva-|aziende-|valutazioni-|compila-incarico-v1$)/;
function cLab(o){if(!o||typeof o!=='object')return'Elemento';var v=o.v&&typeof o.v==='object'?o.v:{};var c=[[o.name,o.surname].filter(Boolean).join(' '),o.t,o.ind,o.desc,v.L_nome,o.titolo,o.title,o.nome,o.rs,o.ragione,o.addr];for(var i=0;i<c.length;i++)if(c[i]&&String(c[i]).trim())return String(c[i]).trim().slice(0,90);return'Elemento';}
function cIds(a){var m={};if(Array.isArray(a))a.forEach(function(x){if(x&&typeof x==='object'&&x.id!=null)m[String(x.id)]=x;});return m;}
function cMap(o){if(!o||typeof o!=='object'||Array.isArray(o))return null;var ks=Object.keys(o);if(!ks.length)return null;for(var i=0;i<ks.length;i++){var x=o[ks[i]];if(!x||typeof x!=='object'||Array.isArray(x)||x.id==null)return null;}return o;}
function cestino(k,ov,nv){if(!CEST.test(k)||!ov||!nv)return;var c0=ov.charAt(0);if(c0!=='['&&c0!=='{')return;var A,B;try{A=JSON.parse(ov);B=JSON.parse(nv);}catch(e){return;}
  var tolti=[];function diff(a,b,p){if(Array.isArray(a)){var ma=cIds(a),mb=cIds(b||[]);Object.keys(ma).forEach(function(id){if(!(id in mb))tolti.push({p:p,m:0,item:ma[id]});});return;}
    var x=cMap(a);if(x){var y=b&&typeof b==='object'?b:{};Object.keys(x).forEach(function(id){if(!(id in y))tolti.push({p:p,m:1,item:x[id]});});}}
  if(Array.isArray(A))diff(A,B,'');else if(A&&typeof A==='object'){Object.keys(A).forEach(function(q){if(B&&typeof B==='object'&&!Array.isArray(B))diff(A[q],B[q],q);});}
  if(!tolti.length||tolti.length>50)return;var ck='wk-cestino:'+k,L=rd(ck,[]),now=Date.now();if(!Array.isArray(L))L=[];
  tolti.forEach(function(r){var sz=0;try{sz=JSON.stringify(r.item).length;}catch(e){return;}if(sz>300000)return;L.unshift({id:now.toString(36)+Math.random().toString(36).slice(2,6),k:k,p:r.p,m:r.m,l:cLab(r.item),t:now,item:r.item});});
  L=L.filter(function(r){return now-r.t<30*864e5;}).slice(0,100);try{P.setItem.call(LS,ck,JSON.stringify(L));}catch(e){}}
P.setItem=function(k,v){var me=this===LS,old=me?oGet.call(LS,k):null;if(me&&old&&PRESET[k]){try{v=PRESET[k](old,String(v));}catch(e){}}oSet.call(this,k,v);if(me&&ok(k)&&old!==String(v)){mark(k,Date.now());if(old&&typeof k==='string'&&k.indexOf('wk-')!==0){try{cestino(k,old,String(v));}catch(e){}}}};
P.removeItem=function(k){var me=this===LS,had=me&&oGet.call(LS,k)!=null;oRem.call(this,k);if(me&&had&&ok(k))mark(k,Date.now());};

/* ---------- cifratura ---------- */
var enc=new TextEncoder(),dec=new TextDecoder();
function u8b(s){var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a;}
function b64(u){var s='';for(var i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s);}
var FK=null,FKraw=null;
function haKey(){return !!oGet.call(LS,KL);}
function chiave(){var k=oGet.call(LS,KL);if(!k)return Promise.reject(new Error('chiave'));if(!FK||FKraw!==k){FKraw=k;FK=crypto.subtle.importKey('raw',u8b(k),'AES-GCM',false,['encrypt','decrypt']);}return FK;}
function cifraTesto(t){return chiave().then(function(k){var iv=crypto.getRandomValues(new Uint8Array(12));return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,enc.encode(t)).then(function(c){var a=new Uint8Array(12+c.byteLength);a.set(iv);a.set(new Uint8Array(c),12);return ENC+b64(a);});});}
function apriTesto(v){return chiave().then(function(k){var d=u8b(v.slice(ENC.length));return crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},k,d.slice(12));}).then(function(b){return dec.decode(b);});}
function kek(pw,salt,n){return crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveKey']).then(function(b){return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:n,hash:'SHA-256'},b,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);});}
function chiudiChiave(pw){var raw=oGet.call(LS,KL),salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),n=310000;
  return kek(pw,salt,n).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,enc.encode(raw));}).then(function(c){return JSON.stringify({s:b64(salt),i:b64(iv),c:b64(new Uint8Array(c)),n:n});});}
function apriChiave(pw){var w=JSON.parse(oGet.call(LS,KW));return kek(pw,u8b(w.s),w.n).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:u8b(w.i)},k,u8b(w.c));})
  .then(function(b){oSet.call(LS,KL,dec.decode(b));nuovaChiave();});}
var attesaChiave=[],rifai=false,occupato=false;
function nuovaChiave(){since='1970-01-01T00:00:00Z';wr('wk-sync-since',since);rifai=true;risolvi();setTimeout(tick,50);}
function risolvi(){if(occupato||!haKey())return;var a=attesaChiave;attesaChiave=[];a.forEach(function(f){f();});try{window.dispatchEvent(new Event('wk-chiave'));}catch(e){}}

/* ---------- trasporto ---------- */
var sess=rd('wk-sb-session',null);
function setSess(s){sess=s;if(s)wr('wk-sb-session',s);else oRem.call(LS,'wk-sb-session');}
function auth(path,body){return fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw Object.assign(new Error(j.msg||j.error_description||j.message||('Errore '+r.status)),{status:r.status,code:j.error_code||j.code});return j;});});}
function keep(j){if(j&&j.access_token){setSess({at:j.access_token,rt:j.refresh_token,exp:j.expires_at||(Math.floor(Date.now()/1000)+(j.expires_in||3600)),email:(j.user&&j.user.email)||(sess&&sess.email)||''});return true;}return false;}
var refreshing=null;
function token(){if(!sess)return Promise.reject(new Error('login'));if(sess.exp*1000>Date.now()+60000)return Promise.resolve(sess.at);
if(!refreshing)refreshing=auth('token?grant_type=refresh_token',{refresh_token:sess.rt}).then(function(j){keep(j);refreshing=null;return sess.at;},function(e){refreshing=null;if(e.status===400||e.status===401){setSess(null);showLogin('La sessione è scaduta: entra di nuovo.');}throw e;});return refreshing;}
function rest(path,opt){return token().then(function(at){opt=opt||{};opt.headers=Object.assign({apikey:KEY,Authorization:'Bearer '+at,'Content-Type':'application/json'},opt.headers||{});return fetch(SB+'/rest/v1/'+path,opt);}).then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(t||('Errore '+r.status));});return r.text().then(function(t){return t?JSON.parse(t):null;});});}
var mcpP=null;
function getMcp(){if(!mcpP)mcpP=(window.claude&&window.claude.use?window.claude.use('mcp'):Promise.resolve(null)).then(function(m){return m;},function(){return null;});return mcpP;}
function rows(payload){var s=payload;if(s&&typeof s==='object'&&!Array.isArray(s))s=s.result!=null?s.result:(s.text||JSON.stringify(s));if(Array.isArray(s))return s;s=String(s);
var m=/<untrusted-data-[^>]+>\s*([\s\S]*?)\s*<\/untrusted-data/.exec(s);var j=JSON.parse(m?m[1]:s);return Array.isArray(j)?j:[];}
function tag(s){var t;do{t='wk'+Math.random().toString(36).slice(2,8);}while(s.indexOf('$'+t+'$')>=0);return '$'+t+'$';}
function sql(q){return getMcp().then(function(m){if(!m)throw new Error('mcp');return m.callTool('Supabase','execute_sql',{project_id:PID,query:q},{cache:false});}).then(function(r){return rows(r&&r.payload!==undefined?r.payload:r);});}
function lit(s){var t=tag(s);return t+s+t;}
function putMany(items){return MODE==='web'?rest('rpc/kv_put_many',{method:'POST',body:JSON.stringify({p:items})}):sql('select public.kv_put_many('+lit(JSON.stringify(items))+'::jsonb) as n');}

/* ---------- invio (sempre cifrato, tranne le chiavi PLAIN) ---------- */
var pushing=false;
function push(){if(pushing){sched();return;}var ks=Object.keys(dirty);if(!ks.length){if(st==='wait')stato('ok');return;}if(MODE==='web'&&!sess)return;
pushing=true;
Promise.all(ks.map(function(k){var v=oGet.call(LS,k);v=v==null?DEL:v;var t=dirty[k];
  if(PLAIN.test(k))return {k:k,v:v,t:t};if(!haKey())return null;return cifraTesto(v).then(function(c){return {k:k,v:c,t:t};});}))
.then(function(items){items=items.filter(Boolean);if(!items.length)return [];return putMany(items).then(function(){return items;});})
.then(function(items){items.forEach(function(it){if(dirty[it.k]===it.t)delete dirty[it.k];});save();stato(Object.keys(dirty).length?'wait':'ok');},function(e){stato('off',e);})
.then(function(){pushing=false;});}

/* ---------- ricezione ---------- */
var pulling=false;
function apply(list){var ch=[],p=Promise.resolve(),daCifrare=[],rimanda=false;
list.forEach(function(r){p=p.then(function(){var k=r.key,t=+r.t;if(!k||SKIP.test(k))return;
  if(r.u&&r.u>since)since=r.u;
  if(k===KL){if(!haKey()){oSet.call(LS,KL,r.v);nuovaChiave();}return;}
  if(k===KW){if(oGet.call(LS,KW)!==r.v)oSet.call(LS,KW,r.v);return;}
  var MG=MERGE[k];
  if(MG){if((seen[k]||0)>=t)return;}else{if(dirty[k]&&dirty[k]>=t)return;if((meta[k]||0)>=t)return;}
  var cifrato=typeof r.v==='string'&&r.v.indexOf(ENC)===0;
  if(cifrato&&!haKey())return;   /* si rilegge quando arriva la chiave */
  return (cifrato?apriTesto(r.v):Promise.resolve(r.v)).then(function(v){
    var cur=oGet.call(LS,k);
    if(MG&&v!==DEL&&cur!=null){var m=null;try{m=MG(cur,v);}catch(e){}
      if(m!=null){seen[k]=t;
        if(m!==cur){try{oSet.call(LS,k,m);}catch(e){}var ev={k:k,gestito:false};try{window.dispatchEvent(new CustomEvent('wk-remoto',{detail:ev}));}catch(e){}if(!ev.gestito)ch.push(k);}
        if(m!==v){var nt=Math.max(t,dirty[k]||0,meta[k]||0)+1;meta[k]=nt;dirty[k]=nt;rimanda=true;}else{meta[k]=Math.max(meta[k]||0,t);delete dirty[k];}
        return;}}
    if(MG)seen[k]=t;
    if(v===DEL){if(cur!=null){oRem.call(LS,k);ch.push(k);}}else if(cur!==v){try{oSet.call(LS,k,v);if(oGet.call(LS,k+'-t')!=null)oSet.call(LS,k+'-t',String(t));ch.push(k);}catch(e){}}
    meta[k]=t;delete dirty[k];
    if(!cifrato&&!PLAIN.test(k)&&haKey()&&ok(k))daCifrare.push([k,t]);   /* dato vecchio in chiaro: lo rimando cifrato */
  },function(){});});});
return p.then(function(){daCifrare.forEach(function(x){var t=Math.max(x[1],meta[x[0]]||0)+1;meta[x[0]]=t;dirty[x[0]]=t;});save();wr('wk-sync-since',since);wr('wk-sync-seen',seen);if(daCifrare.length||rimanda)sched();return ch;});}
function back(s){var d=new Date(new Date(s).getTime()-10000);return isNaN(d)?'1970-01-01T00:00:00Z':d.toISOString();}
function pull(){if(pulling)return Promise.resolve([]);if(MODE==='web'&&!sess)return Promise.resolve([]);pulling=true;var s=back(since),p;
if(MODE==='web')p=rest('kv?select=key,v,t,u:updated_at&updated_at=gt.'+encodeURIComponent(s)+'&order=updated_at.asc&limit=2000');
else{var w=PFX.length?' and (key in ('+lit(KL)+','+lit(KW)+') or '+PFX.map(function(x){return 'key like '+lit(x.replace(/[%_\\]/g,'\\$&')+'%');}).join(' or ')+')':'';
p=sql("select key,v,t,to_char(updated_at at time zone 'utc','YYYY-MM-DD\"T\"HH24:MI:SS.US\"Z\"') as u from public.kv where updated_at > "+lit(s)+"::timestamptz"+w+" order by updated_at limit 2000");}
return p.then(function(list){return apply(list||[]);}).then(function(ch){pulling=false;stato(Object.keys(dirty).length?'wait':'ok');var mc=ch.filter(mine);if(mc.length)ricarica();controllaChiave();if(rifai){rifai=false;setTimeout(tick,100);}return ch;},function(e){pulling=false;stato('off',e);return [];});}
var reloadT=null,booted=false,t0=Date.now(),tocco=0,inAttesa=false;
['scroll','touchstart','touchmove','wheel','keydown','pointerdown'].forEach(function(ev){window.addEventListener(ev,function(){tocco=Date.now();},{passive:true,capture:true});});
function typing(){var a=document.activeElement;return a&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable);}
function avviso(){if(!document.body)return;isola('Dati aggiornati',{tipo:'inf',sub:'Da un altro dispositivo · tocca per vederli',fisso:true,tocca:function(){inAttesa=false;vaiRicarica();}});return;if(document.getElementById('wk-new')||!document.body)return;css();var b=document.createElement('button');b.id='wk-new';b.type='button';b.textContent='Dati aggiornati da un altro dispositivo · Tocca per vederli';b.onclick=function(){b.remove();inAttesa=false;vaiRicarica();};document.body.appendChild(b);}
function vaiRicarica(){try{sessionStorage.setItem('wk-sync-reload',String(Date.now()));}catch(e){}location.reload();}
function ricarica(){clearTimeout(reloadT);if(occupato||document.getElementById('wkl')){reloadT=setTimeout(ricarica,4000);return;}
if(Date.now()-t0>6000&&!document.hidden){inAttesa=true;avviso();return;}   /* pagina già in uso: niente salti, solo l'avviso */
if(typing()){reloadT=setTimeout(ricarica,4000);return;}
try{var last=+sessionStorage.getItem('wk-sync-reload')||0;if(Date.now()-last<4000){reloadT=setTimeout(ricarica,4000);return;}sessionStorage.setItem('wk-sync-reload',String(Date.now()));}catch(e){}
location.reload();}

/* ---------- la chiave: aperta solo con la tua password ---------- */
var chiesta=false;
function controllaChiave(){
  if(!haKey()&&oGet.call(LS,KW)&&!chiesta){chiesta=true;if(MODE==='web')showLogin('I tuoi dati sono protetti: rientra con la password per aprirli su questo dispositivo.');else showPw();}
  else if(MODE==='web'&&sess&&haKey()&&!oGet.call(LS,KW)&&since!=='1970-01-01T00:00:00Z'&&!chiesta){chiesta=true;showLogin('Nuova protezione dei dati: rientra una volta con la password per attivarla.');}}
function dopoPassword(pw){
  if(oGet.call(LS,KW)&&!haKey())return apriChiave(pw);
  if(haKey()&&!oGet.call(LS,KW))return chiudiChiave(pw).then(function(w){oSet.call(LS,KW,w);return putMany([{k:KW,v:w,t:Date.now()}]);})
    .then(function(){return MODE==='web'?rest('kv?key=eq.'+KL,{method:'DELETE'}).catch(function(){}):null;});
  return Promise.resolve();}

/* ---------- prima volta nelle app su Claude: carica i dati che ci sono già ---------- */
function seed(){if(MODE!=='claude'||rd('wk-sync-seeded',false))return;for(var i=0;i<LS.length;i++){var k=LS.key(i);if(!ok(k)||meta[k])continue;var t=+oGet.call(LS,k+'-t')||1;meta[k]=t;dirty[k]=t;}save();wr('wk-sync-seeded',true);}

/* ---------- stato (pallino) e accesso ---------- */
var st='';

/* isola: pillola nera in alto in stile Dynamic Island */
var isT=null,isUlt=0;
function isola(txt,o){o=o||{};try{if(!document.body)return;var e=document.getElementById('wk-isola');
  if(!e){var c=document.createElement('style');c.textContent='#wk-isola{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:2147483000;transform:translate(-50%,-12px) scale(.6);opacity:0;pointer-events:none;background:#000;color:#fff;border:0;border-radius:999px;min-height:36px;padding:0 16px 0 10px;display:flex;align-items:center;gap:9px;max-width:min(92vw,420px);font:600 14px/1.2 Figtree,system-ui,-apple-system,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.28);transition:transform .38s cubic-bezier(.2,1.4,.4,1),opacity .2s}'+
    '#wk-isola.on{transform:translate(-50%,0) scale(1);opacity:1;pointer-events:auto}#wk-isola.big{min-height:52px;padding:0 18px 0 12px;border-radius:26px}'+
    '#wk-isola i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;flex:none;font-style:normal;font-size:13px;font-weight:800}'+
    '#wk-isola i.ok{background:#2fbf71;color:#04210f}#wk-isola i.inf{background:#e9a15b;color:#2b1a08}#wk-isola i.off{background:#5c6a64;color:#fff}'+
    '#wk-isola span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#wk-isola small{display:block;font-weight:500;font-size:12.5px;color:#b9c4bf}'+
    '@media(prefers-reduced-motion:reduce){#wk-isola{transition:opacity .2s}}';document.head.appendChild(c);
    e=document.createElement('button');e.type='button';e.id='wk-isola';e.setAttribute('aria-live','polite');document.body.appendChild(e);}
  var ic=o.tipo==='off'?'!':o.tipo==='inf'?'i':'✓';e.textContent='';var i=document.createElement('i');i.className=o.tipo||'ok';i.textContent=ic;i.setAttribute('aria-hidden','true');
  var sp=document.createElement('span');sp.textContent=txt;if(o.sub){var sm=document.createElement('small');sm.textContent=o.sub;sp.appendChild(sm);}e.append(i,sp);
  e.classList.toggle('big',!!o.sub);e.onclick=function(){e.classList.remove('on');if(o.tocca)o.tocca();};
  e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(isT);if(!o.fisso)isT=setTimeout(function(){e.classList.remove('on');},o.ms||2200);}catch(x){}}
window.WKISOLA=isola;
function stato(s){if(s===st&&s!=='')return;var prima=st;st=s;try{if(s==='ok'&&prima==='wait'&&Date.now()-isUlt>20000&&Date.now()-t0>4000){isUlt=Date.now();isola('Salvato');}else if(s==='off'&&prima&&prima!=='off'&&prima!==''){isola('Offline',{tipo:'off',sub:'Salvo sul telefono, invio appena torna la rete',ms:3500});}else if(s==='ok'&&prima==='off'){isola('Di nuovo online',{ms:1800});}}catch(x){}try{var b=document.getElementById('wkb');if(b)b.setAttribute('data-s',s);var d=document.getElementById('wk-dot');if(d)d.setAttribute('data-s',s);if(d)d.title=d.ariaLabel=s==='ok'?'Dati salvati nell’archivio':s==='wait'?'Salvataggio in corso…':'Non collegato: i dati restano qui e partono appena torni online';}catch(e){}}
function css(){if(document.getElementById('wkl-css'))return;var c=document.createElement('style');c.id='wkl-css';c.textContent=
'#wkl{position:fixed;inset:0;z-index:2147483646;background:#f3f4f1;display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.45 Figtree,system-ui,-apple-system,sans-serif;color:#18201d}'+
'#wkl form{width:100%;max-width:380px;background:#fff;border-radius:22px;padding:26px 22px;box-shadow:0 10px 40px rgba(14,38,33,.15);display:grid;gap:14px}'+
'#wkl h1{margin:0;font-size:26px;font-weight:800;color:#16423a}#wkl p{margin:0;color:#5c6a64;font-size:14.5px}'+
'#wkl label{display:grid;gap:5px;font-size:13px;font-weight:700;color:#41506a}'+
'#wkl input{font:16px Figtree,system-ui,sans-serif;border:1.5px solid #e2e6df;border-radius:12px;min-height:48px;padding:0 14px;color:#18201d;background:#fff}'+
'#wkl input:focus{outline:0;border-color:#16423a;box-shadow:0 0 0 3px rgba(22,66,58,.15)}'+
'#wkl button{border:0;border-radius:12px;min-height:50px;font:800 15px Figtree,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.03em;cursor:pointer;background:#16423a;color:#fff}'+
'#wkl button.g{background:#dcebe5;color:#16423a}#wkl .msg{font-size:14px;font-weight:600;color:#c5221f;min-height:1em}#wkl .msg.ok{color:#0b8043}'+
'#wkb::after,#wk-dot{content:"";position:absolute;top:-3px;right:-3px;width:12px;height:12px;border-radius:50%;background:#34c759;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.35);pointer-events:none}'+
'#wk-dot{position:relative;display:inline-block;top:0;right:0;vertical-align:middle;margin-left:8px;width:10px;height:10px;pointer-events:auto}'+
'#wkb[data-s=wait]::after,#wk-dot[data-s=wait]{background:#ff9f0a}#wkb[data-s=off]::after,#wk-dot[data-s=off]{background:#ff453a}'+
'#wkb:not([data-s])::after{display:none}'+
'#wk-new{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:2147483000;border:0;border-radius:999px;background:#18201d;color:#fff;font:700 14px Figtree,system-ui,sans-serif;padding:10px 16px;box-shadow:0 6px 20px rgba(0,0,0,.3);cursor:pointer}';
(document.head||document.documentElement).appendChild(c);}
function pallino(){css();var ps=st;st='';if(!document.getElementById('wkb')){var s=document.querySelector('.status');if(s&&!document.getElementById('wk-dot')){var d=document.createElement('span');d.id='wk-dot';d.setAttribute('role','img');s.insertBefore(d,s.firstChild.nextSibling);}}stato(ps||'');}
function showLogin(msg){if(MODE!=='web')return;var go=function(){if(document.getElementById('wkl'))return;css();var d=document.createElement('div');d.id='wkl';
d.innerHTML='<form novalidate><h1>Work</h1><p>Accesso riservato.</p>'+
'<label>Email<input type="email" name="e" autocomplete="username" inputmode="email" required></label>'+
'<label>Password<input type="password" name="p" autocomplete="current-password" minlength="6" required></label>'+
'<div class="msg" role="status"></div><button type="submit">Entra</button></form>';
document.body.appendChild(d);var f=d.querySelector('form'),m=d.querySelector('.msg');if(msg){m.className='msg ok';m.textContent=msg;}
if(sess&&sess.email)f.e.value=sess.email;
function val(){var e=f.e.value.trim(),p=f.p.value;if(!/^\S+@\S+\.\S+$/.test(e)){m.className='msg';m.textContent='Scrivi la tua email.';return null;}if(p.length<6){m.className='msg';m.textContent='La password deve avere almeno 6 caratteri.';return null;}return {email:e,password:p};}
f.addEventListener('submit',function(ev){ev.preventDefault();var v=val();if(!v)return;m.className='msg';m.textContent='Accesso…';occupato=true;
auth('token?grant_type=password',v).then(function(j){keep(j);return pull();}).then(function(){return dopoPassword(v.password);})
.then(function(){occupato=false;d.remove();chiesta=false;booted=true;nuovaChiave();setTimeout(vaiRicarica,1200);},
function(e){occupato=false;risolvi();m.className='msg';m.textContent=e&&e.name==='OperationError'?'Password non valida per aprire i dati (l’hai cambiata?).':/confirm/i.test(e.message)?'Prima conferma l’email: apri il messaggio che ti ho mandato e tocca il link.':/Invalid login/i.test(e.message)?'Email o password sbagliate.':(navigator.onLine?e.message:'Sei offline: collegati a internet per entrare.');});});
setTimeout(function(){(f.e.value?f.p:f.e).focus();},50);};
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);}
function showPw(){var go=function(){if(document.getElementById('wkl'))return;css();var d=document.createElement('div');d.id='wkl';
d.innerHTML='<form novalidate><h1>Work</h1><p>I tuoi dati sono cifrati. Scrivi la password di Work (la stessa dell’app su telefono e computer) per aprirli qui. Te la chiedo una volta sola.</p>'+
'<label>Password<input type="password" name="p" autocomplete="current-password" required></label><div class="msg" role="status"></div><button type="submit">Apri i dati</button><button type="button" class="g" data-no>Più tardi</button></form>';
document.body.appendChild(d);var f=d.querySelector('form'),m=d.querySelector('.msg');
d.querySelector('[data-no]').onclick=function(){d.remove();};
f.addEventListener('submit',function(ev){ev.preventDefault();m.textContent='Apro…';apriChiave(f.p.value).then(function(){d.remove();booted=true;setTimeout(vaiRicarica,1500);},function(){m.textContent='Password sbagliata.';});});
setTimeout(function(){f.p.focus();},50);};
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);}

/* ---------- file privati (mappe, documenti): cifrati con la tua chiave, a pezzi nell'archivio ---------- */
var PARTE=600000,fcache={},fload={};
function attesa(ms){return new Promise(function(r){setTimeout(r,ms);});}
function pronto(){var n=0;return (MODE==='claude'?getMcp():Promise.resolve(true)).then(function(m){if(!m)return false;
  return (function giro(){if(haKey()&&(MODE==='claude'||sess))return true;if(n++>40)return false;return attesa(500).then(giro);})();});}
function fInsert(tab,row){if(MODE==='web')return rest(tab,{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(row)});
  var ks=Object.keys(row);return sql('insert into public.'+tab+'('+ks.join(',')+') values ('+ks.map(function(k){var v=row[k];return typeof v==='number'?String(v):v==null?'null':lit(String(v));}).join(',')+')');}
function fSelect(sqlTxt,restPath){return MODE==='web'?rest(restPath):sql(sqlTxt);}
function upload(f,opt){opt=opt||{};var id='wkf_'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),tipo=opt.type||f.type||'application/octet-stream',nome=opt.name||f.name||'file';
  return Promise.all([chiave(),f.arrayBuffer()]).then(function(r){var iv=crypto.getRandomValues(new Uint8Array(12));
    return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},r[0],r[1]).then(function(ct){var all=new Uint8Array(12+ct.byteLength);all.set(iv);all.set(new Uint8Array(ct),12);
      var t=b64(all),parti=[];for(var i=0;i<t.length;i+=PARTE)parti.push(t.slice(i,i+PARTE));
      return cifraTesto(nome).then(function(nc){return fInsert('file_info',{id:id,nome:nc,tipo:tipo,dim:f.size||0,parti:parti.length});}).then(function(){
        var p=Promise.resolve();parti.forEach(function(x,i){p=p.then(function(){return fInsert('file_parti',{id:id,n:i,dati:x});});});return p;})
      .then(function(){fcache[id]=new Blob([r[1]],{type:tipo});return {id:id};},function(e){remove(id);throw e;});});});}
function blob(id){if(fcache[id])return Promise.resolve(fcache[id]);if(fload[id])return fload[id];
  fload[id]=fSelect('select parti, tipo from public.file_info where id = '+lit(id),'file_info?select=parti,tipo&id=eq.'+encodeURIComponent(id)).then(function(r){
    if(!r||!r[0])throw new Error('file mancante');var info=r[0],out=[],p=Promise.resolve();
    for(var i=0;i<info.parti;i++)(function(i){p=p.then(function(){return fSelect('select dati from public.file_parti where id = '+lit(id)+' and n = '+i,'file_parti?select=dati&id=eq.'+encodeURIComponent(id)+'&n=eq.'+i).then(function(x){out[i]=x[0].dati;});});})(i);
    return p.then(function(){return chiave();}).then(function(k){var d=u8b(out.join(''));return crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},k,d.slice(12));})
      .then(function(buf){var b=new Blob([buf],{type:info.tipo||'application/octet-stream'});fcache[id]=b;return b;});})
  .catch(function(e){delete fload[id];throw e;});return fload[id];}
var furl={};
function subito(id,cb){if(furl[id])return furl[id];blob(id).then(function(b){furl[id]=URL.createObjectURL(b);if(cb)cb();}).catch(function(){});return null;}
function remove(id){return (MODE==='web'?rest('file_info?id=eq.'+encodeURIComponent(id),{method:'DELETE'}):sql('delete from public.file_info where id = '+lit(id)+' returning id')).catch(function(){});}
window.WKFILE={upload:upload,blob:blob,subito:subito,delete:remove,pronto:pronto};

/* ---------- dispositivi connessi all'account ---------- */
var QDEV="select s.id, s.user_agent as ua, s.created_at as creato, greatest(s.created_at, s.updated_at, s.refreshed_at at time zone 'utc') as ultimo, false as attuale from auth.sessions s join auth.users u on u.id = s.user_id where lower(u.email) in (select lower(email) from public.ammessi) order by 4 desc";
function dispositivi(){return MODE==='web'?rest('rpc/wk_dispositivi',{method:'POST',body:'{}'}):sql(QDEV);}
function disconnetti(sid,altri){if(MODE==='web')return rest('rpc/wk_disconnetti',{method:'POST',body:JSON.stringify({sid:sid||null,altri:!!altri})});
  return sql('delete from auth.sessions s using auth.users u where u.id = s.user_id and lower(u.email) in (select lower(email) from public.ammessi)'+(altri?'':' and s.id = '+lit(String(sid))+'::uuid')+' returning s.id');}
/* riquadro "Dispositivi connessi" nelle Impostazioni (lo aggiunge se la pagina non ce l'ha già) */
function dvD(s){return new Date(String(s).replace(' ','T').replace(/(\.\d{3})\d+/,'$1').replace(/\+00$/,'Z'));}
function dvUa(u){u=String(u||'');var tel=/iPhone|Android.*Mobile/.test(u);var d=/iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Android/.test(u)?(tel?'Telefono Android':'Tablet Android'):/Macintosh|Mac OS X/.test(u)?'Mac':/Windows/.test(u)?'PC Windows':/Linux|CrOS/.test(u)?'Computer':'Dispositivo';
  var b=/Claude\//.test(u)?'app Work sul computer':/EdgA?\//.test(u)?'Edge':/CriOS|Chrome\//.test(u)?'Chrome':/FxiOS|Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':/Mobile\//.test(u)?'app Work sulla Home':'';return {d:d,b:b,tel:tel||/iPad|Android/.test(u)};}
function dvQuando(s){var t=dvD(s),m=(Date.now()-t)/6e4;if(isNaN(t))return'';if(m<60)return 'attivo nell’ultima ora';var o=t.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}),g=new Date(),ieri=new Date(g.getFullYear(),g.getMonth(),g.getDate()-1);
  if(t.toDateString()===g.toDateString())return 'ultimo uso oggi alle '+o;if(t.toDateString()===ieri.toDateString())return 'ultimo uso ieri alle '+o;return 'ultimo uso il '+t.toLocaleDateString('it-IT',{day:'numeric',month:'short'})+' alle '+o;}
function dvIco(tel){return tel?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18h2"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';}
function dvConf(b,txt,go){if(b.dataset.ok!=='1'){var t0=b.textContent;b.dataset.ok='1';b.textContent=txt;setTimeout(function(){if(b.isConnected){b.dataset.ok='';b.textContent=t0;}},4000);return;}b.disabled=true;go();}
function dvMsg(t){if(window.WKISOLA)window.WKISOLA(t);}
var dvBusy=false;
function drawDev(){var box=document.getElementById('p-dev'),bb=document.getElementById('p-devb');if(!box||dvBusy)return;dvBusy=true;box.innerHTML='<p class="hint">Controllo i dispositivi…</p>';bb.textContent='';
  dispositivi().then(function(L){dvBusy=false;L=L||[];box.textContent='';var web=MODE==='web';
    if(!web){var p0=document.createElement('p');p0.className='hint';p0.textContent='Qui sei dentro Claude: questa app è collegata con il tuo account Claude e non compare nell’elenco. Sotto vedi l’app Work su telefono e computer.';box.appendChild(p0);}
    if(!L.length){var p1=document.createElement('p');p1.className='hint';p1.textContent='Nessun dispositivo connesso all’app Work.';box.appendChild(p1);}
    L.forEach(function(x){var u=dvUa(x.ua),row=document.createElement('div');row.className='crow';var ic=document.createElement('span');ic.className='dvic';ic.innerHTML=dvIco(u.tel);
      var tx=document.createElement('div');tx.className='ctx';var b=document.createElement('b');b.textContent=u.d+(u.b?' · '+u.b:'');if(x.attuale){var q=document.createElement('span');q.className='dvq';q.textContent='Questo';b.appendChild(q);}
      var old=(Date.now()-dvD(x.ultimo))/864e5,sm=document.createElement('small');sm.textContent=dvQuando(x.ultimo)+(old>7?' · inattivo':'')+' · collegato dal '+dvD(x.creato).toLocaleDateString('it-IT',{day:'numeric',month:'short'});if(old>7)sm.className='dvold';tx.appendChild(b);tx.appendChild(sm);row.appendChild(ic);row.appendChild(tx);
      if(!x.attuale){var d=document.createElement('button');d.type='button';d.className='sbtn crip';d.textContent='Disconnetti';d.setAttribute('aria-label','Disconnetti '+u.d);
        d.onclick=function(){dvConf(d,'Tocca per confermare',function(){disconnetti(x.id).then(function(){dvMsg(u.d+' disconnesso');drawDev();},function(){dvMsg('Disconnessione non riuscita');drawDev();});});};row.appendChild(d);}
      box.appendChild(row);});
    var altri=L.filter(function(x){return !x.attuale;}).length;
    if(altri>1||(!web&&altri)){var a=document.createElement('button');a.type='button';a.className='sbtn';a.textContent=web?'Disconnetti tutti gli altri':'Disconnetti tutti';
      a.onclick=function(){dvConf(a,'Tocca di nuovo per confermare',function(){disconnetti(null,true).then(function(n){dvMsg((+n||0)+(+n===1?' dispositivo disconnesso':' dispositivi disconnessi'));drawDev();},function(){dvMsg('Disconnessione non riuscita');drawDev();});});};bb.appendChild(a);}
    var r=document.createElement('button');r.type='button';r.className='sbtn';r.textContent='Aggiorna';r.onclick=drawDev;bb.appendChild(r);
  },function(){dvBusy=false;box.innerHTML='<p class="hint">Non riesco a leggere i dispositivi adesso'+(navigator.onLine?'':': sei offline')+'.</p>';var r=document.createElement('button');r.type='button';r.className='sbtn';r.textContent='Riprova';r.onclick=drawDev;bb.appendChild(r);});}
function devUI(){var set=document.getElementById('set');if(!set||set.dataset.wkdev)return;set.dataset.wkdev='1';
  if(document.getElementById('p-dev-c'))return;   /* la pagina ha già il suo riquadro */
  var st=document.createElement('style');st.textContent='.dvq{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;background:#dcebe5;color:#16423a;font-size:12px;font-weight:800;vertical-align:middle}.dvic{flex:none;width:40px;height:40px;border-radius:12px;background:#eef2ef;color:#16423a;display:grid;place-items:center}.crow .ctx small.dvold{color:#a33a12}'
    +'.crow{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #e2e6df}.crow .ctx{flex:1;min-width:0;display:flex;flex-direction:column}.crow .ctx b{font-weight:700}.crow .ctx small{color:#5c6a64;font-size:12.5px;line-height:1.3}.crow .crip{flex:none;min-height:40px}';document.head.appendChild(st);
  var c=document.createElement('div');c.className='card';c.id='p-dev-c';c.innerHTML='<h3>Dispositivi connessi</h3><p class="hint">Dove è aperto il tuo account Work. Se ne vedi uno che non riconosci, disconnettilo: dovrà rientrare con email e password (esce entro un’ora al massimo).</p><div id="p-dev"></div><div class="srow" id="p-devb"></div>';
  var pb=set.querySelector('.pb'),cards=pb?pb.querySelectorAll('.card'):[],last=cards.length?cards[cards.length-1]:null;if(!pb)return;if(last)pb.insertBefore(c,last);else pb.appendChild(c);
  document.querySelectorAll('[data-open="set"]').forEach(function(b){b.addEventListener('click',function(){setTimeout(drawDev,30);});});
  if(set.classList.contains('on'))drawDev();}
setInterval(devUI,1000);

/* Obiettivi semplici + widget (solo nell'app indipendente; dentro Claude sono già nella pagina) */
if(MODE==='web'){
/* ===== Obiettivi semplici, collegati al Calendario (ferie, feste e weekend non contano) + widget ===== */
(function(){
var OK='workapp-obiettivi';
var LAB={cont:'Contatti',not:'Notizie',nuovi:'Nuovi contatti',req:'Richieste',val:'Valutazioni',inc:'Incarichi',vis:'Visite',prop:'Immobili proposti'};
var KS=['cont','not','val','inc','vis','nuovi','req','prop'];
var DEF={cont:240,not:40,val:5,inc:2,vis:0,nuovi:0,req:0,prop:0};
var MESI=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function salva(k,v){try{localStorage.setItem(k,v);localStorage.setItem(k+'-t',String(Date.now()))}catch(e){}}
function ds(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function pd(s){var p=s.split('-').map(Number);return new Date(p[0],p[1]-1,p[2])}
function oggi(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
/* impostazioni: obiettivi del mese e widget */
function conf(){var c=J(OK,null);if(!c||!c.g){var old=(J('crm-immo-goals-v2',{})||{}).m||{},g={};KS.forEach(function(k){g[k]=DEF[k]?(+old[k]>0?+old[k]:DEF[k]):0});c={g:g,w:true}}c.g=c.g||{};if(c.w==null)c.w=true;return c}
/* giorni che non contano: weekend, feste nazionali, ferie nel Calendario */
function pasqua(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),gi=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,gi)}
var FESTE={'01-01':'Capodanno','01-06':'Epifania','04-25':'Festa della Liberazione','05-01':'Festa dei lavoratori','06-02':'Festa della Repubblica','08-15':'Ferragosto','11-01':'Ognissanti','12-08':'Immacolata','12-25':'Natale','12-26':'Santo Stefano'};
function ferie(){var c=J('workapp-cal',{})||{};return (c.ev||[]).filter(function(e){return e&&e.d&&(e.c==='fer'||/\bferie\b|vacanz/i.test(e.t||''))})}
function libero(D,F){var w=D.getDay();if(w===0)return 'domenica';if(w===6)return 'sabato';var k=ds(D),md=k.slice(5);if(FESTE[md])return FESTE[md];
  var p=pasqua(D.getFullYear());p.setDate(p.getDate()+1);if(ds(p)===k)return 'Pasquetta';
  for(var i=0;i<F.length;i++){var e=F[i],fine=e.ad&&e.e&&e.e>e.d?e.e:e.d;if(k>=e.d&&k<=fine)return 'ferie'}return ''}
/* conteggi presi dal CMR, come prima */
function eventi(){var data=J('crm-immo-v1',[])||[],clog=J('crm-immo-log-v1',[])||[],vis=J('crm-immo-vis-v1',[])||[],news=J('crm-immo-news-v1',[])||[],reqs=J('crm-immo-req-v1',[])||[];
  if(!Array.isArray(data))data=data.contacts||data.list||[];var T=ds(oggi()),ev={cont:[],not:[],nuovi:[],req:[],val:[],inc:[],vis:[],prop:[]},seen={};
  clog.forEach(function(x){var k=x.id+'|'+x.d;if(!seen[k]){seen[k]=1;ev.cont.push(x.d)}});
  data.forEach(function(c){if(c.last){var k=c.id+'|'+c.last;if(!seen[k]){seen[k]=1;ev.cont.push(c.last)}}var n=Number(c.id);if(n>1e12)ev.nuovi.push(ds(new Date(n)));
    if(c.vdata&&c.vdata<=T)ev.val.push(c.vdata);if(c.iini&&c.iini<=T)ev.inc.push(c.iini);if(c.ndate&&c.ndate<=T)ev.not.push(c.ndate)});
  vis.forEach(function(v){if(v.date&&v.date<=T&&(v.kind||'Visita immobile')==='Visita immobile')ev.vis.push(v.date)});
  news.forEach(function(n){if(n.date)ev.not.push(n.date)});
  reqs.forEach(function(r){if(r.date&&r.date<=T)ev.req.push(r.date);(r.prop||[]).forEach(function(x){if(x.date)ev.prop.push(x.date)})});return ev}
function conta(a,da,a2){var n=0;a.forEach(function(d){if(d>=da&&d<=a2)n++});return n}
/* periodi: settimana, mese, trimestre, semestre, anno */
var PER='m',PN={d:'Giorno',w:'Settimana',m:'Mese',q:'Trimestre',s:'Semestre',a:'Anno'},PX={d:0,w:0,m:1,q:3,s:6,a:12};
function range(p,T){var y=T.getFullYear(),m=T.getMonth();if(p==='d')return [new Date(T),new Date(T)];if(p==='w'){var a=new Date(y,m,T.getDate()-((T.getDay()+6)%7));return [a,new Date(a.getFullYear(),a.getMonth(),a.getDate()+6)]}
  var n=PX[p]||1,s0=Math.floor(m/n)*n;return [new Date(y,s0,1),new Date(y,s0+n,0)]}
function giorni(a,b,Ts,F){var lav=0,fatti=0,fer=0;for(var d=new Date(a);d<=b;d.setDate(d.getDate()+1)){var l=libero(d,F);if(l==='ferie')fer++;if(!l){lav++;if(ds(d)<Ts)fatti++}}return {lav:lav,fatti:fatti,rest:lav-fatti,fer:fer}}
/* obiettivo di un periodo: quello che hai scritto tu, altrimenti calcolato dal mese */
function proprio(c,p,k){var o=c.gp&&c.gp[p];return o&&o[k]!=null&&o[k]!==''?+o[k]:null}
function goal(p,k,c,lavP,lavM){if(p==='m')return +c.g[k]||0;var o=proprio(c,p,k);if(o!=null)return o;var Gm=+c.g[k]||0;if(!Gm)return 0;if(p==='d')return lavP?Math.ceil(Gm/Math.max(1,lavM)):0;return p==='w'?Math.max(1,Math.ceil(Gm*lavP/Math.max(1,lavM))):Gm*PX[p]}
function periodo(p,R){var T=R.T,Ts=ds(T),r=range(p,T),g=giorni(r[0],r[1],Ts,R.F),gm=giorni(new Date(T.getFullYear(),T.getMonth(),1),new Date(T.getFullYear(),T.getMonth()+1,0),Ts,R.F),ev=R.ev,ini=ds(r[0]),fin=ds(r[1]);
  var righe=[];KS.forEach(function(k){var G=goal(p,k,R.c,g.lav,gm.lav);if(!G||!g.lav)return;
    var fatto=conta(ev[k],ini,fin),oggiN=conta(ev[k],Ts,Ts),prima=fatto-oggiN,atteso=g.lav?Math.ceil(G*g.fatti/g.lav-1e-9):0;righe.push({k:k,G:G,mese:fatto,oggi:oggiN,prima:prima,ritardo:Math.max(0,atteso-prima)})});
  var f=function(d){return d.getDate()+' '+MESI[d.getMonth()].slice(0,3)},tit=p==='d'?T.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'}):p==='w'?f(r[0])+' – '+f(r[1]):p==='m'?MESI[T.getMonth()]:p==='a'?String(T.getFullYear()):f(r[0])+' – '+f(r[1]);
  return {righe:righe,g:g,tit:tit.replace(/^./,function(x){return x.toUpperCase()})}}
/* il calcolo: obiettivo del mese diviso sui giorni lavorativi che restano */
function calcola(){var c=conf(),T=oggi(),Ts=ds(T),F=ferie(),ev=eventi(),perso=libero(T,F),R={c:c,T:T,F:F,ev:ev};
  var P={};Object.keys(PN).forEach(function(p){if(p==='m'||(c.gp&&c.gp[p]&&Object.keys(c.gp[p]).some(function(k){return c.gp[p][k]!==''&&c.gp[p][k]!=null})))P[p]=periodo(p,R)});
  var M=P.m,righe=[];KS.forEach(function(k){var tgt=0,oggiN=null,vis=false;Object.keys(P).forEach(function(p){var r=P[p].righe.find(function(x){return x.k===k});if(!r)return;
      if(p!=='m'&&proprio(c,p,k)==null)return;vis=true;oggiN=r.oggi;if(!perso)tgt=Math.max(tgt,Math.ceil(Math.max(0,r.G-r.prima)/Math.max(1,P[p].g.rest)))});
    if(!perso&&P.d&&proprio(c,'d',k)!=null)tgt=proprio(c,'d',k);   /* se scrivi tu il numero di oggi, vale quello */
    if(vis)righe.push({k:k,oggi:oggiN,tgt:tgt})});
  return {righe:righe,perso:perso,lav:M.g.lav,rest:M.g.rest,fer:M.g.fer,c:c,F:F,T:T,ev:ev}}
var CSS='.obx{display:grid;gap:12px;padding:0 14px}.obx h3{margin:0}.obxh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.obxh small{color:#5c6a64;font-size:13px}'
 +'.obr{display:grid;gap:6px;padding:8px 0;border-top:1px solid #eef0eb}.obr:first-of-type{border-top:0}.obrl{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:16px}.obrl b{font-weight:700}.obrl span{font:800 20px Figtree,sans-serif;color:#16423a;font-variant-numeric:tabular-nums}.obrl span small{font-size:14px;color:#5c6a64;font-weight:600}'
 +'.obb{height:10px;border-radius:99px;background:#e2e6df;overflow:hidden}.obb i{display:block;height:100%;background:#16423a;border-radius:99px}.obr.ok .obb i{background:#1d7a4a}.obr.ok .obrl span{color:#1d7a4a}'
 +'.obst{font-size:13px;color:#5c6a64}.obst.late{color:#a33a12;font-weight:700}.obst.ok{color:#1d7a4a;font-weight:700}'
 +'.obseg2{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-bottom:4px}.obseg2::-webkit-scrollbar{display:none}.obseg2 button{flex:none;border:0;background:#dcebe5;color:#16423a;border-radius:999px;min-height:40px;padding:0 14px;font:800 14px Figtree,sans-serif;cursor:pointer}.obseg2 button[aria-pressed=true]{background:#16423a;color:#fff}'
 +'.oblib{background:#eef2ef;border-radius:14px;padding:14px;font:600 15px Figtree,sans-serif;color:#16423a}'
 +'.obset{display:grid;grid-template-columns:1fr 96px;gap:8px 12px;align-items:center}.obset label{font:500 15px Figtree,sans-serif}.obset input{border:1.5px solid #d6dbd7;border-radius:10px;min-height:44px;padding:0 10px;font:16px Figtree,sans-serif;text-align:right;background:#fff;color:#18201d;width:100%}'
 +'.obfer{display:flex;justify-content:space-between;gap:8px;padding:6px 0;font-size:14px;border-top:1px solid #eef0eb}.obfer:first-child{border-top:0}.obfer small{color:#5c6a64}'
 +'#obiw{align-items:stretch;gap:10px;padding:10px 10px 10px 14px}#obiw[hidden]{display:none}.obwh{flex:1;display:grid;gap:6px;border:0;background:none;color:#fff;text-align:left;cursor:pointer;padding:2px 0;min-width:0;font-family:Figtree,sans-serif;border-radius:14px}.obwh:focus-visible{outline:2px solid #fff;outline-offset:2px}'
 +'.obwt{font:800 11px Figtree,sans-serif;letter-spacing:.06em;color:#ffd27a;text-transform:uppercase}.obwr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;align-items:center;font:600 14px/1.2 Figtree,sans-serif}.obwr em{font-style:normal;font-weight:800;font-variant-numeric:tabular-nums}.obwr.ok em{color:#8ff0b8}'
 +'.obwb{grid-column:1/-1;height:5px;border-radius:99px;background:rgba(255,255,255,.25);overflow:hidden}.obwb i{display:block;height:100%;background:#ffd27a}.obwr.ok .obwb i{background:#8ff0b8}.obwm{font:500 13px/1.3 Figtree,sans-serif;opacity:.9}'
 +'@media(min-width:900px) and (min-height:600px){.screen{grid-template-rows:auto auto auto auto auto 1fr auto auto!important;grid-template-areas:"st st" "clock apps" "wid apps" "oggi apps" "obi apps" "sp apps" "dock dock" "bar bar"!important}#obiw{grid-area:obi;margin:16px 0 0 52px;padding:16px 14px 16px 18px}.obwr{font-size:15px}}';
function $(i){return document.getElementById(i)}
function apri(){var a=document.querySelector('.app[data-id="obiettivi"]');if(a)a.click()}
function apriCal(){var p=document.querySelector('#obi [data-close]');if(p)p.click();setTimeout(function(){var a=document.querySelector('.app[data-id="calendario"]');if(a)a.click()},60)}
function widget(){var w=$('obiw');if(!w)return;var R=calcola();w.hidden=!R.c.w||!R.righe.length;if(w.hidden)return;var h='<span class="obwt">Obiettivi di oggi</span>';
  if(R.perso)h+='<span class="obwm">Oggi '+(R.perso==='ferie'?'sei in ferie':R.perso==='sabato'||R.perso==='domenica'?'è '+R.perso:'è '+R.perso)+': non conta. Riposati!</span>';
  else{var tutti=R.righe.every(function(r){return r.oggi>=r.tgt});R.righe.filter(function(r){return r.tgt>0}).slice(0,4).forEach(function(r){var ok=r.oggi>=r.tgt;h+='<span class="obwr'+(ok?' ok':'')+'"><span>'+LAB[r.k]+'</span><em>'+(ok?'✓ ':'')+r.oggi+' / '+r.tgt+'</em><span class="obwb"><i style="width:'+Math.min(100,Math.round(r.oggi/r.tgt*100))+'%"></i></span></span>'});
    if(tutti)h+='<span class="obwm">Tutto fatto per oggi. Ottimo lavoro!</span>'}
  $('obwBtn').innerHTML=h;$('obwBtn').setAttribute('aria-label','Obiettivi di oggi'+(R.perso?': giorno libero':'')+'. Apri')}
function disegna(){var box=$('obx');if(!box)return;var R=calcola(),T=R.T,h='';
  /* oggi */
  h+='<div class="card"><div class="obxh"><h3>Oggi</h3><small>'+T.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'})+'</small></div>';
  if(R.perso)h+='<div class="oblib">'+(R.perso==='ferie'?'Sei in ferie':R.perso==='sabato'||R.perso==='domenica'?'Oggi è '+R.perso:'Oggi è festa: '+esc(R.perso))+'. Questo giorno non conta: gli obiettivi del mese si dividono sugli altri giorni.</div>';
  else if(!R.righe.length)h+='<p class="hint">Nessun obiettivo: impostali qui sotto.</p>';
  else R.righe.forEach(function(r){var ok=r.oggi>=r.tgt;h+='<div class="obr'+(ok?' ok':'')+'"><div class="obrl"><b>'+(ok?'✓ ':'')+LAB[r.k]+'</b><span>'+r.oggi+' <small>/ '+r.tgt+'</small></span></div><div class="obb"><i style="width:'+(r.tgt?Math.min(100,Math.round(r.oggi/r.tgt*100)):100)+'%"></i></div></div>'});
  h+='</div>';
  /* periodo scelto */
  var P=periodo(PER,R);
  h+='<div class="card"><div class="obseg2" role="group" aria-label="Periodo">'+Object.keys(PN).map(function(k){return '<button type="button" data-obp="'+k+'" aria-pressed="'+(k===PER)+'">'+PN[k]+'</button>'}).join('')+'</div>';
  h+='<div class="obxh"><h3>'+P.tit+'</h3><small>'+P.g.rest+(P.g.rest===1?' giorno lavorativo rimasto':' giorni lavorativi rimasti')+'</small></div>';
  P.righe.forEach(function(r){var ok=r.mese>=r.G;h+='<div class="obr'+(ok?' ok':'')+'"><div class="obrl"><b>'+LAB[r.k]+'</b><span>'+r.mese+' <small>/ '+r.G+'</small></span></div><div class="obb"><i style="width:'+Math.min(100,Math.round(r.mese/r.G*100))+'%"></i></div><span class="obst'+(ok?' ok':r.ritardo?' late':'')+'">'+(ok?'Raggiunto':r.ritardo?'Indietro di '+r.ritardo:'In linea')+'</span></div>'});
  h+='<p class="hint">Contano '+P.g.lav+' giorni lavorativi: esclusi sabati, domeniche, feste'+(P.g.fer?' e '+P.g.fer+(P.g.fer===1?' giorno':' giorni')+' di ferie':' e ferie')+'.'+(PER==='m'?'':' Quelli che non imposti per questo periodo sono calcolati dal mese.')+'</p></div>';
  var PS=periodo(PER,R),nomeP={d:'del giorno',w:'della settimana',m:'del mese',q:'del trimestre',s:'del semestre',a:'dell’anno'}[PER];
  h+='<div class="card"><h3>Imposta gli obiettivi '+nomeP+'</h3><p class="hint">'+(PER==='m'?'Scrivi quanti ne vuoi fare in un mese. Metti 0 per non vederlo.':'Scrivi quanti ne vuoi fare. Lascia vuoto per calcolarlo dal mese, metti 0 per non vederlo in questo periodo.')+' Per cambiare periodo usa i tasti sopra.</p><div class="obset">'
   +KS.map(function(k){var v=PER==='m'?(+R.c.g[k]||0):proprio(R.c,PER,k),aut=PER==='m'?'':String(goal(PER,k,{g:R.c.g},PS.g.lav,giorni(new Date(T.getFullYear(),T.getMonth(),1),new Date(T.getFullYear(),T.getMonth()+1,0),ds(T),R.F).lav)||0);
     return '<label for="obg-'+k+'">'+LAB[k]+'</label><input id="obg-'+k+'" type="text" inputmode="numeric" data-obg="'+k+'" value="'+(v==null?'':v)+'"'+(aut?' placeholder="'+aut+' auto"':'')+'>'}).join('')+'</div>'
   +'<label class="tgl"><span>Widget sulla schermata Home<small>Gli obiettivi di oggi sotto l’agenda</small></span><input type="checkbox" id="obxW"'+(R.c.w?' checked':'')+'></label></div>';
  /* ferie */
  var Ts=ds(T),pross=R.F.filter(function(e){return (e.ad&&e.e?e.e:e.d)>=Ts}).sort(function(a,b){return a.d.localeCompare(b.d)}).slice(0,4);
  h+='<div class="card"><h3>Ferie</h3><p class="hint">Segnale nel Calendario con un evento di tipo “Ferie” (o con “Ferie” nel titolo), anche su più giorni: quei giorni non contano.</p>';
  pross.forEach(function(e){var a=pd(e.d),b=pd(e.ad&&e.e?e.e:e.d),f=function(d){return d.getDate()+' '+MESI[d.getMonth()].slice(0,3)};h+='<div class="obfer"><span>'+esc(e.t||'Ferie')+'</span><small>'+(e.d===ds(b)?f(a):f(a)+' – '+f(b))+'</small></div>'});
  h+='<div class="srow"><button class="sbtn" type="button" id="obxCal">Segna le ferie nel Calendario</button></div></div>';
  /* impostazioni */
  box.innerHTML=h;
  $('obxCal').onclick=apriCal;
  box.querySelectorAll('[data-obp]').forEach(function(b){b.onclick=function(){PER=b.dataset.obp;disegna()}});
  $('obxW').onchange=function(e){var c=conf();c.w=e.target.checked;salva(OK,JSON.stringify(c));widget()};
  box.querySelectorAll('[data-obg]').forEach(function(i){i.onchange=function(){var c=conf(),t=String(i.value).replace(/\D/g,''),n=parseInt(t,10),k=i.dataset.obg;
    if(PER==='m')c.g[k]=isNaN(n)?0:Math.min(n,99999);else{c.gp=c.gp||{};c.gp[PER]=c.gp[PER]||{};if(t==='')delete c.gp[PER][k];else c.gp[PER][k]=Math.min(n,999999)}
    salva(OK,JSON.stringify(c));disegna();widget();if(window.WKISOLA)WKISOLA('Obiettivo salvato')}})}
function monta(){var obi=$('obi'),scr=$('screen');if(!obi||!scr||obi.dataset.obx)return false;obi.dataset.obx='1';
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var ph=obi.querySelector('.ph');obi.innerHTML='';if(ph)obi.appendChild(ph);var b=document.createElement('div');b.className='obx';b.id='obx';obi.appendChild(b);
  if(!$('obiw')){var w=document.createElement('div');w.className='wid';w.id='obiw';w.innerHTML='<button type="button" class="obwh" id="obwBtn"></button>';var dopo=$('oggiw')||$('wid');if(dopo&&dopo.parentNode===scr)dopo.after(w);else scr.insertBefore(w,$('grid'));$('obwBtn').onclick=apri}
  document.querySelectorAll('[data-open="obi"]').forEach(function(a){a.addEventListener('click',function(){setTimeout(disegna,40)})});
  widget();setInterval(widget,60000);window.addEventListener('storage',widget);document.addEventListener('visibilitychange',function(){if(!document.hidden)widget()});
  window.WKOBI={disegna:disegna,widget:widget};return true}
if(!monta()){var n=0,t=setInterval(function(){if(monta())clearInterval(t)},500)}
})();
}

/* ---------- avvio ---------- */
/* ---------- Simulatore esame: i progressi di telefono e computer si sommano, non si sovrascrivono (13/12/2026) ---------- */
var MERGE={},PRESET={},SIMK='sim-mediatore-v1',seen=rd('wk-sync-seen',{});
function jp(s){try{return JSON.parse(s);}catch(e){return null;}}
function canon(o){if(Array.isArray(o))return '['+o.map(canon).join(',')+']';
  if(o&&typeof o==='object')return '{'+Object.keys(o).sort().filter(function(k){return o[k]!==undefined;}).map(function(k){return JSON.stringify(k)+':'+canon(o[k]);}).join(',')+'}';
  return JSON.stringify(o===undefined?null:o);}
function senzaT(o){var c={};for(var k in o)if(k!=='t')c[k]=o[k];return canon(c);}
function simOk(x){return !!(x&&typeof x==='object'&&typeof x.s==='string'&&/^[012]*$/.test(x.s));}
function hd(r){var m=/^(\d+)\/(\d+)\/(\d+)\D+(\d+):(\d+)/.exec(r&&r.d||'');return m?new Date(+m[3],m[2]-1,+m[1],+m[4],+m[5]).getTime():0;}
function inEsame(){var e=document.getElementById('exam');return !!(e&&!e.hidden);}
function provaOk(c){return !!(c&&Array.isArray(c.ids)&&Array.isArray(c.ans));}
function risposte(c){return provaOk(c)?c.ans.filter(function(x){return x>=0;}).length:0;}
function stessaProva(a,b){if(canon(a.ids)!==canon(b.ids))return null;var r=JSON.parse(JSON.stringify(a));
  for(var k=0;k<r.ans.length;k++)if(r.ans[k]<0&&b.ans&&b.ans[k]>=0)r.ans[k]=b.ans[k];
  if(b.bf){r.bf=r.bf||{};for(var q in b.bf)if(!(q in r.bf))r.bf[q]=b.bf[q];}
  var ta=Math.max(+a.ta||0,+b.ta||0);if(ta)r.ta=ta;return r;}
function simMerge(A,B,preferA){
  if(!simOk(A))return B;if(!simOk(B)||A.s.length!==B.s.length)return ((+B.t||0)>(+A.t||0)&&simOk(B))?B:A;
  var aN=(+A.t||0)>=(+B.t||0),N=aN?A:B,O=aN?B:A,R={},k,i;
  for(k in O)R[k]=O[k];for(k in N)R[k]=N[k];
  /* domande: vince la risposta più recente; una domanda già fatta non torna mai "nuova" */
  var qa=A.qt||{},qb=B.qt||{},qt={},s='';
  for(k in qa)qt[k]=+qa[k]||0;for(k in qb)if(!(qt[k]>=+qb[k]))qt[k]=+qb[k]||0;
  for(i=0;i<A.s.length;i++){var x=A.s[i],y=B.s[i];
    if(x===y||y==='0')s+=x;else if(x==='0')s+=y;
    else{var tx=+qa[i]||0,ty=+qb[i]||0;s+=tx>ty?x:ty>tx?y:N.s[i];}}
  R.s=s;R.qt=qt;
  R.w={};[O.w,N.w].forEach(function(w){if(w)for(k in w)R.w[k]=Math.max(R.w[k]||0,+w[k]||0);});
  /* storico simulazioni: tutte, senza doppioni */
  var vis={},h=[];[A.hist,B.hist].forEach(function(L){(L||[]).forEach(function(r){var key=canon(r);if(!vis[key]){vis[key]=1;h.push(r);}});});
  h.sort(function(p,q){return hd(p)-hd(q);});R.hist=h.slice(-60);
  ['star','allD','lz','or'].forEach(function(f){if(O[f]||N[f]){var m={};for(k in (O[f]||{}))m[k]=O[f][k];for(k in (N[f]||{}))m[k]=N[f][k];R[f]=m;}});
  if(O.hcA||N.hcA){R.hcA={};[O.hcA,N.hcA].forEach(function(o){if(o)for(k in o)R.hcA[k]=Math.max(R.hcA[k]||0,+o[k]||0);});}
  if(A.day&&B.day)R.day=A.day.d===B.day.d?{d:A.day.d,n:Math.max(+A.day.n||0,+B.day.n||0),goal:N.day.goal}:(A.day.d>B.day.d?A.day:B.day);
  /* prove in corso: quella usata per ultima resta "in corso", l'altra si può riprendere */
  var done={};[A.done,B.done].forEach(function(L){(L||[]).forEach(function(t){done[t]=1;});});
  var cs=[];function add(c,a,loc){if(provaOk(c)&&!done[c.t0])cs.push({c:c,a:a,loc:loc});}
  add(A.cur,+(A.cur&&A.cur.ta)||+A.t||0,preferA?1:0);add(B.cur,+(B.cur&&B.cur.ta)||+B.t||0,0);
  add(A.alt,+(A.alt&&(A.alt.ta||A.alt.t0))||0,0);add(B.alt,+(B.alt&&(B.alt.ta||B.alt.t0))||0,0);
  var by={};cs.forEach(function(o){var key=String(o.c.t0);var a=by[key];if(!a){by[key]=o;return;}
    var f=(o.loc>a.loc||(o.loc===a.loc&&o.a>a.a))?o:a,sc=f===o?a:o;by[key]={c:stessaProva(f.c,sc.c)||f.c,a:Math.max(o.a,a.a),loc:Math.max(o.loc,a.loc)};});
  var L=Object.keys(by).map(function(k){return by[k];}).sort(function(p,q){return (q.loc-p.loc)||(q.a-p.a);});
  R.cur=L.length?L[0].c:null;R.alt=null;
  for(i=1;i<L.length;i++)if(risposte(L[i].c)){R.alt=L[i].c;break;}
  if(!R.alt)delete R.alt;
  var dl=Object.keys(done).map(Number).filter(function(x){return x;}).sort(function(a,b){return a-b;}).slice(-40);if(dl.length)R.done=dl;
  R.t=Math.max(+A.t||0,+B.t||0);if(A.mig1||B.mig1)R.mig1=1;
  return R;}
MERGE[SIMK]=function(cur,v){var a=jp(cur),b=jp(v);if(!simOk(a))return v;if(!simOk(b))return cur;
  var m=simMerge(a,b,inEsame()),cm=senzaT(m);if(cm===senzaT(b))return v;if(cm===senzaT(a))return cur;return JSON.stringify(m);};
/* a ogni salvataggio: ricorda quando hai risposto a ogni domanda e quali prove sono finite */
PRESET[SIMK]=function(old,nv){var o=jp(old),n=jp(nv);if(!simOk(n)||!simOk(o)||o.s.length!==n.s.length)return nv;
  var now=Date.now(),qt={},k,i;for(k in (o.qt||{}))qt[k]=+o.qt[k]||0;for(k in (n.qt||{}))qt[k]=Math.max(qt[k]||0,+n.qt[k]||0);
  for(i=0;i<n.s.length;i++)if(n.s[i]!==o.s[i])qt[i]=now;n.qt=qt;
  var d=(o.done||[]).concat(n.done||[]),oc=o.cur;
  if(provaOk(oc)&&oc.t0&&!(n.cur&&n.cur.t0===oc.t0)&&!(n.alt&&n.alt.t0===oc.t0))d.push(oc.t0);
  if(!('alt' in n)&&o.alt&&!(n.cur&&n.cur.t0===o.alt.t0))n.alt=o.alt;
  else if(o.alt&&!n.alt&&!(n.cur&&n.cur.t0===o.alt.t0))d.push(o.alt.t0);
  if(!n.alt)delete n.alt;
  var u={};d=d.filter(function(t){if(!t||u[t])return false;u[t]=1;return true;}).slice(-40);if(d.length)n.done=d;
  if(n.cur){if(!o.cur||o.cur.t0!==n.cur.t0||canon(o.cur.ans)!==canon(n.cur.ans))n.cur.ta=now;else if(o.cur.ta&&!n.cur.ta)n.cur.ta=o.cur.ta;}
  if(!n.mig1&&o.mig1)n.mig1=o.mig1;
  return JSON.stringify(n);};
window.WK_SIM={unisci:simMerge,diversi:function(a,b){return senzaT(a)!==senzaT(b);}};
/* la pagina aperta si aggiorna da sola, senza ricaricare */
function simAggiorna(){var A=window.adopt,x=jp(oGet.call(LS,SIMK));if(typeof A!=='function'||!simOk(x)||!A(x))return false;
  var vis=function(id){var el=document.getElementById(id);return !!(el&&!el.hidden);};
  try{if(vis('exam')){if(typeof window.renderQ==='function')window.renderQ();}
    else if(vis('home')){if(typeof window.renderHome==='function')window.renderHome();}
    else if(vis('teoria')){if(typeof window.renderTeoria==='function')window.renderTeoria();}
    if(typeof window.setSync==='function'&&x.t)window.setSync('☁ '+new Date(x.t).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}));}catch(e){}
  altUI();return true;}
window.addEventListener('wk-remoto',function(e){var d=e.detail;if(d&&d.k===SIMK&&simAggiorna())d.gestito=true;});
/* riquadro "prova in corso sull'altro dispositivo" */
function altNome(c){var n=c.cap!=null?' · capitolo '+(+c.cap+1):'';return c.lz?'Quiz della lezione':c.mode==='exam'?'Simulazione d\'esame':c.mode==='err'?'Ripasso errori':c.mode==='hc'?'Hardcore'+n:c.mode==='all'?'Tutte le domande'+n:'Esercitazione'+n;}
function altUI(){var rc=document.getElementById('resumeCard');if(!rc||!rc.parentNode)return;var box=document.getElementById('wkAlt');
  var x=jp(oGet.call(LS,SIMK)),a=x&&x.alt;
  if(!provaOk(a)||!risposte(a)){if(box)box.hidden=true;return;}
  if(!box){box=document.createElement('div');box.className='card';box.id='wkAlt';rc.parentNode.insertBefore(box,rc.nextSibling);
    box.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;var s=jp(oGet.call(LS,SIMK));if(!simOk(s)||!s.alt)return;
      if(b.dataset.a==='r'){var c=s.cur;s.cur=s.alt;s.alt=risposte(c)?c:null;}else s.alt=null;
      try{localStorage.setItem(SIMK,JSON.stringify(s));}catch(e){}
      if(typeof window.adopt==='function')window.adopt(jp(oGet.call(LS,SIMK)));
      if(typeof window.renderHome==='function')window.renderHome();altUI();
      if(b.dataset.a==='r'){var r=document.getElementById('resume');if(r)r.click();}});}
  box.innerHTML='<div class="hero"><div><h3>Altra prova in corso</h3><p>'+altNome(a).replace(/[<>&]/g,'')+': '+risposte(a)+' risposte su '+a.ids.length+'</p></div></div>'+
    '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="r" style="flex:1">Riprendi questa</button><button class="btn sec" data-a="x" style="flex:1">Scarta</button></div>';
  box.hidden=false;}
(function(){function osserva(){var st=document.getElementById('stats');if(!st||!document.getElementById('resumeCard'))return false;
  try{new MutationObserver(function(){altUI();}).observe(st,{childList:true});}catch(e){}altUI();return true;}
  function prova(n){if(!osserva()&&n<20)setTimeout(function(){prova(n+1);},500);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){prova(0);});else prova(0);})();
/* la prima volta: rilegge i progressi dall'archivio e li unisce a quelli di questo dispositivo */
var primoFatto=false;
function primo(){if(primoFatto)return Promise.resolve();if(MODE==='web'&&!sess)return Promise.resolve();
  var ks=Object.keys(MERGE).filter(function(k){return !seen[k]&&ok(k);});if(!ks.length){primoFatto=true;return Promise.resolve();}
  var p=MODE==='web'?rest('kv?select=key,v,t,u:updated_at&key=in.('+ks.map(encodeURIComponent).join(',')+')')
    :sql("select key,v,t,to_char(updated_at at time zone 'utc','YYYY-MM-DD\"T\"HH24:MI:SS.US\"Z\"') as u from public.kv where key in ("+ks.map(lit).join(',')+")");
  var s0=since;
  return p.then(function(list){return apply(list||[]);}).then(function(ch){primoFatto=haKey();since=s0;wr('wk-sync-since',since);
    if(ch.filter(mine).length)ricarica();},function(){});}
/* ---------- avvio ---------- */
function tick(){return primo().then(pull).then(push);}
function start(){
if(document.body)pallino();else document.addEventListener('DOMContentLoaded',pallino);
if(MODE==='claude'){getMcp().then(function(m){if(!m)return;seed();tick().then(function(){booted=true;});setInterval(function(){if(!document.hidden)tick();},60000);});}
else{if(!sess){showLogin();return;}tick().then(function(){booted=true;});setInterval(function(){if(!document.hidden)tick();},60000);}
document.addEventListener('visibilitychange',function(){if(!document.hidden){if(inAttesa&&!typing()){vaiRicarica();return;}tick();}else push();});
window.addEventListener('online',tick);window.addEventListener('pagehide',push);}
window.WKSYNC={pull:pull,push:push,stato:function(){return st;},email:function(){return sess&&sess.email;},
chiave:function(){if(haKey())return Promise.resolve();return new Promise(function(r){attesaChiave.push(r);if(MODE==='web'&&!sess)return;tick();});},
rinfresca:function(){if(document.body)pallino();else document.addEventListener('DOMContentLoaded',pallino);},
esci:function(){setSess(null);oRem.call(LS,'wk-sync-since');oRem.call(LS,KL);showLogin();},mode:MODE,dispositivi:dispositivi,disconnetti:disconnetti,devUI:drawDev};
window.WKMETEO=function(){return MODE==='web'?rest('meteo?select=dati,upd&id=eq.1'):sql("select dati,upd from public.meteo where id=1");};
window.WKFEED=function(since){since=String(since||'').replace(/[^0-9T:\-]/g,'').slice(0,10)||'2000-01-01';return MODE==='web'?rest('radar_delta?select=d,dati&d=gt.'+encodeURIComponent(since)+'&order=d'):sql("select d,dati from public.radar_delta where d>'"+since+"' order by d");};
start();
})();
