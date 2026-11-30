/* ============================================================================
   🟨 INHALT BEARBEITEN: Fragen, Antwortmöglichkeiten und Lösungstexte

   - type: "single"   = genau eine Auswahl möglich (Radiobuttons)
   - type: "multiple" = mehrere Auswahlen möglich (Checkboxen)
   - options: Alle Antwortmöglichkeiten einer Frage.
   - correctOptions: Die richtigen Antworten (intern auf dem Server gespeichert).
     Sie werden erst nach Klick auf „Lösung anzeigen“ an den Browser gesendet.
   - solution: Hier später den jeweiligen Lösungstext eintragen.

   Die richtigen Antworten wurden aus den hellgrünen Textmarkierungen deiner
   Pages-Datei vom 20.11.2026 übernommen.
   ============================================================================ */

module.exports = {
  startDate: "2026-12-01",
  endDate: "2026-12-24",
  timeZone: "Europe/Berlin",

  categories: [
    { id: 1, name: "Kategorie 1" },
    { id: 2, name: "Kategorie 2" },
    { id: 3, name: "Kategorie 3" },
    { id: 4, name: "Kategorie 4" },
    { id: 5, name: "Kategorie 5" },
    { id: 6, name: "Kategorie 6" }
  ],

  questions: [
    {
        "id": 1,
        "date": "2026-12-01",
        "categoryId": 1,
        "type": "single",
        "text": "Was vermuten Sie ist MINT?",
        "options": [
            "Eine neue nachhaltige Baustoffmischung aus Mineralien und Naturfasern",
            "Ein Förderprogramm für innovative Start-ups und junge Unternehmen",
            "Eine interdisziplinäre Initiative für Musik, Illustration, Natur und Theater",
            "Ein Bildungsbereich aus Mathematik, Informatik, Naturwissenschaften und Technik"
        ],
        "correctOptions": [
            "Ein Bildungsbereich aus Mathematik, Informatik, Naturwissenschaften und Technik"
        ],
        "solution": "MINT steht für Mathematik, Informatik, Naturwissenschaften und Technik. Diese Bereiche fördern technisches Verständnis, wissenschaftliches Denken und innovative Lösungsansätze. Mit der Initiative Frauen unternehmen engagiert sich Dagmar Chrobok-Dohmann ehrenamtlich als Vorbildunternehmerin für die Sichtbarkeit von Frauen in MINT-Berufen, zu denen auch die Architektur zählt. Sie möchte insbesondere junge Frauen ermutigen, technische und naturwissenschaftliche Berufsfelder für sich zu entdecken."
    },
    {
        "id": 2,
        "date": "2026-12-02",
        "categoryId": 1,
        "type": "multiple",
        "text": "Welche Herausforderungen können den beruflichen Wiedereinstieg in die Architektur nach einer Pause, beispielsweise durch Elternzeit, erschweren?",
        "options": [
            "Elternzeitpause",
            "Nicht gut geregelte Arbeitszeiten",
            "Mangel an Arbeitsplätzen",
            "Eingliederung ins vorhandene Team"
        ],
        "correctOptions": [
            "Elternzeitpause",
            "Nicht gut geregelte Arbeitszeiten"
        ],
        "solution": "Für Menschen mit Care-Aufgaben ist es oft schwer, Arbeit und Privatleben miteinander zu vereinbaren. Eine Studie der Technischen Uni München zeigt, dass verlässliche Arbeitszeiten, Überstundenabbau und flexible Arbeitsstrukturen den Wiedereinstieg erleichtern."
    },
    {
        "id": 3,
        "date": "2026-12-03",
        "categoryId": 1,
        "type": "single",
        "text": "Wieviel Prozent der deutschen Architekturbüros werden in der Selbstständigkeit von Frauen geleitet?",
        "options": [
            "ca. 6%",
            "ca. 22%",
            "ca. 50%",
            "ca. 87%"
        ],
        "correctOptions": [
            "22%"
        ],
        "solution": "Die Strukturbefragung 2026 zeigt: 30 % der Büroinhaberinnen und Büroinhaber sind Frauen. Betrachtet man ausschließlich Büros, die allein von Frauen geführt werden, liegt der Anteil bei 22 %. Weitere 17 % werden von Frauen und Männern gemeinsam geführt."
    },
    {
        "id": 4,
        "date": "2026-12-04",
        "categoryId": 1,
        "type": "single",
        "text": "Wie viele Architektinnen und Stadtplanerinnen waren 2023 unter 1.827 erfassten Personen der untersuchten Wikipedia-Kategorie vertreten?",
        "options": [
            "22",
            "96",
            "189",
            "541"
        ],
        "correctOptions": [
            "96"
        ],
        "solution": "Unter den 1.827 erfassten Personen der untersuchten Wikipedia-Kategorie waren 2023 lediglich 96 Architektinnen und Stadtplanerinnen vertreten. Das entspricht einem Anteil von rund 5,3 % und verdeutlicht die geringe Sichtbarkeit von Frauen in der digitalen Architekturgeschichte."
    },
    {
        "id": 5,
        "date": "2026-12-05",
        "categoryId": 2,
        "type": "single",
        "text": "Was beschreibt Dagmar Chrobok-Dohmann als die 3. Hülle des Menschen?",
        "options": [
            "Die Gebäudehülle",
            "Die Kleidung",
            "Das gebaute Umfeld",
            "Ein Wandaufbau"
        ],
        "correctOptions": [
            "Die Gebäudehülle"
        ],
        "solution": "Für Dagmar Chrobok-Dohmann bilden beide Gebäudehülle und Umfeld den Lebensraum des Menschen. Deshalb achtet sie auf gesunde, sinnliche und maßstabsgerechte Räume sowie auf das Zusammenspiel von Gebäude, Mensch und Umgebung. Ziel ist es, Wohlbefinden zu fördern und Ortsidentität zu bewahren."
    },
    {
        "id": 6,
        "date": "2026-12-06",
        "categoryId": 2,
        "type": "multiple",
        "text": "Welche Besonderheiten besitzt ein gesundheitsförderndes Zuhause?",
        "options": [
            "Flexible Nutzungsvielfalt",
            "Funktionale Raumaufteilung mit möglichst kurzen Wegen",
            "Ausgewogenes Verhältnis von Mensch, Körper und Raum",
            "Gestaltungsprinzipien von Enge, Weite, Licht und Schatten",
            "Der Raum passt sich dem Menschen an, nicht umgekehrt",
            "Lowtech vor Hightech",
            "Dampfdiffusionsoffene („atmende“) Materialien"
        ],
        "correctOptions": [
            "Flexible Nutzungsvielfalt",
            "Funktionale Raumaufteilung mit möglichst kurzen Wegen",
            "Ausgewogenes Verhältnis von Mensch, Körper und Raum",
            "Gestaltungsprinzipien von Enge, Weite, Licht und Schatten",
            "Lowtech vor Hightech",
            "Dampfdiffusionsoffene („atmende“) Materialien"
        ],
        "solution": "Für Dagmar Chrobok-Dohmann zeichnet sich ein gesundheitsförderndes Zuhause durch flexible Nutzungsmöglichkeiten und ein ausgewogenes Verhältnis von Mensch, Körper und Raum aus. Enge und Weite sowie Licht und Schatten erweitern die Raumerfahrung und unterstützen natürliche Bewegungsabläufe. Die Räume passen sich den Bedürfnissen der Menschen an. Im Hinblick auf ein gesundes Raumklima und eine möglichst strahlungsarme Umgebung stehen einfache Lowtech-Lösungen und dampfdiffusionsoffene Materialien im Vordergrund."
    },
    {
        "id": 7,
        "date": "2026-12-07",
        "categoryId": 2,
        "type": "multiple",
        "text": "Worin drückt sich ein am menschlichen Maßstab orientierter Raum aus?",
        "options": [
            "In stimmigen Proportionen und angemessenen Raumdimensionen",
            "In der maximalen Ausnutzung der verfügbaren Grundfläche zugunsten wirtschaftlicher Effizienz",
            "In der Berücksichtigung menschlicher Bewegungsabläufe und Körpermaße",
            "In einer Atmosphäre, die Geborgenheit, Orientierung und Wohlbefinden ermöglicht",
            "In möglichst großen, offenen Raumstrukturen ohne räumliche Begrenzungen"
        ],
        "correctOptions": [
            "In stimmigen Proportionen und angemessenen Raumdimensionen",
            "In der Berücksichtigung menschlicher Bewegungsabläufe und Körpermaße",
            "In einer Atmosphäre, die Geborgenheit, Orientierung und Wohlbefinden ermöglicht"
        ],
        "solution": "Ein am menschlichen Maßstab orientierter Raum zeigt sich in stimmigen Proportionen und angemessenen Raumdimensionen. Er berücksichtigt die Körpermaße und natürlichen Bewegungsabläufe der Menschen und schafft eine Atmosphäre, die Geborgenheit, Orientierung und Wohlbefinden ermöglicht. Nicht die maximale Flächenausnutzung oder möglichst große Räume stehen im Vordergrund, sondern die Qualität des Erlebens."
    },
    {
        "id": 8,
        "date": "2026-12-08",
        "categoryId": 2,
        "type": "multiple",
        "text": "Nach welchem gestalterischen Ansatz entwickelt das Architekturbüro Dagmar Chrobok-Dohmann seine Entwürfe?",
        "options": [
            "Modular und seriell – mit Fokus auf standardisierte Lösungen",
            "Klimabezogen – mit Schwerpunkt auf Mikroklima und Nutzungseffizienz",
            "Individuell und menschzentriert – mit Fokus auf persönliche Bedürfnisse",
            "Ganzheitlich – im Zusammenspiel von Haus, Ort und Mensch",
            "Wohnqualität entsteht durch ergänzende Designobjekte"
        ],
        "correctOptions": [
            "Klimabezogen – mit Schwerpunkt auf Mikroklima und Nutzungseffizienz",
            "Individuell und menschzentriert – mit Fokus auf persönliche Bedürfnisse",
            "Ganzheitlich – im Zusammenspiel von Haus, Ort und Mensch"
        ],
        "solution": "Die Entwürfe von Dagmar Chrobok-Dohmann verbinden klimatische Aspekte mit einer individuellen, menschzentrierten und ganzheitlichen Planung. Im Mittelpunkt stehen das Mikroklima, die Bedürfnisse der Menschen sowie das Zusammenspiel von Gebäude, Ort und Umgebung. Ziel ist eine Architektur, die Lebensqualität schafft und Ortsidentität bewahrt."
    },
    {
        "id": 9,
        "date": "2026-12-09",
        "categoryId": 3,
        "type": "single",
        "text": "Welche Maßnahmen können zur Verbesserung des Mikroklimas mit einbezogen werden?",
        "options": [
            "Klimaanlagen zur Regulierung der Raumtemperatur",
            "Wirksamer Sonnenschutz in allen Himmelsrichtungen",
            "Dem Wohnraum vorgelagerte Steinbeläge auf Terrassen mit südlicher und östlicher Ausrichtung",
            "Lehmwandheizungen zur Temperaturregulierung"
        ],
        "correctOptions": [
            "Lehmwandheizungen zur Temperaturregulierung"
        ],
        "solution": "Lehm speichert Wärme und reguliert Feuchtigkeit, wodurch er zu einem ausgeglichenen Raumklima beiträgt. Klimaanlagen benötigen zusätzliche Energie, Sonnenschutz ist nur an tatsächlich sonnenexponierten Stellen sinnvoll und Steinbeläge können Wärme speichern und die Umgebung zusätzlich aufheizen."
    },
    {
        "id": 10,
        "date": "2026-12-10",
        "categoryId": 3,
        "type": "multiple",
        "text": "Wie  beeinflussen die vier Jahreszeiten die Entwurfsplanung?",
        "options": [
            "Unterschiedliche Sonnenstände und Sonneneinstrahlung",
            "Veränderungen der Tageslichtdauer",
            "Saisonale Verschattungen und Windeinflüsse",
            "Schwankungen des Erdmagnetfeldes im Jahresverlauf"
        ],
        "correctOptions": [
            "Unterschiedliche Sonnenstände und Sonneneinstrahlung",
            "Veränderungen der Tageslichtdauer"
        ],
        "solution": "Sonnenstand, Tageslichtdauer, Verschattung und Windeinflüsse verändern sich im Jahresverlauf und beeinflussen Belichtung, Wärmehaushalt und Raumklima. Schwankungen des Erdmagnetfeldes spielen für die architektonische Entwurfsplanung keine Rolle."
    },
    {
        "id": 11,
        "date": "2026-12-11",
        "categoryId": 3,
        "type": "multiple",
        "text": "Welche positiven Auswirkungen kann die Ressource Wasser auf das Mikroklima und die Umwelt haben?",
        "options": [
            "Verdunstungskühlung und Verbesserung des Umgebungsklimas",
            "Erhalt des Grundwasserpegels",
            "Wasserflächen als natürliche Wärmespeicher im Sommer",
            "Erhöhung der Biodiversität",
            "Anlage eines Naturteichs an der Nordseite des Gebäudes"
        ],
        "correctOptions": [
            "Verdunstungskühlung und Verbesserung des Umgebungsklimas",
            "Erhalt des Grundwasserpegels",
            "Erhöhung der Biodiversität"
        ],
        "solution": "Wasser verbessert durch Verdunstungskühlung das Mikroklima, unterstützt durch Versickerung die Grundwasserneubildung und schafft wertvolle Lebensräume für Pflanzen und Tiere, wodurch die Biodiversität gestärkt wird. Wasserflächen im Süden und Osten können zudem zur nächtlichen Abkühlung beitragen. Wasser ist jedoch kein gezielter Wärmespeicher zur sommerlichen Kühlung. Ein Naturteich an der Nordseite könnte durch zusätzliche Feuchtigkeit eine Belastung durch Algenbildung an Gebäudefassaden erhöhen."
    },
    {
        "id": 12,
        "date": "2026-12-12",
        "categoryId": 3,
        "type": "multiple",
        "text": "Welche Faktoren können das Mikroklima in Innenräumen verschlechtern?",
        "options": [
            "Blockierte Querlüftung",
            "Gepflasterte Terrassen und Höfe",
            "Dauerhaft gekippte Fenster",
            "Stark wärmeabsorbierende Oberflächen an Möbeln, Decken, Böden und Wänden"
        ],
        "correctOptions": [
            "Blockierte Querlüftung",
            "Gepflasterte Terrassen und Höfe",
            "Dauerhaft gekippte Fenster",
            "Stark wärmeabsorbierende Oberflächen an Möbeln, Decken, Böden und Wänden"
        ],
        "solution": "Eine blockierte Querlüftung verhindert den natürlichen Luftaustausch. Gepflasterte Terrassen und Höfe speichern tagsüber Wärme und geben sie nachts wieder ab, wodurch die nächtliche Abkühlung erschwert wird und zusätzliche Hitzeinseln entstehen können. Dauerhaft gekippte Fenster ermöglichen nur einen begrenzten Luftwechsel. Stark wärmeabsorbierende Oberflächen an Möbeln, Decken, Böden und Wänden speichern Wärme und können die Innenräume zusätzlich aufheizen."
    },
    {
        "id": 13,
        "date": "2026-12-13",
        "categoryId": 4,
        "type": "multiple",
        "text": "Inwiefern beeinflusst ein Neu- oder Umbau sein örtliches Umfeld?",
        "options": [
            "Die Ortstypik",
            "Die Maßstäblichkeit und Bauweise der Nachbarschaft",
            "Die regionale Entwicklung der Grundstückspreise",
            "Die Sehgewohnheiten der Menschen",
            "Natur, Landschaft und vorhandene Biodiversität"
        ],
        "correctOptions": [
            "Die Ortsgeschichte",
            "Die Maßstäblichkeit und Bauweise der Nachbarschaft",
            "Die Sehgewohnheiten der Menschen",
            "Natur, Landschaft und vorhandene Biodiversität"
        ],
        "solution": "Jedes Gebäude verändert durch Größe, Form, Materialien und Ausrichtung sein Umfeld. Es prägt das Erscheinungsbild der Nachbarschaft, beeinflusst die Wahrnehmung des Ortes und wirkt auf das Mikroklima und die Biodiversität. Deshalb sollten Ortstypik, Maßstäblichkeit, Landschaft und Natur von Anfang an in die Planung einbezogen werden."
    },
    {
        "id": 14,
        "date": "2026-12-14",
        "categoryId": 4,
        "type": "multiple",
        "text": "Welche positiven Einflüsse kann die unmittelbare Umgebung auf dein Zuhause haben?",
        "options": [
            "Bäume spenden Schatten und verbessern das Mikroklima",
            "Versiegelte Flächen stabilisieren das natürliche Gleichgewicht des Umfelds",
            "Wind und Temperaturabfluss beeinflussen das Innenraumklima",
            "Gebäudeeinbindung in natürliche Kreisläufe unterstützt die Artenvielfalt"
        ],
        "correctOptions": [
            "Bäume spenden Schatten und verbessern das Mikroklima",
            "Wind und Temperaturabfluss beeinflussen das Innenraumklima",
            "Gebäudeeinbindung in natürliche Kreisläufe unterstützt die Artenvielfalt"
        ],
        "solution": "Bäume wirken als natürliche Klimaregulatoren: Sie spenden Schatten, kühlen durch Verdunstung und filtern Staub. Wind und Kaltluftbewegungen können zur natürlichen Durchlüftung beitragen und Wärme aus dem Gebäudeumfeld abführen. Eine Einbindung in natürliche Kreisläufe – etwa durch versickerungsfähige Böden, heimische Pflanzen und begrünte Flächen – fördert die Artenvielfalt und den Wasserhaushalt. Versiegelte Flächen  hingegen verhindern die Versickerung, speichern Wärme und begünstigen die Entstehung von Hitzeinseln."
    },
    {
        "id": 15,
        "date": "2026-12-15",
        "categoryId": 4,
        "type": "multiple",
        "text": "In welcher Verbindung kann ein Gebäude zu seinem Ort stehen?",
        "options": [
            "Förderung sozialer Begegnungen und Gemeinschaft",
            "Schutz- und Rückzugsraum",
            "Verlust der Ortsidentität durch überregionale Bautrends",
            "Prägung von Sehgewohnheiten und Hervorhebung von Ortseigenschaften"
        ],
        "correctOptions": [
            "Förderung sozialer Begegnungen und Gemeinschaft",
            "Schutz- und Rückzugsraum",
            "Prägung von Sehgewohnheiten und Hervorhebung von Ortseigenschaften"
        ],
        "solution": "Ein Gebäude kann Begegnungen und Gemeinschaft fördern, zugleich Schutz, Geborgenheit und Privatsphäre bieten. Durch seine Gestaltung prägt es immer auch die Wahrnehmung des Ortes und macht dessen Besonderheiten wie Landschaft, Geschichte und Baukultur sichtbar. Gebäude sollten die Identität eines Ortes bewahren und stärken, anstatt sie durch austauschbare Serienbauten zu verwischen."
    },
    {
        "id": 16,
        "date": "2026-12-16",
        "categoryId": 4,
        "type": "multiple",
        "text": "Was erzählt uns dieses Zitat aus dem Buch Beziehungen  von Thomas Valéna: „ ..geht man auf den Bestand ein, entwickelt und betont man ihn, so erreicht man mit kleinem Einsatz eine große Wirkung.“",
        "options": [
            "Der bewusste Umgang mit dem Bestand schafft neue Qualitäten",
            "Ein Neubau ermöglicht grundsätzlich eine größere gestalterische Freiheit als das Bauen im Bestand",
            "Bestehende Strukturen bieten Potenzial für eine ressourcenschonende Weiterentwicklung",
            "Kleine Eingriffe können große gestalterische Wirkung entfalten"
        ],
        "correctOptions": [
            "Der bewusste Umgang mit dem Bestand schafft neue Qualitäten",
            "Bestehende Strukturen bieten Potenzial für eine ressourcenschonende Weiterentwicklung",
            "Kleine Eingriffe können große gestalterische Wirkung entfalten"
        ],
        "solution": "Das Zitat verdeutlicht, dass im Bestand bereits wertvolle Qualitäten und Potenziale liegen. Werden diese bewusst erkannt, weiterentwickelt und hervorgehoben, lassen sich mit gezielten, ressourcenschonenden Eingriffen große gestalterische und funktionale Verbesserungen erreichen. Gerade die Auseinandersetzung mit dem Vorhandenen eröffnet kreative Gestaltungsmöglichkeiten und führt zu individuellen Lösungen mit Ortsbezug."
    },
    {
        "id": 17,
        "date": "2026-12-17",
        "categoryId": 5,
        "type": "multiple",
        "text": "Was sind die Vorteile von umbauen statt neu bauen?",
        "options": [
            "Schonung von Ressourcen und Reduzierung grauer Energie",
            "Bewahrung von Ortsidentität und Baukultur",
            "Größere gestalterische Freiheit",
            "Nutzung vorhandener Strukturen und Vermeidung von Flächenversiegelung"
        ],
        "correctOptions": [
            "Schonung von Ressourcen und Reduzierung grauer Energie",
            "Bewahrung von Ortsidentität und Baukultur",
            "Nutzung vorhandener Strukturen und Vermeidung von Flächenversiegelung"
        ],
        "solution": "Umbauen schont Ressourcen, erhält die bereits gebundene graue Energie und vermeidet energieintensive Neubauprozesse. Gleichzeitig bleiben Ortsidentität und Baukultur erhalten. Die Nutzung vorhandener Strukturen reduziert Flächenverbrauch und zusätzliche Versiegelung. Gestalterische Freiheit ist dabei weder an Neu- noch an Umbau gebunden: Kreativität bedeutet, angemessen auf die jeweiligen Bedingungen zu reagieren und daraus bedürfnisorientierte, individuelle Lösungen zu entwickeln."
    },
    {
        "id": 18,
        "date": "2026-12-18",
        "categoryId": 5,
        "type": "multiple",
        "text": "Was ermöglicht der neue Gesetzesentwurf Gebäudetyp E?",
        "options": [
            "Energetisch optimiertes Bauen mit ausschließlich erneuerbaren Baustoffen",
            "Einfaches und experimentelles Bauen mit reduzierten Baustandards",
            "Verzicht auf nicht zwingend notwendige Komfort- und Ausstattungsstandards",
            "Mehr Gestaltungsfreiheit durch Abweichungen von gewohnten Baustandards"
        ],
        "correctOptions": [
            "Einfaches und experimentelles Bauen mit reduzierten Baustandards",
            "Verzicht auf nicht zwingend notwendige Komfort- und Ausstattungsstandards",
            "Mehr Gestaltungsfreiheit durch Abweichungen von gewohnten Baustandards"
        ],
        "solution": "Der Gebäudetyp E steht für einfaches und experimentelles Bauen. Durch den Verzicht auf nicht zwingend notwendige Komfort- und Ausstattungsstandards sowie Abweichungen von gewohnten Baustandards sollen Kosten reduziert, Bauprozesse vereinfacht und neue Gestaltungsspielräume eröffnet werden. Im Mittelpunkt steht nicht die Verwendung erneuerbarer Baustoffe, sondern ein bedarfsgerechtes, ressourcenschonendes und wirtschaftliches Bauen."
    },
    {
        "id": 19,
        "date": "2026-12-19",
        "categoryId": 5,
        "type": "single",
        "text": "Wie sehr kann die CO2-Bilanz des deutschen Bausektors durch Bauen im Bestand verbessert werden ?",
        "options": [
            "Um 35-40%",
            "Um 50-67%",
            "Um 70-82%",
            "Um 20-27%"
        ],
        "correctOptions": [
            "Um 50-67%"
        ],
        "solution": "Der größte Hebel liegt darin, dass die Tragstruktur und wesentliche Bauteile weitergenutzt werden können. Besonders die Herstellung von Beton, Stahl und Dämmstoffen verursacht hohe CO₂-Emissionen. Dabei lässt sich auch der ökologische Wert der vorhandenen Bausubstanz ermitteln: Über eine Ökobilanz (Life Cycle Assessment) können die bereits gebundenen Treibhausgasemissionen und der Ressourcenaufwand der vorhandenen Materialien bewertet werden. Dieser Wert macht sichtbar, welche Klimaleistung im Gebäude bereits steckt und wie viel CO₂ durch seinen Erhalt eingespart werden kann."
    },
    {
        "id": 20,
        "date": "2026-12-20",
        "categoryId": 5,
        "type": "multiple",
        "text": "was sollte bei Bestandsprojekten unbedingt in die Planung miteinbezogen werden?",
        "options": [
            "Fachplaner frühzeitig einbeziehen",
            "Neueste Architekturtrends integrieren",
            "Charakter und Potenziale des Bestands erkennen",
            "Ortsidentität und Baukultur bewahren"
        ],
        "correctOptions": [
            "Fachplaner frühzeitig einbeziehen",
            "Charakter und Potenziale des Bestands erkennen",
            "Ortsidentität und Baukultur bewahren"
        ],
        "solution": "Die Wiederverwendung von Bauteilen spart nicht nur Rohstoffe, sondern vermeidet auch Transport-, Herstellungs- und Entsorgungsaufwand. Durch den Erhalt der grauen Energie bleibt der bereits im Gebäude gebundene Energie- und Ressourcenaufwand erhalten. Gleichzeitig entfallen große Teile der CO₂-intensiven Neubauprozesse, etwa für Beton, Stahl und Dämmstoffe. Besonders wirksam ist es daher, die bestehende Bausubstanz möglichst lange zu nutzen und zukunftsfähig weiterzuentwickeln."
    },
    {
        "id": 21,
        "date": "2026-12-21",
        "categoryId": 6,
        "type": "single",
        "text": "Wie weit reicht die Gestaltung mit Farben in der Menschheitsgeschichte zurück?",
        "options": [
            "Bis in die Zeit der ersten Hochkulturen vor etwa 5.000 Jahren, wo es nur der Oberschicht möglich war, ihr Zuhause farblich zu gestalten",
            "Bis in die Altsteinzeit vor mindestens 40.000 Jahren, als Blut und Erde wie Farben benutzt wurden",
            "Erst nach der Antike vor etwa 2.500 Jahren, wo die Tempel noch ohne farbliche Gestaltung erbaut wurden",
            "Bis ins Mittelalter vor etwa 1.000 Jahren, als die ersten Farben angemischt wurden"
        ],
        "correctOptions": [
            "Bis in die Altsteinzeit vor mindestens 40.000 Jahren, als Blut und Erde wie Farben benutzt wurden"
        ],
        "solution": "Bis in die Altsteinzeit vor mindestens 40.000 Jahren. Schon in der Altsteinzeit nutzten Menschen natürliche Farbpigmente wie Ocker und Holzkohle, um Höhlenwände, Gegenstände und ihren Körper zu gestalten. Farben dienten nicht nur der Dekoration, sondern hatten auch symbolische und kulturelle Bedeutung. Sie gehören damit zu den frühesten Ausdrucksformen menschlicher Kreativität."
    },
    {
        "id": 22,
        "date": "2026-12-22",
        "categoryId": 6,
        "type": "multiple",
        "text": "Wie beeinflussen Farben das Erleben von Räumen?",
        "options": [
            "Sie können die Raumwirkung und wahrgenommene Raumgröße verändern",
            "Sie können Stimmungen und Emotionen beeinflussen",
            "Sie können Orientierung und Atmosphäre unterstützen",
            "Sie wirken als Lichtleiter und transportieren Tageslicht gezielt in den Raum"
        ],
        "correctOptions": [
            "Sie können die Raumwirkung und wahrgenommene Raumgröße verändern",
            "Sie können Stimmungen und Emotionen beeinflussen",
            "Sie können Orientierung und Atmosphäre unterstützen",
            "Sie wirken als Lichtleiter und transportieren Tageslicht gezielt in den Raum"
        ],
        "solution": "Farben beeinflussen, wie wir Räume wahrnehmen: Helle und dunkle sowie warme und kühle Farbtöne können Räume größer, kleiner, näher oder weiter erscheinen lassen. Sie wirken auf unsere Stimmung und unser Wohlbefinden und können durch gezielte Farbgebung Orientierung schaffen sowie unterschiedliche Atmosphären erzeugen. Farben wirken als Lichtlenker, indem sie Licht reflektieren, absorbieren und dessen Wirkung im Raum verändern – sie sind jedoch keine Lichtleiter."
    },
    {
        "id": 23,
        "date": "2026-12-23",
        "categoryId": 6,
        "type": "multiple",
        "text": "Wie können unterschiedliche Farben die räumliche Wahrnehmung beeinflussen?",
        "options": [
            "Warme Farben können Räume näher und enger wirken lassen",
            "Warme Farben lassen Räume grundsätzlich größer und weiter wirken",
            "Kalte Farben können Räume weiter und großzügiger erscheinen lassen",
            "Kalte Farben erzeugen eine stimulierende Raumwirkung"
        ],
        "correctOptions": [
            "Warme Farben können Räume näher und enger wirken lassen",
            "Kalte Farben können Räume weiter und großzügiger erscheinen lassen"
        ],
        "solution": "Warme Farben wie Rot, Orange und Gelb treten optisch in den Vordergrund und können Wände näher und Räume kleiner wirken lassen. Kühle Farben wie Blau und Grün treten eher zurück und lassen Räume weiter und großzügiger erscheinen. Die Wirkung hängt dabei auch von Helligkeit, Farbintensität und Lichteinfall ab. Kühle Farben wirken dabei häufig beruhigend, während warme Farben eher aktivierend sein können."
    },
    {
        "id": 24,
        "date": "2026-12-24",
        "categoryId": 6,
        "type": "multiple",
        "text": "Wie hängen Materialien mit der regionalen Baukultur und der Identität eines Ortes zusammen?",
        "options": [
            "Moderne Baustoffe sollten unabhängig von regionalen Gegebenheiten eingesetzt werden",
            "Regionale Materialien prägen den Charakter und das Erscheinungsbild eines Ortes",
            "Ortsübliche Baustoffe spiegeln regionale Bauweisen und Traditionen wider",
            "Die Verwendung lokaler Materialien stärkt die gestalterische Einbindung eines Gebäudes"
        ],
        "correctOptions": [
            "Regionale Materialien prägen den Charakter und das Erscheinungsbild eines Ortes",
            "Ortsübliche Baustoffe spiegeln regionale Bauweisen und Traditionen wider",
            "Die Verwendung lokaler Materialien stärkt die gestalterische Einbindung eines Gebäudes"
        ],
        "solution": "Regionale Materialien erzählen von der Geschichte und Identität eines Ortes. Sie spiegeln traditionelle Bauweisen, handwerkliche Fertigkeiten und die verfügbaren Rohstoffe einer Landschaft wider. Ihr Gebrauch lässt ein Gebäude über den Bezug zur Umgebung wie selbstverständlich aus seinem Standort herauswachsen. Dabei geht es nicht um die Nachahmung historischer Bauweisen, sondern darum, regionale Eigenheiten zeitgemäß weiterzuentwickeln."
    },
  ]
};
