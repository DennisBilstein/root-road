/* Werkstattaufgaben der Spur ap1 (Original Root Road): Rechen- und Zuordnungsaufgaben ohne Code (type:'gap').
   Wird erst geladen, wenn die Spur in der Werkstatt geöffnet wird. */
(function(){
var W=window.RP_WS,L=W.L,need=W.need,bad=W.bad;
var tasks_ap1_net=[
{id:'ap1-n1',modules:['m12'],lesson:'m12-l1',level:'leicht',type:'gap',numeric:true,
  title:'Maske und Präfix umrechnen',
  text:'Im Router des Kopierraums steht für das Druckernetz die Maske 255.255.255.240. Das neue Verwaltungsnetz soll /21 bekommen. Trage Präfix, nutzbare Hosts und die Maske ein.',
  details:['Zähle die gesetzten Bits: 255 sind 8 Bit, die Reihe 128 – 192 – 224 – 240 – 248 – 252 – 254 – 255 zeigt die Bits im letzten Oktett.','Nutzbare Hosts = 2^(32 − Präfix) − 2.','/21 = 8 + 8 + 5 Bit: Das dritte Oktett hat fünf gesetzte Bits.'],
  code:'Druckernetz  255.255.255.240\n  Präfix:          /[[0]]\n  Nutzbare Hosts:  [[1]]\n\nVerwaltungsnetz  /21\n  Maske:           [[2]]',
  answers:[['28','/28'],['14'],['255.255.248.0']],
  labels:['Präfixlänge des Druckernetzes','Nutzbare Hosts im Druckernetz','Subnetzmaske zu /21'],
  solution:'255.255.255.240 hat 8 + 8 + 8 + 4 = 28 gesetzte Bits, also /28. Es bleiben 4 Hostbits: 2^4 − 2 = 14 nutzbare Hosts. /21 sind 8 + 8 + 5 Bit; fünf Bits im dritten Oktett ergeben 248, also 255.255.248.0.',
  hint:'240 ist der vierte Wert der Reihe 128, 192, 224, 240 – also 4 Bit im letzten Oktett. Bei /21 fehlen dem dritten Oktett 3 Bit bis zur vollen 255.',
  why:'Die Zahlenreihe der Maskenwerte ersetzt jede Binärrechnung: Der n-te Wert hat n gesetzte Bits. Prüfe manuell: Gib im Terminal „ipcalc 10.0.0.0/21“ ein oder rechne im Subnetting-Trainer der App nach.'},

{id:'ap1-n2',modules:['m12'],lesson:'m12-l2',level:'mittel',type:'gap',numeric:true,
  title:'Netz und Broadcast eines /22',
  text:'Der Schulserver hat die Adresse 10.20.37.200/22. Für die Firewallregel brauchst du das Netz, den Broadcast und die Zahl der möglichen Geräte.',
  details:['Das interessante Oktett ist das dritte: Maskenwert 252, Blockgröße 256 − 252 = 4.','Die Netze beginnen bei Vielfachen von 4 im dritten Oktett. Das vierte Oktett ist im Netz 0, im Broadcast 255.','Hostbits: 32 − 22 = 10.'],
  code:'Adresse:          10.20.37.200/22\nSubnetzmaske:     [[0]]\nNetzadresse:      [[1]]\nBroadcast:        [[2]]\nLetzter Host:     [[3]]\nNutzbare Hosts:   [[4]]',
  answers:[['255.255.252.0'],['10.20.36.0'],['10.20.39.255'],['10.20.39.254'],['1022']],
  labels:['Subnetzmaske','Netzadresse','Broadcastadresse','Letzte nutzbare Adresse','Anzahl nutzbarer Hosts'],
  solution:'/22 ergibt 255.255.252.0, Blockgröße im dritten Oktett 4. 37 liegt im Block 36–39. Netz 10.20.36.0, Broadcast 10.20.39.255, letzter Host 10.20.39.254. Hosts: 2^10 − 2 = 1022.',
  hint:'Teile das dritte Oktett (37) durch 4 und runde ab: 9 × 4 = 36. Der Block reicht bis 36 + 4 − 1 = 39.',
  why:'Bei Präfixen unter /24 liegt die Grenze im dritten Oktett; das vierte Oktett läuft im ganzen Block von 0 bis 255 durch. Prüfe manuell: mit „ipcalc 10.20.37.200/22“ oder dem Subnetting-Trainer der App.'},

{id:'ap1-n3',modules:['m12'],lesson:'m12-l3',level:'mittel',type:'gap',numeric:true,
  title:'Fünf Abteilungen aus einem /24',
  text:'Eine Werbeagentur hat 172.16.8.0/24. Fünf Abteilungen sollen je ein eigenes, gleich großes Subnetz bekommen; die Netze sollen so groß wie möglich sein. Die Subnetze werden ab 172.16.8.0 lückenlos durchnummeriert, das erste ist Subnetz 1.',
  details:['Zusätzliche Netzbits x: kleinstes x mit 2^x ≥ 5.','Neues Präfix = 24 + x, Blockgröße = 2^(32 − Präfix).','Subnetz 4 beginnt nach drei vollen Blöcken.'],
  code:'Neues Präfix:        /[[0]]\nSubnetzmaske:        [[1]]\nHosts je Subnetz:    [[2]]\nSubnetz 4 Netz:      [[3]]\nSubnetz 4 Broadcast: [[4]]',
  answers:[['27','/27'],['255.255.255.224'],['30'],['172.16.8.96'],['172.16.8.127']],
  labels:['Neues Präfix','Subnetzmaske','Nutzbare Hosts je Subnetz','Netzadresse von Subnetz 4','Broadcast von Subnetz 4'],
  solution:'2^2 = 4 reicht nicht, also 3 Bit: 2^3 = 8 Subnetze, /27, Maske 255.255.255.224, Blockgröße 32, 2^5 − 2 = 30 Hosts. Subnetz 4 beginnt bei 3 × 32 = 96: Netz 172.16.8.96, Broadcast 172.16.8.127. Drei Subnetze bleiben als Reserve.',
  hint:'Bei der Anzahl der Subnetze rundest du auf die nächste Zweierpotenz auf: Für 5 brauchst du 8.',
  why:'Mit 2 Bit gäbe es nur vier Subnetze, eine Abteilung bliebe ohne Netz. Größer als /27 geht deshalb nicht. Prüfe manuell: Teile das Netz mit „ipcalc 172.16.8.0/24 -s 30 30 30 30 30“ oder im Subnetting-Trainer.'},

{id:'ap1-n4',modules:['m12'],lesson:'m12-l4',level:'leicht',type:'gap',
  title:'Sonderadressen im Helpdesk-Ticket',
  text:'Im Helpdesk liegen sechs Tickets mit der Ausgabe von ipconfig. Ordne jede gefundene IPv4-Adresse ihrem Bereich zu.',
  details:['Privat nach RFC 1918: 10.0.0.0/8, 172.16.0.0/12 (172.16 bis 172.31), 192.168.0.0/16.','127.x.x.x ist Loopback, 169.254.x.x ist APIPA (kein DHCP-Server erreicht).'],
  code:'Laptop Vertrieb   10.14.2.9       [[0]]\nKassensystem      172.32.5.10     [[1]]\nPC Raum 204       169.254.17.3    [[2]]\nTestdienst        127.0.0.1       [[3]]\nNAS Buchhaltung   172.31.250.8    [[4]]\nDrucker Empfang   192.168.178.20  [[5]]',
  answers:[['privat'],['öffentlich'],['APIPA'],['Loopback'],['privat'],['privat']],
  choices:[['privat','öffentlich','Loopback','APIPA'],['privat','öffentlich','Loopback','APIPA'],['privat','öffentlich','Loopback','APIPA'],['privat','öffentlich','Loopback','APIPA'],['privat','öffentlich','Loopback','APIPA'],['privat','öffentlich','Loopback','APIPA']],
  labels:['Bereich von 10.14.2.9','Bereich von 172.32.5.10','Bereich von 169.254.17.3','Bereich von 127.0.0.1','Bereich von 172.31.250.8','Bereich von 192.168.178.20'],
  solution:'10.14.2.9 privat (10/8). 172.32.5.10 öffentlich, denn 172.16.0.0/12 endet bei 172.31.255.255. 169.254.17.3 APIPA. 127.0.0.1 Loopback. 172.31.250.8 privat (letzter Teil von 172.16/12). 192.168.178.20 privat (192.168/16).',
  hint:'Der private 172er-Bereich ist ein /12: Er umfasst nur 172.16 bis 172.31.',
  why:'Der PC in Raum 204 hat sich selbst eine APIPA-Adresse gegeben, also kommt dort keine DHCP-Antwort an. Das Kassensystem hat dagegen eine öffentliche Adresse, obwohl sie wie eine private aussieht. Prüfe manuell: Ziehe am Testrechner das Netzkabel, starte „ipconfig /renew“ und sieh dir die 169.254er-Adresse an.'},

{id:'ap1-n5',modules:['m12'],lesson:'m12-l6',level:'schwer',type:'gap',numeric:true,
  title:'VLSM-Plan für das Schulnetz',
  text:'Eine Schule bekommt 10.8.0.0/24. Gebraucht werden: Haustechnik 14 Hosts, Lehrerzimmer 60 Hosts, Router-Kopplung 2 Hosts, Schüler-WLAN 120 Hosts, Verwaltung 25 Hosts. Vergib die Netze mit VLSM lückenlos ab 10.8.0.0, das größte zuerst.',
  details:['Präfix je Netz: kleinstes y mit 2^y − 2 ≥ Bedarf, Präfix = 32 − y.','Sortiere absteigend nach Bedarf und vergib von vorn. Jedes Netz beginnt bei einem Vielfachen seiner Blockgröße.','Die Tabelle steht alphabetisch, nicht in Vergabereihenfolge.'],
  code:'Netz             Netzadresse     Präfix\nHaustechnik      [[0]]   /[[1]]\nLehrerzimmer     [[2]]   /[[3]]\nRouter-Kopplung  [[4]]   /[[5]]\nSchüler-WLAN     [[6]]   /[[7]]\nVerwaltung       [[8]]   /[[9]]\n\nErste freie Adresse danach: [[10]]',
  answers:[['10.8.0.224'],['28','/28'],['10.8.0.128'],['26','/26'],['10.8.0.240'],['30','/30'],['10.8.0.0'],['25','/25'],['10.8.0.192'],['27','/27'],['10.8.0.244']],
  labels:['Netzadresse Haustechnik','Präfix Haustechnik','Netzadresse Lehrerzimmer','Präfix Lehrerzimmer','Netzadresse Router-Kopplung','Präfix Router-Kopplung','Netzadresse Schüler-WLAN','Präfix Schüler-WLAN','Netzadresse Verwaltung','Präfix Verwaltung','Erste freie Adresse'],
  solution:'Sortiert: WLAN 120 → /25 (126 Hosts, Block 128): 10.8.0.0. Lehrerzimmer 60 → /26 (62, Block 64): 10.8.0.128. Verwaltung 25 → /27 (30, Block 32): 10.8.0.192. Haustechnik 14 → /28 (14, Block 16): 10.8.0.224. Router-Kopplung 2 → /30 (Block 4): 10.8.0.240. Belegt bis 10.8.0.243, frei ab 10.8.0.244.',
  hint:'Beginne mit dem Schüler-WLAN. 14 Hosts passen genau in ein /28, denn 2^4 − 2 = 14.',
  why:'Die absteigende Reihenfolge sorgt dafür, dass jede Startadresse automatisch ein Vielfaches der eigenen Blockgröße ist: 128, 192, 224 und 240 passen ohne Rest. Prüfe manuell: Kontrolliere jedes Netz mit ipcalc, ob Netzadresse und Präfix zusammenpassen und sich keine Bereiche überschneiden.'},

{id:'ap1-n6',modules:['m12'],lesson:'m12-l7',level:'mittel',type:'gap',
  title:'Longest Prefix Match am Standortrouter',
  text:'Der Router im Rechenzentrum hat die folgende Routingtabelle. Wähle für jedes Paket den nächsten Hop.',
  details:['Prüfe zuerst, welche Einträge auf die Zieladresse passen. Danach gewinnt das längste Präfix.','Die Metrik zählt nur bei gleich langen Präfixen. 172.20.12.0/22 umfasst im dritten Oktett 12 bis 15.'],
  code:'Ziel            Nächster Hop  Metrik\n0.0.0.0/0       10.0.0.1          10\n172.16.0.0/12   10.0.0.2           1\n172.20.0.0/16   10.0.0.3          20\n172.20.12.0/22  10.0.0.4          30\n\nPaket an 172.20.14.9   -> [[0]]\nPaket an 172.20.16.5   -> [[1]]\nPaket an 172.31.200.1  -> [[2]]\nPaket an 172.32.0.1    -> [[3]]',
  answers:[['10.0.0.4'],['10.0.0.3'],['10.0.0.2'],['10.0.0.1']],
  choices:[['10.0.0.1','10.0.0.2','10.0.0.3','10.0.0.4','verworfen'],['10.0.0.1','10.0.0.2','10.0.0.3','10.0.0.4','verworfen'],['10.0.0.1','10.0.0.2','10.0.0.3','10.0.0.4','verworfen'],['10.0.0.1','10.0.0.2','10.0.0.3','10.0.0.4','verworfen']],
  labels:['Nächster Hop für 172.20.14.9','Nächster Hop für 172.20.16.5','Nächster Hop für 172.31.200.1','Nächster Hop für 172.32.0.1'],
  solution:'172.20.14.9 passt auf /0, /12, /16 und /22 (14 liegt in 12–15) → /22 → 10.0.0.4. 172.20.16.5 passt auf /0, /12, /16, nicht auf /22 → 10.0.0.3. 172.31.200.1 passt auf /0 und /12 (172.16–172.31) → 10.0.0.2. 172.32.0.1 passt nur auf die Standardroute → 10.0.0.1.',
  hint:'Lass dich nicht von der kleinen Metrik des /12 leiten. Die Präfixlänge entscheidet zuerst.',
  why:'Ein Paket wird nur verworfen, wenn keine Route passt. Hier gibt es eine Standardroute, also passt immer mindestens ein Eintrag. Prüfe manuell: Lege die Routen in einer Linux-VM mit „ip route add“ an und frage mit „ip route get 172.20.14.9“ ab, welche Route gewählt wird.'},

{id:'ap1-n7',modules:['m12'],lesson:'m12-l3',level:'schwer',type:'gap',numeric:true,
  title:'Zwölf Etagennetze aus einem /21',
  text:'Ein Schulzentrum hat 10.40.0.0/21. Jede der 12 Etagen soll ein gleich großes Subnetz bekommen, die Netze sollen so groß wie möglich sein. Gezählt wird ab 10.40.0.0, das erste ist Subnetz 1.',
  details:['Zusätzliche Bits x: kleinstes x mit 2^x ≥ 12. Neues Präfix = 21 + x.','Blockgröße als Adressanzahl: 2^(32 − Präfix). Ein Block von 128 Adressen passt zweimal in ein drittes Oktett.','Subnetz-Nummer einer Adresse: (Abstand zu 10.40.0.0 in Adressen) ÷ Blockgröße, abgerundet, plus 1.'],
  code:'Neues Präfix:          /[[0]]\nSubnetzmaske:          [[1]]\nHosts je Subnetz:      [[2]]\nSubnetz 10 Netz:       [[3]]\nSubnetz 10 Broadcast:  [[4]]\n10.40.6.77 liegt in Subnetz Nr. [[5]]',
  answers:[['25','/25'],['255.255.255.128'],['126'],['10.40.4.128'],['10.40.4.255'],['13']],
  labels:['Neues Präfix','Subnetzmaske','Nutzbare Hosts je Subnetz','Netzadresse Subnetz 10','Broadcast Subnetz 10','Subnetz-Nummer von 10.40.6.77'],
  solution:'2^4 = 16 ≥ 12, also 4 Bit: /25, Maske 255.255.255.128, 2^7 − 2 = 126 Hosts, Block 128 Adressen. Subnetz 10 beginnt nach 9 Blöcken: 9 × 128 = 1152 = 4 × 256 + 128 → 10.40.4.128, Broadcast 10.40.4.255. 10.40.6.77 ist 6 × 256 + 77 = 1613 Adressen entfernt; 1613 ÷ 128 = 12,6 → 12 volle Blöcke → Subnetz 13.',
  hint:'Je drittes Oktett gibt es zwei /25-Netze: .0 und .128. Subnetz 1 und 2 liegen in 10.40.0.x, Subnetz 3 und 4 in 10.40.1.x usw.',
  why:'Das /21 reicht von 10.40.0.0 bis 10.40.7.255 und bietet Platz für 16 /25-Netze; vier bleiben als Reserve. Prüfe manuell: Rechne mit „ipcalc 10.40.6.77/25“ nach, dass das Netz 10.40.6.0 heißt, und zähle die Netze bis dorthin.'},

{id:'ap1-n8',modules:['m13'],lesson:'m13-l1',level:'mittel',type:'gap',ignoreCase:true,
  title:'IPv6-Adressen kürzen und erweitern',
  text:'Für die Dokumentation des Schulnetzes brauchst du eine Link-Local-Adresse in voller Länge und eine Serveradresse so kurz wie möglich.',
  details:['Ausschreiben: Blöcke zählen, 8 − Anzahl = Nullblöcke hinter ::, dann jeden Block auf vier Ziffern auffüllen.','Kürzen: führende Nullen weg, eine Folge von Nullblöcken einmal durch :: ersetzen. Sind zwei Folgen gleich lang, kürzt man nach RFC 5952 die erste.'],
  code:'fe80::2a0:c9ff:fe14:7\n  Ersetzte Nullblöcke: [[0]]\n  Voll: [[1]]\n\n2001:0db8:0000:0000:0a00:0000:0000:0042\n  Kurz: [[2]]',
  answers:[['3'],['fe80:0000:0000:0000:02a0:c9ff:fe14:0007'],['2001:db8::a00:0:0:42','2001:db8:0:0:a00::42']],
  labels:['Anzahl der durch :: ersetzten Nullblöcke','Vollständige Schreibweise','Kürzeste Schreibweise'],
  solution:'fe80::2a0:c9ff:fe14:7 hat 5 Blöcke, also ersetzt :: 3 Nullblöcke: fe80:0000:0000:0000:02a0:c9ff:fe14:0007. Bei der Serveradresse gibt es zwei gleich lange Nullfolgen; nur eine darf zu :: werden. Empfohlen ist die erste: 2001:db8::a00:0:0:42 (2001:db8:0:0:a00::42 ist ebenfalls gültig).',
  hint:'Auch 2a0 und 7 brauchen führende Nullen: 02a0 und 0007. Und :: darf nur einmal vorkommen.',
  why:'Zwei :: wären mehrdeutig, weil niemand wüsste, wie viele Nullblöcke an jeder Stelle fehlen. Bei a00 darf die Null am Ende nicht entfallen, nur führende Nullen. Prüfe manuell: Gib die Adresse in Python mit „ipaddress.ip_address(…).exploded“ bzw. „.compressed“ aus.'},

{id:'ap1-n9',modules:['m13'],lesson:'m13-l2',level:'mittel',type:'gap',ignoreCase:true,numeric:true,
  title:'IPv6-Präfix für den Schulträger aufteilen',
  text:'Ein Landkreis erhält vom Provider 2001:db8:4c00::/48. Jede Schule bekommt ein /56, jedes Klassen- oder Verwaltungsnetz ein /64. Die Schulen werden ab Teilnetz-ID 00 fortlaufend nummeriert, die erste Schule bekommt also 2001:db8:4c00::/56.',
  details:['Anzahl Teilnetze = 2^(Präfixdifferenz). IPv6 zieht nichts ab, es gibt keinen Broadcast.','Ein /56 legt die ersten 8 Bit des vierten Blocks fest, also die ersten beiden Hex-Ziffern.'],
  code:'/64-Netze im ganzen /48:      [[0]]\n/56-Präfixe für Schulen:      [[1]]\n/64-Netze je Schule:          [[2]]\nBits im Interface-Identifier: [[3]]\nPräfix der 3. Schule:  [[4]]',
  answers:[['65536'],['256'],['256'],['64'],['2001:db8:4c00:200::/56','2001:db8:4c00:0200::/56','2001:0db8:4c00:0200::/56','2001:db8:4c00:200:0:0:0:0/56']],
  labels:['Anzahl /64 im /48','Anzahl /56 im /48','Anzahl /64 je /56','Bits des Interface-Identifiers','Präfix der dritten Schule'],
  solution:'/48 → /64: 2^16 = 65.536 Netze. /48 → /56: 2^8 = 256 Schulen. /56 → /64: 2^8 = 256 Netze je Schule. Interface-Identifier: 128 − 64 = 64 Bit. Schule 1 hat 00, Schule 2 hat 01, Schule 3 hat 02 im oberen Byte des vierten Blocks: 2001:db8:4c00:0200::/56, gekürzt 2001:db8:4c00:200::/56.',
  hint:'Die Zählung beginnt bei 00. Das Schul-Byte steht vorn im vierten Block, dahinter folgen die zwei Hex-Ziffern für die /64-Netze.',
  why:'Weil IPv6 keine Broadcastadresse hat, entfällt das „− 2“ aus IPv4. Ein /56 je Standort ist eine verbreitete Empfehlung und lässt 256 eigene /64-Netze zu. Prüfe manuell: Liste die Teilnetze in Python mit „ipaddress.ip_network(\'2001:db8:4c00::/48\').subnets(new_prefix=56)“ auf.'},

{id:'ap1-n10',modules:['m13'],lesson:'m13-l2',level:'leicht',type:'gap',
  title:'IPv6-Adresstypen zuordnen',
  text:'Auf dem Switch im Medienraum zeigt die Ausgabe von „ip -6 addr“ und dem Paketmitschnitt mehrere IPv6-Adressen. Ordne jede einem Adresstyp zu.',
  details:['fe80::/10 Link-Local, fc00::/7 Unique Local (in der Praxis fd…), 2000::/3 Global Unicast.','ff00::/8 Multicast, ::1 Loopback. Einen Broadcast gibt es in IPv6 nicht.'],
  code:'fe80::1c3a:5bff:fe02:9e1   [[0]]\n2a02:810d:4c0:1e00::25     [[1]]\nfd12:3456:789a:1::10       [[2]]\nff02::1                    [[3]]\n::1                        [[4]]',
  answers:[['Link-Local'],['Global Unicast'],['Unique Local'],['Multicast'],['Loopback']],
  choices:[['Link-Local','Global Unicast','Unique Local','Multicast','Loopback','Broadcast'],['Link-Local','Global Unicast','Unique Local','Multicast','Loopback','Broadcast'],['Link-Local','Global Unicast','Unique Local','Multicast','Loopback','Broadcast'],['Link-Local','Global Unicast','Unique Local','Multicast','Loopback','Broadcast'],['Link-Local','Global Unicast','Unique Local','Multicast','Loopback','Broadcast']],
  labels:['Typ von fe80::1c3a:5bff:fe02:9e1','Typ von 2a02:810d:4c0:1e00::25','Typ von fd12:3456:789a:1::10','Typ von ff02::1','Typ von ::1'],
  solution:'fe80:: Link-Local. 2a02:… beginnt mit binär 001 und gehört zu 2000::/3, also Global Unicast. fd12:… liegt in fc00::/7, Unique Local. ff02::1 ist die Multicastgruppe aller Knoten im Segment. ::1 ist Loopback.',
  hint:'Schau nur auf die ersten Hex-Ziffern: fe8, fd, ff, 2 oder 3 am Anfang.',
  why:'ff02::1 übernimmt die Rolle, die bei IPv4 der Broadcast hatte. Dafür ist sie eine Multicastadresse, die alle Knoten im Segment abonnieren. Prüfe manuell: Führe „ping -6 ff02::1%eth0“ (Linux) aus und sieh, wer im Segment antwortet.'},

{id:'ap1-n11',modules:['m19'],lesson:'m19-l1',level:'leicht',type:'gap',numeric:true,tolerance:0.01,
  title:'GB gegen GiB bei der neuen SSD',
  text:'Ein Kollege beschwert sich: Die neue SSD mit 512 GB zeigt Windows mit weniger Speicher an. Außerdem soll ein Scan von 3,5 MiB in Byte angegeben werden. Runde die GiB auf zwei Nachkommastellen, die Byte sind ganzzahlig.',
  details:['1 GB = 10^9 Byte, 1 GiB = 2^30 = 1.073.741.824 Byte.','1 MiB = 2^20 = 1.048.576 Byte.'],
  code:'512 GB  = [[0]] GiB\n3,5 MiB = [[1]] Byte',
  answers:[['476,84'],['3670016']],
  labels:['512 GB in GiB','3,5 MiB in Byte'],
  solution:'512 × 10^9 Byte ÷ 2^30 = 476,837… ≈ 476,84 GiB. 3,5 × 1.048.576 = 3.670.016 Byte.',
  hint:'Rechne zuerst in Byte um, dann teile durch die Binäreinheit. Nicht einfach durch 1,024 teilen.',
  why:'Die SSD ist nicht kleiner: Hersteller zählen in SI-Präfixen (10^9), Windows zeigt Binärwerte (2^30) und schreibt dabei nur „GB“. Prüfe manuell: Vergleiche in den Laufwerkseigenschaften die Byte-Zahl mit der GB-Anzeige.'},

{id:'ap1-n12',modules:['m19'],lesson:'m19-l2',level:'mittel',type:'gap',numeric:true,
  title:'Lernvideo-Paket über 100 Mbit/s',
  text:'Die Schule lädt ein Lernvideo-Paket von 2,5 GB (dezimal) vom Medienserver. Die Leitung hat 100 Mbit/s, effektiv nutzbar sind 80 %. Gib die Dauer in ganzen Sekunden und als Minuten plus Sekunden an.',
  details:['GB ist hier dezimal: 2,5 GB = 2,5 × 10^9 Byte. Ein Byte hat 8 Bit.','Erst die Rate auf 80 % senken, dann teilen: Zeit = Datenmenge ÷ Rate.'],
  code:'Datenmenge:      [[0]] Mbit\nEffektive Rate:  [[1]] Mbit/s\nDauer:           [[2]] s\n                = [[3]] min [[4]] s',
  answers:[['20000'],['80'],['250'],['4'],['10']],
  labels:['Datenmenge in Mbit','Effektive Rate in Mbit/s','Dauer in Sekunden','Volle Minuten','Restsekunden'],
  solution:'2,5 GB = 2.500 MB = 20.000 Mbit. Effektive Rate 100 × 0,8 = 80 Mbit/s. 20.000 ÷ 80 = 250 s = 4 min 10 s.',
  hint:'Byte zu Bit ist × 8. Ohne den Faktor 8 kommst du auf ein Achtel der echten Zeit.',
  why:'Datenmengen stehen in Byte, Raten in Bit pro Sekunde. Deshalb steht in jeder Übertragungsrechnung ein Faktor 8. Prüfe manuell: Lade eine große Datei und vergleiche die Dauer mit deiner Rechnung, zum Beispiel mit „curl -o /dev/null -w \'%{time_total}\' URL“.'},

{id:'ap1-n13',modules:['m19'],lesson:'m19-l2',level:'schwer',type:'gap',numeric:true,tolerance:0.01,
  title:'Nächtliches Backup in GiB',
  text:'Das Backupprogramm meldet 180 GiB, die nachts über eine 250-Mbit/s-Leitung ins Rechenzentrum gehen. Effektiv nutzbar sind 90 %. Gib die Byte ganzzahlig an, Sekunden und Stunden jeweils auf zwei Nachkommastellen gerundet.',
  details:['GiB ist binär: 1 GiB = 2^30 Byte. Mbit/s ist dezimal: 1 Mbit/s = 10^6 Bit/s.','Effektive Rate = 250 × 0,9 Mbit/s. Zeit = Byte × 8 ÷ Rate in Bit/s.','Stunden = Sekunden ÷ 3600.'],
  code:'Datenmenge:      [[0]] Byte\nEffektive Rate:  [[1]] Mbit/s\nDauer:           [[2]] s\n                = [[3]] h',
  answers:[['193273528320'],['225'],['6871,95'],['1,91']],
  labels:['Datenmenge in Byte','Effektive Rate in Mbit/s','Dauer in Sekunden','Dauer in Stunden'],
  solution:'180 × 2^30 = 193.273.528.320 Byte = 1.546.188.226.560 Bit. Effektive Rate 250 × 0,9 = 225 Mbit/s = 225.000.000 Bit/s. 1.546.188.226.560 ÷ 225.000.000 = 6.871,947… ≈ 6.871,95 s. 6.871,95 ÷ 3.600 = 1,9089… ≈ 1,91 h.',
  hint:'Hier mischen sich Binärpräfix (GiB) und Dezimalpräfix (Mbit/s). Rechne beides in die Grundeinheit um, bevor du teilst.',
  why:'Wer 180 GiB als 180 × 10^9 Byte rechnet, kommt auf 6.400 s und unterschätzt das Backup um rund 8 Minuten. Bei Leitungen gilt immer das SI-Präfix. Prüfe manuell: Vergleiche die Dauer im Backup-Protokoll mit deiner Rechnung.'},

{id:'ap1-n14',modules:['m19'],lesson:'m19-l3',level:'leicht',type:'gap',numeric:true,ignoreCase:true,
  title:'Zahlensysteme im Paketmitschnitt',
  text:'Im Paketmitschnitt der Schul-Firewall stehen Werte in verschiedenen Zahlensystemen. Das erste Oktett der Adresse 172.16.5.9 soll binär und hexadezimal notiert werden, der Zielport steht als 0x01F4 da, das letzte Maskenoktett binär als 11110000.',
  details:['Dezimal → binär: Stellenwerte 128, 64, 32, 16, 8, 4, 2, 1 von links prüfen.','Binär → hex: Vierergruppen bilden, jede Gruppe ist eine Hex-Ziffer (A = 10 … F = 15).','Hex → dezimal: Stellenwerte 256, 16, 1.'],
  code:'172 dezimal  = [[0]] binär\n172 dezimal  = [[1]] hex\n0x01F4       = [[2]] dezimal\n11110000     = [[3]] dezimal',
  answers:[['10101100'],['AC','0xAC'],['500'],['240']],
  labels:['172 binär','172 hexadezimal','0x01F4 dezimal','11110000 dezimal'],
  solution:'172 = 128 + 32 + 8 + 4 → 10101100. Vierergruppen 1010 | 1100 → A | C → AC. 0x01F4 = 1 × 256 + 15 × 16 + 4 = 500. 11110000 = 128 + 64 + 32 + 16 = 240.',
  hint:'Bei 0x01F4: F steht an der 16er-Stelle und ist 15 wert.',
  why:'Port 500 ist der UDP-Port von IKE für IPsec-VPNs. Hexwerte im Mitschnitt sind Bytefolgen, die man in Vierergruppen direkt lesen kann. Prüfe manuell: Stelle den Windows-Rechner auf „Programmierer“ um und gib die Werte dort ein.'},

{id:'ap1-n15',modules:['m19'],lesson:'m19-l4',level:'mittel',type:'gap',numeric:true,tolerance:0.01,
  title:'Stromkosten im PC-Raum',
  text:'Im PC-Raum einer Berufsschule laufen 28 PCs je 7 Stunden an 190 Schultagen mit je 95 W. In den übrigen 17 Stunden dieser Tage ziehen sie im Standby je 2 W. Der Strompreis liegt bei 0,34 € pro kWh. Betrachte nur die 190 Schultage. Runde Euro auf zwei Nachkommastellen.',
  details:['Energie in Wh = Anzahl × Leistung in W × Stunden pro Tag × Tage.','Wh ÷ 1.000 = kWh, erst dann mit dem Preis multiplizieren.'],
  code:'Betrieb:  [[0]] kWh  = [[1]] €\nStandby:  [[2]] kWh  = [[3]] €',
  answers:[['3537,8'],['1202,85'],['180,88'],['61,50']],
  labels:['Energie im Betrieb in kWh','Kosten im Betrieb in Euro','Energie im Standby in kWh','Kosten im Standby in Euro'],
  solution:'Betrieb: 28 × 95 W × 7 h × 190 = 3.537.800 Wh = 3.537,8 kWh; × 0,34 € = 1.202,852 € ≈ 1.202,85 €. Standby: 28 × 2 W × 17 h × 190 = 180.880 Wh = 180,88 kWh; × 0,34 € = 61,4992 € ≈ 61,50 €.',
  hint:'Watt mal Stunden ergibt Wattstunden. Teile durch 1.000, bevor du mit dem kWh-Preis rechnest.',
  why:'Der Standby kostet hier rund 5 % zusätzlich; eine schaltbare Steckdosenleiste spart diesen Betrag ganz ein. Prüfe manuell: Miss einen PC mit einem Energiemessgerät im Betrieb und im Standby und rechne mit deinen Messwerten nach.'}
];
W.add('ap1',tasks_ap1_net);
var tasks_ap1_calc=[
  {id:'ap1-c1',modules:['m17'],lesson:'m17-l1',level:'leicht',type:'gap',numeric:true,
    title:'Vorwärtsrechnung für den Druckerumzug',
    text:'Die IT zieht die Etagendrucker in neue Räume um. Der Projektstart ist Tag 0. Berechne die frühesten Zeitpunkte in Tagen.',
    details:['Der Startvorgang beginnt mit FAZ = 0. Es gilt FEZ = FAZ + D.','Hat ein Vorgang mehrere Vorgänger, kann er erst starten, wenn alle fertig sind.'],
    code:'Vorgang              Dauer  Vorgänger\nA Bestand aufnehmen     3    –\nB Netzdosen setzen     5    A\nC Treiber verteilen    2    A\nD Drucker aufstellen   4    B, C\n\nFEZ von B:  [[0]]\nFEZ von C:  [[1]]\nFAZ von D:  [[2]]\nFEZ von D:  [[3]]',
    answers:[['8'],['5'],['8'],['12']],
    labels:['FEZ von B','FEZ von C','FAZ von D','FEZ von D'],
    solution:'A: FAZ 0, FEZ 0 + 3 = 3. B: FAZ 3, FEZ 3 + 5 = 8. C: FAZ 3, FEZ 3 + 2 = 5. D hat die Vorgänger B und C: FAZ = MAX(8; 5) = 8, FEZ = 8 + 4 = 12. Das Projekt dauert also 12 Tage.',
    hint:'Bei D zählt der größte FEZ der Vorgänger, nicht der kleinste und nicht die Summe.',
    why:'In der Vorwärtsrechnung gilt bei mehreren Vorgängern das Maximum: Die Drucker kann erst jemand aufstellen, wenn die Netzdosen gesetzt und die Treiber verteilt sind. Mit FAZ 0 ist der FEZ des letzten Vorgangs direkt die Projektdauer. Prüfe manuell: Zeichne die vier Knoten mit FAZ, D und FEZ auf Papier und vergleiche.'},

  {id:'ap1-c2',modules:['m17'],lesson:'m17-l2',level:'mittel',type:'gap',numeric:true,
    title:'Puffer im WLAN-Ausbau',
    text:'Im Lager wird das WLAN erneuert. Die Vorwärtsrechnung ist schon fertig. Rechne rückwärts, bestimme die Puffer von C und D und wähle den kritischen Pfad. Alle Werte in Tagen.',
    details:['Beim letzten Vorgang gilt SEZ = FEZ. Rückwärts gilt SAZ = SEZ − D, bei mehreren Nachfolgern das Minimum.','GP = SAZ − FAZ. FP = kleinster FAZ der Nachfolger − eigener FEZ.'],
    code:'Vorg.            D  Vorg.  FAZ  FEZ\nA Ausleuchtung    4  –       0    4\nB Kabel ziehen    6  A       4   10\nC Halter bohren   3  A       4    7\nD APs montieren   2  C       7    9\nE Abnahme         5  B, D   10   15\n\nSAZ von C:         [[0]]\nGP von C:          [[1]]\nFP von C:          [[2]]\nFP von D:          [[3]]\nSEZ von A:         [[4]]\nKritischer Pfad:   [[5]]',
    answers:[['5'],['1'],['0'],['1'],['4'],['A–B–E']],
    labels:['SAZ von C','Gesamtpuffer von C','Freier Puffer von C','Freier Puffer von D','SEZ von A','Kritischer Pfad'],
    choices:[null,null,null,null,null,['A–B–E','A–C–D–E','A–B–C–D–E','A–E']],
    solution:'E: SEZ = FEZ = 15, SAZ = 10. D: SEZ 10, SAZ 8. B: SEZ 10, SAZ 4. C: SEZ = SAZ(D) = 8, SAZ = 8 − 3 = 5. A: SEZ = MIN(4; 5) = 4, SAZ 0. GP(C) = 5 − 4 = 1. FP(C) = FAZ(D) − FEZ(C) = 7 − 7 = 0. FP(D) = FAZ(E) − FEZ(D) = 10 − 9 = 1. GP = 0 haben A, B und E, also ist A–B–E der kritische Pfad.',
    hint:'Rückwärts nimmst du bei A das Minimum der SAZ von B und C. Beim freien Puffer vergleichst du mit dem FAZ des Nachfolgers, nicht mit dem eigenen SAZ.',
    why:'C hat einen Gesamtpuffer von einem Tag, aber keinen freien Puffer. Verschiebt sich C, rutscht D sofort mit. Den einen Tag teilen sich C und D, erst D gibt ihn wirklich frei. Die Probe stimmt: SAZ von A ist 0, und A–B–E läuft lückenlos durch mit 4 + 6 + 5 = 15. Prüfe manuell: Trage alle Knoten vollständig in ein Netzplanschema ein und kontrolliere, dass GP auch als SEZ − FEZ herauskommt.'},

  {id:'ap1-c3',modules:['m17'],lesson:'m17-l2',level:'schwer',type:'gap',numeric:true,
    title:'Verzögerung bei der Serverumstellung',
    text:'Bei der Umstellung auf einen neuen Fileserver meldet das Team: Vorgang B dauert 4 Tage länger als geplant. Wie wirkt sich das auf das Projektende aus? Alle Werte in Tagen, Start bei Tag 0.',
    details:['Rechne zuerst den Plan ohne Verzögerung vorwärts und rückwärts.','Vom Gesamtpuffer wird die Verzögerung zuerst aufgezehrt. Nur der Rest verschiebt das Projektende.'],
    code:'Vorgang             D  Vorgänger\nA Konzept           2  –\nB Hardware liefern  4  A\nC Daten migrieren   7  A\nD Rack einbauen     2  B\nE Umschalten        2  C, D\n\nGeplante Projektdauer:   [[0]]\nGP von B:                [[1]]\nFP von B:                [[2]]\nNeue Projektdauer:       [[3]]\nVerschiebung Projektende:[[4]]',
    answers:[['11'],['1'],['0'],['14'],['3']],
    labels:['Geplante Projektdauer','Gesamtpuffer von B','Freier Puffer von B','Neue Projektdauer','Verschiebung des Projektendes'],
    solution:'Vorwärts: A 0–2, B 2–6, C 2–9, D 6–8, E FAZ = MAX(9; 8) = 9, FEZ 11. Rückwärts: E SAZ 9, C SAZ 2, D SEZ 9, SAZ 7, B SEZ 7, SAZ 3. GP(B) = 3 − 2 = 1, FP(B) = FAZ(D) − FEZ(B) = 6 − 6 = 0. Mit 8 statt 4 Tagen: B endet an Tag 10, D an Tag 12, E läuft von 12 bis 14. Die Verzögerung von 4 Tagen minus 1 Tag Gesamtpuffer verschiebt das Ende um 3 Tage.',
    hint:'Nur der Teil der Verzögerung, der über den Gesamtpuffer von B hinausgeht, schlägt auf das Projektende durch.',
    why:'Der Gesamtpuffer sagt, wie weit sich ein Vorgang verschieben darf, ohne das Projektende zu gefährden. Hier ist es ein Tag, die übrigen drei Tage kommen beim Projektende an. Danach liegt der kritische Pfad auf A–B–D–E statt auf A–C–E. Prüfe manuell: Rechne den Netzplan mit Dauer 8 für B komplett neu und vergleiche den FEZ von E.'},

  {id:'ap1-c4',modules:['m17'],lesson:'m17-l3',level:'mittel',type:'gap',numeric:true,
    title:'Drei-Punkt-Schätzung für die Ticketmigration',
    text:'Das alte Ticketsystem soll abgelöst werden. Für das Arbeitspaket „Daten migrieren“ schätzt das Team den Aufwand in Personentagen (PT). Fünf Personen arbeiten parallel, die Aufgabe ist teilbar. Ein PT hat 8 Stunden, eine Stunde kostet intern 70 €.',
    details:['PERT: tE = (O + 4 × M + P) / 6.','Personentage geteilt durch Personen ergibt Arbeitstage. Für die Kosten rechnest du PT × Stunden je PT × Stundensatz.'],
    code:'optimistisch    O = 18 PT\nwahrscheinlich  M = 24 PT\npessimistisch   P = 36 PT\n\nErwarteter Aufwand tE:   [[0]] PT\nDauer bei 5 Personen:    [[1]] Arbeitstage\nKosten:                  [[2]] €',
    answers:[['25'],['5'],['14.000']],
    labels:['Erwarteter Aufwand in Personentagen','Dauer in Arbeitstagen','Kosten in Euro'],
    solution:'tE = (18 + 4 × 24 + 36) / 6 = (18 + 96 + 36) / 6 = 150 / 6 = 25 PT. Dauer: 25 PT / 5 Personen = 5 Arbeitstage. Kosten: 25 PT × 8 h × 70 €/h = 14.000 €.',
    hint:'Gewichte den wahrscheinlichen Wert vierfach und teile durch 6, nicht durch 3.',
    why:'Die Drei-Punkt-Schätzung zieht den Wert zum wahrscheinlichen Fall, berücksichtigt aber das Risiko des pessimistischen Werts. Mehr Personen verkürzen nur die Dauer, der Aufwand und damit die Kosten bleiben gleich. Das gilt nur, wenn sich die Arbeit wirklich teilen lässt. Prüfe manuell: Rechne die Schätzung in einer Tabellenkalkulation mit =(B1+4*B2+B3)/6 nach.'},

  {id:'ap1-c5',modules:['m17'],lesson:'m17-l4',level:'schwer',type:'gap',numeric:true,
    title:'Kompletter Netzplan: neues Schulungsnetz',
    text:'Für den Schulungsraum wird ein eigenes Netz aufgebaut. Rechne den Netzplan vollständig vorwärts und rückwärts und trage die gefragten Werte ein. Start bei Tag 0, alle Werte in Tagen.',
    details:['Vorwärts: FAZ = größter FEZ der Vorgänger. Rückwärts: SEZ = kleinster SAZ der Nachfolger, beim letzten Vorgang SEZ = FEZ.','GP = SAZ − FAZ, FP = kleinster FAZ der Nachfolger − eigener FEZ.'],
    code:'Vorgang            D  Vorgänger\nA Planung           2  –\nB Switches konf.    5  A\nC Kabel verlegen    3  A\nD VLANs einrichten  4  B, C\nE Clients aufsetz.  5  C\nF Abnahme           3  D, E\n\nProjektdauer:      [[0]]\nFAZ von D:         [[1]]\nFAZ von F:         [[2]]\nSAZ von C:         [[3]]\nGP von C:          [[4]]\nFP von C:          [[5]]\nGP von E:          [[6]]\nKritischer Pfad:   [[7]]',
    answers:[['14'],['7'],['11'],['3'],['1'],['0'],['1'],['A–B–D–F']],
    labels:['Projektdauer','FAZ von D','FAZ von F','SAZ von C','Gesamtpuffer von C','Freier Puffer von C','Gesamtpuffer von E','Kritischer Pfad'],
    choices:[null,null,null,null,null,null,null,['A–B–D–F','A–C–E–F','A–C–D–F','A–B–E–F']],
    solution:'Vorwärts: A 0–2, B 2–7, C 2–5, D FAZ = MAX(7; 5) = 7, FEZ 11, E 5–10, F FAZ = MAX(11; 10) = 11, FEZ 14. Rückwärts: F SEZ 14, SAZ 11. D SEZ 11, SAZ 7. E SEZ 11, SAZ 6. B SEZ 7, SAZ 2. C SEZ = MIN(SAZ D 7; SAZ E 6) = 6, SAZ 3. A SEZ = MIN(2; 3) = 2, SAZ 0. GP(C) = 3 − 2 = 1, FP(C) = MIN(7; 5) − 5 = 0, GP(E) = 6 − 5 = 1. Kritischer Pfad A–B–D–F, Probe: 2 + 5 + 4 + 3 = 14.',
    hint:'C hat zwei Nachfolger (D und E). Rückwärts nimmst du für C den kleineren SAZ, für den freien Puffer den kleineren FAZ.',
    why:'Der Zweig über C und E hat einen Tag Gesamtpuffer, den sich beide teilen. C hat keinen freien Puffer, weil E direkt an C anschließt. Die Probe stimmt: SAZ von A ist 0, und die kritische Kette läuft lückenlos von A bis F. Prüfe manuell: Zeichne den Netzplan mit allen sechs Knoten im Schema FAZ | D | FEZ / SAZ | GP | SEZ und markiere den kritischen Pfad.'},

  {id:'ap1-c6',modules:['m18'],lesson:'m18-l1',level:'mittel',type:'gap',numeric:true,
    title:'Nutzwertanalyse für ein Ticketsystem',
    text:'Die Firma wählt zwischen zwei Ticketsystemen. Berechne die Nutzwerte. Punkte gehen von 1 bis 10. Gib die Werte mit zwei Nachkommastellen an.',
    details:['Teilnutzwert = Punkte × Gewichtung (35 % = 0,35).','Der Gesamtnutzwert ist die Summe der Teilnutzwerte. Der höhere Wert gewinnt.'],
    code:'Kriterium        Gew.  A: Pkt  B: Pkt\nFunktionsumfang  35 %     8       6\nSupport          25 %     5       9\nBedienbarkeit    25 %     7       6\nDatenschutz      15 %     6       8\n\nTeilnutzwert A, Funktionsumfang: [[0]]\nGesamtnutzwert A:                [[1]]\nGesamtnutzwert B:                [[2]]\nEmpfehlung:                      [[3]]',
    answers:[['2,80'],['6,70'],['7,05'],['Anbieter B']],
    labels:['Teilnutzwert A Funktionsumfang','Gesamtnutzwert A','Gesamtnutzwert B','Empfehlung'],
    choices:[null,null,null,['Anbieter A','Anbieter B','Gleichstand']],
    solution:'A: 8 × 0,35 = 2,80; 5 × 0,25 = 1,25; 7 × 0,25 = 1,75; 6 × 0,15 = 0,90; Summe 6,70. B: 6 × 0,35 = 2,10; 9 × 0,25 = 2,25; 6 × 0,25 = 1,50; 8 × 0,15 = 1,20; Summe 7,05. B hat den höheren Nutzwert.',
    hint:'Multipliziere jede Punktzahl mit ihrem Gewicht, bevor du addierst. Die Summe der Gewichte ist 100 %, das ist deine Probe.',
    why:'A punktet beim stärksten Kriterium, B holt das beim Support und Datenschutz mehr als auf. Ungewichtet stünde es 26 zu 29, die Rangfolge ist hier gleich, aber der Abstand täuscht. Die Gewichte sind subjektiv; bei knappen Ergebnissen gehören die Kosten mit in die Entscheidung. Prüfe manuell: Lege die Tabelle in einer Tabellenkalkulation an und rechne mit SUMMENPRODUKT nach.'},

  {id:'ap1-c7',modules:['m18'],lesson:'m18-l1',level:'leicht',type:'gap',numeric:true,
    title:'Fehlendes Gewicht in der Nutzwertanalyse',
    text:'In der Bewertung eines Cloud-Speichers fehlt das Gewicht für „Datenschutz“. Ergänze es und berechne die Nutzwerte für den Anbieter.',
    details:['Die Gewichte müssen zusammen 100 % ergeben.','Teilnutzwert = Punkte × Gewicht als Dezimalzahl.'],
    code:'Kriterium     Gew.   Punkte\nPreis         30 %     6\nSpeicher      25 %     8\nDatenschutz   [[0]] %  7\nSupport       15 %     9\n\nTeilnutzwert Datenschutz:  [[1]]\nGesamtnutzwert:            [[2]]',
    answers:[['30'],['2,1'],['7,25']],
    labels:['Gewicht Datenschutz in Prozent','Teilnutzwert Datenschutz','Gesamtnutzwert'],
    solution:'Gewicht: 100 − 30 − 25 − 15 = 30 %. Teilnutzwert Datenschutz: 7 × 0,30 = 2,10. Gesamt: 1,80 + 2,00 + 2,10 + 1,35 = 7,25.',
    hint:'Zieh die bekannten Gewichte von 100 % ab und rechne mit 0,30, nicht mit 30.',
    why:'Die Summe der Gewichte von 100 % ist die Probe, die in der Prüfung oft eigens Punkte bringt. Erst damit sind die Nutzwerte zweier Anbieter vergleichbar. Prüfe manuell: Addiere die Gewichtsspalte und die Teilnutzwerte mit dem Taschenrechner.'},

  {id:'ap1-c8',modules:['m18'],lesson:'m18-l2',level:'mittel',type:'gap',numeric:true,tolerance:0.01,
    title:'Bezugspreis für 25 Notebooks',
    text:'Für neue Azubis bestellt die IT 25 Notebooks zu je 899,00 € netto. Der Händler gibt 12 % Rabatt und 3 % Skonto. Die Fracht kostet pauschal 185,00 €. Rechne nach dem Kalkulationsschema und runde jeden Betrag auf 2 Nachkommastellen.',
    details:['Listeneinkaufspreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis.','Skonto rechnest du vom Zieleinkaufspreis. Auf die Fracht gibt es kein Skonto.'],
    code:'Listeneinkaufspreis   22.475,00 €\n− Rabatt 12 %\n= Zieleinkaufspreis   [[0]] €\n− Skonto 3 %          [[1]] €\n= Bareinkaufspreis    [[2]] €\n+ Bezugskosten           185,00 €\n= Bezugspreis         [[3]] €\n\nBezugspreis je Gerät: [[4]] €',
    answers:[['19.778,00'],['593,34'],['19.184,66'],['19.369,66'],['774,79']],
    labels:['Zieleinkaufspreis','Skontobetrag','Bareinkaufspreis','Bezugspreis','Bezugspreis je Gerät'],
    solution:'Rabatt: 22.475,00 × 12 % = 2.697,00 €, Zieleinkaufspreis 19.778,00 €. Skonto: 19.778,00 × 3 % = 593,34 €, Bareinkaufspreis 19.184,66 €. Plus 185,00 € Fracht ergibt 19.369,66 €. Je Gerät 19.369,66 / 25 = 774,79 € (774,7864 gerundet).',
    hint:'Das Skonto bezieht sich auf den Preis nach Rabatt, nicht auf den Listenpreis. Die Fracht kommt erst danach dazu.',
    why:'Rabatt und Skonto wirken nacheinander, deshalb sind 12 % und 3 % nicht einfach 15 % vom Listenpreis. Die Fracht ist nicht skontofähig und kommt erst nach dem Skontoabzug hinzu. Gerechnet wird netto, weil die Umsatzsteuer für das Unternehmen ein durchlaufender Posten ist. Prüfe manuell: Baue das Schema in einer Tabellenkalkulation nach und runde mit RUNDEN(…;2).'},

  {id:'ap1-c9',modules:['m18'],lesson:'m18-l2',level:'schwer',type:'gap',numeric:true,tolerance:0.01,
    title:'Angebotsvergleich für zehn Switches',
    text:'Für den Netzausbau werden 10 Switches gebraucht. Händler A nennt Nettopreise, Händler B einen Bruttopreis inklusive 19 % Umsatzsteuer und liefert frei Haus. Vergleiche die Bezugspreise netto. Runde alle Beträge auf 2 Nachkommastellen.',
    details:['Rechne B zuerst auf netto um: brutto / 1,19.','Dann für beide: Listenpreis − Rabatt − Skonto (vom Zieleinkaufspreis) + Bezugskosten.'],
    code:'           A                 B\nPreis/St.  1.150,00 € netto  1.297,10 € brutto\nRabatt     10 %              5 %\nSkonto     2 %               3 %\nFracht     120,00 €          frei Haus\n\nBezugspreis A:          [[0]] €\nNettopreis B je Stück:  [[1]] €\nBezugspreis B:          [[2]] €\nGünstiger ist:          [[3]]\nPreisvorteil:           [[4]] €',
    answers:[['10.263,00'],['1.090,00'],['10.044,35'],['Händler B'],['218,65']],
    labels:['Bezugspreis A','Nettopreis B je Stück','Bezugspreis B','Günstigeres Angebot','Preisvorteil'],
    choices:[null,null,null,['Händler A','Händler B','Beide gleich'],null],
    solution:'A: 11.500,00 − 10 % = 10.350,00; − 2 % Skonto 207,00 = 10.143,00; + 120,00 Fracht = 10.263,00 €. B: 1.297,10 / 1,19 = 1.090,00 € netto; 10.900,00 − 5 % = 10.355,00; − 3 % Skonto 310,65 = 10.044,35 €, keine Fracht. B ist um 10.263,00 − 10.044,35 = 218,65 € günstiger.',
    hint:'Vergleiche nur Nettopreise. Teile den Bruttopreis durch 1,19, statt 19 % abzuziehen.',
    why:'Wer den Bruttopreis von B unverändert einsetzt, landet bei 11.952,78 € und entscheidet sich falsch für A. Für ein vorsteuerabzugsberechtigtes Unternehmen ist die Umsatzsteuer kein Kostenfaktor. Auch 19 % vom Brutto abzuziehen ist falsch, das ergibt 1.050,65 € statt 1.090,00 €. Prüfe manuell: Rechne beide Spalten in einer Tabellenkalkulation nach und vergleiche die Bezugspreise.'},

  {id:'ap1-c10',modules:['m18'],lesson:'m18-l3',level:'mittel',type:'gap',numeric:true,
    title:'Amortisation einer Monitoring-Lösung',
    text:'Eine Monitoring-Lösung kostet einmalig 36.300 €. Sie spart jährlich 15.600 € an Bereitschaftsstunden, verursacht aber 2.400 € Wartung pro Jahr. Wann hat sie sich bezahlt gemacht?',
    details:['Jährlicher Rückfluss = Einsparung − laufende Kosten.','Amortisationsdauer = Investition / jährlicher Rückfluss. Die Nachkommastellen mal 12 ergeben Monate.'],
    code:'Jährlicher Rückfluss:   [[0]] €\nAmortisationsdauer:     [[1]] Jahre\n                      = [[2]] Jahre und [[3]] Monate',
    answers:[['13.200'],['2,75'],['2'],['9']],
    labels:['Jährlicher Rückfluss','Amortisationsdauer in Jahren','Volle Jahre','Restliche Monate'],
    solution:'Rückfluss: 15.600 − 2.400 = 13.200 € pro Jahr. Amortisation: 36.300 / 13.200 = 2,75 Jahre. 0,75 × 12 = 9 Monate, also 2 Jahre und 9 Monate.',
    hint:'Zieh die Wartung von der Einsparung ab, bevor du teilst. 0,75 Jahre sind nicht 7 oder 75 Monate.',
    why:'Laufende Kosten mindern den Rückfluss. Ohne die Wartung käme man auf rund 2,33 Jahre und würde die Lösung zu günstig darstellen. Je kürzer die Amortisationsdauer, desto geringer das Risiko der Investition. Prüfe manuell: Summiere in einer Tabelle die Rückflüsse Jahr für Jahr und schau, wann 36.300 € überschritten werden.'},

  {id:'ap1-c11',modules:['m20'],lesson:'m20-l1',level:'mittel',type:'gap',numeric:true,
    title:'ABC-Analyse des IT-Einkaufs',
    text:'Die Einkaufsabteilung will wissen, wo sich Verhandlungen lohnen. Ordne die Positionen nach der ABC-Analyse ein. Grenzen laut Lektion: kumuliert bis 80 % = A, bis 95 % = B, Rest = C.',
    details:['Jahreswert = Menge × Preis. Sortiere absteigend nach Jahreswert.','Berechne den Anteil am Gesamtwert und kumuliere ihn. Die kumulierte Spalte entscheidet über die Klasse.'],
    code:'Position    Menge  Preis\nServer          4  9.000 €\nNotebooks      20  1.200 €\nLizenzen       60    160 €\nMonitore       40    140 €\nDockingst.     16    200 €\nZubehör       320      5 €\n\nGesamtwert:              [[0]] €\nkumuliert bis Lizenzen:  [[1]] %\nKlasse Notebooks:        [[2]]\nKlasse Lizenzen:         [[3]]\nKlasse Monitore:         [[4]]\nKlasse Dockingstationen: [[5]]',
    answers:[['80.000'],['87'],['A'],['B'],['B'],['C']],
    labels:['Gesamtwert','Kumulierter Anteil bis Lizenzen','Klasse Notebooks','Klasse Lizenzen','Klasse Monitore','Klasse Dockingstationen'],
    choices:[null,null,['A','B','C'],['A','B','C'],['A','B','C'],['A','B','C']],
    solution:'Jahreswerte absteigend: Server 36.000 (45 %), Notebooks 24.000 (30 %), Lizenzen 9.600 (12 %), Monitore 5.600 (7 %), Dockingstationen 3.200 (4 %), Zubehör 1.600 (2 %). Gesamt 80.000 €. Kumuliert: 45, 75, 87, 94, 98, 100 %. Also Server und Notebooks A, Lizenzen und Monitore B, Dockingstationen und Zubehör C.',
    hint:'Sortiere nach dem Jahreswert, nicht nach der Menge, und lies die Klasse an der kumulierten Spalte ab.',
    why:'Zwei Positionen binden 75 % des Werts. Dort lohnen Angebotsvergleich und Verhandlung. Das Zubehör ist mengenmäßig die größte Position, aber wertmäßig ein C-Gut, für das sich ein Rahmenvertrag eignet. Prüfe manuell: Sortiere die Tabelle in einer Tabellenkalkulation nach Jahreswert und bilde die kumulierte Summe.'},

  {id:'ap1-c12',modules:['m20'],lesson:'m20-l2',level:'leicht',type:'gap',numeric:true,
    title:'Break-even für einen Backup-Dienst',
    text:'Ein Systemhaus bietet einen Backup-Dienst für 39 € pro Kunde und Monat an. Je Kunde entstehen 12 € variable Kosten für Speicher und Lizenz. Die Fixkosten betragen 18.900 € im Monat.',
    details:['Deckungsbeitrag je Kunde = Preis − variable Kosten je Kunde.','Break-even-Menge = Fixkosten / Deckungsbeitrag je Kunde.'],
    code:'Deckungsbeitrag je Kunde:  [[0]] €\nBreak-even-Menge:          [[1]] Kunden',
    answers:[['27'],['700']],
    labels:['Deckungsbeitrag je Kunde','Break-even-Menge'],
    solution:'db = 39 − 12 = 27 €. Break-even = 18.900 / 27 = 700 Kunden. Ab dem 701. Kunden entsteht Gewinn.',
    hint:'Teile die Fixkosten durch den Deckungsbeitrag, nicht durch den Preis.',
    why:'Jeder Kunde trägt nach Abzug seiner variablen Kosten 27 € zur Deckung der Fixkosten bei. Bei 700 Kunden sind die Fixkosten genau gedeckt. Prüfe manuell: Setze 700 Kunden ein: 700 × 39 = 27.300 € Erlös gegen 18.900 + 700 × 12 = 27.300 € Kosten.'},

  {id:'ap1-c13',modules:['m20'],lesson:'m20-l3',level:'mittel',type:'gap',numeric:true,
    title:'Abschreibung und TCO eines Servers',
    text:'Ein Server kostet 14.400 € netto. Er wird 4 Jahre genutzt und danach für 2.400 € verkauft. Pro Jahr fallen 900 € Wartung und 650 € Strom an. Der Restwert mindert die TCO.',
    details:['Lineare AfA = (Anschaffungswert − Restwert) / Nutzungsdauer. Der Buchwert sinkt jedes Jahr um die AfA.','TCO = Anschaffung + alle laufenden Kosten über 4 Jahre − Restwert.'],
    code:'Jährliche AfA:             [[0]] €\nBuchwert Ende Jahr 3:      [[1]] €\nTCO über 4 Jahre:          [[2]] €',
    answers:[['3.000'],['5.400'],['18.200']],
    labels:['Jährliche Abschreibung','Buchwert am Ende von Jahr 3','TCO über 4 Jahre'],
    solution:'AfA = (14.400 − 2.400) / 4 = 3.000 € pro Jahr. Buchwert nach 3 Jahren: 14.400 − 3 × 3.000 = 5.400 €. TCO: 14.400 + 4 × (900 + 650) − 2.400 = 14.400 + 6.200 − 2.400 = 18.200 €.',
    hint:'Zieh bei der AfA den Restwert vor dem Teilen ab. Die laufenden Kosten fallen in jedem der 4 Jahre an.',
    why:'Mit Restwert endet der Buchwert nach 4 Jahren genau beim Verkaufserlös von 2.400 €. Die TCO zeigt, dass die laufenden Kosten fast die Hälfte des Kaufpreises ausmachen. Ein Vergleich nur über den Kaufpreis wäre deshalb unvollständig. Prüfe manuell: Schreibe einen Abschreibungsplan mit vier Zeilen und kontrolliere, dass der Buchwert bei 2.400 € endet.'},

  {id:'ap1-c14',modules:['m20'],lesson:'m20-l4',level:'mittel',type:'gap',numeric:true,
    title:'Kennzahlen des Service-Desks',
    text:'Der Service-Desk löst mit 5 Mitarbeitern 1.150 Tickets im Monat. Der verrechnete Ertrag beträgt 31.200 €, der Aufwand 26.000 €. Für Arbeitsplätze und Software sind 65.000 € Kapital gebunden.',
    details:['Produktivität = Ausbringungsmenge / Einsatzmenge. Wirtschaftlichkeit = Ertrag / Aufwand.','Rentabilität = Gewinn / Kapital × 100 %. Der Gewinn ist Ertrag − Aufwand.'],
    code:'Produktivität:       [[0]] Tickets je Mitarbeiter\nWirtschaftlichkeit:  [[1]]\nGewinn:              [[2]] €\nRentabilität:        [[3]] %',
    answers:[['230'],['1,2'],['5.200'],['8']],
    labels:['Produktivität','Wirtschaftlichkeit','Gewinn','Rentabilität in Prozent'],
    solution:'Produktivität: 1.150 / 5 = 230 Tickets je Mitarbeiter. Wirtschaftlichkeit: 31.200 / 26.000 = 1,2. Gewinn: 31.200 − 26.000 = 5.200 €. Rentabilität: 5.200 / 65.000 × 100 = 8 %.',
    hint:'Wirtschaftlichkeit ist Ertrag durch Aufwand. Für die Rentabilität teilst du den Gewinn, nicht den Ertrag, durch das Kapital.',
    why:'Produktivität ist mengenmäßig, Wirtschaftlichkeit wertmäßig, Rentabilität bezieht sich auf das Kapital. Ein Wert über 1 bedeutet wirtschaftlich. 8 % Rentabilität sagt, wie sich das gebundene Kapital verzinst. Prüfe manuell: Achte auf die Einheiten: Tickets je Person, ohne Einheit, Euro, Prozent.'},

  {id:'ap1-c15',modules:['m15'],lesson:'m15-l4',level:'leicht',type:'gap',numeric:true,
    title:'Erlaubte Ausfallzeit im SLA',
    text:'Der Webshop-Hoster sichert 99,95 % Verfügbarkeit rund um die Uhr zu, bezogen auf ein Jahr mit 365 Tagen. Wie viel Ausfall ist pro Jahr erlaubt?',
    details:['Ein Jahr hat 8.760 Stunden bzw. 525.600 Minuten.','Erlaubter Ausfall = Gesamtzeit × (100 % − Verfügbarkeit).'],
    code:'Erlaubter Ausfall:  [[0]] Stunden\n                 =  [[1]] Minuten',
    answers:[['4,38'],['262,8']],
    labels:['Erlaubter Ausfall in Stunden','Erlaubter Ausfall in Minuten'],
    solution:'Nicht verfügbar dürfen 0,05 % sein. 8.760 h × 0,0005 = 4,38 h. In Minuten: 525.600 × 0,0005 = 262,8 min, also rund 4 Stunden und 23 Minuten.',
    hint:'Rechne mit 0,05 % = 0,0005, nicht mit 0,5 %.',
    why:'Jede zusätzliche Neun verkleinert den erlaubten Ausfall auf ein Zehntel. Zwischen 99,9 % (8,76 h) und 99,99 % (52,56 min) liegt 99,95 % mit rund 4,4 Stunden. Prüfe manuell: Rechne die Gegenprobe (8.760 − 4,38) / 8.760 × 100 und erhalte 99,95 %.'},

  {id:'ap1-c16',modules:['m15'],lesson:'m15-l4',level:'mittel',type:'gap',numeric:true,tolerance:0.01,
    title:'Verfügbarkeit bezogen auf die Servicezeit',
    text:'Das SLA des Warenwirtschaftssystems gilt nur zur Servicezeit: Montag bis Freitag, 8 bis 18 Uhr, 52 Wochen im Jahr. In dieser Zeit fiel das System insgesamt 13 Stunden aus. Runde Prozentwerte auf 2 Nachkommastellen.',
    details:['Servicezeit pro Jahr = Wochen × Tage × Stunden je Tag.','V = (Gesamtzeit − Ausfallzeit) / Gesamtzeit × 100 %. Vergleiche mit dem Ergebnis, wenn man fälschlich 8.760 h ansetzt.'],
    code:'Servicezeit pro Jahr:        [[0]] h\nVerfügbarkeit (Servicezeit): [[1]] %\nfalsch mit 8.760 h:          [[2]] %\nErlaubter Ausfall bei 99,8 %:[[3]] h',
    answers:[['2.600'],['99,50'],['99,85'],['5,2']],
    labels:['Servicezeit pro Jahr in Stunden','Verfügbarkeit bezogen auf die Servicezeit','Verfügbarkeit bezogen auf 8.760 Stunden','Erlaubter Ausfall bei 99,8 Prozent'],
    solution:'Servicezeit: 52 × 5 × 10 = 2.600 h. V = (2.600 − 13) / 2.600 × 100 = 99,50 %. Mit 8.760 h: (8.760 − 13) / 8.760 × 100 = 99,85 % (99,8516). Bei 99,8 % bezogen auf die Servicezeit sind 2.600 × 0,002 = 5,2 h Ausfall erlaubt; die 13 Stunden verletzen das SLA also deutlich.',
    hint:'8 bis 18 Uhr sind 10 Stunden. Rechne die Verfügbarkeit mit der Servicezeit als Gesamtzeit.',
    why:'Derselbe Ausfall wirkt bezogen auf die kurze Servicezeit viel schwerer als auf das ganze Jahr. Wer mit 8.760 h rechnet, kommt auf 99,85 % und hält das SLA fälschlich für erfüllt. Deshalb zuerst den Bezugszeitraum lesen. Prüfe manuell: Zähle die Servicestunden einer Woche (50 h) und rechne sie auf 52 Wochen hoch.'}
];
W.add('ap1',tasks_ap1_calc);
var ANOM=['Änderungsanomalie','Einfügeanomalie','Löschanomalie'];
var NF=['keine','1NF','2NF','3NF'];
var KARD=['1:1','1:n','n:m'];
var OSI=['Schicht 1','Schicht 2','Schicht 3','Schicht 4','Schicht 7'];
var PROT=['TCP','UDP','ICMP'];
var PORTS=['22','25','53','443','3306','3389'];
var UMLREL=['Assoziation','Aggregation','Komposition','Vererbung'];
var UC=['«include»','«extend»','Generalisierung'];
var HEFT=['Lastenheft','Pflichtenheft','Angebot'];
var ANF=['funktional','nicht-funktional','Rahmenbedingung'];
var VM=['Wasserfallmodell','V-Modell','Scrum','Kanban'];
var ZIEL=['Vertraulichkeit','Integrität','Verfügbarkeit','Authentizität'];
var KRYPTO=['symmetrisch','asymmetrisch','hybrid','Hashfunktion'];
var tasks_ap1_model=[
{id:'ap1-m1',modules:['m6'],lesson:'m6-l1',level:'leicht',type:'gap',
  title:'Drei Anomalien in der Bestelltabelle',
  text:'Ein Getränkehandel speichert alles in einer Tabelle Bestellung(BestNr, KdNr, KdName, KdAdresse, Artikel, Menge). BestNr ist Pflichtfeld und Primärschlüssel. Ordne jedem Vorfall die Anomalie zu.',
  details:['Frage dich: Wird etwas geändert, neu erfasst oder gelöscht?','Die Anomalie heißt nach der Operation, bei der das Problem auftritt.'],
  code:'Kunde Kaya zieht um, nur 11 von 12\n'+
       'Zeilen bekommen die neue Adresse:         [[0]]\n'+
       'Neukunde ohne Bestellung lässt sich\n'+
       'nicht speichern, BestNr fehlt:            [[1]]\n'+
       'Die einzige Bestellung von Herrn Brandt\n'+
       'wird storniert, seine Adresse ist weg:    [[2]]',
  answers:[['Änderungsanomalie'],['Einfügeanomalie'],['Löschanomalie']],
  labels:['Anomalie beim Umzug','Anomalie beim Neukunden','Anomalie bei der Stornierung'],
  choices:[ANOM,ANOM,ANOM],
  solution:'Umzug: Änderungsanomalie, weil eine Kopie der Adresse nicht mitgeändert wurde. Neukunde: Einfügeanomalie, weil ohne Bestellung kein Datensatz entstehen kann. Stornierung: Löschanomalie, weil mit der letzten Bestellung auch die Kundendaten verschwinden.',
  hint:'Ordne nach der Operation: ändern, einfügen, löschen. Welche davon löst das Problem jeweils aus?',
  why:'Alle drei Probleme entstehen, weil die Kundendaten redundant in jeder Bestellzeile stehen. Lagert man sie in eine Tabelle Kunde aus, steht die Adresse genau einmal da. Prüfe manuell: Zerlege die Tabelle auf Papier in Kunde und Bestellung und spiele die drei Vorfälle noch einmal durch.'},

{id:'ap1-m2',modules:['m6'],lesson:'m6-l2',level:'mittel',type:'gap',
  title:'Welche Normalform wird verletzt?',
  text:'Im Schulungszentrum liegen vier Tabellen. Der Primärschlüssel steht in eckigen Klammern. Bestimme für jede Tabelle die niedrigste Normalform, die sie verletzt. Verletzt sie keine der ersten drei, wähle „keine“.',
  details:['1NF: Jedes Feld enthält genau einen Wert.','2NF wird nur bei zusammengesetztem Schlüssel verletzt. 3NF: Hängt ein Nichtschlüsselattribut von einem anderen ab?'],
  code:'A Kurs([KursNr], Titel, Termine)\n'+
       '  (7, SQL, "12.03., 19.03., 26.03.")   [[0]]\n'+
       'B Belegung([MatrNr, KursNr], Note,\n'+
       '  Kurstitel)                           [[1]]\n'+
       'C Dozent([DozNr], Name, RaumNr,\n'+
       '  Raumbezeichnung)                     [[2]]\n'+
       'D Raum([RaumNr], Bezeichnung, Plätze)  [[3]]',
  answers:[['1NF'],['2NF'],['3NF'],['keine']],
  labels:['Tabelle A verletzt','Tabelle B verletzt','Tabelle C verletzt','Tabelle D verletzt'],
  choices:[NF,NF,NF,NF],
  solution:'A verletzt die 1NF: Termine enthält mehrere Werte. B verletzt die 2NF: Kurstitel hängt nur von KursNr ab, also von einem Teil des Schlüssels. C verletzt die 3NF: Raumbezeichnung hängt von RaumNr ab, einem Nichtschlüsselattribut (transitive Abhängigkeit). D erfüllt die 3NF: Jedes Attribut hängt nur vom Schlüssel RaumNr ab.',
  hint:'Gehe der Reihe nach vor: erst atomar? dann ganzer Schlüssel? dann nichts als der Schlüssel? Die erste Frage mit „nein“ ist die verletzte Normalform.',
  why:'Der Merksatz „vom Schlüssel, vom ganzen Schlüssel und von nichts als dem Schlüssel“ prüft die drei Normalformen in genau dieser Reihenfolge. Bei C hilft der Gedanke: Ändert sich die Raumbezeichnung, müsste man sie bei jedem Dozenten in diesem Raum ändern. Prüfe manuell: Schreibe zu jeder Tabelle die funktionalen Abhängigkeiten als Pfeile auf und suche Pfeile, die nicht beim vollständigen Schlüssel starten.'},

{id:'ap1-m3',modules:['m6'],lesson:'m6-l2',level:'schwer',type:'gap',numeric:true,
  title:'Auftragstabelle bis zur 3NF zerlegen',
  text:'Ein Onlineshop speichert Aufträge in Auftrag([AuftragNr, ArtNr], Datum, KdNr, KdName, Artikelname, Listenpreis, Menge). Alle Werte sind atomar. Es gilt: AuftragNr bestimmt Datum und KdNr, KdNr bestimmt KdName, ArtNr bestimmt Artikelname und Listenpreis. Die Menge hängt von AuftragNr und ArtNr gemeinsam ab. Normalisiere schrittweise.',
  details:['Für die 2NF bekommt jeder Schlüsselteil mit eigenen Attributen eine eigene Tabelle; die Tabelle mit dem ganzen Schlüssel bleibt.','Für die 3NF suchst du danach ein Nichtschlüsselattribut, das über ein anderes Nichtschlüsselattribut bestimmt wird.'],
  code:'Höchste erfüllte Normalform jetzt:      [[0]]\n'+
       'Problem von Artikelname:               [[1]]\n'+
       'Anzahl Tabellen nach der 2NF:          [[2]]\n'+
       'Danach noch transitiv abhängig:        [[3]]\n'+
       'Anzahl Tabellen nach der 3NF:          [[4]]',
  answers:[['1NF'],['Teilabhängigkeit'],['3'],['KdName'],['4']],
  labels:['Höchste erfüllte Normalform','Art der Abhängigkeit von Artikelname','Tabellen nach 2NF','Transitiv abhängiges Attribut','Tabellen nach 3NF'],
  choices:[NF,['nicht atomarer Wert','Teilabhängigkeit','transitive Abhängigkeit'],null,['Datum','KdName','Listenpreis','Menge'],null],
  solution:'Die Tabelle ist atomar, also in der 1NF, aber nicht in der 2NF: Artikelname hängt nur von ArtNr ab (Teilabhängigkeit), Datum und KdNr nur von AuftragNr. 2NF: Auftrag(AuftragNr, Datum, KdNr, KdName), Artikel(ArtNr, Artikelname, Listenpreis), Position(AuftragNr, ArtNr, Menge) = 3 Tabellen. In Auftrag hängt KdName über KdNr transitiv von AuftragNr ab. 3NF: Kunde(KdNr, KdName) wird ausgelagert, Auftrag behält KdNr als Fremdschlüssel = 4 Tabellen.',
  hint:'Vergiss bei der 2NF die Tabelle für den ganzen Schlüssel nicht: Die Menge braucht AuftragNr und ArtNr zusammen.',
  why:'Jede Zerlegung folgt einer Abhängigkeit: Was nur von AuftragNr abhängt, wandert in Auftrag, was nur von ArtNr abhängt, in Artikel, was beide braucht, bleibt in Position. Die 3NF löst dann die Kette AuftragNr → KdNr → KdName auf. Prüfe manuell: Lege die vier Tabellen in MariaDB an, fülle zwei Aufträge ein und kontrolliere, dass jeder Kundenname und jeder Artikelname nur noch einmal gespeichert ist.'},

{id:'ap1-m4',modules:['m6'],lesson:'m6-l3',level:'mittel',type:'gap',
  title:'Wann Redundanz erlaubt ist',
  text:'Das Team eines Möbelhauses diskutiert vier Vorschläge, Daten doppelt zu speichern. Entscheide für jeden: fachlich nötig wegen Historisierung, vertretbar für schnelles Lesen oder zu vermeiden.',
  details:['Historisierung: Die Kopie hält einen Stand fest, der sich später nicht mehr ändern darf.','Leseleistung ist vor allem bei Auswertungen ein Argument, die nur gelesen und regelmäßig neu berechnet werden.'],
  code:'Verkaufspreis in der Rechnungsposition: [[0]]\n'+
       'Lieferadresse zum Bestellzeitpunkt im\n'+
       'Auftrag:                               [[1]]\n'+
       'Kundenname in jeder Auftragszeile der\n'+
       'Shop-Datenbank, um JOINs zu sparen:     [[2]]\n'+
       'Nächtlich berechnete Monatsumsätze in\n'+
       'einer Reporting-Tabelle:               [[3]]',
  answers:[['fachlich nötig: Historisierung'],['fachlich nötig: Historisierung'],['vermeiden: Anomalien'],['vertretbar: Leseleistung']],
  labels:['Verkaufspreis in Rechnungsposition','Lieferadresse im Auftrag','Kundenname in Auftragszeilen','Monatsumsätze im Reporting'],
  choices:[['fachlich nötig: Historisierung','vertretbar: Leseleistung','vermeiden: Anomalien'],['fachlich nötig: Historisierung','vertretbar: Leseleistung','vermeiden: Anomalien'],['fachlich nötig: Historisierung','vertretbar: Leseleistung','vermeiden: Anomalien'],['fachlich nötig: Historisierung','vertretbar: Leseleistung','vermeiden: Anomalien']],
  solution:'Verkaufspreis und Lieferadresse halten den Stand beim Kauf fest. Eine spätere Preisänderung oder ein Umzug darf alte Rechnungen nicht verändern; das ist eine eigene fachliche Aussage. Der Kundenname in jeder Auftragszeile ist echte Redundanz im laufenden Betrieb und führt zu Änderungsanomalien. Die Monatsumsätze im Reporting werden nur gelesen und nächtlich neu berechnet; hier ist die Denormalisierung für schnellere Abfragen vertretbar.',
  hint:'Frage bei jeder Kopie: Darf sie vom Original abweichen? Wenn ja, ist sie eine eigene Aussage. Wenn nein, wer hält sie aktuell?',
  why:'Redundanz schadet, wenn dieselbe Aussage mehrfach gespeichert ist und im laufenden Betrieb geändert wird. Ein historischer Preis ist eine andere Aussage als der aktuelle Listenpreis. In der AP1 wird trotzdem meist die normalisierte Lösung erwartet; Denormalisierung gehört begründet. Prüfe manuell: Ändere in einer Testdatenbank den Artikelpreis und kontrolliere, dass eine alte Rechnung ihren Betrag behält.'},

{id:'ap1-m5',modules:['m5'],lesson:'m5-l2',level:'leicht',type:'gap',
  title:'Kardinalitäten aus Geschäftsregeln',
  text:'Eine Handwerksfirma beschreibt ihre Regeln. Bestimme für jedes Entitätspaar die Kardinalität. Sprich dazu beide Richtungen durch.',
  details:['„Ein A hat wie viele B?“ und „Ein B gehört zu wie vielen A?“ – beide Antworten zusammen ergeben die Kardinalität.','Steht auf beiden Seiten „viele“, ist es n:m.'],
  code:'1) Jeder Dienstwagen ist genau einem Monteur\n'+
       '   zugeteilt, jeder Monteur hat höchstens einen.\n'+
       '2) Eine Filiale beschäftigt viele Monteure,\n'+
       '   jeder Monteur gehört zu genau einer Filiale.\n'+
       '3) Auf einer Baustelle arbeiten mehrere Monteure,\n'+
       '   ein Monteur ist auf mehreren Baustellen.\n'+
       '4) Ein Kunde erteilt viele Aufträge, ein Auftrag\n'+
       '   hat genau einen Kunden.\n\n'+
       'Monteur – Dienstwagen:  [[0]]\n'+
       'Filiale – Monteur:      [[1]]\n'+
       'Monteur – Baustelle:    [[2]]\n'+
       'Kunde – Auftrag:        [[3]]',
  answers:[['1:1'],['1:n'],['n:m'],['1:n']],
  labels:['Monteur zu Dienstwagen','Filiale zu Monteur','Monteur zu Baustelle','Kunde zu Auftrag'],
  choices:[KARD,KARD,KARD,KARD],
  solution:'Monteur – Dienstwagen: 1:1, in beide Richtungen höchstens einer. Filiale – Monteur: 1:n, die Filiale hat viele, der Monteur genau eine. Monteur – Baustelle: n:m, viele in beide Richtungen. Kunde – Auftrag: 1:n.',
  hint:'Stelle die Frage in beide Richtungen. Nur wenn beide Male „viele“ herauskommt, ist es n:m.',
  why:'Wer nur eine Richtung liest, macht aus n:m schnell 1:n. Die Kardinalität entscheidet über die Tabellen: Bei 1:n wandert der Fremdschlüssel auf die n-Seite, bei n:m entsteht eine Zwischentabelle. Prüfe manuell: Zeichne das ER-Diagramm und lies jede Beziehung als Satz vor, zum Beispiel „Ein Monteur arbeitet auf vielen Baustellen“.'},

{id:'ap1-m6',modules:['m5'],lesson:'m5-l4',level:'mittel',type:'gap',numeric:true,
  title:'Vom ER-Modell zu den Tabellen',
  text:'Für die Volkshochschule gilt: Ein Teilnehmer belegt viele Kurse, ein Kurs hat viele Teilnehmer. Ein Kurs wird von genau einem Dozenten geleitet, ein Dozent leitet viele Kurse. Zu jeder Belegung wird eine Note gespeichert. Die Zwischentabelle heißt Belegung.',
  details:['Bei 1:n steht der Fremdschlüssel auf der n-Seite.','Ein Attribut, das erst durch die Verbindung zweier Entitäten entsteht, gehört in die Zwischentabelle.'],
  code:'Teilnehmer – Kurs:            [[0]]\n'+
       'Dozent – Kurs:                [[1]]\n'+
       'DozentNr als Fremdschlüssel in: [[2]]\n'+
       'Attribut Note gehört in:      [[3]]\n'+
       'Anzahl Tabellen insgesamt:    [[4]]',
  answers:[['n:m'],['1:n'],['Kurs'],['Belegung'],['4']],
  labels:['Kardinalität Teilnehmer zu Kurs','Kardinalität Dozent zu Kurs','Tabelle mit Fremdschlüssel DozentNr','Tabelle für die Note','Anzahl Tabellen'],
  choices:[KARD,KARD,['Teilnehmer','Kurs','Dozent','Belegung'],['Teilnehmer','Kurs','Dozent','Belegung'],null],
  solution:'Teilnehmer – Kurs ist n:m, Dozent – Kurs ist 1:n. DozentNr steht als Fremdschlüssel in Kurs (n-Seite). Die Note hängt von Teilnehmer und Kurs gemeinsam ab und gehört in Belegung. Tabellen: Teilnehmer, Kurs, Dozent und Belegung, also 4. Die 1:n-Beziehung braucht keine eigene Tabelle.',
  hint:'Nur n:m erzeugt eine zusätzliche Tabelle. Zähle drei Entitäten plus eine Zwischentabelle.',
  why:'Belegung(TeilnehmerNr#, KursNr#, Note) hat einen zusammengesetzten Primärschlüssel aus beiden Fremdschlüsseln. Eine Note im Teilnehmer wäre falsch, weil ein Teilnehmer in jedem Kurs eine andere Note hat. Prüfe manuell: Schreibe das Relationenmodell in der Form Tabelle(Schlüssel, Attribute, Fremdschlüssel#) auf und kontrolliere, dass jede Beziehung abgebildet ist.'},

{id:'ap1-m7',modules:['m11'],lesson:'m11-l1',level:'leicht',type:'gap',
  title:'Geräte und Protokolle im OSI-Modell',
  text:'Im Netzwerkschrank einer Arztpraxis hängen verschiedene Geräte, über das Netz laufen verschiedene Protokolle. Ordne jedes Element seiner OSI-Schicht zu.',
  details:['Schicht 2 arbeitet mit MAC-Adressen, Schicht 3 mit IP-Adressen, Schicht 4 mit Ports.','Entscheidend ist, auf welcher Ebene das Protokoll selbst arbeitet, nicht worüber es spricht.'],
  code:'Hub:     [[0]]\n'+
       'Switch:  [[1]]\n'+
       'Router:  [[2]]\n'+
       'TCP:     [[3]]\n'+
       'DHCP:    [[4]]',
  answers:[['Schicht 1'],['Schicht 2'],['Schicht 3'],['Schicht 4'],['Schicht 7']],
  labels:['OSI-Schicht des Hubs','OSI-Schicht des Switches','OSI-Schicht des Routers','OSI-Schicht von TCP','OSI-Schicht von DHCP'],
  choices:[OSI,OSI,OSI,OSI,OSI],
  solution:'Hub: Schicht 1, er verteilt nur Signale. Switch: Schicht 2, er lernt MAC-Adressen. Router: Schicht 3, er leitet nach IP-Adressen weiter. TCP: Schicht 4, Transport über Ports. DHCP: Schicht 7, ein Anwendungsprotokoll über UDP.',
  hint:'DHCP verteilt zwar IP-Adressen, ist selbst aber ein Anwendungsprotokoll. Ordne nach der Ebene, auf der es arbeitet.',
  why:'Die häufigste Fehlzuordnung ist DHCP auf Schicht 3. Wer nach dem Inhalt statt nach der Ebene des Protokolls zuordnet, verliert hier Punkte. Prüfe manuell: Zeichne mit Wireshark einen DHCP-Vorgang auf (ipconfig /renew) und sieh dir an, dass DHCP über UDP und IP transportiert wird.'},

{id:'ap1-m8',modules:['m11'],lesson:'m11-l2',level:'leicht',type:'gap',
  title:'TCP oder UDP?',
  text:'Eine Spedition betreibt mehrere Dienste. Entscheide für jeden Anwendungsfall, welches Transportprotokoll typischerweise genutzt wird.',
  details:['TCP: gesichert, Reihenfolge garantiert, dafür Verbindungsaufbau und Overhead.','UDP: schnell, verbindungslos; ein verlorenes Paket ist hier weniger schlimm als Verzögerung.'],
  code:'Telefonate der Disponenten per VoIP:   [[0]]\n'+
       'Upload der Frachtpapiere per SFTP:     [[1]]\n'+
       'Namensauflösung per DNS-Abfrage:       [[2]]\n'+
       'Versand der Lieferscheine per SMTP:    [[3]]\n'+
       'IP-Vergabe an neue Scanner per DHCP:   [[4]]',
  answers:[['UDP'],['TCP'],['UDP'],['TCP'],['UDP']],
  labels:['Protokoll für VoIP','Protokoll für SFTP','Protokoll für DNS','Protokoll für SMTP','Protokoll für DHCP'],
  choices:[PROT,PROT,PROT,PROT,PROT],
  solution:'VoIP: UDP, Verzögerung stört mehr als ein verlorenes Paket. SFTP: TCP, jedes Byte der Datei muss ankommen (SFTP läuft über SSH). DNS: überwiegend UDP, kurze Einzelanfragen ohne Handshake. SMTP: TCP, die Mail muss vollständig ankommen. DHCP: UDP, der Client hat noch keine IP-Adresse für eine Verbindung.',
  hint:'Frage dich: Ist ein fehlendes Byte schlimmer oder eine Verzögerung? ICMP ist kein Transportprotokoll.',
  why:'Die Wahl folgt einer einfachen Abwägung: Vollständigkeit (TCP) gegen Geschwindigkeit (UDP). Bei „Erläutern Sie“ gehört diese Begründung zur Antwort. Prüfe manuell: Zeige mit ss -tuln oder netstat -an, welche Dienste auf einem Server unter TCP und welche unter UDP lauschen.'},

{id:'ap1-m9',modules:['m11'],lesson:'m11-l2',level:'mittel',type:'gap',
  title:'Firewall-Freigaben nach Standard-Port',
  text:'Für den neuen Server einer Kanzlei sollen in der Firewall nur die nötigen Ports freigegeben werden. Ordne jedem Dienst seinen Standard-Port zu.',
  details:['Die Well-Known-Ports reichen bis 1023; Datenbanken nutzen oft höhere Ports.','Ein Port kommt höchstens einmal vor, nicht jeder Port in der Liste wird gebraucht.'],
  code:'Dienst                       Port\n'+
       'Fernwartung per SSH:         [[0]]\n'+
       'Namensauflösung (DNS):       [[1]]\n'+
       'Mandantenportal per HTTPS:   [[2]]\n'+
       'MariaDB-Datenbank:           [[3]]\n'+
       'Mailversand per SMTP:        [[4]]',
  answers:[['22'],['53'],['443'],['3306'],['25']],
  labels:['Port für SSH','Port für DNS','Port für HTTPS','Port für MariaDB','Port für SMTP'],
  choices:[PORTS,PORTS,PORTS,PORTS,PORTS],
  solution:'SSH: 22. DNS: 53. HTTPS: 443. MariaDB bzw. MySQL: 3306. SMTP: 25. Port 3389 gehört zu RDP und wird hier nicht gebraucht.',
  hint:'Verwechsle nicht 3306 (MariaDB/MySQL) mit 3389 (Remotedesktop).',
  why:'Ports sind Konventionen; ein Dienst kann auf einem anderen Port laufen, doch die Firewall-Regel muss dann angepasst werden. Eine Datenbank wie MariaDB gibt man meist nicht ins Internet frei, sondern nur für den Anwendungsserver. Prüfe manuell: Sieh in /etc/services nach oder prüfe mit ss -tlnp, welcher Prozess auf welchem Port lauscht.'},

{id:'ap1-m10',modules:['m9'],lesson:'m9-l2',level:'mittel',type:'gap',
  title:'Beziehungsarten im Klassendiagramm',
  text:'Für die Software eines Fahrzeugverleihs liegen Sätze aus der Anforderungsanalyse vor. Bestimme für jeden Satz die Beziehungsart zwischen den beiden Klassen.',
  details:['Testfrage: Was passiert mit dem Teil, wenn das Ganze gelöscht wird?','„ist ein“ deutet auf Vererbung, „kennt“ oder „nutzt“ auf eine einfache Assoziation.'],
  code:'Ein Mietvertrag besteht aus Positionen;\n'+
       'mit dem Vertrag werden sie gelöscht.   [[0]]\n'+
       'Eine Filiale hat Fahrzeuge; wird sie\n'+
       'geschlossen, kommen sie in eine andere. [[1]]\n'+
       'Ein Transporter ist ein Fahrzeug.      [[2]]\n'+
       'Ein Kunde mietet ein Fahrzeug.         [[3]]',
  answers:[['Komposition'],['Aggregation'],['Vererbung'],['Assoziation']],
  labels:['Mietvertrag und Position','Filiale und Fahrzeug','Transporter und Fahrzeug','Kunde und Fahrzeug'],
  choices:[UMLREL,UMLREL,UMLREL,UMLREL],
  solution:'Mietvertrag – Position: Komposition (gefüllte Raute am Mietvertrag), die Positionen sterben mit dem Vertrag. Filiale – Fahrzeug: Aggregation (leere Raute an der Filiale), die Fahrzeuge existieren weiter. Transporter – Fahrzeug: Vererbung, Dreieckspitze zur Oberklasse Fahrzeug. Kunde – Fahrzeug: Assoziation, eine einfache Linie mit Multiplizitäten.',
  hint:'Bei Raute-Beziehungen entscheidet die Lebensdauer: überlebt das Teil, ist die Raute leer.',
  why:'Aggregation und Komposition sind beide „Teil-Ganzes“-Beziehungen; der Unterschied liegt nur in der Lebensdauer der Teile. Die Raute sitzt immer beim Ganzen. Prüfe manuell: Zeichne das Diagramm in einem UML-Werkzeug (z. B. draw.io oder PlantUML) und kontrolliere Rautenfarbe und Pfeilrichtung.'},

{id:'ap1-m11',modules:['m8'],lesson:'m8-l2',level:'leicht',type:'gap',
  title:'include, extend oder Generalisierung',
  text:'Für ein Ticketsystem im IT-Support liegen Beschreibungen vor. Bestimme die Beziehung im Use-Case-Diagramm.',
  details:['Signalwörter für «include»: „immer“, „in jedem Fall“, „dabei findet statt“.','Signalwörter für «extend»: „optional“, „falls“, „kann“. Generalisierung: „kann alles, was … kann“.'],
  code:'Beim Ticket anlegen wird immer die\n'+
       'Anmeldung geprüft.                     [[0]]\n'+
       'Beim Ticket anlegen kann optional ein\n'+
       'Screenshot angehängt werden.           [[1]]\n'+
       'Ein Admin kann alles, was ein\n'+
       'Supporter kann.                        [[2]]\n'+
       'Falls das Ticket eskaliert, wird\n'+
       'zusätzlich die Teamleitung informiert. [[3]]',
  answers:[['«include»'],['«extend»'],['Generalisierung'],['«extend»']],
  labels:['Anmeldung prüfen','Screenshot anhängen','Admin und Supporter','Teamleitung informieren'],
  choices:[UC,UC,UC,UC],
  solution:'Anmeldung prüfen: «include», sie läuft immer mit. Screenshot anhängen: «extend», nur optional. Admin – Supporter: Generalisierung zwischen Akteuren, Pfeil zum allgemeineren Supporter. Teamleitung informieren: «extend», nur unter der Bedingung „eskaliert“.',
  hint:'Läuft der Teilfall immer mit oder nur unter einer Bedingung? Bei Akteuren, die alles eines anderen können, geht es um Vererbung.',
  why:'Bei «include» zeigt der Pfeil vom einschließenden zum eingeschlossenen Fall, bei «extend» vom erweiternden zum erweiterten Fall, also umgekehrt. Prüfe manuell: Zeichne das Diagramm und kontrolliere, dass der include-Pfeil von „Ticket anlegen“ zu „Anmeldung prüfen“ zeigt und der extend-Pfeil von „Screenshot anhängen“ zu „Ticket anlegen“.'},

{id:'ap1-m12',modules:['m10'],lesson:'m10-l1',level:'mittel',type:'gap',
  title:'Lastenheft, Pflichtenheft und Anforderungsarten',
  text:'Die Kantine eines Klinikums lässt von einer Agentur eine App zur Essensbestellung entwickeln. Ordne die Aussagen dem richtigen Dokument zu und bestimme die Art der drei Anforderungen.',
  details:['Der Auftraggeber beschreibt das WAS und WOFÜR, der Auftragnehmer das WIE und WOMIT.','Funktional: Was soll das System können? Nicht-funktional: Wie gut soll es das tun?'],
  code:'Kantine beschreibt ihre Wünsche\n'+
       'lösungsneutral:                        [[0]]\n'+
       'Agentur legt Vue 3 und Laravel 12 fest: [[1]]\n'+
       'Wird abgenommen, Vertragsbestandteil:   [[2]]\n'+
       '„Bestellung bis 10 Uhr möglich“:        [[3]]\n'+
       '„Seite lädt in unter 2 Sekunden“:       [[4]]\n'+
       '„Bestellungen lassen sich stornieren“:  [[5]]',
  answers:[['Lastenheft'],['Pflichtenheft'],['Pflichtenheft'],['funktional'],['nicht-funktional'],['funktional']],
  labels:['Dokument der Kantine','Dokument mit Technikwahl','Abgenommenes Dokument','Art: Bestellung bis 10 Uhr','Art: Ladezeit','Art: Stornieren'],
  choices:[HEFT,HEFT,HEFT,ANF,ANF,ANF],
  solution:'Die Kantine als Auftraggeber schreibt das Lastenheft (lösungsneutral). Die Agentur antwortet mit dem Pflichtenheft, das die Technik festlegt; es wird abgenommen und Vertragsbestandteil. Bestellen bis 10 Uhr und Stornieren sind Funktionen, also funktional. Die Ladezeit beschreibt, wie gut das System arbeitet, also nicht-funktional.',
  hint:'Lasten trägt der Auftraggeber, Pflichten übernimmt der Auftragnehmer. Bei Anforderungen: Beschreibt der Satz eine Funktion oder eine Qualität?',
  why:'Das abgenommene Pflichtenheft legt den geschuldeten Leistungsumfang fest. Deshalb gehören messbare Formulierungen wie „unter 2 Sekunden“ hinein und nicht „soll schnell sein“. Prüfe manuell: Gliedere ein Lastenheft für die App nach DIN 69901 und kontrolliere, dass es keine Technologie vorgibt.'},

{id:'ap1-m13',modules:['m10'],lesson:'m10-l3',level:'mittel',type:'gap',
  title:'Das passende Vorgehensmodell',
  text:'Ein IT-Dienstleister hat vier Projekte. Wähle für jedes das Vorgehensmodell, das am besten passt. Bestimme außerdem die Teststufe, die im V-Modell der Anforderungsdefinition gegenübersteht.',
  details:['Feste, vollständige Anforderungen sprechen für ein sequenzielles Modell; häufige Änderungen für ein agiles.','Kanban kennt keine festen Sprints, sondern einen kontinuierlichen Fluss mit WIP-Limits.'],
  code:'Behörde: Anforderungen gesetzlich fix,\n'+
       'umfangreiche Doku verlangt:            [[0]]\n'+
       'Steuerung einer Bahnschranke: zu jeder\n'+
       'Entwurfsebene eine eigene Teststufe:   [[1]]\n'+
       'Start-up: Anforderungen ändern sich,\n'+
       'alle 2 Wochen ein lauffähiger Stand:    [[2]]\n'+
       'Support-Team: laufend neue Aufgaben,\n'+
       'keine Iterationen, WIP begrenzen:      [[3]]\n'+
       'V-Modell: Anforderungen ↔              [[4]]',
  answers:[['Wasserfallmodell'],['V-Modell'],['Scrum'],['Kanban'],['Abnahmetest']],
  labels:['Modell für die Behörde','Modell für die Bahnschranke','Modell für das Start-up','Modell für das Support-Team','Teststufe zu den Anforderungen'],
  choices:[VM,VM,VM,VM,['Unit-Test','Integrationstest','Systemtest','Abnahmetest']],
  solution:'Behörde: Wasserfallmodell, weil die Anforderungen feststehen und jede Phase mit einem Dokument endet. Bahnschranke: V-Modell, weil jeder Entwurfsebene eine Teststufe gegenübersteht. Start-up: Scrum mit Sprints von 2–4 Wochen und einem Inkrement am Ende. Support-Team: Kanban mit kontinuierlichem Fluss und WIP-Limits. Im V-Modell steht den Anforderungen der Abnahmetest gegenüber.',
  hint:'Achte auf die Signalwörter: „fix und dokumentiert“, „Teststufe je Entwurfsebene“, „alle 2 Wochen“ und „keine Iterationen“.',
  why:'Kein Modell ist allgemein besser; die Projektlage entscheidet. Das V-Modell erweitert den Wasserfall um Teststufen: Anforderungen ↔ Abnahmetest, Grobentwurf ↔ Systemtest, Feinentwurf ↔ Integrationstest, Implementierung ↔ Unit-Test. Prüfe manuell: Begründe jede Wahl in einem Satz mit einem Merkmal aus dem Text, so wie es die IHK bei „Begründen Sie“ erwartet.'},

{id:'ap1-m14',modules:['m15'],lesson:'m15-l1',level:'leicht',type:'gap',
  title:'Schutzziel zum Sicherheitsvorfall',
  text:'Der Informationssicherheitsbeauftragte eines Pflegedienstes sammelt Vorfälle. Bestimme für jeden das Schutzziel, das in erster Linie verletzt wurde.',
  details:['Kontrollfrage: Wurde mitgelesen, verändert, oder war etwas nicht nutzbar?','Authentizität betrifft die Frage, ob ein Absender wirklich der ist, der er vorgibt.'],
  code:'Laptop mit unverschlüsselten\n'+
       'Patientendaten gestohlen:              [[0]]\n'+
       'IBAN in einer Rechnung unbemerkt\n'+
       'geändert:                              [[1]]\n'+
       'Stromausfall, Dienstplan 6 h offline:  [[2]]\n'+
       'Mail mit gefälschtem Absender\n'+
       '„Geschäftsführung“:                    [[3]]',
  answers:[['Vertraulichkeit'],['Integrität'],['Verfügbarkeit'],['Authentizität']],
  labels:['Schutzziel beim Laptopdiebstahl','Schutzziel bei der geänderten IBAN','Schutzziel beim Stromausfall','Schutzziel beim gefälschten Absender'],
  choices:[ZIEL,ZIEL,ZIEL,ZIEL],
  solution:'Laptopdiebstahl: Vertraulichkeit, Unbefugte können die Daten lesen. Geänderte IBAN: Integrität, die Daten wurden unbemerkt verändert. Stromausfall: Verfügbarkeit, das System ist bei Bedarf nicht nutzbar. Gefälschter Absender: Authentizität, die Identität ist nicht echt.',
  hint:'Mitlesen → Vertraulichkeit, unbemerkt verändern → Integrität, Ausfall → Verfügbarkeit, falsche Identität → Authentizität.',
  why:'Die Maßnahmen folgen aus dem Schutzziel: Festplattenverschlüsselung gegen Diebstahl, Signaturen und Hashwerte gegen Manipulation, USV und Redundanz gegen Ausfall, signierte Mails gegen gefälschte Absender. Prüfe manuell: Ordne jedem Vorfall eine passende technische Maßnahme zu und begründe, warum sie genau dieses Schutzziel stärkt.'},

{id:'ap1-m15',modules:['m15'],lesson:'m15-l3',level:'schwer',type:'gap',numeric:true,
  title:'RAID-Kapazität und Wiederherstellung',
  text:'Ein Steuerbüro kauft ein NAS mit 6 Festplatten zu je 4 TB. Gesichert wird sonntags voll, montags bis donnerstags jeweils abends. Am Freitagmorgen fällt das NAS aus, alle Sicherungen sind intakt. Berechne die Werte (Kapazität in TB).',
  details:['RAID 5: (n − 1) × Plattengröße, RAID 6: (n − 2) × Plattengröße, RAID 10: die Hälfte der Rohkapazität.','Inkrementell sichert seit der letzten beliebigen Sicherung, differenziell seit der letzten Vollsicherung.'],
  code:'Nutzkapazität RAID 5:                 [[0]]\n'+
       'Nutzkapazität RAID 6:                 [[1]]\n'+
       'Nutzkapazität RAID 10:                [[2]]\n'+
       'Zwei beliebige Platten dürfen\n'+
       'ausfallen, möglichst viel Platz:     [[3]]\n'+
       'Sicherungen zum Wiederherstellen,\n'+
       'wenn Mo–Do inkrementell gesichert:   [[4]]\n'+
       '… wenn Mo–Do differenziell gesichert: [[5]]',
  answers:[['20 TB'],['16 TB'],['12 TB'],['RAID 6'],['5'],['2']],
  labels:['Nutzkapazität RAID 5 in TB','Nutzkapazität RAID 6 in TB','Nutzkapazität RAID 10 in TB','Passendes RAID-Level','Sicherungen bei inkrementell','Sicherungen bei differenziell'],
  choices:[null,null,null,['RAID 0','RAID 1','RAID 5','RAID 6','RAID 10'],null,null],
  solution:'RAID 5: (6 − 1) × 4 TB = 20 TB. RAID 6: (6 − 2) × 4 TB = 16 TB. RAID 10: 24 TB / 2 = 12 TB. Zwei beliebige Ausfälle verkraftet sicher nur RAID 6; RAID 10 übersteht zwei Ausfälle nur, wenn sie verschiedene Spiegelpaare treffen. Inkrementell: Vollsicherung vom Sonntag plus alle vier Inkremente Mo–Do = 5 Sicherungen. Differenziell: Vollsicherung plus die letzte differenzielle vom Donnerstag = 2 Sicherungen.',
  hint:'Rechne zuerst die Rohkapazität: 6 × 4 TB. Bei der Wiederherstellung zählt die Vollsicherung immer mit.',
  why:'Inkrementelle Sicherungen sind schnell und klein, die Wiederherstellung braucht aber die ganze Kette; differenzielle wachsen täglich, dafür genügen zwei Medien. RAID schützt nur gegen Plattenausfall, nicht gegen Löschen oder Ransomware, und ersetzt kein Backup. Prüfe manuell: Rechne die Kapazitäten mit einem RAID-Rechner nach und spiele die Wiederherstellung mit einer Testsicherung durch.'},

{id:'ap1-m16',modules:['m16'],lesson:'m16-l1',level:'mittel',type:'gap',
  title:'Symmetrisch, asymmetrisch, hybrid oder Hash',
  text:'Die IT einer Versicherung setzt kryptografische Verfahren ein. Bestimme für jeden Einsatz die Art des Verfahrens und den Schlüssel für eine vertrauliche Mail.',
  details:['Ein Hash ist eine Einwegfunktion: Er lässt sich nicht entschlüsseln.','Vertraulich verschlüsselt man so, dass nur der Empfänger öffnen kann.'],
  code:'Backup-Archiv (500 GB) mit AES:        [[0]]\n'+
       'Prüfwert SHA-256 für einen Download:   [[1]]\n'+
       'Schlüsselpaar aus öffentlichem und\n'+
       'privatem Schlüssel (RSA):              [[2]]\n'+
       'HTTPS-Verbindung zum Kundenportal:     [[3]]\n'+
       'Passwörter mit Salt speichern:         [[4]]\n'+
       'Vertrauliche Mail an Frau Kern wird\n'+
       'verschlüsselt mit:                     [[5]]',
  answers:[['symmetrisch'],['Hashfunktion'],['asymmetrisch'],['hybrid'],['Hashfunktion'],['öffentlicher Schlüssel von Frau Kern']],
  labels:['Verfahren für das Backup','Verfahren für den Prüfwert','Verfahren mit Schlüsselpaar','Verfahren bei HTTPS','Verfahren für Passwörter','Schlüssel für die vertrauliche Mail'],
  choices:[KRYPTO,KRYPTO,KRYPTO,KRYPTO,KRYPTO,['eigener privater Schlüssel','öffentlicher Schlüssel von Frau Kern','privater Schlüssel von Frau Kern']],
  solution:'AES ist symmetrisch und schnell genug für 500 GB. SHA-256 ist eine Hashfunktion für die Integritätsprüfung. RSA arbeitet asymmetrisch mit Schlüsselpaar. HTTPS ist hybrid: asymmetrisch wird ein Sitzungsschlüssel ausgetauscht, danach läuft AES. Passwörter werden mit Salt gehasht, nicht verschlüsselt. Die Mail wird mit dem öffentlichen Schlüssel von Frau Kern verschlüsselt; nur ihr privater Schlüssel öffnet sie.',
  hint:'Fragen: Gibt es einen Schlüssel oder ein Paar? Soll man zurückrechnen können? Für Vertraulichkeit nimmst du den öffentlichen Schlüssel des Empfängers.',
  why:'Hybride Verfahren verbinden den sicheren Schlüsselaustausch der asymmetrischen mit der Geschwindigkeit der symmetrischen Verschlüsselung. Signiert wird dagegen mit dem eigenen privaten Schlüssel. Prüfe manuell: Erzeuge mit sha256sum (bzw. Get-FileHash) den Hash einer Datei, ändere ein Zeichen und vergleiche; sieh dir im Browser das Zertifikat des Portals an.'}
];
W.add('ap1',tasks_ap1_model);
W.order('ap1');
})();
