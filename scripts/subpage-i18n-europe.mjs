// Native localized subpage metadata, platform features, steps, and FAQs
// Part 1: 16 European languages (en, de, fr, es, it, nl, sv, no, da, fi, pl, pt, cs, hu, ro, el)

export const SUBPAGE_I18N_EUROPE = {
  en: {
    windows: {
      title: 'Windows 10 & 11 Microphone Test — Free PC Mic Check',
      description: 'Test your microphone on Windows 10, Windows 11, or PC laptop in seconds. Check Realtek, USB, and headset input levels, dBFS meter, and local playback.',
      badge: 'Windows 10 & 11 • 100% Local',
      heading: '<h1>Test your microphone on <span>Windows</span></h1>',
      heroDescription: 'Verify Realtek, USB, webcam, and headset microphones on Windows 10 and Windows 11 without digging through Control Panel—live dBFS levels and instant local playback.',
      button: 'Start Windows mic test',
      breadcrumbLabel: 'Windows Mic Test',
      featuresHeading: 'Built for Windows 10 & 11 audio checks.',
      featuresLead: 'Pinpoint muted inputs, wrong Realtek jacks, or quiet USB gain before your meeting or game starts.',
      features: [
        { title: 'Windows Privacy & input check', desc: 'Confirm Windows Settings > Privacy > Microphone grants browser access and picks up your voice immediately.' },
        { title: 'Realtek & USB device selector', desc: 'Switch between Realtek Audio, USB condensers, webcams, and 3.5mm headsets directly in Chrome or Edge.' },
        { title: 'Live dBFS gain & noise check', desc: 'Spot low Windows input volume or microphone boost static with live dBFS readouts and local recording playback.' }
      ],
      howHeading: 'Check your Windows mic in three steps.',
      howLead: 'Works in Edge, Chrome, and Firefox on Windows 10 and Windows 11 with zero downloads.',
      steps: [
        { title: 'Allow Windows browser mic access', desc: 'Click Start Windows mic test and select Allow in Chrome, Edge, or Firefox. Confirm Microphone access is on in Windows Privacy settings.' },
        { title: 'Pick your PC microphone', desc: 'Choose your Realtek built-in mic, USB microphone, or headset from the selector and speak at normal volume.' },
        { title: 'Verify dBFS level and playback', desc: 'Watch the waveform hit -24 to -6 dBFS and record a quick clip to check for Windows mic boost hiss or echo.' }
      ],
      faqHeading: 'Windows 10 & 11 microphone questions',
      faqLead: 'Quick fixes when a Windows PC microphone is quiet, muted, or missing in the browser.',
      faqs: [
        { q: 'Why does my Windows 11 microphone not show up in Chrome or Edge?', a: 'Open Windows Settings > Privacy & security > Microphone and ensure both "Microphone access" and "Let desktop apps access your microphone" are switched on, then reload this page.' },
        { q: 'How do I fix a quiet Realtek microphone on Windows 10 or 11?', a: 'Go to Settings > System > Sound > Input, select your microphone, raise Input volume to 80–100%, and disable audio enhancements if your voice sounds muffled.' },
        { q: 'Can I test a 3.5mm headset or USB mic on a Windows laptop?', a: 'Yes. Plug in your USB microphone or 3.5mm headset, click Show microphones, choose the newly listed device, and start the test.' },
        { q: 'Why do I hear static or buzzing on my Windows recording?', a: 'In Sound Control Panel > Recording > Levels, lower Microphone Boost to +0 dB or +10 dB and test a different USB port to rule out electrical interference.' }
      ]
    },
    mac: {
      title: 'Mac Microphone Test — Free macOS & Safari Mic Check',
      description: 'Test your MacBook, iMac, or Mac mini microphone in Safari or Chrome. Check built-in array mics, USB-C interfaces, and macOS privacy permissions locally.',
      badge: 'macOS & Safari • 100% Local',
      heading: '<h1>Test your microphone on <span>Mac</span></h1>',
      heroDescription: 'Check built-in MacBook array microphones, AirPods, or USB-C audio interfaces directly in Safari, Chrome, or Firefox—100% local with live dBFS and playback.',
      button: 'Start Mac mic test',
      breadcrumbLabel: 'Mac Mic Test',
      featuresHeading: 'Tailored for macOS, MacBook & Safari.',
      featuresLead: 'Verify Core Audio input selection, Safari permissions, and USB-C mic clarity in seconds.',
      features: [
        { title: 'macOS Privacy & Safari check', desc: 'Confirm System Settings > Privacy & Security > Microphone allows Safari or Chrome to capture your voice cleanly.' },
        { title: 'Built-in & USB-C input switcher', desc: 'Compare your MacBook Pro studio-quality array against external USB-C mics, webcams, or Thunderbolt interfaces.' },
        { title: 'Check macOS Voice Isolation', desc: 'Record a 5-second clip to hear how macOS Mic Mode (Standard vs. Voice Isolation) affects your vocal clarity.' }
      ],
      howHeading: 'Check your Mac microphone in three steps.',
      howLead: 'Fast Core Audio verification in Safari, Chrome, and Arc on macOS Sonoma, Sequoia, and earlier.',
      steps: [
        { title: 'Grant Safari or Chrome permission', desc: 'Click Start Mac mic test and approve the browser prompt. Ensure your browser is enabled in System Settings > Privacy & Security > Microphone.' },
        { title: 'Choose your macOS input device', desc: 'Select MacBook Microphone, external display mic, or USB-C audio interface and speak a full sentence.' },
        { title: 'Listen back to check Mac clarity', desc: 'Review the live meter and play back a short local recording to confirm clean volume without room echo.' }
      ],
      faqHeading: 'Mac & Safari microphone questions',
      faqLead: 'Troubleshooting macOS Sound settings, Safari site permissions, and MacBook input levels.',
      faqs: [
        { q: 'Why is Safari blocking my Mac microphone?', a: 'In Safari, open Safari > Settings > Websites > Microphone and set testyourmicrophone.com to Allow. Also check macOS System Settings > Privacy & Security > Microphone.' },
        { q: 'How do I increase MacBook microphone input volume?', a: 'Open System Settings > Sound > Input, select your active microphone, and drag the Input volume slider right while watching the live meter on this page.' },
        { q: 'Can I test a USB-C microphone or audio interface on Mac?', a: 'Yes. Connect your USB-C mic or interface, click Show microphones, pick it from the list, and confirm both sample rate and dBFS response.' },
        { q: 'Does this Mac mic test work with Voice Isolation enabled?', a: 'Yes. Open the orange mic icon in the macOS menu bar while testing to compare Standard mode and Voice Isolation on a quick local recording.' }
      ]
    },
    teams: {
      title: 'Microsoft Teams & Zoom Mic Test — Check Before Calls',
      description: 'Test your microphone before Microsoft Teams, Zoom, or Google Meet calls. Hear yourself with live loopback and local playback to prevent muted meetings.',
      badge: 'Teams, Zoom & Meet • 100% Local',
      heading: '<h1>Test your microphone for <span>Teams & Zoom</span></h1>',
      heroDescription: 'Avoid "you are on mute" moments before client calls on Microsoft Teams, Zoom, or Google Meet. Verify your active headset, vocal volume, and clarity in 5 seconds.',
      button: 'Start Teams & Zoom test',
      breadcrumbLabel: 'Teams & Zoom Mic Test',
      featuresHeading: 'Ready for Teams, Zoom & Google Meet.',
      featuresLead: 'Verify your headset, vocal level, and background noise before joining any video call.',
      features: [
        { title: 'Pre-call voice playback', desc: 'Record a quick test greeting and listen back to hear exactly how colleagues hear you on Teams or Zoom.' },
        { title: 'Live loopback monitor', desc: 'Plug in headphones and toggle Hear myself to verify clarity, distance from the mic, and ambient room noise.' },
        { title: 'Verify the active meeting mic', desc: 'Check the exact device label so Teams or Zoom is not accidentally using a muffled webcam or lid-closed laptop mic.' }
      ],
      howHeading: 'Run a 5-second pre-call mic check.',
      howLead: 'Catch wrong audio inputs and low voice levels before you click Join Meeting.',
      steps: [
        { title: 'Select your meeting headset or mic', desc: 'Click Show microphones and pick the same headset or USB microphone you plan to use in Teams, Zoom, or Google Meet.' },
        { title: 'Speak a real meeting intro', desc: 'Start the test and speak at normal meeting volume. Aim for peaks around -18 to -6 dBFS without clipping.' },
        { title: 'Play back or monitor live', desc: 'Record a 5-second clip or use live loopback with headphones to check for background hum, echo, or muffled speech.' }
      ],
      faqHeading: 'Teams & Zoom microphone questions',
      faqLead: 'Solve common video call mic issues before joining Microsoft Teams, Zoom, or Google Meet.',
      faqs: [
        { q: 'My mic works here, so why can nobody hear me in Microsoft Teams?', a: 'Open Teams Settings > Devices > Audio devices and make sure the exact Microphone shown working here is selected instead of an unplugged monitor or headset.' },
        { q: 'How do I stop my Zoom or Teams microphone from sounding distant?', a: 'Check the active device name here—laptops often default to the built-in mic instead of your headset. Move within 15–25 cm of the mic and verify with a local clip.' },
        { q: 'Can another call app block this browser mic test?', a: 'Yes, if Teams or Zoom holds exclusive hardware control on Windows. Close the active call or uncheck "Allow applications to take exclusive control" in Sound settings.' },
        { q: 'Should I use headphones for the live Hear myself loopback?', a: 'Yes. Always connect headphones before enabling live loopback so your speakers do not feed back into your microphone.' }
      ]
    },
    airpods: {
      title: 'AirPods & Bluetooth Mic Test — Check Wireless Headset',
      description: 'Test AirPods, AirPods Pro, and Bluetooth headset microphones online. Verify Hands-Free audio clarity, live dBFS levels, and playback in seconds.',
      badge: 'AirPods & Bluetooth • 100% Local',
      heading: '<h1>Test your microphone on <span>AirPods</span></h1>',
      heroDescription: 'Check AirPods, AirPods Pro, and Bluetooth earbuds right in your browser. Verify wireless voice quality, mic switching, and playback before your next call.',
      button: 'Start AirPods mic test',
      breadcrumbLabel: 'AirPods Mic Test',
      featuresHeading: 'Designed for AirPods & Bluetooth headsets.',
      featuresLead: 'Confirm your wireless earbuds switched cleanly into microphone mode without dropouts or static.',
      features: [
        { title: 'Left / Right AirPod mic check', desc: 'Test whether your left, right, or automatic AirPods microphone is capturing crisp speech without muffling.' },
        { title: 'Bluetooth Hands-Free check', desc: 'Verify your PC or Mac switched Bluetooth into HFP/Hands-Free input mode and is not stuck on the laptop mic.' },
        { title: 'Spot wireless crackle & dropouts', desc: 'Record a 10-second local clip to catch Bluetooth compression artifacts, cutting out, or wind noise.' }
      ],
      howHeading: 'Test AirPods & Bluetooth mics in three steps.',
      howLead: 'Works with AirPods, AirPods Pro, AirPods Max, Sony, Bose, and Jabra Bluetooth headsets.',
      steps: [
        { title: 'Connect AirPods via Bluetooth', desc: 'Put your AirPods in your ears, confirm they are connected in Bluetooth settings, and click Show microphones.' },
        { title: 'Select AirPods as input', desc: 'Pick your AirPods or Hands-Free AG Audio device from the list so the browser tests the wireless mic instead of your laptop.' },
        { title: 'Record a clip to verify voice clarity', desc: 'Speak normally for 5 seconds and play back the recording to check Bluetooth loudness, warmth, and connection stability.' }
      ],
      faqHeading: 'AirPods & Bluetooth microphone questions',
      faqLead: 'Fix muffled Bluetooth audio, Windows Hands-Free issues, and unresponsive AirPods mics.',
      faqs: [
        { q: 'Why do my AirPods sound robotic or low quality on Windows?', a: 'Bluetooth switches from stereo A2DP to narrowband Hands-Free (HFP) whenever the microphone is active. Make sure AirPods Hands-Free AG Audio is selected and stay within range of your PC.' },
        { q: 'How do I test only the left or right AirPod microphone?', a: 'On iPhone or Mac Bluetooth settings for your AirPods, set Microphone to Always Left or Always Right, then record a short clip on this page to compare both sides.' },
        { q: 'Why is my computer using the built-in mic instead of my AirPods?', a: 'Click Show microphones on this page and select your AirPods explicitly. Also verify AirPods are chosen as the default Input in macOS Sound or Windows Sound settings.' },
        { q: 'How can I fix muffled AirPods microphone recordings?', a: 'Clean the bottom stem mesh gently, check that hair or collars are not rubbing the mic, and test again using the local playback button.' }
      ]
    }
  },
  de: {
    windows: {
      title: 'Windows 10 & 11 Mikrofon testen — Kostenloser PC-Check',
      description: 'Mikrofon unter Windows 10 und Windows 11 sofort im Browser testen. Prüfe Realtek-, USB- und Headset-Mikrofone mit Live-Pegel, dBFS und Wiedergabe.',
      badge: 'Windows 10 & 11 • 100% Lokal',
      heading: '<h1>Mikrofon unter <span>Windows</span> testen</h1>',
      heroDescription: 'Teste Realtek-, USB-, Webcam- und Headset-Mikrofone unter Windows 10 & 11 direkt im Browser – ohne Systemeinstellungen zu durchsuchen, mit Live-Pegel und Wiedergabe.',
      button: 'Windows-Mikrofontest starten',
      breadcrumbLabel: 'Windows Mikrofontest',
      featuresHeading: 'Speziell für Windows 10 & 11 Audio-Checks.',
      featuresLead: 'Erkenne stummgeschaltete Eingänge, falsche Klinkenbuchsen oder zu leise Mikrofonverstärkung sofort.',
      features: [
        { title: 'Windows-Datenschutz prüfen', desc: 'Prüfe sofort, ob Windows unter Datenschutz > Mikrofon dem Browser den Zugriff erlaubt.' },
        { title: 'Realtek- & USB-Gerätewahl', desc: 'Wechsle in Chrome oder Edge direkt zwischen Realtek Audio, USB-Mikrofon, Webcam und Headset.' },
        { title: 'Live-dBFS & Rausch-Check', desc: 'Erkenne zu niedrigen Eingangspegel oder Rauschen durch die Windows-Mikrofonverstärkung per Wiedergabe.' }
      ],
      howHeading: 'Windows-Mikrofon in 3 Schritten prüfen.',
      howLead: 'Funktioniert sofort in Edge, Chrome und Firefox unter Windows 10 und Windows 11.',
      steps: [
        { title: 'Browser-Zugriff unter Windows erlauben', desc: 'Klicke auf Windows-Mikrofontest starten und erlaube den Zugriff. Prüfe bei Bedarf Windows-Einstellungen > Datenschutz > Mikrofon.' },
        { title: 'PC-Mikrofon auswählen', desc: 'Wähle dein Realtek-, USB- oder Headset-Mikrofon in der Liste und sprich in normaler Lautstärke.' },
        { title: 'Pegel und Aufnahme kontrollieren', desc: 'Achte auf Ausschläge zwischen -24 und -6 dBFS und höre dir eine kurze lokale Testaufnahme an.' }
      ],
      faqHeading: 'Häufige Fragen zum Windows-Mikrofontest',
      faqLead: 'Schnelle Lösungen, wenn dein Mikrofon unter Windows 10 oder 11 stumm, zu leise oder nicht sichtbar ist.',
      faqs: [
        { q: 'Warum erkennt Chrome oder Edge mein Windows-11-Mikrofon nicht?', a: 'Öffne Einstellungen > Datenschutz und Sicherheit > Mikrofon und aktiviere sowohl den allgemeinen Mikrofonzugriff als auch den Zugriff für Desktop-Apps.' },
        { q: 'Wie mache ich ein zu leises Realtek-Mikrofon unter Windows lauter?', a: 'Gehe zu Einstellungen > System > Sound > Eingabe, wähle dein Mikrofon aus und stelle die Eingangslautstärke auf 80–100 %.' },
        { q: 'Kann ich ein USB-Mikrofon oder Klinken-Headset am PC testen?', a: 'Ja. Schließe das Gerät an, klicke auf Mikrofone anzeigen, wähle das Gerät aus und starte den Test.' },
        { q: 'Warum rauscht meine Windows-Testaufnahme?', a: 'Reduziere in der Sound-Systemsteuerung unter Aufnahme > Pegel die Mikrofonverstärkung auf 0 dB oder +10 dB und teste erneut.' }
      ]
    },
    mac: {
      title: 'Mac Mikrofon testen — Kostenloser macOS & Safari Test',
      description: 'Teste dein MacBook-, iMac- oder Mac-mini-Mikrofon direkt in Safari oder Chrome. Prüfe integrierte Mikrofone, USB-C-Interfaces und macOS-Rechte lokal.',
      badge: 'macOS & Safari • 100% Lokal',
      heading: '<h1>Mikrofon auf dem <span>Mac</span> testen</h1>',
      heroDescription: 'Prüfe integrierte MacBook-Mikrofone, AirPods oder USB-C-Audio-Interfaces direkt in Safari und Chrome – 100% lokal mit Live-Pegel und sofortiger Wiedergabe.',
      button: 'Mac-Mikrofontest starten',
      breadcrumbLabel: 'Mac Mikrofontest',
      featuresHeading: 'Optimiert für macOS, MacBook & Safari.',
      featuresLead: 'Prüfe Core-Audio-Eingänge, Safari-Freigaben und die Stimmisolation deines Macs in Sekunden.',
      features: [
        { title: 'macOS-Freigabe & Safari-Check', desc: 'Stelle sicher, dass Systemeinstellungen > Datenschutz & Sicherheit > Mikrofon deinen Browser freigibt.' },
        { title: 'Internes & USB-C-Mikrofon vergleichen', desc: 'Wechsle nahtlos zwischen MacBook-Mikrofon, Studio-Display, USB-C-Mikrofon oder Audio-Interface.' },
        { title: 'macOS Stimmisolation testen', desc: 'Nimm einen kurzen Clip auf und vergleiche Standard-Modus mit der macOS-Stimmisolation.' }
      ],
      howHeading: 'Mac-Mikrofon in 3 Schritten testen.',
      howLead: 'Sofortiger Check für Safari, Chrome und Firefox auf jedem MacBook, iMac oder Mac mini.',
      steps: [
        { title: 'Zugriff in Safari oder Chrome erteilen', desc: 'Klicke auf Mac-Mikrofontest starten und bestätige die Anfrage. Prüfe bei Problemen die macOS-Datenschutzeinstellungen.' },
        { title: 'macOS-Eingabegerät wählen', desc: 'Wähle dein MacBook-Mikrofon oder ein externes USB-C-Gerät aus und sprich einen Test-Satz.' },
        { title: 'Aufnahme abspielen und prüfen', desc: 'Kontrolliere die Wellenform und höre dir die lokale Aufnahme an, um Hall oder leise Sprache auszuschließen.' }
      ],
      faqHeading: 'Häufige Fragen zum Mac-Mikrofontest',
      faqLead: 'Hilfe bei Safari-Berechtigungen, macOS-Toneinstellungen und externen USB-C-Mikrofonen.',
      faqs: [
        { q: 'Warum blockiert Safari mein Mikrofon auf dem Mac?', a: 'Öffne Safari > Einstellungen > Websites > Mikrofon und stelle testyourmicrophone.com auf Erlauben. Prüfe zudem Systemeinstellungen > Datenschutz & Sicherheit > Mikrofon.' },
        { q: 'Wie stelle ich die Mikrofonlautstärke am MacBook höher?', a: 'Öffne Systemeinstellungen > Ton > Eingabe, wähle das aktive Mikrofon und schiebe den Regler für die Eingangslautstärke nach rechts.' },
        { q: 'Funktionieren USB-C-Mikrofone und Audio-Interfaces im Mac-Test?', a: 'Ja. Verbinde dein Interface, klicke auf Mikrofone anzeigen und überprüfe Abtastrate, Kanalzahl und Pegel direkt hier.' },
        { q: 'Kann ich die macOS-Stimmisolation mit diesem Test prüfen?', a: 'Ja. Klicke während des Tests auf das orange Mikrofon-Symbol in der Menüleiste, wechsle den Modus und höre den Unterschied in der Aufnahme.' }
      ]
    },
    teams: {
      title: 'Teams & Zoom Mikrofon testen — Vor dem Meeting prüfen',
      description: 'Mikrofon vor Microsoft Teams, Zoom und Google Meet Calls kostenlos testen. Stimme per Live-Loopback und Aufnahme prüfen und Stumm-Pannen vermeiden.',
      badge: 'Teams, Zoom & Meet • 100% Lokal',
      heading: '<h1>Mikrofon für <span>Teams & Zoom</span> testen</h1>',
      heroDescription: 'Prüfe dein Mikrofon vor wichtigen Meetings in Microsoft Teams, Zoom oder Google Meet. Höre deine Stimme live und vermeide Echo, Rauschen oder falsche Eingabegeräte.',
      button: 'Teams & Zoom Test starten',
      breadcrumbLabel: 'Teams & Zoom Test',
      featuresHeading: 'Optimal vorbereitet für Teams & Zoom.',
      featuresLead: 'Prüfe Headset, Lautstärke und Sprachverständlichkeit in 5 Sekunden vor dem Beitritt.',
      features: [
        { title: 'Vorab-Sprachaufnahme', desc: 'Nimm eine kurze Begrüßung auf und höre genau, wie dich Kolleginnen und Kollegen im Meeting hören.' },
        { title: 'Live-Mithören (Loopback)', desc: 'Aktiviere mit Kopfhörern das Live-Monitoring, um Abstand, Lautstärke und Raumhall sofort zu beurteilen.' },
        { title: 'Richtiges Meeting-Gerät prüfen', desc: 'Erkenne sofort am Gerätenamen, ob wirklich dein Headset statt einer dumpfen Webcam aktiv ist.' }
      ],
      howHeading: 'In 5 Sekunden bereit für dein Meeting.',
      howLead: 'Verhindere Tonprobleme noch bevor du auf „Meeting beitreten“ klickst.',
      steps: [
        { title: 'Meeting-Headset auswählen', desc: 'Klicke auf Mikrofone anzeigen und wähle genau das Headset oder USB-Mikrofon, das du in Teams oder Zoom nutzt.' },
        { title: 'Normalen Meeting-Satz sprechen', desc: 'Starte den Test und sprich wie im Gespräch. Ideal sind Spitzen zwischen -18 und -6 dBFS ohne Übersteuerung.' },
        { title: 'Wiedergabe oder Loopback prüfen', desc: 'Höre die Testaufnahme an, um Brummen, Tastaturgeräusche oder Echo rechtzeitig zu bemerken.' }
      ],
      faqHeading: 'Fragen zu Teams & Zoom Mikrofonen',
      faqLead: 'Schnelle Hilfe bei Stummschaltung, falschem Eingang und halligem Ton in Videokonferenzen.',
      faqs: [
        { q: 'Hier klappt mein Mikrofon – warum hört mich niemand in Microsoft Teams?', a: 'Öffne in Teams Einstellungen > Geräte und wähle exakt dasselbe Mikrofon aus, das hier ein klares Signal anzeigt.' },
        { q: 'Warum klinge ich in Zoom oder Teams weit weg und dumpf?', a: 'Meist nutzt der PC das integrierte Laptop-Mikrofon statt deines Headsets. Prüfe hier den aktiven Gerätenamen und wechsle das Eingabegerät.' },
        { q: 'Kann ein laufender Teams-Anruf diesen Browser-Test blockieren?', a: 'Ja, wenn Teams unter Windows exklusiven Hardwarezugriff nutzt. Beende den Anruf oder deaktiviere den exklusiven Modus in den Sound-Eigenschaften.' },
        { q: 'Brauche ich Kopfhörer für das Live-Mithören?', a: 'Ja. Verwende beim Aktivieren von Live-Loopback unbedingt Kopfhörer, damit keine Rückkopplung über die Lautsprecher entsteht.' }
      ]
    },
    airpods: {
      title: 'AirPods & Bluetooth Mikrofon testen — Kabellos prüfen',
      description: 'Teste AirPods, AirPods Pro und Bluetooth-Headsets kostenlos im Browser. Prüfe Sprachqualität, Hands-Free-Modus, Pegel und Wiedergabe vor dem Anruf.',
      badge: 'AirPods & Bluetooth • 100% Lokal',
      heading: '<h1>Mikrofon der <span>AirPods</span> testen</h1>',
      heroDescription: 'Teste AirPods, AirPods Pro und Bluetooth-Kopfhörer direkt im Browser. Überprüfe Sprachverständlichkeit, linkes/rechtes Mikrofon und Verbindung stabil vor Calls.',
      button: 'AirPods-Mikrofontest starten',
      breadcrumbLabel: 'AirPods Mikrofontest',
      featuresHeading: 'Gemacht für AirPods & Bluetooth-Headsets.',
      featuresLead: 'Stelle sicher, dass deine kabellosen Kopfhörer sauber in den Sprachmodus wechseln.',
      features: [
        { title: 'Linkes & rechtes AirPod-Mikrofon', desc: 'Prüfe gezielt, ob beide AirPods klar aufnehmen oder eine Seite dumpf klingt.' },
        { title: 'Bluetooth-Hands-Free-Check', desc: 'Erkenne sofort, ob PC oder Mac wirklich das Bluetooth-Mikrofon statt des Laptop-Mikrofons nutzt.' },
        { title: 'Knacken & Aussetzer aufspüren', desc: 'Eine kurze lokale Aufnahme zeigt Bluetooth-Aussetzer, Windgeräusche und Kompressionsartefakte sofort auf.' }
      ],
      howHeading: 'AirPods & Bluetooth-Mikrofon in 3 Schritten testen.',
      howLead: 'Funktioniert mit AirPods, AirPods Pro, Max sowie Sony-, Bose- und Jabra-Headsets.',
      steps: [
        { title: 'AirPods per Bluetooth verbinden', desc: 'Setze die AirPods ein, prüfe die aktive Bluetooth-Verbindung und klicke auf Mikrofone anzeigen.' },
        { title: 'AirPods als Eingang wählen', desc: 'Wähle deine AirPods (unter Windows oft Hands-Free AG Audio) in der Geräteliste aus.' },
        { title: 'Testclip aufnehmen und anhören', desc: 'Sprich 5 Sekunden lang und spiele den Clip ab, um Lautstärke, Klarheit und Funkstabilität zu bewerten.' }
      ],
      faqHeading: 'Fragen zu AirPods & Bluetooth-Mikrofonen',
      faqLead: 'Lösungen für dumpfen Bluetooth-Ton, Windows-Hands-Free und einseitige AirPods-Mikrofone.',
      faqs: [
        { q: 'Warum klingen AirPods am Windows-PC im Mikrofonbetrieb schlechter?', a: 'Bluetooth wechselt bei aktivem Mikrofon vom Stereo-A2DP-Profil in den schmalbandigen Hands-Free-Modus (HFP). Das ist technisch normal; halte für beste Qualität geringen Abstand zum PC.' },
        { q: 'Wie teste ich gezielt das linke oder rechte AirPod-Mikrofon?', a: 'Stelle in den Bluetooth-Einstellungen der AirPods das Mikrofon auf „Immer links“ bzw. „Immer rechts“ und vergleiche hier zwei kurze Aufnahmen.' },
        { q: 'Warum nimmt mein Laptop statt der AirPods auf?', a: 'Klicke auf Mikrofone anzeigen, wähle explizit deine AirPods und lege sie zusätzlich in den Systemeinstellungen als Standard-Eingabegerät fest.' },
        { q: 'Was hilft gegen ein dumpfes AirPods-Mikrofon?', a: 'Reinige das kleine Mikrofongitter am unteren Schaft vorsichtig und prüfe das Ergebnis direkt per Testaufnahme.' }
      ]
    }
  },
  fr: {
    windows: {
      title: 'Test Micro Windows 10 & 11 — Vérification PC Gratuite',
      description: 'Testez votre micro sur Windows 10, Windows 11 ou PC portable en ligne. Vérifiez Realtek, micro USB ou casque avec niveau dBFS en direct et écoute locale.',
      badge: 'Windows 10 & 11 • 100% Local',
      heading: '<h1>Testez votre micro sur <span>Windows</span></h1>',
      heroDescription: 'Vérifiez un micro Realtek, USB, webcam ou casque sur Windows 10 et 11 directement dans Chrome ou Edge, avec niveau dBFS en direct et lecture immédiate.',
      button: 'Lancer le test micro Windows',
      breadcrumbLabel: 'Test Micro Windows',
      featuresHeading: 'Conçu pour Windows 10 et Windows 11.',
      featuresLead: 'Repérez un micro coupé, une mauvaise prise jack ou un gain trop faible en quelques secondes.',
      features: [
        { title: 'Confidentialité Windows vérifiée', desc: 'Confirmez en un clic que Paramètres Windows > Confidentialité > Microphone autorise votre navigateur.' },
        { title: 'Sélecteur Realtek et USB', desc: 'Basculez entre Realtek Audio, micro USB, webcam ou casque jack directement depuis la page.' },
        { title: 'Niveau dBFS et souffle PC', desc: 'Détectez un volume d’entrée trop bas ou un grésillement dû à l’ampli microphone Windows.' }
      ],
      howHeading: 'Vérifier votre micro Windows en 3 étapes.',
      howLead: 'Compatible Edge, Chrome et Firefox sur Windows 10 et Windows 11, sans installation.',
      steps: [
        { title: 'Autoriser le micro dans Windows', desc: 'Cliquez sur Lancer le test micro Windows puis Autoriser. Vérifiez aussi les réglages de confidentialité Windows.' },
        { title: 'Sélectionner votre périphérique PC', desc: 'Choisissez votre micro Realtek, USB ou casque dans le menu déroulant et parlez normalement.' },
        { title: 'Contrôler le niveau et réécouter', desc: 'Visez entre -24 et -6 dBFS sur la jauge et écoutez un court enregistrement local.' }
      ],
      faqHeading: 'Questions fréquentes : micro sur Windows',
      faqLead: 'Solutions rapides si votre microphone Windows 10 ou 11 reste muet, faible ou introuvable.',
      faqs: [
        { q: 'Pourquoi mon micro Windows 11 n’apparaît-il pas dans Chrome ou Edge ?', a: 'Ouvrez Paramètres > Confidentialité et sécurité > Microphone, activez l’accès au microphone ainsi que l’accès pour les applications de bureau, puis actualisez.' },
        { q: 'Comment augmenter un micro Realtek trop faible sous Windows ?', a: 'Allez dans Paramètres > Système > Son > Entrée, sélectionnez votre micro et montez le volume d’entrée entre 80 % et 100 %.' },
        { q: 'Puis-je tester un micro-casque jack ou USB sur PC ?', a: 'Oui. Branchez votre périphérique, cliquez sur Afficher les microphones, choisissez-le et lancez le test.' },
        { q: 'Comment supprimer le souffle ou grésillement sur Windows ?', a: 'Dans Panneau de configuration Son > Enregistrement > Niveaux, ramenez l’Ampli microphone à +0 dB ou +10 dB.' }
      ]
    },
    mac: {
      title: 'Test Micro Mac & Safari — Vérification macOS Gratuite',
      description: 'Testez le micro de votre MacBook, iMac ou Mac mini dans Safari ou Chrome. Vérifiez le micro intégré, USB-C et les permissions macOS 100% en local.',
      badge: 'macOS & Safari • 100% Local',
      heading: '<h1>Testez votre micro sur <span>Mac</span></h1>',
      heroDescription: 'Contrôlez le micro intégré de votre MacBook, vos AirPods ou une interface USB-C dans Safari ou Chrome, avec mesure dBFS en temps réel et écoute locale.',
      button: 'Lancer le test micro Mac',
      breadcrumbLabel: 'Test Micro Mac',
      featuresHeading: 'Pensé pour macOS, MacBook et Safari.',
      featuresLead: 'Vérifiez l’entrée Core Audio, les autorisations Safari et l’isolement de la voix en un clin d’œil.',
      features: [
        { title: 'Permissions macOS & Safari', desc: 'Vérifiez que Réglages Système > Confidentialité et sécurité > Micro autorise Safari ou Chrome.' },
        { title: 'Micro MacBook ou USB-C', desc: 'Comparez le micro interne du Mac avec un micro USB-C, une webcam ou une carte son.' },
        { title: 'Test d’Isolement de la voix', desc: 'Enregistrez un extrait local pour comparer le mode Standard et l’Isolement de la voix de macOS.' }
      ],
      howHeading: 'Tester un micro Mac en 3 étapes.',
      howLead: 'Vérification instantanée dans Safari, Chrome et Firefox sur macOS.',
      steps: [
        { title: 'Autoriser Safari ou Chrome', desc: 'Cliquez sur Lancer le test micro Mac et acceptez l’accès au microphone sur votre Mac.' },
        { title: 'Choisir l’entrée macOS', desc: 'Sélectionnez le micro du MacBook ou votre micro USB-C externe dans la liste puis parlez.' },
        { title: 'Réécouter la qualité vocale', desc: 'Observez le niveau en direct et lancez un court enregistrement local pour juger la clarté.' }
      ],
      faqHeading: 'Questions fréquentes : micro sur Mac',
      faqLead: 'Résoudre les blocages Safari, réglages Son de macOS et problèmes de volume sur MacBook.',
      faqs: [
        { q: 'Pourquoi Safari bloque-t-il mon microphone sur Mac ?', a: 'Ouvrez Safari > Réglages > Sites web > Microphone et choisissez Autoriser pour testyourmicrophone.com, puis vérifiez Confidentialité et sécurité dans macOS.' },
        { q: 'Comment monter le volume d’entrée du micro sur MacBook ?', a: 'Ouvrez Réglages Système > Son > Entrée, sélectionnez le micro actif et augmentez le curseur Volume d’entrée.' },
        { q: 'Ce test fonctionne-t-il avec un micro USB-C sur Mac ?', a: 'Oui. Branchez votre micro USB-C, cliquez sur Afficher les microphones et vérifiez le taux d’échantillonnage et le niveau dBFS.' },
        { q: 'Puis-je tester l’Isolement de la voix macOS ici ?', a: 'Oui. Cliquez sur l’icône orange de micro dans la barre des menus macOS pendant le test et comparez deux enregistrements.' }
      ]
    },
    teams: {
      title: 'Test Micro Teams & Zoom — Vérifier Avant un Appel',
      description: 'Testez votre micro avant une réunion Microsoft Teams, Zoom ou Google Meet. Écoutez votre voix en direct ou en lecture locale pour éviter tout souci audio.',
      badge: 'Teams, Zoom & Meet • 100% Local',
      heading: '<h1>Testez votre micro pour <span>Teams & Zoom</span></h1>',
      heroDescription: 'Vérifiez votre micro en 5 secondes avant vos visioconférences Teams, Zoom ou Google Meet. Écoutez votre voix telle que vos collègues l’entendront.',
      button: 'Tester pour Teams & Zoom',
      breadcrumbLabel: 'Test Micro Teams & Zoom',
      featuresHeading: 'Prêt pour Teams, Zoom et Google Meet.',
      featuresLead: 'Évitez les micros coupés, les échos et les mauvais périphériques avant de rejoindre l’appel.',
      features: [
        { title: 'Écoute avant la réunion', desc: 'Enregistrez quelques secondes pour vérifier exactement le rendu de votre voix en visioconférence.' },
        { title: 'Retour audio en direct', desc: 'Branchez un casque et activez le retour en temps réel pour ajuster la distance et le volume.' },
        { title: 'Vérification du bon micro', desc: 'Assurez-vous que le bon casque est détecté et non le micro étouffé d’une webcam ou d’un PC fermé.' }
      ],
      howHeading: 'Vérification express avant votre appel.',
      howLead: 'Un contrôle de 5 secondes pour entrer en réunion en toute confiance.',
      steps: [
        { title: 'Choisir le casque de réunion', desc: 'Cliquez sur Afficher les microphones et sélectionnez le même périphérique que dans Teams ou Zoom.' },
        { title: 'Parler à volume de réunion', desc: 'Lancez le test et prononcez une phrase normale : les crêtes doivent se situer entre -18 et -6 dBFS.' },
        { title: 'Réécouter pour vérifier la clarté', desc: 'Faites un court enregistrement local pour repérer tout bruit de fond, souffle ou écho.' }
      ],
      faqHeading: 'Questions micro pour Teams & Zoom',
      faqLead: 'Corriger les coupures, voix lointaines et conflits audio avant vos réunions en ligne.',
      faqs: [
        { q: 'Mon micro fonctionne ici, mais personne ne m’entend sur Teams : pourquoi ?', a: 'Ouvrez Teams > Paramètres > Périphériques et sélectionnez exactement le nom de microphone qui réagit ici.' },
        { q: 'Pourquoi ma voix semble-t-elle lointaine sur Zoom ou Meet ?', a: 'Votre ordinateur utilise probablement le micro interne au lieu de votre casque. Vérifiez le périphérique actif dans la liste.' },
        { q: 'Une réunion en cours peut-elle bloquer ce test micro ?', a: 'Oui, si Teams ou Zoom verrouille le micro en mode exclusif sous Windows. Quittez l’appel puis relancez le test.' },
        { q: 'Faut-il un casque pour le retour audio en direct ?', a: 'Oui, utilisez toujours un casque ou des écouteurs avant d’activer le retour en direct pour éviter l’effet Larsen.' }
      ]
    },
    airpods: {
      title: 'Test Micro AirPods & Bluetooth — Casque Sans Fil',
      description: 'Testez le micro de vos AirPods, AirPods Pro ou écouteurs Bluetooth en ligne. Vérifiez la clarté vocale, le mode mains libres et l’enregistrement local.',
      badge: 'AirPods & Bluetooth • 100% Local',
      heading: '<h1>Testez le micro de vos <span>AirPods</span></h1>',
      heroDescription: 'Vérifiez le microphone de vos AirPods, AirPods Pro ou écouteurs Bluetooth directement dans le navigateur avec niveau sonore en direct et réécoute instantanée.',
      button: 'Tester mes AirPods',
      breadcrumbLabel: 'Test Micro AirPods',
      featuresHeading: 'Adapté aux AirPods et casques Bluetooth.',
      featuresLead: 'Vérifiez le basculement mains libres, la clarté vocale et la stabilité sans fil avant vos appels.',
      features: [
        { title: 'Micro AirPod gauche ou droit', desc: 'Vérifiez si l’écouteur gauche, droit ou le basculement automatique capte clairement votre voix.' },
        { title: 'Vérification du mode Hands-Free', desc: 'Confirmez que votre PC ou Mac utilise bien le micro Bluetooth et non le micro interne.' },
        { title: 'Détection des coupures Bluetooth', desc: 'Enregistrez un court extrait local pour repérer grésillements, micro-coupures ou voix étouffée.' }
      ],
      howHeading: 'Tester vos AirPods en 3 étapes.',
      howLead: 'Fonctionne avec AirPods, AirPods Pro, Max et casques Bluetooth Sony, Bose ou Jabra.',
      steps: [
        { title: 'Connecter vos AirPods en Bluetooth', desc: 'Placez les AirPods dans vos oreilles, vérifiez la connexion Bluetooth puis cliquez sur Afficher les microphones.' },
        { title: 'Sélectionner les AirPods en entrée', desc: 'Choisissez vos AirPods (ou Hands-Free AG Audio sous Windows) dans la liste des micros.' },
        { title: 'Enregistrer et réécouter votre voix', desc: 'Parlez 5 secondes et écoutez la lecture locale pour valider le volume et la netteté.' }
      ],
      faqHeading: 'Questions fréquentes : micro AirPods & Bluetooth',
      faqLead: 'Régler les soucis de son étouffé, de mode mains libres Windows et de micro Bluetooth.',
      faqs: [
        { q: 'Pourquoi le son des AirPods baisse-t-il en qualité quand le micro est actif sur PC ?', a: 'Bluetooth passe du profil stéréo A2DP au profil mains libres HFP lorsque le micro s’active. Sélectionnez AirPods Hands-Free AG Audio et restez proche du PC.' },
        { q: 'Comment tester séparément le micro de l’AirPod gauche et du droit ?', a: 'Dans les réglages Bluetooth des AirPods sur iPhone ou Mac, fixez le micro sur Toujours le gauche puis Toujours le droit et comparez deux clips ici.' },
        { q: 'Pourquoi mon ordinateur utilise-t-il le micro interne au lieu des AirPods ?', a: 'Cliquez sur Afficher les microphones, sélectionnez explicitement vos AirPods et définissez-les en entrée par défaut dans le système.' },
        { q: 'Comment corriger un micro AirPods étouffé ?', a: 'Nettoyez délicatement la grille au bas de la tige, vérifiez qu’aucun tissu ne frotte et refaites un test d’enregistrement.' }
      ]
    }
  },
  es: {
    windows: {
      title: 'Probar Micrófono en Windows 10 y 11 — Test PC Gratis',
      description: 'Prueba tu micrófono en Windows 10, Windows 11 o portátil al instante. Comprueba Realtek, micrófono USB o auriculares con medidor dBFS y reproducción local.',
      badge: 'Windows 10 y 11 • 100% Local',
      heading: '<h1>Prueba tu micrófono en <span>Windows</span></h1>',
      heroDescription: 'Comprueba micrófonos Realtek, USB, webcam o auriculares en Windows 10 y 11 sin buscar en paneles ocultos, con niveles dBFS en vivo y reproducción local.',
      button: 'Iniciar test de Windows',
      breadcrumbLabel: 'Test de Micrófono Windows',
      featuresHeading: 'Diseñado para Windows 10 y Windows 11.',
      featuresLead: 'Detecta entradas silenciadas, conectores equivocados o ganancia baja antes de tus llamadas o partidas.',
      features: [
        { title: 'Permisos de privacidad Windows', desc: 'Verifica al instante que Configuración > Privacidad > Micrófono permite el acceso a Chrome o Edge.' },
        { title: 'Selector Realtek y USB', desc: 'Alterna entre Realtek Audio, micrófonos USB, webcams y auriculares con conector de 3,5 mm.' },
        { title: 'Control de dBFS y estática', desc: 'Detecta volumen bajo o ruido de fondo por amplificación excesiva reproduciendo un clip local.' }
      ],
      howHeading: 'Comprueba tu micrófono Windows en 3 pasos.',
      howLead: 'Funciona al momento en Edge, Chrome y Firefox en Windows 10 y 11 sin descargas.',
      steps: [
        { title: 'Concede permiso en Windows', desc: 'Pulsa Iniciar test de Windows y selecciona Permitir. Comprueba que el acceso al micrófono esté activo en Windows.' },
        { title: 'Elige tu micrófono de PC', desc: 'Selecciona tu entrada Realtek, USB o auricular en la lista y habla con tu tono habitual.' },
        { title: 'Revisa dBFS y escucha el clip', desc: 'Comprueba picos entre -24 y -6 dBFS y reproduce una breve grabación local para detectar zumbidos.' }
      ],
      faqHeading: 'Preguntas sobre micrófonos en Windows',
      faqLead: 'Soluciones rápidas si tu micrófono en Windows 10 u 11 suena bajo, mudo o no aparece.',
      faqs: [
        { q: '¿Por qué mi micrófono en Windows 11 no aparece en Chrome o Edge?', a: 'Abre Configuración > Privacidad y seguridad > Micrófono y activa tanto el acceso al micrófono como el permiso para aplicaciones de escritorio.' },
        { q: '¿Cómo subo un micrófono Realtek que suena muy bajo en Windows?', a: 'Ve a Configuración > Sistema > Sonido > Entrada, elige tu micrófono y sube el volumen de entrada al 80–100 %.' },
        { q: '¿Puedo probar un micrófono USB o auriculares en un portátil Windows?', a: 'Sí. Conecta el dispositivo, haz clic en Mostrar micrófonos, selecciónalo y comienza la prueba.' },
        { q: '¿Por qué se escucha estática o zumbido en mi grabación de Windows?', a: 'En Panel de sonido > Grabación > Niveles, baja la Amplificación de micrófono a +0 dB o +10 dB y vuelve a grabar.' }
      ]
    },
    mac: {
      title: 'Probar Micrófono en Mac y Safari — Test macOS Gratis',
      description: 'Prueba el micrófono de tu MacBook, iMac o Mac mini en Safari o Chrome. Verifica el micro integrado, interfaces USB-C y permisos de macOS localmente.',
      badge: 'macOS y Safari • 100% Local',
      heading: '<h1>Prueba tu micrófono en <span>Mac</span></h1>',
      heroDescription: 'Comprueba el micrófono integrado del MacBook, AirPods o micrófonos USB-C directamente en Safari o Chrome con medidor dBFS en vivo y reproducción local.',
      button: 'Iniciar test de Mac',
      breadcrumbLabel: 'Test de Micrófono Mac',
      featuresHeading: 'Optimizado para macOS, MacBook y Safari.',
      featuresLead: 'Verifica Core Audio, permisos de Safari y la claridad del modo Aislamiento de voz al instante.',
      features: [
        { title: 'Permisos de macOS y Safari', desc: 'Confirma que Ajustes del Sistema > Privacidad y seguridad > Micrófono autoriza tu navegador.' },
        { title: 'Entrada interna o USB-C', desc: 'Compara el micrófono integrado de tu Mac frente a micrófonos USB-C, webcams o interfaces.' },
        { title: 'Prueba de Aislamiento de voz', desc: 'Graba unos segundos para oír cómo afecta el modo Aislamiento de voz de macOS a tu claridad.' }
      ],
      howHeading: 'Prueba tu micrófono de Mac en 3 pasos.',
      howLead: 'Comprobación directa en Safari, Chrome y Firefox en macOS.',
      steps: [
        { title: 'Acepta el permiso en Safari o Chrome', desc: 'Pulsa Iniciar test de Mac y concede acceso. Si está bloqueado, revísalo en Privacidad y seguridad de macOS.' },
        { title: 'Selecciona la entrada de audio', desc: 'Elige el micrófono del MacBook o tu dispositivo USB-C externo y habla con naturalidad.' },
        { title: 'Escucha tu grabación local', desc: 'Revisa la onda en vivo y reproduce un clip corto para confirmar volumen y nitidez sin eco.' }
      ],
      faqHeading: 'Preguntas sobre micrófonos en Mac y Safari',
      faqLead: 'Cómo solucionar bloqueos de Safari, volumen bajo en macOS y configuración de micrófonos externos.',
      faqs: [
        { q: '¿Por qué Safari bloquea el micrófono en mi Mac?', a: 'Abre Safari > Ajustes > Sitios web > Micrófono y cambia testyourmicrophone.com a Permitir. Revisa también Privacidad y seguridad en macOS.' },
        { q: '¿Cómo subo el volumen del micrófono en MacBook?', a: 'Ve a Ajustes del Sistema > Sonido > Entrada, selecciona tu micrófono y mueve el control de volumen de entrada hacia la derecha.' },
        { q: '¿Sirve este test para micrófonos USB-C e interfaces en Mac?', a: 'Sí. Conecta tu micrófono USB-C, pulsa Mostrar micrófonos y verifica frecuencia de muestreo y nivel dBFS.' },
        { q: '¿Puedo comprobar el Aislamiento de voz de macOS aquí?', a: 'Sí. Abre el icono naranja del micrófono en la barra de menús de macOS mientras pruebas y compara una grabación en modo Estándar y Aislamiento de voz.' }
      ]
    },
    teams: {
      title: 'Probar Micrófono para Teams y Zoom — Antes de Llamar',
      description: 'Comprueba tu micrófono antes de reuniones en Microsoft Teams, Zoom o Google Meet. Escúchate en directo o mediante grabación local para evitar fallos.',
      badge: 'Teams, Zoom y Meet • 100% Local',
      heading: '<h1>Prueba tu micrófono para <span>Teams y Zoom</span></h1>',
      heroDescription: 'Asegúrate de que se te oye claro antes de entrar a Microsoft Teams, Zoom o Google Meet. Comprueba volumen, dispositivo activo y eco en 5 segundos.',
      button: 'Probar para Teams y Zoom',
      breadcrumbLabel: 'Test Teams y Zoom',
      featuresHeading: 'Listo para Teams, Zoom y Google Meet.',
      featuresLead: 'Comprueba tus auriculares, volumen de voz y ruido ambiental antes de unirte a la videollamada.',
      features: [
        { title: 'Escucha previa a la reunión', desc: 'Graba un saludo breve y reprodúcelo para escuchar exactamente cómo te oirán tus compañeros.' },
        { title: 'Retorno en directo', desc: 'Conecta auriculares y activa el retorno en vivo para ajustar distancia y detectar ruido de fondo.' },
        { title: 'Confirma el micro correcto', desc: 'Comprueba el nombre del dispositivo activo para evitar usar por error una webcam lejana.' }
      ],
      howHeading: 'Test rápido de 5 segundos antes de tu llamada.',
      howLead: 'Detecta entradas incorrectas y micrófonos silenciados antes de pulsar Unirse.',
      steps: [
        { title: 'Elige tus auriculares de reunión', desc: 'Pulsa Mostrar micrófonos y selecciona el mismo dispositivo que usarás en Teams o Zoom.' },
        { title: 'Habla a volumen de reunión', desc: 'Inicia el test y habla con normalidad buscando picos entre -18 y -6 dBFS sin distorsión.' },
        { title: 'Reproduce tu voz para confirmar', desc: 'Escucha un breve clip local para descartar eco, zumbidos o voz apagada.' }
      ],
      faqHeading: 'Preguntas de micrófono en Teams y Zoom',
      faqLead: 'Resuelve problemas habituales de audio antes de tus videollamadas.',
      faqs: [
        { q: 'Aquí funciona mi micrófono, pero en Teams no me oyen: ¿por qué?', a: 'Abre Configuración > Dispositivos en Teams y asegúrate de seleccionar exactamente el mismo micrófono que responde en esta página.' },
        { q: '¿Por qué mi voz suena lejana en Zoom o Google Meet?', a: 'A menudo el equipo usa el micro integrado del portátil en lugar de tus auriculares. Comprueba aquí el nombre exacto del dispositivo.' },
        { q: '¿Puede una llamada activa bloquear este test?', a: 'Sí, si otra app tiene control exclusivo en Windows. Cierra la llamada activa y vuelve a iniciar la prueba.' },
        { q: '¿Necesito auriculares para escucharme en directo?', a: 'Sí. Usa siempre auriculares al activar el monitoreo en vivo para evitar acoples con los altavoces.' }
      ]
    },
    airpods: {
      title: 'Probar Micrófono de AirPods y Bluetooth — Test Gratis',
      description: 'Prueba el micrófono de tus AirPods, AirPods Pro o auriculares Bluetooth en el navegador. Comprueba calidad de voz, modo manos libres y reproducción local.',
      badge: 'AirPods y Bluetooth • 100% Local',
      heading: '<h1>Prueba el micrófono de tus <span>AirPods</span></h1>',
      heroDescription: 'Comprueba tus AirPods, AirPods Pro y auriculares inalámbricos Bluetooth en el navegador. Valida claridad vocal, volumen y estabilidad sin descargas.',
      button: 'Iniciar test de AirPods',
      breadcrumbLabel: 'Test de AirPods',
      featuresHeading: 'Ideal para AirPods y auriculares Bluetooth.',
      featuresLead: 'Verifica el cambio al modo manos libres y comprueba que no haya cortes ni voz apagada.',
      features: [
        { title: 'Prueba de AirPod izquierdo y derecho', desc: 'Comprueba si el micrófono izquierdo, derecho o automático capta tu voz con nitidez.' },
        { title: 'Verificación Hands-Free Bluetooth', desc: 'Confirma que el ordenador usa el micrófono de los AirPods y no el micro interno del portátil.' },
        { title: 'Detecta cortes y compresión', desc: 'Graba un clip local de 5 segundos para identificar chasquidos, cortes o ruido del viento.' }
      ],
      howHeading: 'Prueba tus AirPods en 3 pasos.',
      howLead: 'Compatible con AirPods, AirPods Pro, Max y auriculares Bluetooth Sony, Bose o Jabra.',
      steps: [
        { title: 'Conecta los AirPods por Bluetooth', desc: 'Ponte los AirPods, verifica que estén conectados y haz clic en Mostrar micrófonos.' },
        { title: 'Selecciona los AirPods como entrada', desc: 'Elige tus AirPods (o Hands-Free AG Audio en Windows) en el desplegable de micrófonos.' },
        { title: 'Graba y escucha tu voz', desc: 'Habla unos segundos y reproduce el audio local para comprobar nitidez y estabilidad inalámbrica.' }
      ],
      faqHeading: 'Preguntas sobre micrófonos AirPods y Bluetooth',
      faqLead: 'Soluciones para voz metálica en Windows, micro bloqueado y auriculares inalámbricos.',
      faqs: [
        { q: '¿Por qué los AirPods suenan más comprimidos al activar el micro en Windows?', a: 'Bluetooth cambia del perfil estéreo A2DP al perfil manos libres HFP cuando se usa el micrófono. Elige AirPods Hands-Free AG Audio y mantente cerca del PC.' },
        { q: '¿Cómo pruebo solo el micrófono del AirPod izquierdo o derecho?', a: 'En los ajustes Bluetooth de los AirPods en iPhone o Mac, elige Siempre izquierdo o Siempre derecho y graba un clip corto aquí para compararlos.' },
        { q: '¿Por qué el navegador usa el micro del portátil en lugar de mis AirPods?', a: 'Pulsa Mostrar micrófonos, elige explícitamente tus AirPods y configúralos como entrada predeterminada del sistema.' },
        { q: '¿Cómo mejoro un micrófono de AirPods que suena apagado?', a: 'Limpia suavemente la rejilla inferior del vástago y comprueba la mejora con la reproducción local.' }
      ]
    }
  },
  it: {
    windows: {
      title: 'Test Microfono Windows 10 e 11 — Verifica PC Gratis',
      description: 'Testa il microfono su Windows 10, Windows 11 o PC portatile gratis. Controlla Realtek, microfoni USB o cuffie con livello dBFS live e riascolto locale.',
      badge: 'Windows 10 & 11 • 100% Locale',
      heading: '<h1>Testa il microfono su <span>Windows</span></h1>',
      heroDescription: 'Controlla microfoni Realtek, USB, webcam e cuffie su Windows 10 e 11 direttamente dal browser con misuratore dBFS dal vivo e riproduzione immediata.',
      button: 'Avvia test microfono Windows',
      breadcrumbLabel: 'Test Microfono Windows',
      featuresHeading: 'Pensato per controlli audio su Windows 10 e 11.',
      featuresLead: 'Individua subito ingressi disattivati, jack errati o volume basso prima di riunioni e sessioni di gioco.',
      features: [
        { title: 'Verifica privacy Windows', desc: 'Controlla subito che Impostazioni > Privacy > Microfono consenta l’accesso al browser.' },
        { title: 'Selezione Realtek e USB', desc: 'Passa tra Realtek Audio, microfono USB, webcam e cuffie 3,5 mm direttamente in Chrome o Edge.' },
        { title: 'Livelli dBFS e fruscio PC', desc: 'Scopri se la preamplificazione di Windows genera fruscio registrando e riascoltando un breve clip.' }
      ],
      howHeading: 'Testa il microfono Windows in 3 passi.',
      howLead: 'Funziona in Edge, Chrome e Firefox su Windows 10 e 11 senza installare nulla.',
      steps: [
        { title: 'Consenti l’accesso su Windows', desc: 'Clicca su Avvia test microfono Windows e premi Consenti. Verifica i permessi privacy di Windows se necessario.' },
        { title: 'Scegli il microfono del PC', desc: 'Seleziona il microfono Realtek, USB o le cuffie dall’elenco e parla a voce normale.' },
        { title: 'Controlla dBFS e riascolto', desc: 'Verifica picchi tra -24 e -6 dBFS e riascolta una breve registrazione locale per escludere ronzii.' }
      ],
      faqHeading: 'Domande sul microfono Windows 10 e 11',
      faqLead: 'Soluzioni rapide quando il microfono su PC Windows è muto, basso o non rilevato.',
      faqs: [
        { q: 'Perché il microfono su Windows 11 non compare in Chrome o Edge?', a: 'Apri Impostazioni > Privacy e sicurezza > Microfono e attiva sia l’accesso al microfono sia il consenso per le app desktop.' },
        { q: 'Come alzo il volume di un microfono Realtek basso su Windows?', a: 'Vai in Impostazioni > Sistema > Audio > Input, scegli il microfono e porta il volume tra l’80 % e il 100 %.' },
        { q: 'Posso testare cuffie jack o microfoni USB su un portatile Windows?', a: 'Sì. Collega il dispositivo, clicca Mostra microfoni, selezionalo e avvia il test.' },
        { q: 'Perché sento fruscio nella registrazione su Windows?', a: 'Nel Pannello Audio > Registrazione > Livelli abbassa la Preamplificazione microfono a +0 dB o +10 dB e riprova.' }
      ]
    },
    mac: {
      title: 'Test Microfono Mac e Safari — Verifica macOS Gratis',
      description: 'Testa il microfono del tuo MacBook, iMac o Mac mini in Safari o Chrome. Verifica microfoni integrati, interfacce USB-C e permessi macOS in locale.',
      badge: 'macOS & Safari • 100% Locale',
      heading: '<h1>Testa il microfono su <span>Mac</span></h1>',
      heroDescription: 'Controlla il microfono integrato del MacBook, AirPods o microfoni USB-C direttamente in Safari e Chrome, 100% in locale con dBFS live e riascolto.',
      button: 'Avvia test microfono Mac',
      breadcrumbLabel: 'Test Microfono Mac',
      featuresHeading: 'Ottimizzato per macOS, MacBook e Safari.',
      featuresLead: 'Verifica Core Audio, permessi Safari e modalità Isolamento vocale in pochi secondi.',
      features: [
        { title: 'Permessi macOS e Safari', desc: 'Conferma che Impostazioni di Sistema > Privacy e sicurezza > Microfono abiliti il browser.' },
        { title: 'Confronto microfono interno e USB-C', desc: 'Passa facilmente dal microfono del MacBook a un microfono USB-C o a una scheda audio.' },
        { title: 'Test Isolamento vocale macOS', desc: 'Registra un breve clip per sentire la differenza tra modalità Standard e Isolamento vocale.' }
      ],
      howHeading: 'Controlla il microfono Mac in 3 passi.',
      howLead: 'Test istantaneo in Safari, Chrome e Firefox su macOS.',
      steps: [
        { title: 'Autorizza Safari o Chrome', desc: 'Premi Avvia test microfono Mac e accetta l’accesso al microfono sul tuo Mac.' },
        { title: 'Scegli l’ingresso macOS', desc: 'Seleziona il microfono integrato o il dispositivo USB-C esterno e pronuncia una frase.' },
        { title: 'Riascolta la registrazione', desc: 'Verifica l’onda live e riascolta il clip locale per valutare chiarezza e volume.' }
      ],
      faqHeading: 'Domande sul microfono Mac e Safari',
      faqLead: 'Risolvere blocchi di Safari, volume ingresso macOS e riconoscimento microfoni USB-C.',
      faqs: [
        { q: 'Perché Safari blocca il microfono sul mio Mac?', a: 'Apri Safari > Impostazioni > Siti web > Microfono e imposta Consenti per testyourmicrophone.com, poi controlla Privacy e sicurezza su macOS.' },
        { q: 'Come aumento il volume del microfono sul MacBook?', a: 'Apri Impostazioni di Sistema > Suono > Ingresso, seleziona il microfono e sposta a destra il cursore del volume di ingresso.' },
        { q: 'Posso testare un microfono USB-C o interfaccia audio su Mac?', a: 'Sì. Collegalo, clicca Mostra microfoni e controlla frequenza di campionamento e livello dBFS.' },
        { q: 'Questo test funziona con Isolamento vocale attivo su macOS?', a: 'Sì. Usa l’icona arancione del microfono nella barra dei menu mentre registri per confrontare le modalità.' }
      ]
    },
    teams: {
      title: 'Test Microfono Teams e Zoom — Controllo Pre-Call',
      description: 'Testa il microfono prima di chiamate su Microsoft Teams, Zoom o Google Meet. Riascolta la tua voce dal vivo o registrata per evitare problemi in riunione.',
      badge: 'Teams, Zoom & Meet • 100% Locale',
      heading: '<h1>Testa il microfono per <span>Teams e Zoom</span></h1>',
      heroDescription: 'Verifica il microfono 5 secondi prima delle call su Microsoft Teams, Zoom o Google Meet. Controlla volume, chiarezza e dispositivo attivo in locale.',
      button: 'Avvia test Teams e Zoom',
      breadcrumbLabel: 'Test Teams e Zoom',
      featuresHeading: 'Pronto per Teams, Zoom e Google Meet.',
      featuresLead: 'Controlla cuffie, chiarezza vocale e rumori di fondo prima di entrare in videochiamata.',
      features: [
        { title: 'Riascolto prima della riunione', desc: 'Registra un breve saluto per sentire esattamente come i colleghi ascolteranno la tua voce.' },
        { title: 'Monitoraggio live in cuffia', desc: 'Indossa le cuffie e attiva il ritorno dal vivo per regolare la distanza dal microfono.' },
        { title: 'Verifica dispositivo attivo', desc: 'Controlla il nome del microfono rilevato così Teams o Zoom non usano una webcam lontana.' }
      ],
      howHeading: 'Controllo rapido in 5 secondi prima della call.',
      howLead: 'Previeni microfoni muti ed eco prima di cliccare su Partecipa.',
      steps: [
        { title: 'Seleziona le cuffie da riunione', desc: 'Clicca Mostra microfoni e scegli lo stesso dispositivo che userai su Teams o Zoom.' },
        { title: 'Parla a tono di riunione', desc: 'Avvia il test e parla normalmente puntando a picchi tra -18 e -6 dBFS senza distorsioni.' },
        { title: 'Riascolta il clip di prova', desc: 'Controlla che non ci siano ronzii, eco o voce ovattata prima di aprire la call.' }
      ],
      faqHeading: 'Domande sul microfono per Teams e Zoom',
      faqLead: 'Risolvi audio assente, voce distante e conflitti hardware nelle videochiamate.',
      faqs: [
        { q: 'Qui il microfono funziona, ma su Teams non mi sentono: perché?', a: 'Apri Impostazioni > Dispositivi su Teams e seleziona esattamente il microfono che qui mostra il segnale attivo.' },
        { q: 'Perché la mia voce suona distante su Zoom o Meet?', a: 'Spesso il PC usa il microfono interno del portatile invece delle cuffie. Controlla qui il dispositivo selezionato.' },
        { q: 'Una call aperta può bloccare il test nel browser?', a: 'Sì, se Teams o Zoom mantiene il controllo esclusivo su Windows. Chiudi la chiamata e riprova.' },
        { q: 'Servono le cuffie per attivare il ritorno vocale live?', a: 'Sì, usa sempre le cuffie prima di attivare il loopback dal vivo per evitare fischi di feedback.' }
      ]
    },
    airpods: {
      title: 'Test Microfono AirPods e Bluetooth — Cuffie Wireless',
      description: 'Testa il microfono di AirPods, AirPods Pro e auricolari Bluetooth online. Verifica chiarezza vocale, modalità vivavoce e riproduzione locale in secondi.',
      badge: 'AirPods & Bluetooth • 100% Locale',
      heading: '<h1>Testa il microfono degli <span>AirPods</span></h1>',
      heroDescription: 'Controlla il microfono di AirPods, AirPods Pro e cuffie Bluetooth direttamente nel browser con livello live, frequenza e riascolto immediato.',
      button: 'Avvia test AirPods',
      breadcrumbLabel: 'Test AirPods',
      featuresHeading: 'Progettato per AirPods e auricolari Bluetooth.',
      featuresLead: 'Verifica passaggio alla modalità vivavoce, nitidezza vocale e stabilità Bluetooth.',
      features: [
        { title: 'Controllo AirPod sinistro e destro', desc: 'Verifica se il microfono sinistro, destro o automatico cattura la voce in modo limpido.' },
        { title: 'Verifica Bluetooth Hands-Free', desc: 'Accertati che PC o Mac stiano usando davvero gli AirPods e non il microfono integrato.' },
        { title: 'Individua tagli e crepitii', desc: 'Registra un breve clip locale per notare subito interruzioni wireless o voce ovattata.' }
      ],
      howHeading: 'Testa gli AirPods in 3 passi.',
      howLead: 'Compatibile con AirPods, AirPods Pro, Max e cuffie Bluetooth Sony, Bose o Jabra.',
      steps: [
        { title: 'Collega gli AirPods via Bluetooth', desc: 'Indossa gli AirPods, verifica la connessione Bluetooth e clicca Mostra microfoni.' },
        { title: 'Seleziona gli AirPods come ingresso', desc: 'Scegli gli AirPods (o Hands-Free AG Audio su Windows) nell’elenco dei dispositivi.' },
        { title: 'Registra e riascolta la voce', desc: 'Parla per 5 secondi e ascolta il clip locale per verificare volume e stabilità wireless.' }
      ],
      faqHeading: 'Domande su microfoni AirPods e Bluetooth',
      faqLead: 'Consigli per audio compresso su Windows, microfono ovattato e cambio cuffie Bluetooth.',
      faqs: [
        { q: 'Perché gli AirPods suonano meno nitidi su Windows quando il microfono è attivo?', a: 'Bluetooth passa dal profilo stereo A2DP al profilo Hands-Free (HFP) durante l’uso del microfono. Seleziona Hands-Free AG Audio e resta vicino al PC.' },
        { q: 'Come testo solo il microfono dell’AirPod sinistro o destro?', a: 'Nelle impostazioni Bluetooth degli AirPods su iPhone o Mac scegli Sempre sinistro o Sempre destro, poi confronta due brevi clip qui.' },
        { q: 'Perché il computer usa il microfono interno invece degli AirPods?', a: 'Clicca Mostra microfoni, seleziona gli AirPods e impostali anche come ingresso predefinito nel sistema.' },
        { q: 'Come migliorare un microfono AirPods che suona ovattato?', a: 'Pulisci delicatamente la griglia inferiore dello stelo e verifica il miglioramento con il riascolto locale.' }
      ]
    }
  },
  nl: {
    windows: {
      title: 'Windows 10 & 11 Microfoon Testen — Gratis PC-Check',
      description: 'Test je microfoon op Windows 10, Windows 11 of laptop direct in de browser. Controleer Realtek, USB-mic en headset met live dBFS-meter en terugluisteren.',
      badge: 'Windows 10 & 11 • 100% Lokaal',
      heading: '<h1>Test je microfoon op <span>Windows</span></h1>',
      heroDescription: 'Controleer Realtek-, USB-, webcam- en headsetmicrofoons op Windows 10 en 11 zonder lastige menu’s—live dBFS-niveaus en direct terugluisteren.',
      button: 'Start Windows-microfoontest',
      breadcrumbLabel: 'Windows Microfoontest',
      featuresHeading: 'Gemaakt voor Windows 10 & 11 audiochecks.',
      featuresLead: 'Ontdek gedempte ingangen, verkeerde aansluitingen of zacht volume binnen enkele seconden.',
      features: [
        { title: 'Windows-privacycontrole', desc: 'Controleer direct of Windows Instellingen > Privacy > Microfoon toegang geeft aan Chrome of Edge.' },
        { title: 'Realtek & USB apparaatkeuze', desc: 'Schakel moeiteloos tussen Realtek Audio, USB-microfoons, webcams en 3,5mm-headsets.' },
        { title: 'Live dBFS & ruiscontrole', desc: 'Spoor een te zacht niveau of ruis door Windows-microfoonversterking op via een lokale opname.' }
      ],
      howHeading: 'Controleer je Windows-microfoon in 3 stappen.',
      howLead: 'Werkt direct in Edge, Chrome en Firefox op Windows 10 en 11 zonder installatie.',
      steps: [
        { title: 'Geef microfoontoegang op Windows', desc: 'Klik op Start Windows-microfoontest en kies Toestaan. Controleer zo nodig de Windows-privacyinstellingen.' },
        { title: 'Kies je PC-microfoon', desc: 'Selecteer je Realtek-, USB- of headsetmicrofoon uit de lijst en spreek op normaal volume.' },
        { title: 'Check dBFS en luister terug', desc: 'Let op pieken tussen -24 en -6 dBFS en speel een korte clip af om ruis uit te sluiten.' }
      ],
      faqHeading: 'Veelgestelde vragen over Windows-microfoons',
      faqLead: 'Snelle oplossingen als je microfoon op Windows 10 of 11 stil, zacht of onzichtbaar is.',
      faqs: [
        { q: 'Waarom ziet Chrome of Edge mijn Windows 11-microfoon niet?', a: 'Open Instellingen > Privacy en beveiliging > Microfoon en schakel zowel Microfoontoegang als toegang voor bureaublad-apps in.' },
        { q: 'Hoe zet ik een zachte Realtek-microfoon op Windows harder?', a: 'Ga naar Instellingen > Systeem > Geluid > Invoer, kies je microfoon en zet het invoervolume op 80–100%.' },
        { q: 'Kan ik een USB-microfoon of headset op een Windows-laptop testen?', a: 'Ja. Sluit het apparaat aan, klik op Microfoons tonen, kies je microfoon en start de test.' },
        { q: 'Waarom hoor ik ruis in mijn Windows-opname?', a: 'Verlaag in Geluid > Opnemen > Niveaus de Microfoonversterking naar +0 dB of +10 dB en test nogmaals.' }
      ]
    },
    mac: {
      title: 'Mac Microfoon Testen — Gratis macOS & Safari Check',
      description: 'Test de microfoon van je MacBook, iMac of Mac mini in Safari of Chrome. Controleer ingebouwde microfoons, USB-C-interfaces en macOS-rechten lokaal.',
      badge: 'macOS & Safari • 100% Lokaal',
      heading: '<h1>Test je microfoon op <span>Mac</span></h1>',
      heroDescription: 'Controleer ingebouwde MacBook-microfoons, AirPods of USB-C-audio-interfaces rechtstreeks in Safari of Chrome—100% lokaal met live dBFS en afspelen.',
      button: 'Start Mac-microfoontest',
      breadcrumbLabel: 'Mac Microfoontest',
      featuresHeading: 'Afgestemd op macOS, MacBook & Safari.',
      featuresLead: 'Controleer Core Audio-invoer, Safari-machtigingen en Stemisolatie in een paar seconden.',
      features: [
        { title: 'macOS-privacy & Safari-check', desc: 'Bevestig dat Systeeminstellingen > Privacy en beveiliging > Microfoon je browser toestaat.' },
        { title: 'Ingebouwd of USB-C wisselen', desc: 'Vergelijk je MacBook-microfoon direct met externe USB-C-microfoons of interfaces.' },
        { title: 'Test macOS Stemisolatie', desc: 'Neem een korte clip op om Standaard en Stemisolatie op je Mac te vergelijken.' }
      ],
      howHeading: 'Test je Mac-microfoon in 3 stappen.',
      howLead: 'Directe controle in Safari, Chrome en Firefox op macOS.',
      steps: [
        { title: 'Geef toestemming in Safari of Chrome', desc: 'Klik op Start Mac-microfoontest en accepteer de melding op je Mac.' },
        { title: 'Kies je macOS-invoerapparaat', desc: 'Selecteer de MacBook-microfoon of een externe USB-C-microfoon en spreek een zin.' },
        { title: 'Luister naar je helderheid', desc: 'Bekijk de golfvorm en speel een lokale opname af om volume en galm te controleren.' }
      ],
      faqHeading: 'Veelgestelde vragen over Mac-microfoons',
      faqLead: 'Hulp bij Safari-blokkades, macOS-geluidsinstellingen en externe microfoons.',
      faqs: [
        { q: 'Waarom blokkeert Safari mijn microfoon op Mac?', a: 'Open Safari > Instellingen > Websites > Microfoon en zet testyourmicrophone.com op Sta toe. Controleer ook Privacy en beveiliging in macOS.' },
        { q: 'Hoe verhoog ik het microfoonvolume op een MacBook?', a: 'Ga naar Systeeminstellingen > Geluid > Invoer, kies je microfoon en schuif het invoervolume naar rechts.' },
        { q: 'Werkt deze test met een USB-C-microfoon op Mac?', a: 'Ja. Sluit je USB-C-microfoon aan, klik op Microfoons tonen en bekijk samplefrequentie en dBFS.' },
        { q: 'Kan ik macOS Stemisolatie hier testen?', a: 'Ja. Klik tijdens het testen op het oranje microfoonicoon in de menubalk om de modi te vergelijken.' }
      ]
    },
    teams: {
      title: 'Teams & Zoom Microfoon Testen — Check Voor Calls',
      description: 'Test je microfoon vóór Microsoft Teams-, Zoom- of Google Meet-gesprekken. Hoor jezelf live of via lokale opname en voorkom gedempte vergaderingen.',
      badge: 'Teams, Zoom & Meet • 100% Lokaal',
      heading: '<h1>Test je microfoon voor <span>Teams & Zoom</span></h1>',
      heroDescription: 'Controleer in 5 seconden of je duidelijk verstaanbaar bent vóór je Teams-, Zoom- of Meet-call. Met live terugluisteren en directe apparaatcontrole.',
      button: 'Start Teams & Zoom test',
      breadcrumbLabel: 'Teams & Zoom Test',
      featuresHeading: 'Klaar voor Teams, Zoom & Google Meet.',
      featuresLead: 'Check headset, spreekvolume en achtergrondgeluid voordat je deelneemt aan het gesprek.',
      features: [
        { title: 'Terugluisteren voor het gesprek', desc: 'Neem een korte begroeting op en hoor precies hoe collega’s jou in de meeting horen.' },
        { title: 'Live loopback-monitor', desc: 'Gebruik een koptelefoon en luister live mee om afstand en omgevingsgeluid te beoordelen.' },
        { title: 'Juiste meeting-microfoon', desc: 'Controleer de exacte apparaatnaam zodat niet per ongeluk een doffe webcam actief is.' }
      ],
      howHeading: 'Snelle 5-secondencheck vóór je meeting.',
      howLead: 'Voorkom audioproblemen voordat je op Deelnemen klikt.',
      steps: [
        { title: 'Kies je vergaderheadset', desc: 'Klik op Microfoons tonen en selecteer dezelfde headset of USB-mic als in Teams of Zoom.' },
        { title: 'Spreek op vergadervolume', desc: 'Start de test en spreek normaal; streef naar pieken rond -18 tot -6 dBFS.' },
        { title: 'Luister terug op helderheid', desc: 'Speel een korte opname af om brom, echo of gedempt geluid op tijd op te merken.' }
      ],
      faqHeading: 'Vragen over Teams & Zoom microfoons',
      faqLead: 'Los veelvoorkomende microfoonproblemen op vóór je videovergadering.',
      faqs: [
        { q: 'Hier werkt mijn microfoon, maar in Teams hoort niemand mij: hoe kan dat?', a: 'Open Instellingen > Apparaten in Teams en kies exact de microfoon die op deze pagina reageert.' },
        { q: 'Waarom klink ik ver weg in Zoom of Google Meet?', a: 'Vaak gebruikt de laptop de ingebouwde microfoon in plaats van je headset. Controleer hier de actieve invoer.' },
        { q: 'Kan een lopend gesprek deze browsertest blokkeren?', a: 'Ja, als Teams of Zoom exclusieve toegang heeft op Windows. Sluit het gesprek en test opnieuw.' },
        { q: 'Heb ik een koptelefoon nodig voor live meeluisteren?', a: 'Ja, sluit altijd een koptelefoon aan voordat je live loopback inschakelt om rondzingen te voorkomen.' }
      ]
    },
    airpods: {
      title: 'AirPods & Bluetooth Microfoon Testen — Draadloze Check',
      description: 'Test AirPods, AirPods Pro en Bluetooth-headsets gratis in je browser. Controleer spraakhelderheid, Hands-Free-modus en lokale opname direct.',
      badge: 'AirPods & Bluetooth • 100% Lokaal',
      heading: '<h1>Test de microfoon van je <span>AirPods</span></h1>',
      heroDescription: 'Controleer AirPods, AirPods Pro en Bluetooth-oordopjes direct in de browser. Test spraakkwaliteit, volume en stabiliteit vóór je volgende gesprek.',
      button: 'Start AirPods-test',
      breadcrumbLabel: 'AirPods Microfoontest',
      featuresHeading: 'Speciaal voor AirPods & Bluetooth-headsets.',
      featuresLead: 'Controleer de Hands-Free-omschakeling, helderheid en draadloze verbinding.',
      features: [
        { title: 'Linker- & rechter-AirPod check', desc: 'Test of je linker-, rechter- of automatische AirPod-microfoon helder opneemt.' },
        { title: 'Bluetooth Hands-Free controle', desc: 'Bevestig dat je PC of Mac echt je Bluetooth-oordopjes gebruikt en niet de laptopmicrofoon.' },
        { title: 'Krakend geluid & wegvallen spotten', desc: 'Neem 5 seconden op om Bluetooth-storingen, wegvallende spraak of windruis te horen.' }
      ],
      howHeading: 'Test AirPods & Bluetooth in 3 stappen.',
      howLead: 'Werkt met AirPods, AirPods Pro, Max en Sony-, Bose- of Jabra-headsets.',
      steps: [
        { title: 'Verbind je AirPods via Bluetooth', desc: 'Doe je AirPods in, controleer de Bluetooth-verbinding en klik op Microfoons tonen.' },
        { title: 'Selecteer AirPods als invoer', desc: 'Kies je AirPods (of Hands-Free AG Audio op Windows) in de apparatenlijst.' },
        { title: 'Neem een clip op en luister terug', desc: 'Spreek 5 seconden normaal en beluister je opname op helderheid en volume.' }
      ],
      faqHeading: 'Vragen over AirPods & Bluetooth-microfoons',
      faqLead: 'Oplossingen voor dof Bluetooth-geluid, Windows Hands-Free en AirPods-instellingen.',
      faqs: [
        { q: 'Waarom klinken AirPods minder scherp op Windows bij microfoongebruik?', a: 'Bluetooth schakelt bij een actieve microfoon van stereo A2DP naar smalband Hands-Free (HFP). Kies Hands-Free AG Audio en blijf dicht bij je PC.' },
        { q: 'Hoe test ik alleen de linker- of rechter-AirPod?', a: 'Stel in de Bluetooth-instellingen van je AirPods de microfoon in op Altijd links of Altijd rechts en vergelijk hier twee opnames.' },
        { q: 'Waarom kiest mijn computer de ingebouwde microfoon in plaats van AirPods?', a: 'Klik op Microfoons tonen, selecteer je AirPods handmatig en stel ze ook in als standaardinvoer in je systeem.' },
        { q: 'Hoe verhelp ik een dof klinkende AirPods-microfoon?', a: 'Maak het roostertje onderaan de steel voorzichtig schoon en test het verschil direct met een opname.' }
      ]
    }
  },
  sv: {
    windows: {
      title: 'Testa Mikrofon på Windows 10 & 11 — Gratis PC-Test',
      description: 'Testa mikrofonen på Windows 10, Windows 11 eller PC direkt i webbläsaren. Kontrollera Realtek, USB-mikrofon och headset med live dBFS och uppspelning.',
      badge: 'Windows 10 & 11 • 100% Lokalt',
      heading: '<h1>Testa din mikrofon på <span>Windows</span></h1>',
      heroDescription: 'Kontrollera Realtek-, USB-, webbkamera- och headsetmikrofoner på Windows 10 och 11 direkt i Chrome eller Edge med live-nivåer och uppspelning.',
      button: 'Starta Windows mikrofontest',
      breadcrumbLabel: 'Windows Mikrofontest',
      featuresHeading: 'Byggt för Windows 10 & 11 ljudkontroller.',
      featuresLead: 'Hitta avstängda ingångar, fel uttag eller låg mikrofonvolym på några sekunder.',
      features: [
        { title: 'Windows sekretesskontroll', desc: 'Bekräfta direkt att Inställningar > Sekretess > Mikrofon tillåter webbläsaren.' },
        { title: 'Realtek & USB-enhetsväljare', desc: 'Växla mellan Realtek Audio, USB-mikrofoner, webbkameror och 3,5 mm-headset.' },
        { title: 'Live dBFS & brus-check', desc: 'Upptäck låg volym eller bakgrundsbrus från Windows mikrofonförstärkning via lokal uppspelning.' }
      ],
      howHeading: 'Testa Windows-mikrofonen i 3 steg.',
      howLead: 'Fungerar i Edge, Chrome och Firefox på Windows 10 och 11 utan nedladdning.',
      steps: [
        { title: 'Tillåt mikrofon i Windows', desc: 'Klicka på Starta Windows mikrofontest och välj Tillåt. Kontrollera Windows sekretessinställningar vid behov.' },
        { title: 'Välj din PC-mikrofon', desc: 'Välj Realtek, USB-mikrofon eller headset i listan och tala i normal samtalston.' },
        { title: 'Kontrollera dBFS och spela upp', desc: 'Sikta på toppar mellan -24 och -6 dBFS och lyssna på ett kort lokalt klipp.' }
      ],
      faqHeading: 'Vanliga frågor om Windows-mikrofoner',
      faqLead: 'Snabba lösningar om mikrofonen på Windows 10 eller 11 är tyst eller saknas.',
      faqs: [
        { q: 'Varför syns inte min Windows 11-mikrofon i Chrome eller Edge?', a: 'Öppna Inställningar > Sekretess och säkerhet > Mikrofon och aktivera både Mikrofonåtkomst och åtkomst för skrivbordsappar.' },
        { q: 'Hur höjer jag en låg Realtek-mikrofon i Windows?', a: 'Gå till Inställningar > System > Ljud > Inmatning, välj mikrofonen och dra upp volymen till 80–100 %.' },
        { q: 'Kan jag testa USB-mikrofon och headset på Windows-laptop?', a: 'Ja. Anslut enheten, klicka på Visa mikrofoner, välj den i listan och starta testet.' },
        { q: 'Varför hörs brus i min Windows-inspelning?', a: 'Sänk Mikrofonförstärkning till +0 dB eller +10 dB under Ljud > Inspelning > Nivåer och testa igen.' }
      ]
    },
    mac: {
      title: 'Testa Mikrofon på Mac & Safari — Gratis macOS-Test',
      description: 'Testa mikrofonen på MacBook, iMac eller Mac mini i Safari eller Chrome. Kontrollera inbyggda mikrofoner, USB-C och macOS-behörigheter lokalt.',
      badge: 'macOS & Safari • 100% Lokalt',
      heading: '<h1>Testa din mikrofon på <span>Mac</span></h1>',
      heroDescription: 'Kontrollera MacBook-mikrofoner, AirPods eller USB-C-ljudkort direkt i Safari eller Chrome—100% lokalt med dBFS-mätare och direkt uppspelning.',
      button: 'Starta Mac mikrofontest',
      breadcrumbLabel: 'Mac Mikrofontest',
      featuresHeading: 'Anpassat för macOS, MacBook & Safari.',
      featuresLead: 'Kontrollera Core Audio, Safari-behörigheter och Röstisolering på några sekunder.',
      features: [
        { title: 'macOS-integritet & Safari', desc: 'Bekräfta att Systeminställningar > Integritet och säkerhet > Mikrofon tillåter din webbläsare.' },
        { title: 'Inbyggd eller USB-C-ingång', desc: 'Jämför MacBooks inbyggda mikrofon med externa USB-C-mikrofoner eller ljudkort.' },
        { title: 'Testa macOS Röstisolering', desc: 'Spela in ett kort klipp för att höra skillnaden mellan Standard och Röstisolering.' }
      ],
      howHeading: 'Testa Mac-mikrofonen i 3 steg.',
      howLead: 'Fungerar direkt i Safari, Chrome och Firefox på macOS.',
      steps: [
        { title: 'Ge Safari eller Chrome behörighet', desc: 'Klicka på Starta Mac mikrofontest och godkänn mikrofonåtkomst på din Mac.' },
        { title: 'Välj ljudingång i macOS', desc: 'Välj MacBook-mikrofon eller ansluten USB-C-mikrofon och tala en mening.' },
        { title: 'Lyssna på lokal uppspelning', desc: 'Se vågformen i realtid och spela upp ditt klipp för att kontrollera tydlighet och eko.' }
      ],
      faqHeading: 'Vanliga frågor om Mac & Safari-mikrofoner',
      faqLead: 'Lös Safari-blockering, låg ingångsvolym och inställningar för externa mikrofoner på Mac.',
      faqs: [
        { q: 'Varför blockerar Safari min mikrofon på Mac?', a: 'Öppna Safari > Inställningar > Webbplatser > Mikrofon och välj Tillåt för testyourmicrophone.com. Kontrollera även Integritet och säkerhet i macOS.' },
        { q: 'Hur höjer jag mikrofonvolymen på MacBook?', a: 'Öppna Systeminställningar > Ljud > Ljud in, välj din mikrofon och dra upp reglaget för ingångsvolym.' },
        { q: 'Fungerar USB-C-mikrofoner och ljudkort i Mac-testet?', a: 'Ja. Anslut enheten, klicka på Visa mikrofoner och kontrollera samplingsfrekvens samt dBFS.' },
        { q: 'Kan jag testa macOS Röstisolering här?', a: 'Ja. Öppna den orangea mikrofonikonen i menyraden under testet och jämför två inspelningar.' }
      ]
    },
    teams: {
      title: 'Testa Mikrofon för Teams & Zoom — Inför Möten',
      description: 'Testa mikrofonen innan möten i Microsoft Teams, Zoom och Google Meet. Hör din röst live eller via lokal inspelning för tydligt ljud varje gång.',
      badge: 'Teams, Zoom & Meet • 100% Lokalt',
      heading: '<h1>Testa mikrofonen för <span>Teams & Zoom</span></h1>',
      heroDescription: 'Slipp ljudstrul inför möten i Microsoft Teams, Zoom eller Google Meet. Kontrollera headset, röstvolym och ljudkvalitet på 5 sekunder.',
      button: 'Starta Teams & Zoom-test',
      breadcrumbLabel: 'Teams & Zoom Test',
      featuresHeading: 'Redo för Teams, Zoom & Google Meet.',
      featuresLead: 'Kontrollera headset, röstnivå och bakgrundsljud innan du går med i samtalet.',
      features: [
        { title: 'Förhandslyssning före mötet', desc: 'Spela in en kort hälsning och hör exakt hur kollegorna hör din röst.' },
        { title: 'Live-medhörning (loopback)', desc: 'Använd hörlurar och slå på live-lyssning för att finjustera avstånd och tydlighet.' },
        { title: 'Bekräfta rätt mötesmikrofon', desc: 'Se exakt enhetsnamn så Teams eller Zoom inte använder en burkig webbkameramikrofon.' }
      ],
      howHeading: '5-sekunders kontroll inför ditt möte.',
      howLead: 'Fånga upp fel ingång eller låg röstvolym innan du klickar på Anslut.',
      steps: [
        { title: 'Välj ditt mötesheadset', desc: 'Klicka på Visa mikrofoner och välj samma headset eller USB-mikrofon som i Teams eller Zoom.' },
        { title: 'Tala i vanlig mötesvolym', desc: 'Starta testet och sikta på toppar runt -18 till -6 dBFS utan distorsion.' },
        { title: 'Lyssna igenom testklippet', desc: 'Spela upp inspelningen för att upptäcka brum, eko eller dämpat ljud.' }
      ],
      faqHeading: 'Frågor om mikrofon i Teams & Zoom',
      faqLead: 'Snabb felsökning inför videomöten i Microsoft Teams, Zoom och Google Meet.',
      faqs: [
        { q: 'Mikrofonen fungerar här men ingen hör mig i Teams – varför?', a: 'Öppna Inställningar > Enheter i Teams och välj exakt samma mikrofon som ger utslag här.' },
        { q: 'Varför låter jag långt borta i Zoom eller Meet?', a: 'Datorn använder ofta den inbyggda mikrofonen i stället för ditt headset. Kontrollera aktiv enhet här.' },
        { q: 'Kan ett pågående samtal blockera webbläsartestet?', a: 'Ja, om en annan app låser mikrofonen exklusivt i Windows. Avsluta samtalet och testa igen.' },
        { q: 'Måste jag ha hörlurar för live-medhörning?', a: 'Ja, koppla alltid in hörlurar innan du aktiverar live-loopback för att undvika rundgång.' }
      ]
    },
    airpods: {
      title: 'Testa AirPods & Bluetooth-Mikrofon — Trådlöst Test',
      description: 'Testa AirPods, AirPods Pro och Bluetooth-headset i webbläsaren. Kontrollera röstkvalitet, Hands-Free-läge, dBFS-nivå och uppspelning lokalt.',
      badge: 'AirPods & Bluetooth • 100% Lokalt',
      heading: '<h1>Testa mikrofonen på <span>AirPods</span></h1>',
      heroDescription: 'Kontrollera AirPods, AirPods Pro och Bluetooth-hörlurar direkt i webbläsaren. Testa röstklarhet, stabilitet och uppspelning före samtalet.',
      button: 'Starta AirPods-test',
      breadcrumbLabel: 'AirPods Mikrofontest',
      featuresHeading: 'Gjort för AirPods & Bluetooth-headset.',
      featuresLead: 'Kontrollera Hands-Free-läget, röstkvaliteten och den trådlösa anslutningen.',
      features: [
        { title: 'Vänster & höger AirPod-check', desc: 'Kontrollera att vänster, höger eller automatisk AirPod-mikrofon tar upp din röst klart.' },
        { title: 'Bluetooth Hands-Free-verifiering', desc: 'Bekräfta att datorn verkligen använder Bluetooth-mikrofonen i stället för datorns inbyggda.' },
        { title: 'Hitta avbrott och brus', desc: 'Spela in ett 5-sekunders klipp för att upptäcka Bluetooth-hack, vindbrus eller dämpat ljud.' }
      ],
      howHeading: 'Testa AirPods & Bluetooth i 3 steg.',
      howLead: 'Fungerar med AirPods, AirPods Pro, Max samt Sony, Bose och Jabra.',
      steps: [
        { title: 'Anslut AirPods via Bluetooth', desc: 'Sätt i dina AirPods, kontrollera Bluetooth-anslutningen och klicka på Visa mikrofoner.' },
        { title: 'Välj AirPods som ingång', desc: 'Välj dina AirPods (eller Hands-Free AG Audio på Windows) i listan.' },
        { title: 'Spela in och lyssna', desc: 'Tala normalt i 5 sekunder och spela upp klippet för att bedöma klarhet och stabilitet.' }
      ],
      faqHeading: 'Frågor om AirPods & Bluetooth-mikrofoner',
      faqLead: 'Tips vid burkigt Bluetooth-ljud, Windows Hands-Free och dämpade AirPods.',
      faqs: [
        { q: 'Varför låter AirPods mer komprimerade på Windows när mikrofonen används?', a: 'Bluetooth byter från stereo A2DP till smalbandigt Hands-Free (HFP) när mikrofonen aktiveras. Välj Hands-Free AG Audio och håll dig nära datorn.' },
        { q: 'Hur testar jag enbart vänster eller höger AirPod-mikrofon?', a: 'Välj Alltid vänster eller Alltid höger under Bluetooth-inställningarna för dina AirPods på Mac/iPhone och jämför två klipp här.' },
        { q: 'Varför använder datorn inbyggd mikrofon i stället för AirPods?', a: 'Klicka på Visa mikrofoner, välj AirPods manuellt och sätt dem som standardingång i systemet.' },
        { q: 'Hur åtgärdar jag en dämpad AirPods-mikrofon?', a: 'Rengör försiktigt gallret längst ned på skaftet och testa resultatet med lokal uppspelning.' }
      ]
    }
  },
  no: {
    windows: {
      title: 'Test Mikrofon på Windows 10 & 11 — Gratis PC-Sjekk',
      description: 'Test mikrofonen på Windows 10, Windows 11 eller PC direkte i nettleseren. Sjekk Realtek, USB-mikrofon og headset med live dBFS og avspilling.',
      badge: 'Windows 10 & 11 • 100% Lokalt',
      heading: '<h1>Test mikrofonen på <span>Windows</span></h1>',
      heroDescription: 'Sjekk Realtek-, USB-, webkamera- og headsetmikrofoner på Windows 10 og 11 rett i Chrome eller Edge—live dBFS-nivå og lokal avspilling.',
      button: 'Start Windows mikrofontest',
      breadcrumbLabel: 'Windows Mikrofontest',
      featuresHeading: 'Laget for Windows 10 & 11 lydsjekk.',
      featuresLead: 'Finn dempede innganger, feil plugg eller lav forsterkning på få sekunder.',
      features: [
        { title: 'Windows personvernsjekk', desc: 'Bekreft at Innstillinger > Personvern > Mikrofon gir nettleseren tilgang.' },
        { title: 'Realtek & USB-enhetsvelger', desc: 'Bytt mellom Realtek Audio, USB-mikrofon, webkamera og 3,5 mm-headset direkte.' },
        { title: 'Live dBFS & støy-sjekk', desc: 'Oppdag lavt inngangsnivå eller susing fra Windows-mikrofonforsterkning via lokalt opptak.' }
      ],
      howHeading: 'Sjekk Windows-mikrofonen i 3 steg.',
      howLead: 'Fungerer i Edge, Chrome og Firefox på Windows 10 og 11 uten nedlasting.',
      steps: [
        { title: 'Gi mikrofontilgang i Windows', desc: 'Klikk Start Windows mikrofontest og velg Tillat. Sjekk Windows personverninnstillinger ved behov.' },
        { title: 'Velg PC-mikrofon', desc: 'Velg Realtek, USB-mikrofon eller headset i listen og snakk med vanlig stemme.' },
        { title: 'Sjekk dBFS og hør opptaket', desc: 'Se etter nivå rundt -24 til -6 dBFS og spill av et kort lokalt klipp.' }
      ],
      faqHeading: 'Spørsmål om Windows-mikrofoner',
      faqLead: 'Raske løsninger når mikrofonen på Windows 10 eller 11 er stille eller mangler.',
      faqs: [
        { q: 'Hvorfor vises ikke Windows 11-mikrofonen i Chrome eller Edge?', a: 'Åpne Innstillinger > Personvern og sikkerhet > Mikrofon og slå på både Mikrofontilgang og tilgang for skrivebordsapper.' },
        { q: 'Hvordan gjør jeg en lav Realtek-mikrofon høyere i Windows?', a: 'Gå til Innstillinger > System > Lyd > Inndata, velg mikrofonen og sett volumet til 80–100 %.' },
        { q: 'Kan jeg teste USB-mikrofon og headset på en Windows-PC?', a: 'Ja. Koble til enheten, klikk Vis mikrofoner, velg den i listen og start testen.' },
        { q: 'Hvorfor er det susing i Windows-opptaket mitt?', a: 'Senk Mikrofonforsterkning til +0 dB eller +10 dB under Lyd > Innspilling > Nivåer og test på nytt.' }
      ]
    },
    mac: {
      title: 'Test Mikrofon på Mac & Safari — Gratis macOS-Sjekk',
      description: 'Test mikrofonen på MacBook, iMac eller Mac mini i Safari eller Chrome. Sjekk innebygd mikrofon, USB-C-lydkort og macOS-tillatelser lokalt.',
      badge: 'macOS & Safari • 100% Lokalt',
      heading: '<h1>Test mikrofonen på <span>Mac</span></h1>',
      heroDescription: 'Sjekk innebygde MacBook-mikrofoner, AirPods eller USB-C-mikrofoner i Safari eller Chrome—100% lokalt med live dBFS og avspilling.',
      button: 'Start Mac mikrofontest',
      breadcrumbLabel: 'Mac Mikrofontest',
      featuresHeading: 'Tilpasset macOS, MacBook & Safari.',
      featuresLead: 'Sjekk Core Audio, Safari-tillatelser og Stemmeisolering på få sekunder.',
      features: [
        { title: 'macOS-personvern & Safari', desc: 'Kontroller at Systeminnstillinger > Personvern og sikkerhet > Mikrofon tillater nettleseren.' },
        { title: 'Innebygd eller USB-C', desc: 'Sammenlign MacBook-mikrofonen med eksterne USB-C-mikrofoner eller lydkort.' },
        { title: 'Test macOS Stemmeisolering', desc: 'Ta opp et kort klipp for å høre forskjellen mellom Standard og Stemmeisolering.' }
      ],
      howHeading: 'Test Mac-mikrofonen i 3 steg.',
      howLead: 'Rask sjekk i Safari, Chrome og Firefox på macOS.',
      steps: [
        { title: 'Gi Safari eller Chrome tilgang', desc: 'Klikk Start Mac mikrofontest og godkjenn forespørselen på Mac-en.' },
        { title: 'Velg lydinngang i macOS', desc: 'Velg MacBook-mikrofon eller ekstern USB-C-enhet og snakk en vanlig setning.' },
        { title: 'Lytt til lokal avspilling', desc: 'Sjekk bølgeformen og spill av opptaket for å kontrollere volum og ekko.' }
      ],
      faqHeading: 'Spørsmål om Mac & Safari-mikrofoner',
      faqLead: 'Løsninger for Safari-blokkering, inngangsvolum og USB-C-mikrofoner på Mac.',
      faqs: [
        { q: 'Hvorfor blokkerer Safari mikrofonen på Mac?', a: 'Åpne Safari > Innstillinger > Nettsteder > Mikrofon og sett testyourmicrophone.com til Tillat. Sjekk også Personvern og sikkerhet i macOS.' },
        { q: 'Hvordan øker jeg mikrofonvolumet på MacBook?', a: 'Gå til Systeminnstillinger > Lyd > Lyd inn, velg mikrofonen og dra inngangsvolumet mot høyre.' },
        { q: 'Virker USB-C-mikrofoner og lydkort i Mac-testen?', a: 'Ja. Koble til enheten, klikk Vis mikrofoner og se samplingsfrekvens og dBFS-nivå.' },
        { q: 'Kan jeg teste macOS Stemmeisolering her?', a: 'Ja. Klikk på det oransje mikrofonikonet i menylinjen under testen og sammenlign to opptak.' }
      ]
    },
    teams: {
      title: 'Test Mikrofon for Teams & Zoom — Sjekk Før Møtet',
      description: 'Test mikrofonen før møter i Microsoft Teams, Zoom og Google Meet. Hør stemmen din live eller i lokalt opptak for klar lyd i møtet.',
      badge: 'Teams, Zoom & Meet • 100% Lokalt',
      heading: '<h1>Test mikrofonen for <span>Teams & Zoom</span></h1>',
      heroDescription: 'Unngå lydproblemer før viktige møter i Microsoft Teams, Zoom eller Google Meet. Sjekk headset, stemmenivå og klarhet på 5 sekunder.',
      button: 'Start Teams & Zoom-test',
      breadcrumbLabel: 'Teams & Zoom Test',
      featuresHeading: 'Klar for Teams, Zoom & Google Meet.',
      featuresLead: 'Sjekk headset, volum og bakgrunnsstøy før du blir med i samtalen.',
      features: [
        { title: 'Forhåndslytting før møtet', desc: 'Ta opp en kort hilsen og hør nøyaktig hvordan kollegene hører stemmen din.' },
        { title: 'Live-medhør (loopback)', desc: 'Bruk hodetelefoner og aktiver live-lytting for å sjekke avstand og støy.' },
        { title: 'Bekreft riktig møtemikrofon', desc: 'Se aktivt enhetsnavn så ikke Teams eller Zoom velger feil webkameramikrofon.' }
      ],
      howHeading: '5-sekunders sjekk før videomøtet.',
      howLead: 'Avslør feil inngang og dempet mikrofon før du trykker Bli med.',
      steps: [
        { title: 'Velg møteheadsettet ditt', desc: 'Klikk Vis mikrofoner og velg samme enhet som du bruker i Teams eller Zoom.' },
        { title: 'Snakk med normal møtestemme', desc: 'Start testen og sikt på topper mellom -18 og -6 dBFS uten forvrengning.' },
        { title: 'Spill av testopptaket', desc: 'Hør etter summing, ekko eller lav lyd før du åpner møtet.' }
      ],
      faqHeading: 'Spørsmål om mikrofon i Teams & Zoom',
      faqLead: 'Rask hjelp mot dempet lyd, fjern stemme og enhetskonflikter i videomøter.',
      faqs: [
        { q: 'Mikrofonen virker her, men ingen hører meg i Teams – hvorfor?', a: 'Åpne Innstillinger > Enheter i Teams og velg nøyaktig samme mikrofon som gir utslag på denne siden.' },
        { q: 'Hvorfor høres jeg langt unna ut i Zoom eller Meet?', a: 'PC-en bruker ofte den innebygde mikrofonen i stedet for headsettet. Sjekk aktivt enhetsnavn her.' },
        { q: 'Kan et pågående anrop blokkere nettlesertesten?', a: 'Ja, hvis en annen app har eksklusiv tilgang i Windows. Avslutt samtalen og prøv igjen.' },
        { q: 'Trenger jeg hodetelefoner for live-medhør?', a: 'Ja, koble alltid til hodetelefoner før live-loopback for å unngå hyling fra høyttalerne.' }
      ]
    },
    airpods: {
      title: 'Test AirPods & Bluetooth-Mikrofon — Trådløs Sjekk',
      description: 'Test AirPods, AirPods Pro og Bluetooth-headset rett i nettleseren. Sjekk stemmekvalitet, Hands-Free-modus, dBFS og avspilling lokalt.',
      badge: 'AirPods & Bluetooth • 100% Lokalt',
      heading: '<h1>Test mikrofonen på <span>AirPods</span></h1>',
      heroDescription: 'Sjekk AirPods, AirPods Pro og Bluetooth-ørepropper direkte i nettleseren. Kontroller lydklarhet, stabilitet og avspilling før samtalen.',
      button: 'Start AirPods-test',
      breadcrumbLabel: 'AirPods Mikrofontest',
      featuresHeading: 'Laget for AirPods & Bluetooth-headset.',
      featuresLead: 'Bekreft Hands-Free-bytte, stemmekvalitet og stabil trådløs tilkobling.',
      features: [
        { title: 'Venstre & høyre AirPod-sjekk', desc: 'Test om venstre, høyre eller automatisk AirPod-mikrofon fanger stemmen klart.' },
        { title: 'Bluetooth Hands-Free-sjekk', desc: 'Bekreft at PC eller Mac bruker Bluetooth-mikrofonen og ikke den innebygde mikrofonen.' },
        { title: 'Avslør brudd og skurring', desc: 'Ta opp et 5-sekunders klipp for å høre eventuelle Bluetooth-avbrudd eller vindstøy.' }
      ],
      howHeading: 'Test AirPods & Bluetooth i 3 steg.',
      howLead: 'Fungerer med AirPods, AirPods Pro, Max og headset fra Sony, Bose og Jabra.',
      steps: [
        { title: 'Koble til AirPods med Bluetooth', desc: 'Sett inn AirPods, bekreft tilkoblingen og klikk Vis mikrofoner.' },
        { title: 'Velg AirPods som inngang', desc: 'Velg dine AirPods (eller Hands-Free AG Audio på Windows) i enhetslisten.' },
        { title: 'Ta opp og lytt til klippet', desc: 'Snakk i 5 sekunder og spill av opptaket for å vurdere volum og klarhet.' }
      ],
      faqHeading: 'Spørsmål om AirPods & Bluetooth-mikrofoner',
      faqLead: 'Råd for komprimert Bluetooth-lyd, Windows Hands-Free og dempede AirPods.',
      faqs: [
        { q: 'Hvorfor låter AirPods mer komprimert på Windows med mikrofon på?', a: 'Bluetooth bytter fra stereo A2DP til smalbånd Hands-Free (HFP) når mikrofonen er aktiv. Velg Hands-Free AG Audio og hold kort avstand til PC-en.' },
        { q: 'Hvordan tester jeg bare venstre eller høyre AirPod-mikrofon?', a: 'Sett mikrofonen til Alltid venstre eller Alltid høyre i Bluetooth-innstillingene for AirPods og sammenlign to opptak her.' },
        { q: 'Hvorfor bruker PC-en innebygd mikrofon i stedet for AirPods?', a: 'Klikk Vis mikrofoner, velg AirPods manuelt og angi dem som standard inndata i systemet.' },
        { q: 'Hvordan fikser jeg en dempet AirPods-mikrofon?', a: 'Rengjør gitteret nederst på stilken forsiktig og sjekk forbedringen med lokalt opptak.' }
      ]
    }
  },
  da: {
    windows: {
      title: 'Test Mikrofon på Windows 10 & 11 — Gratis PC-Test',
      description: 'Test din mikrofon på Windows 10, Windows 11 eller bærbar direkte i browseren. Tjek Realtek, USB-mikrofon og headset med live dBFS og afspilning.',
      badge: 'Windows 10 & 11 • 100% Lokalt',
      heading: '<h1>Test din mikrofon på <span>Windows</span></h1>',
      heroDescription: 'Tjek Realtek-, USB-, webkamera- og headsetmikrofoner på Windows 10 og 11 direkte i Chrome eller Edge med live dBFS-niveau og lokal afspilning.',
      button: 'Start Windows mikrofontest',
      breadcrumbLabel: 'Windows Mikrofontest',
      featuresHeading: 'Skabt til Windows 10 & 11 lydtjek.',
      featuresLead: 'Find dæmpede indgange, forkerte stik eller lav volumen på få sekunder.',
      features: [
        { title: 'Windows privatlivstjek', desc: 'Bekræft straks at Indstillinger > Beskyttelse af personlige oplysninger > Mikrofon tillader browseren.' },
        { title: 'Realtek & USB-enhedsvalg', desc: 'Skift nemt mellem Realtek Audio, USB-mikrofoner, webkamera og 3,5 mm headset.' },
        { title: 'Live dBFS & støjtjek', desc: 'Opdag lavt inputniveau eller susen fra Windows-mikrofonforstærkning via en lokal optagelse.' }
      ],
      howHeading: 'Tjek Windows-mikrofonen i 3 trin.',
      howLead: 'Virker i Edge, Chrome og Firefox på Windows 10 og 11 uden download.',
      steps: [
        { title: 'Giv mikrofonadgang i Windows', desc: 'Klik på Start Windows mikrofontest og vælg Tillad. Tjek Windows privatlivsindstillinger ved behov.' },
        { title: 'Vælg din PC-mikrofon', desc: 'Vælg Realtek, USB-mikrofon eller headset i listen og tal med normal stemme.' },
        { title: 'Tjek dBFS og afspil optagelse', desc: 'Sigt efter -24 til -6 dBFS og afspil et kort lokalt klip for at udelukke støj.' }
      ],
      faqHeading: 'Spørgsmål om Windows-mikrofoner',
      faqLead: 'Hurtige løsninger når mikrofonen på Windows 10 eller 11 er tavs eller mangler.',
      faqs: [
        { q: 'Hvorfor vises min Windows 11-mikrofon ikke i Chrome eller Edge?', a: 'Åbn Indstillinger > Beskyttelse af personlige oplysninger og sikkerhed > Mikrofon og slå både Mikrofonadgang og adgang til skrivebordsapps til.' },
        { q: 'Hvordan skruer jeg op for en lav Realtek-mikrofon i Windows?', a: 'Gå til Indstillinger > System > Lyd > Input, vælg mikrofonen og hæv lydstyrken til 80–100 %.' },
        { q: 'Kan jeg teste en USB-mikrofon eller et headset på en Windows-PC?', a: 'Ja. Tilslut enheden, klik Vis mikrofoner, vælg den og start testen.' },
        { q: 'Hvorfor suser min Windows-optagelse?', a: 'Sænk Mikrofonforstærkning til +0 dB eller +10 dB under Lyd > Optagelse > Niveauer og test igen.' }
      ]
    },
    mac: {
      title: 'Test Mikrofon på Mac & Safari — Gratis macOS-Test',
      description: 'Test mikrofonen på MacBook, iMac eller Mac mini i Safari eller Chrome. Tjek indbygget mikrofon, USB-C-lydkort og macOS-tilladelser lokalt.',
      badge: 'macOS & Safari • 100% Lokalt',
      heading: '<h1>Test din mikrofon på <span>Mac</span></h1>',
      heroDescription: 'Tjek MacBooks indbyggede mikrofon, AirPods eller USB-C-mikrofoner direkte i Safari eller Chrome—100% lokalt med live dBFS og afspilning.',
      button: 'Start Mac mikrofontest',
      breadcrumbLabel: 'Mac Mikrofontest',
      featuresHeading: 'Tilpasset macOS, MacBook & Safari.',
      featuresLead: 'Tjek Core Audio, Safari-tilladelser og Stemmeisolering på få sekunder.',
      features: [
        { title: 'macOS-anonymitet & Safari', desc: 'Bekræft at Systemindstillinger > Anonymitet og sikkerhed > Mikrofon giver browseren adgang.' },
        { title: 'Indbygget eller USB-C', desc: 'Sammenlign MacBooks indbyggede mikrofon med eksterne USB-C-mikrofoner eller lydkort.' },
        { title: 'Test macOS Stemmeisolering', desc: 'Optag et kort klip for at høre forskellen mellem Standard og Stemmeisolering.' }
      ],
      howHeading: 'Tjek Mac-mikrofonen i 3 trin.',
      howLead: 'Hurtig kontrol i Safari, Chrome og Firefox på macOS.',
      steps: [
        { title: 'Giv Safari eller Chrome adgang', desc: 'Klik på Start Mac mikrofontest og godkend browserens anmodning på din Mac.' },
        { title: 'Vælg macOS-lydindgang', desc: 'Vælg MacBook-mikrofonen eller din eksterne USB-C-enhed og sig en sætning.' },
        { title: 'Afspil og vurder lyden', desc: 'Se bølgeformen live og lyt til den lokale optagelse for at tjekke klarhed og rumklang.' }
      ],
      faqHeading: 'Spørgsmål om Mac & Safari-mikrofoner',
      faqLead: 'Hjælp til Safari-blokering, macOS-lydindstillinger og eksterne mikrofoner.',
      faqs: [
        { q: 'Hvorfor blokerer Safari min mikrofon på Mac?', a: 'Åbn Safari > Indstillinger > Websteder > Mikrofon og sæt testyourmicrophone.com til Tillad. Tjek også Anonymitet og sikkerhed i macOS.' },
        { q: 'Hvordan skruer jeg op for mikrofonen på MacBook?', a: 'Åbn Systemindstillinger > Lyd > Lyd ind, vælg din mikrofon og træk indgangslydstyrken mod højre.' },
        { q: 'Virker USB-C-mikrofoner og lydkort i Mac-testen?', a: 'Ja. Tilslut enheden, klik Vis mikrofoner og se samplingsfrekvens samt dBFS-niveau.' },
        { q: 'Kan jeg teste macOS Stemmeisolering her?', a: 'Ja. Klik på det orange mikrofonikon i menulinjen under testen og sammenlign to korte optagelser.' }
      ]
    },
    teams: {
      title: 'Test Mikrofon til Teams & Zoom — Tjek Før Mødet',
      description: 'Test din mikrofon før møder i Microsoft Teams, Zoom eller Google Meet. Hør dig selv live eller via lokal optagelse og undgå lydproblemer.',
      badge: 'Teams, Zoom & Meet • 100% Lokalt',
      heading: '<h1>Test mikrofonen til <span>Teams & Zoom</span></h1>',
      heroDescription: 'Undgå lydproblemer før vigtige opkald i Microsoft Teams, Zoom eller Google Meet. Tjek headset, stemmeniveau og klarhed på 5 sekunder.',
      button: 'Start Teams & Zoom-test',
      breadcrumbLabel: 'Teams & Zoom Test',
      featuresHeading: 'Klar til Teams, Zoom & Google Meet.',
      featuresLead: 'Tjek headset, stemmestyrke og baggrundsstøj før du deltager i mødet.',
      features: [
        { title: 'Forhåndslytning før mødet', desc: 'Optag en kort hilsen og hør præcis, hvordan kollegerne hører dig i mødet.' },
        { title: 'Live-medhør (loopback)', desc: 'Tilslut hovedtelefoner og lyt live for at justere afstand og opdage støj.' },
        { title: 'Bekræft rigtig mødemikrofon', desc: 'Se det aktive enhedsnavn, så Teams eller Zoom ikke bruger et fjernt webkamera.' }
      ],
      howHeading: '5-sekunders tjek før dit videomøde.',
      howLead: 'Fang forkerte lydindgange og lav lydstyrke før du klikker Deltag.',
      steps: [
        { title: 'Vælg dit mødeheadset', desc: 'Klik Vis mikrofoner og vælg samme headset eller USB-mikrofon som i Teams eller Zoom.' },
        { title: 'Tal i normal mødestemme', desc: 'Start testen og sigt efter toppe mellem -18 og -6 dBFS uden forvrængning.' },
        { title: 'Afspil testklippet', desc: 'Tjek for brummen, ekko eller dæmpet lyd før mødet begynder.' }
      ],
      faqHeading: 'Spørgsmål om mikrofon i Teams & Zoom',
      faqLead: 'Løs almindelige lydproblemer før møder i Teams, Zoom og Google Meet.',
      faqs: [
        { q: 'Min mikrofon virker her, men ingen hører mig i Teams – hvorfor?', a: 'Åbn Indstillinger > Enheder i Teams og vælg præcis den mikrofon, der viser signal på denne side.' },
        { q: 'Hvorfor lyder jeg langt væk i Zoom eller Meet?', a: 'Computeren bruger ofte den indbyggede mikrofon frem for dit headset. Kontroller den aktive enhed her.' },
        { q: 'Kan et igangværende opkald blokere browsertesten?', a: 'Ja, hvis en anden app har eksklusiv adgang på Windows. Afslut opkaldet og prøv igen.' },
        { q: 'Skal jeg bruge hovedtelefoner til live-medhør?', a: 'Ja, brug altid hovedtelefoner ved live-loopback for at undgå hylen fra højtalerne.' }
      ]
    },
    airpods: {
      title: 'Test AirPods & Bluetooth-Mikrofon — Trådløs Test',
      description: 'Test AirPods, AirPods Pro og Bluetooth-headset i browseren. Tjek stemmeklarhed, Hands-Free-tilstand, live dBFS og afspilning lokalt.',
      badge: 'AirPods & Bluetooth • 100% Lokalt',
      heading: '<h1>Test mikrofonen på <span>AirPods</span></h1>',
      heroDescription: 'Tjek AirPods, AirPods Pro og Bluetooth-høretelefoner direkte i browseren. Kontroller stemmekvalitet, stabilitet og afspilning før opkald.',
      button: 'Start AirPods-test',
      breadcrumbLabel: 'AirPods Mikrofontest',
      featuresHeading: 'Bygget til AirPods & Bluetooth-headset.',
      featuresLead: 'Tjek Hands-Free-skift, stemmeklarhed og stabil trådløs forbindelse.',
      features: [
        { title: 'Venstre & højre AirPod-tjek', desc: 'Test om venstre, højre eller automatisk AirPod-mikrofon optager klart.' },
        { title: 'Bluetooth Hands-Free kontrol', desc: 'Bekræft at PC eller Mac bruger Bluetooth-mikrofonen og ikke den indbyggede.' },
        { title: 'Opdag udfald og knitren', desc: 'Optag et klip på 5 sekunder for at høre Bluetooth-udfald eller vindstøj.' }
      ],
      howHeading: 'Test AirPods & Bluetooth i 3 trin.',
      howLead: 'Virker med AirPods, AirPods Pro, Max samt Sony, Bose og Jabra.',
      steps: [
        { title: 'Forbind AirPods via Bluetooth', desc: 'Sæt dine AirPods i ørerne, tjek Bluetooth-forbindelsen og klik Vis mikrofoner.' },
        { title: 'Vælg AirPods som input', desc: 'Vælg dine AirPods (eller Hands-Free AG Audio på Windows) i enhedslisten.' },
        { title: 'Optag og lyt til stemmen', desc: 'Tal normalt i 5 sekunder og afspil klippet for at vurdere lydkvaliteten.' }
      ],
      faqHeading: 'Spørgsmål om AirPods & Bluetooth-mikrofoner',
      faqLead: 'Tips ved komprimeret Bluetooth-lyd, Windows Hands-Free og dæmpede AirPods.',
      faqs: [
        { q: 'Hvorfor lyder AirPods mere komprimerede på Windows med mikrofon aktiv?', a: 'Bluetooth skifter fra stereo A2DP til smalbånd Hands-Free (HFP), når mikrofonen bruges. Vælg Hands-Free AG Audio og bliv tæt på computeren.' },
        { q: 'Hvordan tester jeg kun venstre eller højre AirPod-mikrofon?', a: 'Sæt mikrofonen til Altid venstre eller Altid højre i Bluetooth-indstillingerne for dine AirPods og sammenlign to klip her.' },
        { q: 'Hvorfor bruger computeren den indbyggede mikrofon i stedet for AirPods?', a: 'Klik Vis mikrofoner, vælg AirPods manuelt og sæt dem også som standardindgang i systemet.' },
        { q: 'Hvordan forbedrer jeg en dæmpet AirPods-mikrofon?', a: 'Rens forsigtigt gitteret nederst på stilken og tjek resultatet med lokal afspilning.' }
      ]
    }
  },
  fi: {
    windows: {
      title: 'Windows 10 & 11 Mikrofonitesti — Ilmainen PC-Testi',
      description: 'Testaa mikrofoni Windows 10-, Windows 11- tai PC-koneella selaimessa. Tarkista Realtek-, USB- ja kuulokemikrofonit live-dBFS-mittarilla ja toistolla.',
      badge: 'Windows 10 & 11 • 100% Paikallinen',
      heading: '<h1>Testaa mikrofoni <span>Windowsissa</span></h1>',
      heroDescription: 'Tarkista Realtek-, USB-, webkamera- ja kuulokemikrofonit Windows 10:ssä ja 11:ssä suoraan selaimessa—reaaliaikainen dBFS-taso ja paikallinen toisto.',
      button: 'Aloita Windows-mikrofonitesti',
      breadcrumbLabel: 'Windows Mikrofonitesti',
      featuresHeading: 'Tehty Windows 10 & 11 -äänitarkistuksiin.',
      featuresLead: 'Löydä mykistetyt tulot, väärä liitäntä tai matala äänenvoimakkuus sekunneissa.',
      features: [
        { title: 'Windowsin tietosuojatarkistus', desc: 'Varmista heti, että Asetukset > Tietosuoja > Mikrofoni sallii selaimen käytön.' },
        { title: 'Realtek- ja USB-laitevalinta', desc: 'Vaihda Realtek Audion, USB-mikrofonin, webkameran ja 3,5 mm kuulokkeiden välillä.' },
        { title: 'Live dBFS ja kohinatesti', desc: 'Havaitse liian hiljainen taso tai Windowsin mikrofonivahvistuksen suhina paikallisella äänitteellä.' }
      ],
      howHeading: 'Testaa Windows-mikrofoni 3 vaiheessa.',
      howLead: 'Toimii Edgessä, Chromessa ja Firefoxissa ilman asennuksia.',
      steps: [
        { title: 'Salli mikrofoni Windowsissa', desc: 'Paina Aloita Windows-mikrofonitesti ja valitse Salli. Tarkista tarvittaessa Windowsin tietosuoja-asetukset.' },
        { title: 'Valitse PC-mikrofonisi', desc: 'Valitse listasta Realtek-, USB- tai kuulokemikrofoni ja puhu normaalilla äänellä.' },
        { title: 'Tarkista dBFS ja kuuntele', desc: 'Tavoittele -24…-6 dBFS tasoa ja kuuntele lyhyt paikallinen näyte.' }
      ],
      faqHeading: 'Windows-mikrofonitestin usein kysytyt',
      faqLead: 'Nopeat ratkaisut, jos Windows 10- tai 11-mikrofoni on hiljainen tai puuttuu.',
      faqs: [
        { q: 'Miksi Windows 11 -mikrofonini ei näy Chromessa tai Edgessä?', a: 'Avaa Asetukset > Tietosuoja ja suojaus > Mikrofoni ja varmista, että mikrofonin käyttö sekä työpöytäsovellusten käyttö ovat päällä.' },
        { q: 'Miten nostan hiljaisen Realtek-mikrofonin tasoa Windowsissa?', a: 'Mene Asetukset > Järjestelmä > Ääni > Syöttö, valitse mikrofoni ja nosta tulovoimakkuus 80–100 %:iin.' },
        { q: 'Voinko testata USB-mikrofonin tai kuulokemikin Windows-kannettavalla?', a: 'Kyllä. Kytke laite, klikkaa Näytä mikrofonit, valitse laite listasta ja aloita testi.' },
        { q: 'Miksi Windows-äänitteessä kuuluu suhinaa?', a: 'Laske Mikrofonivahvistus arvoon +0 dB tai +10 dB kohdassa Ääni > Tallennus > Tasot ja testaa uudelleen.' }
      ]
    },
    mac: {
      title: 'Mac & Safari Mikrofonitesti — Ilmainen macOS-Testi',
      description: 'Testaa MacBook-, iMac- tai Mac mini -mikrofoni Safarissa tai Chromessa. Tarkista sisäinen mikrofoni, USB-C-laitteet ja macOS-oikeudet paikallisesti.',
      badge: 'macOS & Safari • 100% Paikallinen',
      heading: '<h1>Testaa mikrofoni <span>Macilla</span></h1>',
      heroDescription: 'Tarkista MacBookin sisäinen mikrofoni, AirPods tai USB-C-äänikortti suoraan Safarissa tai Chromessa—100% paikallisesti dBFS-mittarilla.',
      button: 'Aloita Mac-mikrofonitesti',
      breadcrumbLabel: 'Mac Mikrofonitesti',
      featuresHeading: 'Suunniteltu macOS:lle, MacBookille ja Safarille.',
      featuresLead: 'Varmista Core Audio -tulo, Safarin luvat ja Ääneneristys hetkessä.',
      features: [
        { title: 'macOS-oikeudet & Safari', desc: 'Varmista, että Järjestelmäasetukset > Tietosuoja ja suojaus > Mikrofoni sallii selaimesi.' },
        { title: 'Sisäinen tai USB-C-tulo', desc: 'Vertaile MacBookin mikrofonia ulkoisiin USB-C-mikrofoneihin tai äänikortteihin.' },
        { title: 'Testaa macOS-ääneneristys', desc: 'Tallenna lyhyt näyte ja kuule ero Vakio- ja Ääneneristys-tilojen välillä.' }
      ],
      howHeading: 'Testaa Mac-mikrofoni 3 vaiheessa.',
      howLead: 'Toimii Safarissa, Chromessa ja Firefoxissa kaikilla macOS-koneilla.',
      steps: [
        { title: 'Salli Safari tai Chrome', desc: 'Klikkaa Aloita Mac-mikrofonitesti ja hyväksy selaimen lupapyyntö.' },
        { title: 'Valitse macOS-tulolaite', desc: 'Valitse MacBookin mikrofoni tai ulkoinen USB-C-laite ja puhu muutama sana.' },
        { title: 'Kuuntele ääninäyte', desc: 'Seuraa aaltomuotoa ja toista paikallinen tallenne tarkistaaksesi selkeyden.' }
      ],
      faqHeading: 'Mac- ja Safari-mikrofonien kysymykset',
      faqLead: 'Apua Safarin estoihin, macOS-ääniasetuksiin ja USB-C-mikrofoneihin.',
      faqs: [
        { q: 'Miksi Safari estää mikrofonin käytön Macilla?', a: 'Avaa Safari > Asetukset > Verkkosivustot > Mikrofoni ja valitse Salli sivustolle testyourmicrophone.com. Tarkista myös macOS:n Tietosuoja ja suojaus.' },
        { q: 'Miten nostan MacBookin mikrofonin tulovoimakkuutta?', a: 'Avaa Järjestelmäasetukset > Ääni > Syöttö, valitse mikrofoni ja siirrä tulovoimakkuutta oikealle.' },
        { q: 'Toimiiko testi USB-C-mikrofonilla ja äänikortilla Macissa?', a: 'Kyllä. Kytke laite, klikkaa Näytä mikrofonit ja tarkista näytteenottotaajuus ja dBFS-taso.' },
        { q: 'Voinko testata macOS:n Ääneneristystä täällä?', a: 'Kyllä. Avaa valikkorivin oranssi mikrofonikuvake testin aikana ja vertaile kahta ääninäytettä.' }
      ]
    },
    teams: {
      title: 'Teams & Zoom Mikrofonitesti — Tarkista Ennen Puhelua',
      description: 'Testaa mikrofoni ennen Microsoft Teams-, Zoom- ja Google Meet -kokouksia. Kuuntele äänesi suorana tai tallenteena ennen liittymistä.',
      badge: 'Teams, Zoom & Meet • 100% Paikallinen',
      heading: '<h1>Testaa mikrofoni <span>Teams & Zoom</span> -puheluihin</h1>',
      heroDescription: 'Varmista kirkas ääni 5 sekunnissa ennen Teams-, Zoom- tai Google Meet -kokousta. Tarkista aktiivinen kuulokemikki ja äänenvoimakkuus.',
      button: 'Aloita Teams & Zoom -testi',
      breadcrumbLabel: 'Teams & Zoom Testi',
      featuresHeading: 'Valmis Teams-, Zoom- ja Meet-puheluihin.',
      featuresLead: 'Tarkista kuulokkeet, äänen selkeys ja taustamelu ennen kokoukseen liittymistä.',
      features: [
        { title: 'Esikuuntelu ennen kokousta', desc: 'Tallenna lyhyt tervehdys ja kuule tarkalleen, miltä äänesi kuulostaa muille.' },
        { title: 'Suora loopback-kuuntelu', desc: 'Käytä kuulokkeita ja kuuntele ääntäsi suorana sopivan etäisyyden löytämiseksi.' },
        { title: 'Oikea kokousmikrofoni', desc: 'Tarkista aktiivinen laitenimi, ettei kone käytä vahingossa etäistä webkameramikkiä.' }
      ],
      howHeading: '5 sekunnin tarkistus ennen kokousta.',
      howLead: 'Vältä mykistykset ja kaiku ennen kuin klikkaat Liity.',
      steps: [
        { title: 'Valitse kokouskuulokkeet', desc: 'Klikkaa Näytä mikrofonit ja valitse sama laite kuin Teamsissa tai Zoomissa.' },
        { title: 'Puhu normaalilla puheäänellä', desc: 'Aloita testi ja tähtää -18…-6 dBFS huippuihin ilman säröä.' },
        { title: 'Kuuntele testitallenne', desc: 'Tarkista ettei äänessä kuulu hurinaa, kaikua tai tukkoisuutta.' }
      ],
      faqHeading: 'Teams & Zoom -mikrofonin kysymykset',
      faqLead: 'Ratkaise yleisimmät videopuheluiden ääniongelmat etukäteen.',
      faqs: [
        { q: 'Mikrofonini toimii täällä, mutta Teamsissa kukaan ei kuule – miksi?', a: 'Avaa Teamsin Asetukset > Laitteet ja valitse täsmälleen sama mikrofoni, joka reagoi tällä sivulla.' },
        { q: 'Miksi ääneni kuuluu kaukaa Zoomissa tai Meetissä?', a: 'Tietokone käyttää usein sisäistä mikkiä kuulokkeiden sijaan. Tarkista aktiivinen laite tästä testistä.' },
        { q: 'Voiko käynnissä oleva puhelu estää selaintestin?', a: 'Kyllä, jos toinen sovellus varaa laitteen yksinoikeudella Windowsissa. Sulje puhelu ja yritä uudelleen.' },
        { q: 'Tarvitsenko kuulokkeet suoraan kuunteluun?', a: 'Kyllä. Kytke aina kuulokkeet ennen live-loopbackin käyttöä kierron välttämiseksi.' }
      ]
    },
    airpods: {
      title: 'AirPods & Bluetooth Mikrofonitesti — Langaton Testi',
      description: 'Testaa AirPods-, AirPods Pro- ja Bluetooth-kuulokkeiden mikrofoni selaimessa. Tarkista äänen selkeys, Hands-Free-tila, dBFS ja toisto paikallisesti.',
      badge: 'AirPods & Bluetooth • 100% Paikallinen',
      heading: '<h1>Testaa <span>AirPods</span>-mikrofoni</h1>',
      heroDescription: 'Tarkista AirPods-, AirPods Pro- ja Bluetooth-kuulokkeiden mikrofoni selaimessa. Varmista äänen laatu, tasot ja yhteys ennen puhelua.',
      button: 'Aloita AirPods-testi',
      breadcrumbLabel: 'AirPods Mikrofonitesti',
      featuresHeading: 'Suunniteltu AirPods- ja Bluetooth-kuulokkeille.',
      featuresLead: 'Varmista Hands-Free-vaihto, puheen selkeys ja vakaa langaton yhteys.',
      features: [
        { title: 'Vasen & oikea AirPod-tarkistus', desc: 'Testaa, poimiiko vasen, oikea vai automaattinen AirPod-mikrofoni äänesi kirkkaasti.' },
        { title: 'Bluetooth Hands-Free -tarkistus', desc: 'Varmista, että tietokone käyttää Bluetooth-mikrofonia eikä koneen omaa mikkiä.' },
        { title: 'Havaitse katkokset ja rahina', desc: 'Tallenna 5 sekunnin näyte huomataksesi Bluetooth-pätkimisen tai tuulen suhinan.' }
      ],
      howHeading: 'Testaa AirPods & Bluetooth 3 vaiheessa.',
      howLead: 'Toimii AirPods-, AirPods Pro-, Max- sekä Sony-, Bose- ja Jabra-kuulokkeilla.',
      steps: [
        { title: 'Yhdistä AirPods Bluetoothilla', desc: 'Laita AirPods korviin, tarkista Bluetooth-yhteys ja klikkaa Näytä mikrofonit.' },
        { title: 'Valitse AirPods tulolaitteeksi', desc: 'Valitse AirPods (Windowsissa usein Hands-Free AG Audio) laitelistasta.' },
        { title: 'Tallenna ja kuuntele äänesi', desc: 'Puhu 5 sekuntia ja kuuntele näyte tarkistaaksesi selkeyden ja vakauden.' }
      ],
      faqHeading: 'AirPods- ja Bluetooth-mikrofonien kysymykset',
      faqLead: 'Apua pakattuun Bluetooth-ääneen, Windows Hands-Free -tilaan ja vaimeisiin AirPodseihin.',
      faqs: [
        { q: 'Miksi AirPods kuulostaa Windowsissa pakatulta mikrofonin ollessa päällä?', a: 'Bluetooth vaihtaa stereo-A2DP-tilasta kapeakaistaiseen Hands-Free (HFP) -tilaan mikrofonia käytettäessä. Valitse Hands-Free AG Audio ja pysy lähellä tietokonetta.' },
        { q: 'Miten testaan erikseen vasemman tai oikean AirPodin mikrofonin?', a: 'Valitse AirPodsien Bluetooth-asetuksista Aina vasen tai Aina oikea ja vertaile kahta lyhyttä äänitettä täällä.' },
        { q: 'Miksi tietokone käyttää omaa mikrofoniaan AirPodsien sijaan?', a: 'Klikkaa Näytä mikrofonit, valitse AirPods listasta ja aseta ne myös järjestelmän oletussyötteeksi.' },
        { q: 'Miten korjaan tukkoisen AirPods-mikrofonin?', a: 'Puhdista varren alapään ritilä varovasti ja varmista parannus paikallisella toistolla.' }
      ]
    }
  },
  pl: {
    windows: {
      title: 'Test Mikrofonu Windows 10 i 11 — Darmowy Test PC',
      description: 'Sprawdź mikrofon na Windows 10, Windows 11 lub laptopie online. Przetestuj Realtek, mikrofon USB lub słuchawki z miernikiem dBFS i odsłuchem.',
      badge: 'Windows 10 i 11 • 100% Lokalnie',
      heading: '<h1>Przetestuj mikrofon w <span>Windows</span></h1>',
      heroDescription: 'Sprawdź mikrofon Realtek, USB, kamerkę lub zestaw słuchawkowy w Windows 10 i 11 bez szukania w ustawieniach—poziom dBFS na żywo i lokalny odsłuch.',
      button: 'Rozpocznij test w Windows',
      breadcrumbLabel: 'Test Mikrofonu Windows',
      featuresHeading: 'Stworzony do testów audio w Windows 10 i 11.',
      featuresLead: 'Szybko wykryj wyciszone wejście, błędne gniazdo lub zbyt niski poziom nagrywania.',
      features: [
        { title: 'Uprawnienia prywatności Windows', desc: 'Sprawdź natychmiast, czy Ustawienia > Prywatność > Mikrofon zezwalają przeglądarce na dostęp.' },
        { title: 'Wybór Realtek i USB', desc: 'Przełączaj między Realtek Audio, mikrofonem USB, kamerką i słuchawkami jack w Chrome lub Edge.' },
        { title: 'Poziom dBFS i szumy PC', desc: 'Wykryj cichy głos lub szum ze wzmacniacza mikrofonu Windows dzięki szybkiemu odsłuchowi.' }
      ],
      howHeading: 'Sprawdź mikrofon Windows w 3 krokach.',
      howLead: 'Działa w Edge, Chrome i Firefox na Windows 10 i 11 bez pobierania programów.',
      steps: [
        { title: 'Zezwól na mikrofon w Windows', desc: 'Kliknij Rozpocznij test w Windows i wybierz Zezwól. W razie potrzeby włącz dostęp w prywatności Windows.' },
        { title: 'Wybierz mikrofon komputera', desc: 'Wybierz Realtek, mikrofon USB lub słuchawki z listy i mów normalnym głosem.' },
        { title: 'Sprawdź dBFS i odsłuchaj nagranie', desc: 'Celuj w poziomy od -24 do -6 dBFS i odsłuchaj krótki lokalny klip.' }
      ],
      faqHeading: 'Pytania o mikrofon w Windows 10 i 11',
      faqLead: 'Szybkie rozwiązania, gdy mikrofon w PC nie działa, szumi lub jest za cichy.',
      faqs: [
        { q: 'Dlaczego mój mikrofon w Windows 11 nie pojawia się w Chrome lub Edge?', a: 'Otwórz Ustawienia > Prywatność i zabezpieczenia > Mikrofon i włącz dostęp do mikrofonu oraz dostęp dla aplikacji klasycznych.' },
        { q: 'Jak podgłośnić cichy mikrofon Realtek w Windows?', a: 'Wejdź w Ustawienia > System > Dźwięk > Wejście, wybierz mikrofon i ustaw głośność wejściową na 80–100%.' },
        { q: 'Czy mogę przetestować mikrofon USB lub słuchawki z mikrofonem na laptopie?', a: 'Tak. Podłącz sprzęt, kliknij Pokaż mikrofony, wybierz go z listy i uruchom test.' },
        { q: 'Dlaczego w nagraniu z Windows słychać szum lub buczenie?', a: 'W Panelu Dźwięk > Nagrywanie > Poziomy obniż Wzmocnienie mikrofonu do +0 dB lub +10 dB i sprawdź ponownie.' }
      ]
    },
    mac: {
      title: 'Test Mikrofonu Mac i Safari — Darmowy Test macOS',
      description: 'Przetestuj mikrofon w MacBooku, iMacu lub Mac mini w Safari i Chrome. Sprawdź wbudowany mikrofon, interfejs USB-C oraz uprawnienia macOS lokalnie.',
      badge: 'macOS i Safari • 100% Lokalnie',
      heading: '<h1>Przetestuj mikrofon na <span>Macu</span></h1>',
      heroDescription: 'Sprawdź wbudowany mikrofon MacBooka, AirPods lub mikrofon USB-C w Safari i Chrome—100% lokalnie z miernikiem dBFS i odsłuchem.',
      button: 'Rozpocznij test na Macu',
      breadcrumbLabel: 'Test Mikrofonu Mac',
      featuresHeading: 'Dopasowany do macOS, MacBooka i Safari.',
      featuresLead: 'Sprawdź wejście Core Audio, uprawnienia Safari oraz Izolację głosu w kilka sekund.',
      features: [
        { title: 'Uprawnienia macOS i Safari', desc: 'Potwierdź, że Ustawienia systemowe > Prywatność i ochrona > Mikrofon zezwalają przeglądarce.' },
        { title: 'Mikrofon wbudowany i USB-C', desc: 'Porównaj mikrofon MacBooka z zewnętrznym mikrofonem USB-C lub interfejsem audio.' },
        { title: 'Test Izolacji głosu macOS', desc: 'Nagraj krótki klip, aby usłyszeć różnicę między trybem Standardowym a Izolacją głosu.' }
      ],
      howHeading: 'Sprawdź mikrofon Mac w 3 krokach.',
      howLead: 'Natychmiastowy test w Safari, Chrome i Firefox na macOS.',
      steps: [
        { title: 'Przyznaj dostęp w Safari lub Chrome', desc: 'Kliknij Rozpocznij test na Macu i zaakceptuj prośbę o mikrofon.' },
        { title: 'Wybierz wejście audio macOS', desc: 'Wybierz mikrofon MacBooka lub zewnętrzny mikrofon USB-C i wypowiedz zdanie.' },
        { title: 'Odsłuchaj nagranie lokalne', desc: 'Sprawdź falę dźwiękową i odtwórz klip, aby ocenić głośność oraz brak echa.' }
      ],
      faqHeading: 'Pytania o mikrofon na Macu i w Safari',
      faqLead: 'Rozwiązywanie problemów z Safari, głośnością wejściową macOS i mikrofonami USB-C.',
      faqs: [
        { q: 'Dlaczego Safari blokuje mój mikrofon na Macu?', a: 'Otwórz Safari > Ustawienia > Witryny > Mikrofon i ustaw Pozwalaj dla testyourmicrophone.com. Sprawdź też Prywatność i ochronę w macOS.' },
        { q: 'Jak zwiększyć głośność mikrofonu w MacBooku?', a: 'Otwórz Ustawienia systemowe > Dźwięk > Wejście, wybierz mikrofon i przesuń suwak głośności wejściowej w prawo.' },
        { q: 'Czy przetestuję tu mikrofon USB-C lub interfejs na Macu?', a: 'Tak. Podłącz urządzenie, kliknij Pokaż mikrofony i sprawdź częstotliwość próbkowania oraz dBFS.' },
        { q: 'Czy mogę przetestować Izolację głosu w macOS?', a: 'Tak. Kliknij pomarańczową ikonę mikrofonu na pasku menu podczas testu i porównaj dwa nagrania.' }
      ]
    },
    teams: {
      title: 'Test Mikrofonu Teams i Zoom — Sprawdź Przed Rozmową',
      description: 'Przetestuj mikrofon przed spotkaniem w Microsoft Teams, Zoom lub Google Meet. Posłuchaj swojego głosu na żywo lub z nagrania bez wychodzenia z przeglądarki.',
      badge: 'Teams, Zoom i Meet • 100% Lokalnie',
      heading: '<h1>Przetestuj mikrofon do <span>Teams i Zoom</span></h1>',
      heroDescription: 'Sprawdź mikrofon w 5 sekund przed ważną wideorozmową na Teams, Zoom lub Google Meet. Zweryfikuj aktywny zestaw, głośność i czystość głosu.',
      button: 'Testuj dla Teams i Zoom',
      breadcrumbLabel: 'Test Teams i Zoom',
      featuresHeading: 'Gotowy na Teams, Zoom i Google Meet.',
      featuresLead: 'Sprawdź słuchawki, czystość mowy i szum w tle zanim dołączysz do spotkania.',
      features: [
        { title: 'Odsłuch przed spotkaniem', desc: 'Nagraj krótkie powitanie i usłysz dokładnie, jak zabrzmisz dla innych uczestników.' },
        { title: 'Odsłuch na żywo (loopback)', desc: 'Załóż słuchawki i włącz odsłuch live, aby dobrać idealną odległość od mikrofonu.' },
        { title: 'Pewność właściwego mikrofonu', desc: 'Sprawdź dokładną nazwę urządzenia, aby Teams lub Zoom nie wybrały słabej kamerki.' }
      ],
      howHeading: '5-sekundowy test przed rozmową.',
      howLead: 'Wykryj błędne wejście lub cichy mikrofon przed kliknięciem Dołącz.',
      steps: [
        { title: 'Wybierz zestaw do spotkań', desc: 'Kliknij Pokaż mikrofony i wybierz te same słuchawki lub mikrofon USB co w Teams lub Zoom.' },
        { title: 'Powiedz kilka słów normalnym tonem', desc: 'Uruchom test i celuj w szczyty od -18 do -6 dBFS bez przesterowania.' },
        { title: 'Odsłuchaj próbne nagranie', desc: 'Sprawdź, czy w tle nie ma buczenia, echa ani stłumionego dźwięku.' }
      ],
      faqHeading: 'Pytania o mikrofon w Teams i Zoom',
      faqLead: 'Szybkie rozwiązania problemów z dźwiękiem przed spotkaniami online.',
      faqs: [
        { q: 'Tutaj mikrofon działa, ale w Teams mnie nie słychać – dlaczego?', a: 'Otwórz Ustawienia > Urządzenia w Teams i wybierz dokładnie ten sam mikrofon, który reaguje na tej stronie.' },
        { q: 'Dlaczego mój głos brzmi jak z daleka w Zoom lub Meet?', a: 'Komputer często używa wbudowanego mikrofonu zamiast zestawu słuchawkowego. Sprawdź tu aktywne urządzenie.' },
        { q: 'Czy trwające połączenie może zablokować test w przeglądarce?', a: 'Tak, jeśli inna aplikacja przejęła mikrofon na wyłączność w Windows. Zakończ rozmowę i sprawdź ponownie.' },
        { q: 'Czy do odsłuchu na żywo potrzebuję słuchawek?', a: 'Tak, zawsze załóż słuchawki przed włączeniem loopbacku na żywo, aby uniknąć sprzężenia.' }
      ]
    },
    airpods: {
      title: 'Test Mikrofonu AirPods i Bluetooth — Słuchawki',
      description: 'Sprawdź mikrofon w AirPods, AirPods Pro i słuchawkach Bluetooth online. Zweryfikuj tryb Hands-Free, poziom dBFS i czystość głosu w sekundę.',
      badge: 'AirPods i Bluetooth • 100% Lokalnie',
      heading: '<h1>Przetestuj mikrofon w <span>AirPods</span></h1>',
      heroDescription: 'Sprawdź AirPods, AirPods Pro i słuchawki bezprzewodowe Bluetooth w przeglądarce. Zweryfikuj czystość mowy, głośność i stabilność połączenia.',
      button: 'Rozpocznij test AirPods',
      breadcrumbLabel: 'Test AirPods',
      featuresHeading: 'Dla słuchawek AirPods i Bluetooth.',
      featuresLead: 'Sprawdź przełączanie w tryb rozmowy Hands-Free i brak przerywania dźwięku.',
      features: [
        { title: 'Test lewej i prawej słuchawki', desc: 'Sprawdź, czy lewy, prawy lub automatyczny mikrofon AirPods zbiera głos wyraźnie.' },
        { title: 'Kontrola Bluetooth Hands-Free', desc: 'Upewnij się, że komputer korzysta z mikrofonu Bluetooth, a nie z wbudowanego.' },
        { title: 'Wykrywanie przerw i trzasków', desc: 'Nagraj 5-sekundowy klip lokalny, aby usłyszeć ewentualne zakłócenia bezprzewodowe.' }
      ],
      howHeading: 'Test AirPods i Bluetooth w 3 krokach.',
      howLead: 'Działa z AirPods, AirPods Pro, Max oraz słuchawkami Sony, Bose i Jabra.',
      steps: [
        { title: 'Połącz AirPods przez Bluetooth', desc: 'Włóż słuchawki do uszu, sprawdź połączenie Bluetooth i kliknij Pokaż mikrofony.' },
        { title: 'Wybierz AirPods jako wejście', desc: 'Wskaż AirPods (w Windows często Hands-Free AG Audio) na liście mikrofonów.' },
        { title: 'Nagraj i odsłuchaj próbkę', desc: 'Mów normalnie przez 5 sekund i odsłuchaj nagranie, aby ocenić jakość i stabilność.' }
      ],
      faqHeading: 'Pytania o mikrofon AirPods i Bluetooth',
      faqLead: 'Jak poprawić dźwięk Bluetooth w Windows, tryb Hands-Free i przytłumione AirPods.',
      faqs: [
        { q: 'Dlaczego AirPods brzmią gorzej w Windows po włączeniu mikrofonu?', a: 'Bluetooth przełącza się ze stereo A2DP na wąskopasmowy tryb Hands-Free (HFP) podczas używania mikrofonu. Wybierz Hands-Free AG Audio i pozostań blisko PC.' },
        { q: 'Jak sprawdzić tylko lewy lub prawy mikrofon AirPods?', a: 'W ustawieniach Bluetooth słuchawek AirPods na iPhonie lub Macu ustaw Zawsze lewy albo Zawsze prawy i porównaj tu dwa nagrania.' },
        { q: 'Dlaczego komputer nagrywa z mikrofonu wbudowanego zamiast AirPods?', a: 'Kliknij Pokaż mikrofony, wybierz ręcznie AirPods i ustaw je też jako domyślne wejście w systemie.' },
        { q: 'Jak naprawić przytłumiony mikrofon w AirPods?', a: 'Delikatnie wyczyść siateczkę na dole słuchawki i sprawdź poprawę lokalnym nagraniem.' }
      ]
    }
  },
  pt: {
    windows: {
      title: 'Testar Microfone no Windows 10 e 11 — Teste PC Grátis',
      description: 'Teste o microfone no Windows 10, Windows 11 ou notebook grátis. Verifique Realtek, microfone USB ou headset com medidor dBFS ao vivo e reprodução.',
      badge: 'Windows 10 e 11 • 100% Local',
      heading: '<h1>Teste seu microfone no <span>Windows</span></h1>',
      heroDescription: 'Verifique microfones Realtek, USB, webcam ou headset no Windows 10 e 11 direto no navegador—medidor dBFS em tempo real e reprodução local.',
      button: 'Iniciar teste no Windows',
      breadcrumbLabel: 'Teste de Microfone Windows',
      featuresHeading: 'Feito para testes de áudio no Windows 10 e 11.',
      featuresLead: 'Identifique entradas mudas, conectores errados ou volume baixo antes da sua reunião ou jogo.',
      features: [
        { title: 'Privacidade do Windows verificada', desc: 'Confirme na hora se Configurações > Privacidade > Microfone libera o acesso ao navegador.' },
        { title: 'Seletor Realtek e USB', desc: 'Alterne entre Realtek Audio, microfone USB, webcam e headset P2/P3 no Chrome ou Edge.' },
        { title: 'Nível dBFS e chiado no PC', desc: 'Descubra volume baixo ou ruído da amplificação do Windows gravando e ouvindo um clipe local.' }
      ],
      howHeading: 'Teste seu microfone Windows em 3 passos.',
      howLead: 'Funciona no Edge, Chrome e Firefox no Windows 10 e 11 sem instalar nada.',
      steps: [
        { title: 'Permita o microfone no Windows', desc: 'Clique em Iniciar teste no Windows e escolha Permitir. Verifique a privacidade do Windows se precisar.' },
        { title: 'Escolha o microfone do PC', desc: 'Selecione Realtek, microfone USB ou headset na lista e fale em volume normal.' },
        { title: 'Verifique dBFS e ouça o clipe', desc: 'Busque picos entre -24 e -6 dBFS e reproduza um breve áudio local para checar ruídos.' }
      ],
      faqHeading: 'Dúvidas sobre microfone no Windows',
      faqLead: 'Soluções rápidas quando o microfone no Windows 10 ou 11 fica mudo, baixo ou sumido.',
      faqs: [
        { q: 'Por que meu microfone no Windows 11 não aparece no Chrome ou Edge?', a: 'Abra Configurações > Privacidade e segurança > Microfone e ative o acesso ao microfone e a permissão para aplicativos da área de trabalho.' },
        { q: 'Como aumentar um microfone Realtek baixo no Windows?', a: 'Vá em Configurações > Sistema > Som > Entrada, escolha o microfone e coloque o volume entre 80% e 100%.' },
        { q: 'Posso testar headset P2/P3 ou microfone USB em um notebook Windows?', a: 'Sim. Conecte o aparelho, clique em Mostrar microfones, selecione-o na lista e inicie o teste.' },
        { q: 'Por que aparece chiado ou zumbido na gravação do Windows?', a: 'No Painel de Som > Gravação > Níveis, reduza o Aumento de sensibilidade para +0 dB ou +10 dB e teste novamente.' }
      ]
    },
    mac: {
      title: 'Testar Microfone no Mac e Safari — Teste macOS Grátis',
      description: 'Teste o microfone do MacBook, iMac ou Mac mini no Safari ou Chrome. Verifique microfone interno, interfaces USB-C e permissões do macOS localmente.',
      badge: 'macOS e Safari • 100% Local',
      heading: '<h1>Teste seu microfone no <span>Mac</span></h1>',
      heroDescription: 'Verifique o microfone interno do MacBook, AirPods ou microfones USB-C no Safari e Chrome—100% local com dBFS ao vivo e reprodução instantânea.',
      button: 'Iniciar teste no Mac',
      breadcrumbLabel: 'Teste de Microfone Mac',
      featuresHeading: 'Otimizado para macOS, MacBook e Safari.',
      featuresLead: 'Valide Core Audio, permissões do Safari e Isolamento de Voz em segundos.',
      features: [
        { title: 'Permissões macOS e Safari', desc: 'Confirme que Ajustes do Sistema > Privacidade e Segurança > Microfone autoriza seu navegador.' },
        { title: 'Microfone interno ou USB-C', desc: 'Compare o microfone do MacBook com microfones USB-C externos ou interfaces de áudio.' },
        { title: 'Teste de Isolamento de Voz', desc: 'Grave um pequeno trecho para ouvir o efeito do modo Isolamento de Voz do macOS.' }
      ],
      howHeading: 'Teste o microfone do Mac em 3 passos.',
      howLead: 'Verificação direta no Safari, Chrome e Firefox no macOS.',
      steps: [
        { title: 'Autorize no Safari ou Chrome', desc: 'Clique em Iniciar teste no Mac e aceite a solicitação de microfone.' },
        { title: 'Selecione a entrada do macOS', desc: 'Escolha o microfone do MacBook ou seu dispositivo USB-C externo e fale normalmente.' },
        { title: 'Reproduza sua gravação', desc: 'Observe a forma de onda ao vivo e ouça o clipe local para avaliar clareza e eco.' }
      ],
      faqHeading: 'Dúvidas sobre microfone no Mac e Safari',
      faqLead: 'Resolva bloqueios do Safari, volume de entrada no macOS e microfones USB-C.',
      faqs: [
        { q: 'Por que o Safari bloqueia meu microfone no Mac?', a: 'Abra Safari > Ajustes > Sites > Microfone e defina Permitir para testyourmicrophone.com. Confira também Privacidade e Segurança no macOS.' },
        { q: 'Como aumentar o volume do microfone no MacBook?', a: 'Vá em Ajustes do Sistema > Som > Entrada, selecione o microfone e arraste o volume de entrada para a direita.' },
        { q: 'Funciona com microfone USB-C ou interface de áudio no Mac?', a: 'Sim. Conecte o dispositivo, clique em Mostrar microfones e confira taxa de amostragem e nível dBFS.' },
        { q: 'Posso testar o Isolamento de Voz do macOS aqui?', a: 'Sim. Clique no ícone laranja de microfone na barra de menus durante o teste e compare duas gravações.' }
      ]
    },
    teams: {
      title: 'Testar Microfone para Teams e Zoom — Antes da Call',
      description: 'Teste seu microfone antes de reuniões no Microsoft Teams, Zoom ou Google Meet. Ouça sua voz ao vivo ou gravada para evitar imprevistos na chamada.',
      badge: 'Teams, Zoom e Meet • 100% Local',
      heading: '<h1>Teste o microfone para <span>Teams e Zoom</span></h1>',
      heroDescription: 'Garanta áudio claro em 5 segundos antes de entrar no Microsoft Teams, Zoom ou Google Meet. Verifique headset, volume e eco localmente.',
      button: 'Testar para Teams e Zoom',
      breadcrumbLabel: 'Teste Teams e Zoom',
      featuresHeading: 'Pronto para Teams, Zoom e Google Meet.',
      featuresLead: 'Cheque headset, volume da voz e ruído ambiente antes de clicar em Participar.',
      features: [
        { title: 'Prévia de voz antes da reunião', desc: 'Grave um cumprimento rápido e ouça exatamente como seus colegas escutarão você.' },
        { title: 'Retorno ao vivo (loopback)', desc: 'Coloque fones e ative o retorno ao vivo para ajustar distância e clareza.' },
        { title: 'Confirme o microfone ativo', desc: 'Veja o nome do dispositivo para garantir que não está usando uma webcam distante.' }
      ],
      howHeading: 'Check-up de 5 segundos antes da chamada.',
      howLead: 'Evite áudio mudo ou abafado antes de entrar na videochamada.',
      steps: [
        { title: 'Escolha o headset da reunião', desc: 'Clique em Mostrar microfones e selecione o mesmo dispositivo usado no Teams ou Zoom.' },
        { title: 'Fale em tom de reunião', desc: 'Inicie o teste buscando picos entre -18 e -6 dBFS sem distorção.' },
        { title: 'Reproduza o clipe de teste', desc: 'Verifique se não há chiado, eco ou voz distante antes de abrir a call.' }
      ],
      faqHeading: 'Dúvidas de microfone no Teams e Zoom',
      faqLead: 'Corrija microfone mudo, voz distante e conflitos de áudio em chamadas.',
      faqs: [
        { q: 'Meu microfone funciona aqui, mas ninguém me ouve no Teams: por quê?', a: 'Abra Configurações > Dispositivos no Teams e selecione exatamente o mesmo microfone que responde nesta página.' },
        { q: 'Por que minha voz parece distante no Zoom ou Meet?', a: 'O computador costuma usar o microfone interno em vez do headset. Confira aqui o dispositivo ativo.' },
        { q: 'Uma chamada aberta pode bloquear este teste?', a: 'Sim, se outro app usar controle exclusivo no Windows. Encerre a chamada e teste novamente.' },
        { q: 'Preciso de fones para ouvir minha voz ao vivo?', a: 'Sim. Conecte sempre fones de ouvido antes do loopback ao vivo para evitar microfonia.' }
      ]
    },
    airpods: {
      title: 'Testar Microfone AirPods e Bluetooth — Fone Sem Fio',
      description: 'Teste o microfone de AirPods, AirPods Pro e fones Bluetooth no navegador. Verifique clareza vocal, modo Hands-Free, dBFS e gravação local.',
      badge: 'AirPods e Bluetooth • 100% Local',
      heading: '<h1>Teste o microfone dos <span>AirPods</span></h1>',
      heroDescription: 'Verifique AirPods, AirPods Pro e fones Bluetooth direto no navegador. Teste nitidez de voz, estabilidade e reprodução antes das chamadas.',
      button: 'Iniciar teste de AirPods',
      breadcrumbLabel: 'Teste de AirPods',
      featuresHeading: 'Feito para AirPods e fones Bluetooth.',
      featuresLead: 'Confirme a troca para o modo viva-voz e verifique a clareza sem fio.',
      features: [
        { title: 'Teste do AirPod esquerdo e direito', desc: 'Verifique se o microfone esquerdo, direito ou automático capta sua voz com nitidez.' },
        { title: 'Verificação Bluetooth Hands-Free', desc: 'Confirme que o PC ou Mac usa o microfone Bluetooth e não o do notebook.' },
        { title: 'Detecte cortes e ruídos', desc: 'Grave um clipe de 5 segundos para identificar falhas sem fio ou voz abafada.' }
      ],
      howHeading: 'Teste seus AirPods em 3 passos.',
      howLead: 'Funciona com AirPods, AirPods Pro, Max e fones Bluetooth Sony, Bose e Jabra.',
      steps: [
        { title: 'Conecte os AirPods via Bluetooth', desc: 'Coloque os AirPods nos ouvidos, confirme a conexão e clique em Mostrar microfones.' },
        { title: 'Selecione AirPods como entrada', desc: 'Escolha AirPods (ou Hands-Free AG Audio no Windows) na lista de microfones.' },
        { title: 'Grave e ouça sua voz', desc: 'Fale por 5 segundos e reproduza o áudio local para avaliar volume e clareza.' }
      ],
      faqHeading: 'Dúvidas sobre microfone AirPods e Bluetooth',
      faqLead: 'Dicas para áudio comprimido no Windows, Hands-Free e microfone abafado.',
      faqs: [
        { q: 'Por que os AirPods perdem qualidade no Windows quando o microfone liga?', a: 'O Bluetooth troca do perfil estéreo A2DP para o modo viva-voz Hands-Free (HFP) ao usar o microfone. Selecione Hands-Free AG Audio e fique perto do PC.' },
        { q: 'Como testo só o microfone do AirPod esquerdo ou direito?', a: 'Nos ajustes Bluetooth dos AirPods no iPhone ou Mac, defina Sempre Esquerdo ou Sempre Direito e compare dois clipes aqui.' },
        { q: 'Por que o computador usa o microfone interno em vez dos AirPods?', a: 'Clique em Mostrar microfones, escolha os AirPods manualmente e defina-os como entrada padrão no sistema.' },
        { q: 'Como melhorar um microfone de AirPods abafado?', a: 'Limpe suavemente a grade na ponta inferior da haste e teste novamente na gravação local.' }
      ]
    }
  },
  cs: {
    windows: {
      title: 'Test Mikrofonu Windows 10 a 11 — Zdarma pro PC',
      description: 'Otestujte mikrofon ve Windows 10, Windows 11 nebo na notebooku online. Zkontrolujte Realtek, USB mikrofon i sluchátka s dBFS metrem a přehráním.',
      badge: 'Windows 10 a 11 • 100% Lokálně',
      heading: '<h1>Otestujte mikrofon ve <span>Windows</span></h1>',
      heroDescription: 'Ověřte Realtek, USB, webkamerový nebo náhlavní mikrofon ve Windows 10 a 11 přímo v prohlížeči—živé dBFS hodnoty a okamžité přehrání.',
      button: 'Spustit test pro Windows',
      breadcrumbLabel: 'Test Mikrofonu Windows',
      featuresHeading: 'Navrženo pro Windows 10 a Windows 11.',
      featuresLead: 'Během sekund odhalte ztlumený vstup, špatný konektor nebo slabé zesílení.',
      features: [
        { title: 'Kontrola soukromí Windows', desc: 'Ověřte, že Nastavení > Soukromí > Mikrofon povoluje přístup pro Chrome nebo Edge.' },
        { title: 'Výběr Realtek a USB zařízení', desc: 'Přepínejte mezi Realtek Audio, USB mikrofonem, webkamerou a 3,5mm headsetem.' },
        { title: 'Živé dBFS a kontrola šumu', desc: 'Odhalte slabý vstup nebo šum ze zesílení mikrofonu ve Windows přehráním nahrávky.' }
      ],
      howHeading: 'Ověřte mikrofon Windows ve 3 krocích.',
      howLead: 'Funguje v Edge, Chrome i Firefoxu na Windows 10 a 11 bez instalace.',
      steps: [
        { title: 'Povolte mikrofon ve Windows', desc: 'Klikněte na Spustit test pro Windows a zvolte Povolit. Případně zkontrolujte oprávnění soukromí.' },
        { title: 'Vyberte PC mikrofon', desc: 'Zvolte ze seznamu Realtek, USB mikrofon nebo headset a promluvte běžným hlasem.' },
        { title: 'Ověřte dBFS a přehrajte klip', desc: 'Sledujte špičky mezi -24 a -6 dBFS a poslechněte si krátkou lokální nahrávku.' }
      ],
      faqHeading: 'Časté dotazy k mikrofonu ve Windows',
      faqLead: 'Rychlá pomoc, když mikrofon ve Windows 10 nebo 11 nefunguje nebo je příliš tichý.',
      faqs: [
        { q: 'Proč se můj mikrofon ve Windows 11 nezobrazuje v Chrome nebo Edge?', a: 'Otevřete Nastavení > Soukromí a zabezpečení > Mikrofon a zapněte přístup k mikrofonu i přístup pro desktopové aplikace.' },
        { q: 'Jak zesílit tichý mikrofon Realtek ve Windows?', a: 'Jděte do Nastavení > Systém > Zvuk > Vstup, vyberte mikrofon a zvyšte hlasitost vstupu na 80–100 %.' },
        { q: 'Mohu otestovat USB mikrofon nebo headset na notebooku Windows?', a: 'Ano. Připojte zařízení, klikněte Zobrazit mikrofony, vyberte ho a spusťte test.' },
        { q: 'Proč v nahrávce z Windows slyším šum nebo bzučení?', a: 'V Ovládacích panelech Zvuk > Záznam > Úrovně snižte Zesílení mikrofonu na +0 dB nebo +10 dB.' }
      ]
    },
    mac: {
      title: 'Test Mikrofonu Mac a Safari — Zdarma pro macOS',
      description: 'Otestujte mikrofon na MacBooku, iMacu nebo Mac mini v Safari i Chrome. Zkontrolujte interní mikrofon, USB-C rozhraní a oprávnění macOS lokálně.',
      badge: 'macOS a Safari • 100% Lokálně',
      heading: '<h1>Otestujte mikrofon na <span>Macu</span></h1>',
      heroDescription: 'Ověřte vestavěný mikrofon MacBooku, AirPods nebo USB-C mikrofon přímo v Safari a Chrome—100% lokálně s měřením dBFS a přehráním.',
      button: 'Spustit test pro Mac',
      breadcrumbLabel: 'Test Mikrofonu Mac',
      featuresHeading: 'Přizpůsobeno pro macOS, MacBook a Safari.',
      featuresLead: 'Zkontrolujte Core Audio vstup, oprávnění Safari a Izolaci hlasu během chvilky.',
      features: [
        { title: 'Oprávnění macOS a Safari', desc: 'Ověřte, že Nastavení systému > Soukromí a zabezpečení > Mikrofon povoluje prohlížeč.' },
        { title: 'Interní vs. USB-C mikrofon', desc: 'Snadno porovnejte mikrofon MacBooku s externím USB-C mikrofonem či zvukovou kartou.' },
        { title: 'Test Izolace hlasu macOS', desc: 'Nahrajte krátký klip a porovnejte režimy Standardní a Izolace hlasu.' }
      ],
      howHeading: 'Otestujte mikrofon na Macu ve 3 krocích.',
      howLead: 'Okamžitá kontrola v Safari, Chrome a Firefoxu na macOS.',
      steps: [
        { title: 'Povolte přístup v Safari nebo Chrome', desc: 'Klikněte na Spustit test pro Mac a potvrďte žádost o mikrofon.' },
        { title: 'Zvolte vstup v macOS', desc: 'Vyberte mikrofon MacBooku nebo externí USB-C zařízení a řekněte pár slov.' },
        { title: 'Poslechněte si záznam', desc: 'Zkontrolujte průběh vlny a přehrajte klip pro ověření čistoty bez ozvěny.' }
      ],
      faqHeading: 'Časté dotazy k mikrofonu na Macu',
      faqLead: 'Řešení blokování v Safari, hlasitosti vstupu macOS a externích USB-C mikrofonů.',
      faqs: [
        { q: 'Proč Safari blokuje můj mikrofon na Macu?', a: 'Otevřete Safari > Nastavení > Webové stránky > Mikrofon a nastavte Povolit pro testyourmicrophone.com. Zkontrolujte také Soukromí a zabezpečení v macOS.' },
        { q: 'Jak zvýším hlasitost mikrofonu na MacBooku?', a: 'V Nastavení systému > Zvuk > Vstup vyberte mikrofon a posuňte jezdec Vstupní hlasitost doprava.' },
        { q: 'Funguje test s USB-C mikrofonem na Macu?', a: 'Ano. Připojte jej, klikněte Zobrazit mikrofony a zkontrolujte vzorkovací frekvenci i dBFS.' },
        { q: 'Mohu zde vyzkoušet Izolaci hlasu v macOS?', a: 'Ano. Během testu otevřete oranžovou ikonu mikrofonu v liště nabídek a porovnejte dvě nahrávky.' }
      ]
    },
    teams: {
      title: 'Test Mikrofonu Teams a Zoom — Kontrola Před Hovorem',
      description: 'Otestujte mikrofon před schůzkou v Microsoft Teams, Zoom nebo Google Meet. Poslechněte si svůj hlas živě nebo ze záznamu a předejděte problémům.',
      badge: 'Teams, Zoom a Meet • 100% Lokálně',
      heading: '<h1>Otestujte mikrofon pro <span>Teams a Zoom</span></h1>',
      heroDescription: 'Ověřte čistotu hlasu za 5 sekund před schůzkou v Teams, Zoom nebo Google Meet. Zkontrolujte správný headset, hlasitost a hluk na pozadí.',
      button: 'Testovat pro Teams a Zoom',
      breadcrumbLabel: 'Test Teams a Zoom',
      featuresHeading: 'Připraveno pro Teams, Zoom a Google Meet.',
      featuresLead: 'Zkontrolujte sluchátka, srozumitelnost řeči a šum ještě před připojením.',
      features: [
        { title: 'Poslech před schůzkou', desc: 'Nahrajte krátký pozdrav a slyšte přesně, jak vás uslyší ostatní účastníci.' },
        { title: 'Živý odposlech (loopback)', desc: 'Nasaďte sluchátka a zapněte živý poslech pro nastavení ideální vzdálenosti.' },
        { title: 'Ověření aktivního zařízení', desc: 'Zkontrolujte název mikrofonu, aby Teams nebo Zoom nepoužívaly vzdálenou webkameru.' }
      ],
      howHeading: '5sekundová kontrola před videohovorem.',
      howLead: 'Odhalte ztlumený vstup či ozvěnu dříve, než kliknete na Připojit se.',
      steps: [
        { title: 'Vyberte náhlavní soupravu', desc: 'Klikněte Zobrazit mikrofony a vyberte stejný mikrofon jako v Teams nebo Zoom.' },
        { title: 'Promluvte běžnou hlasitostí', desc: 'Spusťte test a miřte na úrovně -18 až -6 dBFS bez zkreslení.' },
        { title: 'Přehrajte zkušební nahrávku', desc: 'Ověřte, že v hlase není brum, ozvěna ani tlumený zvuk.' }
      ],
      faqHeading: 'Dotazy k mikrofonu pro Teams a Zoom',
      faqLead: 'Rychlé vyřešení tichého mikrofonu nebo špatného vstupu před videohovorem.',
      faqs: [
        { q: 'Tady mikrofon funguje, ale v Teams mě nikdo neslyší – proč?', a: 'Otevřete v Teams Nastavení > Zařízení a vyberte přesně tentýž mikrofon, který zde ukazuje signál.' },
        { q: 'Proč zním v Zoomu nebo Meetu jako z dálky?', a: 'Počítač často používá vestavěný mikrofon notebooku místo sluchátek. Ověřte aktivní název zde.' },
        { q: 'Může běžící hovor zablokovat test v prohlížeči?', a: 'Ano, pokud má jiná aplikace ve Windows výhradní přístup. Ukončete hovor a test opakujte.' },
        { q: 'Potřebuji sluchátka pro živý odposlech?', a: 'Ano, před zapnutím živého loopbacku vždy připojte sluchátka, aby nevznikla zpětná vazba.' }
      ]
    },
    airpods: {
      title: 'Test Mikrofonu AirPods a Bluetooth — Bezdrátový Test',
      description: 'Otestujte mikrofon AirPods, AirPods Pro a Bluetooth sluchátek v prohlížeči. Ověřte kvalitu hlasu, Hands-Free režim, dBFS i přehrání lokálně.',
      badge: 'AirPods a Bluetooth • 100% Lokálně',
      heading: '<h1>Otestujte mikrofon <span>AirPods</span></h1>',
      heroDescription: 'Zkontrolujte AirPods, AirPods Pro a Bluetooth sluchátka přímo v prohlížeči. Ověřte srozumitelnost řeči, hlasitost a stabilitu před hovorem.',
      button: 'Spustit test AirPods',
      breadcrumbLabel: 'Test AirPods',
      featuresHeading: 'Vytvořeno pro AirPods a Bluetooth sluchátka.',
      featuresLead: 'Ověřte přepnutí do režimu Hands-Free, čistotu hlasu a stabilitu přenosu.',
      features: [
        { title: 'Test levého a pravého AirPodu', desc: 'Ověřte, zda levý, pravý nebo automatický mikrofon snímá hlas zřetelně.' },
        { title: 'Kontrola Bluetooth Hands-Free', desc: 'Potvrďte, že počítač používá Bluetooth mikrofon a ne mikrofon notebooku.' },
        { title: 'Odhalení výpadků a praskání', desc: 'Nahrajte 5sekundový klip a zkontrolujte bezdrátovou stabilitu bez šumu.' }
      ],
      howHeading: 'Otestujte AirPods ve 3 krocích.',
      howLead: 'Funguje s AirPods, AirPods Pro, Max i sluchátky Sony, Bose a Jabra.',
      steps: [
        { title: 'Připojte AirPods přes Bluetooth', desc: 'Nasaďte AirPods, ověřte připojení a klikněte Zobrazit mikrofony.' },
        { title: 'Vyberte AirPods jako vstup', desc: 'Zvolte AirPods (ve Windows často Hands-Free AG Audio) ze seznamu.' },
        { title: 'Nahrajte a poslechněte si hlas', desc: 'Mluvte 5 sekund a přehrajte nahrávku pro kontrolu jasnosti a hlasitosti.' }
      ],
      faqHeading: 'Dotazy k mikrofonu AirPods a Bluetooth',
      faqLead: 'Řešení pro komprimovaný zvuk ve Windows, Hands-Free a tlumené AirPods.',
      faqs: [
        { q: 'Proč AirPods ve Windows při zapnutém mikrofonu znějí hůř?', a: 'Bluetooth přepíná ze stereo profilu A2DP do úzkopásmového Hands-Free (HFP). Zvolte Hands-Free AG Audio a zůstaňte blízko PC.' },
        { q: 'Jak otestuji zvlášť levý a pravý mikrofon AirPods?', a: 'V nastavení Bluetooth AirPods na iPhonu nebo Macu nastavte Vždy levý nebo Vždy pravý a porovnejte zde dva klipy.' },
        { q: 'Proč počítač místo AirPods používá vestavěný mikrofon?', a: 'Klikněte Zobrazit mikrofony, vyberte AirPods ručně a nastavte je jako výchozí vstup v systému.' },
        { q: 'Jak zlepšit tlumený mikrofon u AirPods?', a: 'Opatrně vyčistěte mřížku na spodní části nožičky a ověřte rozdíl lokální nahrávkou.' }
      ]
    }
  },
  hu: {
    windows: {
      title: 'Windows 10 & 11 Mikrofon Teszt — Ingyenes PC Teszt',
      description: 'Teszteld mikrofonod Windows 10, Windows 11 vagy laptop rendszeren online. Ellenőrizd a Realtek, USB és headset bemenetet élő dBFS-sel és visszahallgatással.',
      badge: 'Windows 10 & 11 • 100% Helyi',
      heading: '<h1>Mikrofon teszt <span>Windows</span> rendszeren</h1>',
      heroDescription: 'Ellenőrizd Realtek, USB, webkamera vagy headset mikrofonod Windows 10 és 11 alatt a böngészőben—élő dBFS szintmérővel és helyi visszajátszással.',
      button: 'Windows mikrofon teszt indítása',
      breadcrumbLabel: 'Windows Mikrofon Teszt',
      featuresHeading: 'Windows 10 & 11 hangellenőrzéshez tervezve.',
      featuresLead: 'Azonnal megtalálod a némított bemenetet, rossz csatlakozót vagy alacsony jelszintet.',
      features: [
        { title: 'Windows adatvédelem ellenőrzése', desc: 'Győződj meg róla, hogy a Beállítások > Adatvédelem > Mikrofon engedélyezi a böngészőt.' },
        { title: 'Realtek és USB eszközválasztó', desc: 'Válts egyszerűen Realtek Audio, USB mikrofon, webkamera és 3,5 mm-es headset között.' },
        { title: 'Élő dBFS és zajteszt', desc: 'Szűrd ki az alacsony hangerőt vagy a Windows mikrofonerősítés okozta zúgást visszahallgatással.' }
      ],
      howHeading: 'Ellenőrizd Windows mikrofonod 3 lépésben.',
      howLead: 'Edge, Chrome és Firefox böngészőben azonnal működik letöltés nélkül.',
      steps: [
        { title: 'Engedélyezd a mikrofont Windows alatt', desc: 'Kattints a Windows mikrofon teszt indítása gombra, majd válaszd az Engedélyezés opciót.' },
        { title: 'Válaszd ki a PC mikrofont', desc: 'Jelöld ki a listából a Realtek, USB vagy headset mikrofont és beszélj normál hangerővel.' },
        { title: 'Nézd a dBFS szintet és hallgasd vissza', desc: 'Ideális a -24 és -6 dBFS közötti csúcs; játssz le egy rövid helyi felvételt a tisztaságért.' }
      ],
      faqHeading: 'Gyakori kérdések: Windows mikrofon teszt',
      faqLead: 'Gyors megoldások néma, halk vagy nem látható Windows 10/11 mikrofonokhoz.',
      faqs: [
        { q: 'Miért nem látja a Chrome vagy Edge a Windows 11 mikrofonomat?', a: 'Nyisd meg a Beállítások > Adatvédelem és biztonság > Mikrofon menüt, és kapcsold be a mikrofon-hozzáférést és az asztali alkalmazások engedélyét.' },
        { q: 'Hogyan hangosítsam fel a halk Realtek mikrofont Windows alatt?', a: 'Lépj a Beállítások > Rendszer > Hang > Bemenet menübe, válaszd ki a mikrofont és állítsd 80–100%-ra.' },
        { q: 'Tesztelhetek USB mikrofont vagy headsetet Windows laptopon?', a: 'Igen. Csatlakoztasd az eszközt, kattints a Mikrofonok megjelenítése gombra, válaszd ki és indítsd a tesztet.' },
        { q: 'Miért zúg vagy serceg a Windows felvételem?', a: 'A Hangvezérlő > Felvétel > Jelszintek menüben csökkentsd a Mikrofonerősítést +0 dB vagy +10 dB értékre.' }
      ]
    },
    mac: {
      title: 'Mac & Safari Mikrofon Teszt — Ingyenes macOS Teszt',
      description: 'Teszteld MacBook, iMac vagy Mac mini mikrofonod Safariban vagy Chrome-ban. Ellenőrizd a beépített mikrofont, USB-C eszközöket és macOS engedélyeket helyben.',
      badge: 'macOS & Safari • 100% Helyi',
      heading: '<h1>Mikrofon teszt <span>Mac</span> gépen</h1>',
      heroDescription: 'Ellenőrizd a MacBook beépített mikrofonját, AirPods-ot vagy USB-C interfészt Safariban és Chrome-ban—100% helyi feldolgozás és visszahallgatás.',
      button: 'Mac mikrofon teszt indítása',
      breadcrumbLabel: 'Mac Mikrofon Teszt',
      featuresHeading: 'macOS, MacBook és Safari rendszerekre hangolva.',
      featuresLead: 'Core Audio bemenet, Safari jogosultság és Hangizoláció gyors ellenőrzése.',
      features: [
        { title: 'macOS és Safari jogosultság', desc: 'Ellenőrizd, hogy a Rendszerbeállítások > Adatvédelem és biztonság > Mikrofon engedélyezi a böngészőt.' },
        { title: 'Beépített és USB-C választó', desc: 'Hasonlítsd össze a MacBook mikrofonját külső USB-C mikrofonnal vagy hangkártyával.' },
        { title: 'macOS Hangizoláció teszt', desc: 'Készíts rövid felvételt a Normál és a Hangizoláció mód közti különbség ellenőrzéséhez.' }
      ],
      howHeading: 'Teszteld Mac mikrofonod 3 lépésben.',
      howLead: 'Azonnali ellenőrzés Safari, Chrome és Firefox böngészőben macOS-en.',
      steps: [
        { title: 'Engedélyezd a Safarit vagy Chrome-ot', desc: 'Kattints a Mac mikrofon teszt indítása gombra és hagyd jóvá a böngésző kérését.' },
        { title: 'Válaszd ki a macOS bemenetet', desc: 'Jelöld ki a MacBook vagy USB-C mikrofont a listából, majd mondj egy mondatot.' },
        { title: 'Hallgasd vissza a felvételt', desc: 'Ellenőrizd a hullámformát és játssz le egy rövid helyi klipet a tisztaság megítéléséhez.' }
      ],
      faqHeading: 'Gyakori kérdések: Mac és Safari mikrofon',
      faqLead: 'Segítség Safari-tiltáshoz, macOS bemeneti hangerőhöz és USB-C mikrofonokhoz.',
      faqs: [
        { q: 'Miért blokkolja a Safari a mikrofont Macen?', a: 'Nyisd meg a Safari > Beállítások > Webhelyek > Mikrofon menüt és állítsd Engedélyezés-re a testyourmicrophone.com oldalt, majd nézd meg a macOS adatvédelmet is.' },
        { q: 'Hogyan növelhetem a MacBook mikrofon hangerejét?', a: 'A Rendszerbeállítások > Hang > Bemenet alatt válaszd ki a mikrofont és húzd jobbra a bemeneti hangerőt.' },
        { q: 'Működik USB-C mikrofonnal és hangkártyával Macen?', a: 'Igen. Csatlakoztasd, kattints a Mikrofonok megjelenítése gombra, és nézd meg a mintavételi frekvenciát és dBFS-t.' },
        { q: 'Kipróbálhatom itt a macOS Hangizolációt?', a: 'Igen. Teszt közben kattints a menüsor narancssárga mikrofon ikonjára és hasonlíts össze két rövid klipet.' }
      ]
    },
    teams: {
      title: 'Teams & Zoom Mikrofon Teszt — Hívás Előtti Próba',
      description: 'Teszteld mikrofonod Microsoft Teams, Zoom vagy Google Meet hívás előtt. Hallgasd meg hangod élőben vagy felvételről a tökéletes meetingért.',
      badge: 'Teams, Zoom & Meet • 100% Helyi',
      heading: '<h1>Mikrofon teszt <span>Teams & Zoom</span> hívásokhoz</h1>',
      heroDescription: 'Győződj meg 5 másodperc alatt arról, hogy tisztán hallanak a Microsoft Teams, Zoom vagy Google Meet megbeszélésen.',
      button: 'Teams & Zoom teszt indítása',
      breadcrumbLabel: 'Teams & Zoom Teszt',
      featuresHeading: 'Készülj fel Teams, Zoom és Meet hívásokra.',
      featuresLead: 'Ellenőrizd a headsetet, hangerőt és háttérzajt csatlakozás előtt.',
      features: [
        { title: 'Hívás előtti visszahallgatás', desc: 'Rögzíts egy rövid köszönést és hallgasd meg pontosan úgy, ahogy kollégáid hallanak.' },
        { title: 'Élő visszahallgatás (loopback)', desc: 'Fejhallgatóval élőben ellenőrizheted a mikrofon távolságát és a szoba visszhangját.' },
        { title: 'Aktív eszköz ellenőrzése', desc: 'Győződj meg róla, hogy valóban a headset aktív, nem egy távoli webkamera mikrofonja.' }
      ],
      howHeading: '5 másodperces ellenőrzés meeting előtt.',
      howLead: 'Kerüld el a némítást és a rossz bemenetet csatlakozás előtt.',
      steps: [
        { title: 'Válaszd ki a meeting headsetet', desc: 'Kattints a Mikrofonok megjelenítése gombra és jelöld ki a Teamsben vagy Zoomban használt eszközt.' },
        { title: 'Beszélj normál tárgyalási hangerőn', desc: 'Indítsd a tesztet és törekedj -18 és -6 dBFS közötti csúcsokra.' },
        { title: 'Játssz le egy rövid mintát', desc: 'Ellenőrizd, nincs-e búgás, visszhang vagy tompa hang.' }
      ],
      faqHeading: 'Teams és Zoom mikrofon kérdések',
      faqLead: 'Gyors tippek videóhívások előtti hanghibák elhárításához.',
      faqs: [
        { q: 'Itt működik a mikrofonom, de a Teamsben nem hallanak – miért?', a: 'Nyisd meg a Teams Beállítások > Eszközök menüjét, és pontosan azt a mikrofont válaszd, amelyik itt jelet ad.' },
        { q: 'Miért hallatszom távolról Zoom vagy Meet hívásban?', a: 'A gép gyakran a beépített laptop mikrofont használja a headset helyett. Ellenőrizd itt az aktív nevet.' },
        { q: 'Blokkolhatja egy futó hívás ezt a böngészős tesztet?', a: 'Igen, ha Windows alatt egy másik alkalmazás kizárólagos hozzáférést foglal. Zárd be a hívást és próbáld újra.' },
        { q: 'Kell fejhallgató az élő visszahallgatáshoz?', a: 'Igen, mindig használj fejhallgatót az élő loopbackhez a gerjedés elkerülésére.' }
      ]
    },
    airpods: {
      title: 'AirPods & Bluetooth Mikrofon Teszt — Vezeték Nélküli',
      description: 'Teszteld AirPods, AirPods Pro és Bluetooth headset mikrofonod böngészőben. Ellenőrizd a beszédtisztaságot, Hands-Free módot és visszajátszást.',
      badge: 'AirPods & Bluetooth • 100% Helyi',
      heading: '<h1><span>AirPods</span> mikrofon tesztelése</h1>',
      heroDescription: 'Ellenőrizd AirPods, AirPods Pro és Bluetooth fülhallgatód mikrofonját böngészőben—élő jelszinttel és gyors helyi visszahallgatással.',
      button: 'AirPods teszt indítása',
      breadcrumbLabel: 'AirPods Mikrofon Teszt',
      featuresHeading: 'AirPods és Bluetooth fülhallgatókhoz.',
      featuresLead: 'Ellenőrizd a Hands-Free váltást, tisztaságot és vezeték nélküli stabilitást.',
      features: [
        { title: 'Bal és jobb AirPod teszt', desc: 'Ellenőrizd, hogy a bal, jobb vagy automatikus AirPod mikrofon tisztán rögzít-e.' },
        { title: 'Bluetooth Hands-Free ellenőrzés', desc: 'Győződj meg róla, hogy a gép a Bluetooth mikrofont használja, nem a belsőt.' },
        { title: 'Akadozás és recsegés szűrése', desc: '5 másodperces helyi felvétellel kiszűrheted a Bluetooth-szakadásokat és szélzajt.' }
      ],
      howHeading: 'Teszteld az AirPods mikrofont 3 lépésben.',
      howLead: 'AirPods, AirPods Pro, Max, Sony, Bose és Jabra headsetekkel is működik.',
      steps: [
        { title: 'Csatlakoztasd az AirPods-ot Bluetooth-on', desc: 'Tedd a füledbe az AirPods-ot, ellenőrizd a kapcsolatot és kattints a Mikrofonok megjelenítése gombra.' },
        { title: 'Válaszd bemenetként az AirPods-ot', desc: 'Jelöld ki az AirPods (Windows alatt gyakran Hands-Free AG Audio) eszközt.' },
        { title: 'Készíts és hallgass meg egy felvételt', desc: 'Beszélj 5 másodpercig, majd játszd le a hangot a tisztaság ellenőrzéséhez.' }
      ],
      faqHeading: 'AirPods és Bluetooth mikrofon kérdések',
      faqLead: 'Tanácsok Windows Hands-Free hanghoz, tompa AirPods mikrofonhoz és Bluetooth váltáshoz.',
      faqs: [
        { q: 'Miért romlik az AirPods hangja Windows alatt, ha aktív a mikrofon?', a: 'A Bluetooth sztereó A2DP profilról keskenysávú Hands-Free (HFP) módra vált mikrofonhasználatkor. Válaszd a Hands-Free AG Audio eszközt és maradj a gép közelében.' },
        { q: 'Hogyan tesztelhetem külön a bal vagy jobb AirPod mikrofont?', a: 'Az AirPods Bluetooth beállításaiban válaszd a Mindig bal vagy Mindig jobb opciót, majd hasonlíts össze itt két rövid felvételt.' },
        { q: 'Miért a laptop mikrofonját használja a gép az AirPods helyett?', a: 'Kattints a Mikrofonok megjelenítése gombra, válaszd ki az AirPods-ot és állítsd alapértelmezett bemenetnek a rendszerben.' },
        { q: 'Mit tegyek, ha tompa az AirPods mikrofon hangja?', a: 'Óvatosan tisztítsd meg a szár alján lévő rácsot, majd ellenőrizd a javulást helyi felvétellel.' }
      ]
    }
  },
  ro: {
    windows: {
      title: 'Test Microfon Windows 10 & 11 — Verificare PC Gratuită',
      description: 'Testează microfonul pe Windows 10, Windows 11 sau laptop direct în browser. Verifică Realtek, USB și căști cu nivel dBFS live și redare locală.',
      badge: 'Windows 10 & 11 • 100% Local',
      heading: '<h1>Testează microfonul pe <span>Windows</span></h1>',
      heroDescription: 'Verifică microfoane Realtek, USB, webcam sau căști pe Windows 10 și 11 fără setări complicate—nivel dBFS în timp real și redare instantanee.',
      button: 'Pornește testul Windows',
      breadcrumbLabel: 'Test Microfon Windows',
      featuresHeading: 'Creat pentru verificări audio pe Windows 10 și 11.',
      featuresLead: 'Detectează rapid intrări dezactivate, mufe greșite sau volum prea mic.',
      features: [
        { title: 'Verificare confidențialitate Windows', desc: 'Confirmă imediat că Setări > Confidențialitate > Microfon permite accesul browserului.' },
        { title: 'Selector Realtek și USB', desc: 'Comută ușor între Realtek Audio, microfon USB, webcam și căști cu jack de 3,5 mm.' },
        { title: 'Nivel dBFS și verificare zgomot', desc: 'Descoperă volumul redus sau fâșâitul din amplificarea Windows ascultând un clip local.' }
      ],
      howHeading: 'Verifică microfonul Windows în 3 pași.',
      howLead: 'Funcționează în Edge, Chrome și Firefox pe Windows 10 și 11 fără descărcări.',
      steps: [
        { title: 'Permite microfonul în Windows', desc: 'Apasă Pornește testul Windows și alege Permite. Verifică setările de confidențialitate dacă este necesar.' },
        { title: 'Alege microfonul PC-ului', desc: 'Selectează Realtek, microfonul USB sau căștile din listă și vorbește normal.' },
        { title: 'Verifică dBFS și redă clipul', desc: 'Urmărește vârfuri între -24 și -6 dBFS și ascultă o scurtă înregistrare locală.' }
      ],
      faqHeading: 'Întrebări frecvente: microfon pe Windows',
      faqLead: 'Soluții rapide dacă microfonul pe Windows 10 sau 11 nu merge sau se aude încet.',
      faqs: [
        { q: 'De ce nu apare microfonul meu Windows 11 în Chrome sau Edge?', a: 'Deschide Setări > Confidențialitate și securitate > Microfon și activează atât accesul la microfon, cât și accesul pentru aplicațiile desktop.' },
        { q: 'Cum măresc volumul unui microfon Realtek încet pe Windows?', a: 'Intră în Setări > Sistem > Sunet > Intrare, selectează microfonul și ridică volumul la 80–100%.' },
        { q: 'Pot testa un microfon USB sau căști pe un laptop Windows?', a: 'Da. Conectează dispozitivul, apasă Afișează microfoanele, selectează-l și pornește testul.' },
        { q: 'De ce se aude fâșâit în înregistrarea de pe Windows?', a: 'În Panoul Sunet > Înregistrare > Niveluri, redu Amplificare microfon la +0 dB sau +10 dB și retestează.' }
      ]
    },
    mac: {
      title: 'Test Microfon Mac & Safari — Verificare macOS Gratuită',
      description: 'Testează microfonul de pe MacBook, iMac sau Mac mini în Safari ori Chrome. Verifică microfonul intern, USB-C și permisiunile macOS 100% local.',
      badge: 'macOS & Safari • 100% Local',
      heading: '<h1>Testează microfonul pe <span>Mac</span></h1>',
      heroDescription: 'Verifică microfonul integrat MacBook, AirPods sau interfețe USB-C direct în Safari și Chrome—100% local cu dBFS live și redare imediată.',
      button: 'Pornește testul Mac',
      breadcrumbLabel: 'Test Microfon Mac',
      featuresHeading: 'Optimizat pentru macOS, MacBook și Safari.',
      featuresLead: 'Verifică intrarea Core Audio, permisiunile Safari și Izolarea vocii în câteva secunde.',
      features: [
        { title: 'Permisiuni macOS și Safari', desc: 'Confirmă că Configurări sistem > Intimitate și securitate > Microfon permite browserul.' },
        { title: 'Microfon intern sau USB-C', desc: 'Compară microfonul MacBook cu un microfon extern USB-C ori interfață audio.' },
        { title: 'Test Izolare voce macOS', desc: 'Înregistrează un scurt clip pentru a compara modul Standard cu Izolarea vocii.' }
      ],
      howHeading: 'Verifică microfonul Mac în 3 pași.',
      howLead: 'Test rapid în Safari, Chrome și Firefox pe macOS.',
      steps: [
        { title: 'Acordă acces în Safari sau Chrome', desc: 'Apasă Pornește testul Mac și acceptă solicitarea de acces la microfon.' },
        { title: 'Selectează intrarea macOS', desc: 'Alege microfonul MacBook sau dispozitivul USB-C extern și rostește o propoziție.' },
        { title: 'Ascultă înregistrarea locală', desc: 'Verifică unda audio și redă clipul pentru a evalua claritatea și ecoul.' }
      ],
      faqHeading: 'Întrebări despre microfonul Mac și Safari',
      faqLead: 'Rezolvare blocaje Safari, volum intrare macOS și microfoane USB-C.',
      faqs: [
        { q: 'De ce blochează Safari microfonul pe Mac?', a: 'Deschide Safari > Configurări > Site-uri web > Microfon și setează Permite pentru testyourmicrophone.com. Verifică și Intimitate și securitate în macOS.' },
        { q: 'Cum cresc volumul microfonului pe MacBook?', a: 'Mergi la Configurări sistem > Sunet > Intrare, selectează microfonul și mută cursorul volumului spre dreapta.' },
        { q: 'Funcționează cu microfon USB-C pe Mac?', a: 'Da. Conectează-l, apasă Afișează microfoanele și verifică rata de eșantionare și nivelul dBFS.' },
        { q: 'Pot testa Izolarea vocii macOS aici?', a: 'Da. Apasă pictograma portocalie de microfon din bara de meniu în timpul testului și compară două clipuri.' }
      ]
    },
    teams: {
      title: 'Test Microfon Teams & Zoom — Verifică Înainte de Apel',
      description: 'Testează microfonul înainte de ședințe pe Microsoft Teams, Zoom sau Google Meet. Ascultă-ți vocea live ori înregistrată pentru apeluri clare.',
      badge: 'Teams, Zoom & Meet • 100% Local',
      heading: '<h1>Testează microfonul pentru <span>Teams & Zoom</span></h1>',
      heroDescription: 'Verifică microfonul în 5 secunde înainte de apelurile Microsoft Teams, Zoom sau Google Meet. Confirmă căștile active, volumul și claritatea.',
      button: 'Testează pentru Teams & Zoom',
      breadcrumbLabel: 'Test Teams & Zoom',
      featuresHeading: 'Pregătit pentru Teams, Zoom și Google Meet.',
      featuresLead: 'Verifică căștile, claritatea vocii și zgomotul de fundal înainte de a intra în ședință.',
      features: [
        { title: 'Ascultare înainte de ședință', desc: 'Înregistrează un salut scurt și auzi exact cum te vor auzi colegii în apel.' },
        { title: 'Monitorizare live (loopback)', desc: 'Folosește căști și activează returul live pentru a regla distanța și volumul.' },
        { title: 'Confirmă microfonul corect', desc: 'Verifică numele dispozitivului activ ca să nu folosești din greșeală o cameră web.' }
      ],
      howHeading: 'Verificare rapidă de 5 secunde înainte de apel.',
      howLead: 'Previi microfoanele mute și ecoul înainte să apeși Alătură-te.',
      steps: [
        { title: 'Selectează căștile de ședință', desc: 'Apasă Afișează microfoanele și alege același dispozitiv folosit în Teams sau Zoom.' },
        { title: 'Vorbește la volum de ședință', desc: 'Pornește testul urmărind vârfuri între -18 și -6 dBFS fără distorsiuni.' },
        { title: 'Redă clipul de probă', desc: 'Verifică lipsa zumzetului, ecoului sau vocii înfundate.' }
      ],
      faqHeading: 'Întrebări microfon pentru Teams și Zoom',
      faqLead: 'Soluții rapide pentru lipsa sunetului sau voce îndepărtată în apeluri video.',
      faqs: [
        { q: 'Aici merge microfonul, dar pe Teams nu mă aude nimeni – de ce?', a: 'Deschide Setări > Dispozitive în Teams și selectează exact microfonul care reacționează pe această pagină.' },
        { q: 'De ce se aude vocea mea de departe pe Zoom sau Meet?', a: 'Laptopul folosește adesea microfonul intern în locul căștilor. Verifică dispozitivul activ aici.' },
        { q: 'Poate un apel activ să blocheze testul din browser?', a: 'Da, dacă altă aplicație are acces exclusiv pe Windows. Închide apelul și încearcă din nou.' },
        { q: 'Am nevoie de căști pentru ascultarea live?', a: 'Da, folosește mereu căști când pornești loopback-ul live ca să eviți microfonia.' }
      ]
    },
    airpods: {
      title: 'Test Microfon AirPods & Bluetooth — Căști Wireless',
      description: 'Testează microfonul AirPods, AirPods Pro și căștilor Bluetooth în browser. Verifică claritatea vocii, modul Hands-Free, dBFS și redarea locală.',
      badge: 'AirPods & Bluetooth • 100% Local',
      heading: '<h1>Testează microfonul <span>AirPods</span></h1>',
      heroDescription: 'Verifică AirPods, AirPods Pro și căștile Bluetooth direct în browser. Testează claritatea vocii, volumul și stabilitatea înainte de apel.',
      button: 'Pornește testul AirPods',
      breadcrumbLabel: 'Test AirPods',
      featuresHeading: 'Dedicat căștilor AirPods și Bluetooth.',
      featuresLead: 'Confirmă comutarea în modul Hands-Free și lipsa întreruperilor wireless.',
      features: [
        { title: 'Test AirPod stâng și drept', desc: 'Verifică dacă microfonul stâng, drept sau automat captează vocea clar.' },
        { title: 'Verificare Bluetooth Hands-Free', desc: 'Asigură-te că PC-ul sau Mac-ul folosește căștile Bluetooth, nu microfonul intern.' },
        { title: 'Detectează întreruperi și pârâituri', desc: 'Înregistrează 5 secunde local pentru a observa rapid căderi Bluetooth sau zgomot de vânt.' }
      ],
      howHeading: 'Testează AirPods în 3 pași.',
      howLead: 'Compatibil cu AirPods, AirPods Pro, Max și căști Sony, Bose sau Jabra.',
      steps: [
        { title: 'Conectează AirPods prin Bluetooth', desc: 'Pune AirPods în urechi, confirmă conexiunea și apasă Afișează microfoanele.' },
        { title: 'Alege AirPods ca intrare', desc: 'Selectează AirPods (sau Hands-Free AG Audio pe Windows) din listă.' },
        { title: 'Înregistrează și ascultă vocea', desc: 'Vorbește 5 secunde și redă clipul pentru a verifica volumul și claritatea.' }
      ],
      faqHeading: 'Întrebări despre microfonul AirPods și Bluetooth',
      faqLead: 'Soluții pentru sunet comprimat pe Windows, Hands-Free și microfon înfundat.',
      faqs: [
        { q: 'De ce se aud AirPods mai comprimat pe Windows când pornește microfonul?', a: 'Bluetooth trece din profilul stereo A2DP în modul Hands-Free (HFP) când microfonul este activ. Selectează Hands-Free AG Audio și rămâi aproape de PC.' },
        { q: 'Cum testez separat microfonul AirPod stâng sau drept?', a: 'În setările Bluetooth AirPods pe iPhone sau Mac alege Întotdeauna stângul sau Întotdeauna dreptul și compară două clipuri aici.' },
        { q: 'De ce folosește laptopul microfonul intern în locul AirPods?', a: 'Apasă Afișează microfoanele, alege manual AirPods și setează-le ca intrare implicită în sistem.' },
        { q: 'Cum îmbunătățesc un microfon AirPods care se aude înfundat?', a: 'Curăță ușor grila de la baza tijei și verifică diferența prin redarea locală.' }
      ]
    }
  },
  el: {
    windows: {
      title: 'Δοκιμή Μικροφώνου Windows 10 & 11 — Δωρεάν Τεστ PC',
      description: 'Δοκιμάστε το μικρόφωνό σας σε Windows 10, Windows 11 ή laptop online. Ελέγξτε Realtek, USB μικρόφωνο και ακουστικά με live dBFS και αναπαραγωγή.',
      badge: 'Windows 10 & 11 • 100% Τοπικά',
      heading: '<h1>Δοκιμάστε το μικρόφωνο στα <span>Windows</span></h1>',
      heroDescription: 'Ελέγξτε μικρόφωνα Realtek, USB, κάμερας ή ακουστικών σε Windows 10 και 11 απευθείας στον browser με μετρητή dBFS και άμεση ακρόαση.',
      button: 'Έναρξη δοκιμής Windows',
      breadcrumbLabel: 'Δοκιμή Μικροφώνου Windows',
      featuresHeading: 'Σχεδιασμένο για έλεγχο ήχου σε Windows 10 & 11.',
      featuresLead: 'Εντοπίστε σίγαση, λάθος θύρα ή χαμηλή ένταση σε λίγα δευτερόλεπτα.',
      features: [
        { title: 'Έλεγχος απορρήτου Windows', desc: 'Επιβεβαιώστε άμεσα ότι Ρυθμίσεις > Απόρρητο > Μικρόφωνο επιτρέπει την πρόσβαση στον browser.' },
        { title: 'Επιλογή Realtek & USB', desc: 'Εναλλαγή μεταξύ Realtek Audio, USB μικροφώνου, webcam και ακουστικών 3,5 mm.' },
        { title: 'Έλεγχος dBFS και θορύβου', desc: 'Εντοπίστε χαμηλή ένταση ή παράσιτα ενίσχυσης Windows με μια σύντομη τοπική εγγραφή.' }
      ],
      howHeading: 'Ελέγξτε το μικρόφωνο Windows σε 3 βήματα.',
      howLead: 'Λειτουργεί σε Edge, Chrome και Firefox χωρίς εγκατάσταση.',
      steps: [
        { title: 'Επιτρέψτε πρόσβαση στα Windows', desc: 'Πατήστε Έναρξη δοκιμής Windows και επιλέξτε Αποδοχή. Ελέγξτε το Απόρρητο Windows αν χρειάζεται.' },
        { title: 'Επιλέξτε μικρόφωνο PC', desc: 'Διαλέξτε Realtek, USB ή ακουστικά από τη λίστα και μιλήστε κανονικά.' },
        { title: 'Ελέγξτε dBFS και ακούστε το κλιπ', desc: 'Στοχεύστε σε -24 έως -6 dBFS και παίξτε μια σύντομη εγγραφή για έλεγχο καθαρότητας.' }
      ],
      faqHeading: 'Συχνές ερωτήσεις μικροφώνου Windows',
      faqLead: 'Γρήγορες λύσεις όταν το μικρόφωνο στα Windows 10 ή 11 δεν ακούγεται.',
      faqs: [
        { q: 'Γιατί δεν εμφανίζεται το μικρόφωνο Windows 11 σε Chrome ή Edge;', a: 'Ανοίξτε Ρυθμίσεις > Απόρρητο και ασφάλεια > Μικρόφωνο και ενεργοποιήστε την πρόσβαση για μικρόφωνο και εφαρμογές υπολογιστή.' },
        { q: 'Πώς δυναμώνω ένα χαμηλό μικρόφωνο Realtek στα Windows;', a: 'Πηγαίνετε Ρυθμίσεις > Σύστημα > Ήχος > Είσοδος, επιλέξτε το μικρόφωνο και ανεβάστε την ένταση στο 80–100%.' },
        { q: 'Μπορώ να δοκιμάσω USB μικρόφωνο ή headset σε laptop Windows;', a: 'Ναι. Συνδέστε το, πατήστε Εμφάνιση μικροφώνων, επιλέξτε το από τη λίστα και ξεκινήστε.' },
        { q: 'Γιατί ακούγεται βόμβος ή παράσιτο στην εγγραφή Windows;', a: 'Στον Πίνακα Ήχου > Εγγραφή > Επίπεδα χαμηλώστε την Ενίσχυση μικροφώνου σε +0 dB ή +10 dB.' }
      ]
    },
    mac: {
      title: 'Δοκιμή Μικροφώνου Mac & Safari — Δωρεάν Τεστ macOS',
      description: 'Δοκιμάστε το μικρόφωνο του MacBook, iMac ή Mac mini σε Safari ή Chrome. Ελέγξτε ενσωματωμένο μικρόφωνο, USB-C και άδειες macOS τοπικά.',
      badge: 'macOS & Safari • 100% Τοπικά',
      heading: '<h1>Δοκιμάστε το μικρόφωνο σε <span>Mac</span></h1>',
      heroDescription: 'Ελέγξτε το ενσωματωμένο μικρόφωνο MacBook, AirPods ή κάρτες ήχου USB-C σε Safari και Chrome—100% τοπικά με live dBFS και αναπαραγωγή.',
      button: 'Έναρξη δοκιμής Mac',
      breadcrumbLabel: 'Δοκιμή Μικροφώνου Mac',
      featuresHeading: 'Βελτιστοποιημένο για macOS, MacBook & Safari.',
      featuresLead: 'Ελέγξτε είσοδο Core Audio, άδειες Safari και Απομόνωση φωνής άμεσα.',
      features: [
        { title: 'Άδειες macOS & Safari', desc: 'Βεβαιωθείτε ότι Ρυθμίσεις συστήματος > Απόρρητο και ασφάλεια > Μικρόφωνο επιτρέπει τον browser.' },
        { title: 'Ενσωματωμένο ή USB-C', desc: 'Συγκρίνετε το μικρόφωνο του MacBook με εξωτερικό USB-C μικρόφωνο ή κάρτα ήχου.' },
        { title: 'Δοκιμή Απομόνωσης φωνής', desc: 'Κάντε μια σύντομη εγγραφή για να συγκρίνετε Τυπική λειτουργία και Απομόνωση φωνής.' }
      ],
      howHeading: 'Δοκιμάστε το μικρόφωνο Mac σε 3 βήματα.',
      howLead: 'Άμεσος έλεγχος σε Safari, Chrome και Firefox στο macOS.',
      steps: [
        { title: 'Επιτρέψτε Safari ή Chrome', desc: 'Πατήστε Έναρξη δοκιμής Mac και εγκρίνετε το αίτημα πρόσβασης.' },
        { title: 'Επιλέξτε είσοδο macOS', desc: 'Διαλέξτε το μικρόφωνο MacBook ή εξωτερική συσκευή USB-C και μιλήστε.' },
        { title: 'Ακούστε την τοπική εγγραφή', desc: 'Δείτε την κυματομορφή και παίξτε το κλιπ για έλεγχο καθαρότητας και αντήχησης.' }
      ],
      faqHeading: 'Ερωτήσεις μικροφώνου Mac & Safari',
      faqLead: 'Λύσεις για αποκλεισμό στο Safari, ένταση εισόδου macOS και μικρόφωνα USB-C.',
      faqs: [
        { q: 'Γιατί το Safari μπλοκάρει το μικρόφωνό μου στο Mac;', a: 'Ανοίξτε Safari > Ρυθμίσεις > Ιστότοποι > Μικρόφωνο και επιλέξτε Να επιτρέπεται για testyourmicrophone.com.' },
        { q: 'Πώς ανεβάζω την ένταση μικροφώνου στο MacBook;', a: 'Ανοίξτε Ρυθμίσεις συστήματος > Ήχος > Είσοδος, επιλέξτε μικρόφωνο και σύρετε την ένταση εισόδου δεξιά.' },
        { q: 'Λειτουργεί με USB-C μικρόφωνο στο Mac;', a: 'Ναι. Συνδέστε το, πατήστε Εμφάνιση μικροφώνων και δείτε ρυθμό δειγματοληψίας και dBFS.' },
        { q: 'Μπορώ να δοκιμάσω την Απομόνωση φωνής macOS εδώ;', a: 'Ναι. Πατήστε το πορτοκαλί εικονίδιο μικροφώνου στη γραμμή μενού και συγκρίνετε δύο σύντομες εγγραφές.' }
      ]
    },
    teams: {
      title: 'Δοκιμή Μικροφώνου Teams & Zoom — Έλεγχος Πριν την Κλήση',
      description: 'Δοκιμάστε το μικρόφωνό σας πριν από κλήσεις Microsoft Teams, Zoom ή Google Meet. Ακούστε τη φωνή σας ζωντανά ή σε εγγραφή τοπικά.',
      badge: 'Teams, Zoom & Meet • 100% Τοπικά',
      heading: '<h1>Δοκιμή μικροφώνου για <span>Teams & Zoom</span></h1>',
      heroDescription: 'Εξασφαλίστε καθαρή φωνή σε 5 δευτερόλεπτα πριν από συσκέψεις Teams, Zoom ή Google Meet. Ελέγξτε ακουστικά, ένταση και θόρυβο.',
      button: 'Δοκιμή για Teams & Zoom',
      breadcrumbLabel: 'Δοκιμή Teams & Zoom',
      featuresHeading: 'Έτοιμοι για Teams, Zoom & Google Meet.',
      featuresLead: 'Ελέγξτε headset, ένταση φωνής και θόρυβο χώρου πριν μπείτε στη σύσκεψη.',
      features: [
        { title: 'Προακρόαση πριν τη σύσκεψη', desc: 'Ηχογραφήστε έναν σύντομο χαιρετισμό για να ακούσετε ακριβώς πώς ακούγεστε.' },
        { title: 'Ζωντανή ακρόαση (loopback)', desc: 'Φορέστε ακουστικά και ενεργοποιήστε ζωντανή ακρόαση για σωστή απόσταση.' },
        { title: 'Επιβεβαίωση σωστής συσκευής', desc: 'Δείτε το ενεργό όνομα μικροφώνου ώστε να μην χρησιμοποιείται μακρινή κάμερα.' }
      ],
      howHeading: 'Γρήγορος έλεγχος 5 δευτερολέπτων πριν την κλήση.',
      howLead: 'Αποφύγετε τη σίγαση και την ηχώ πριν πατήσετε Συμμετοχή.',
      steps: [
        { title: 'Επιλέξτε τα ακουστικά σύσκεψης', desc: 'Πατήστε Εμφάνιση μικροφώνων και διαλέξτε το ίδιο μικρόφωνο με Teams ή Zoom.' },
        { title: 'Μιλήστε σε κανονικό τόνο', desc: 'Ξεκινήστε τη δοκιμή στοχεύοντας σε -18 έως -6 dBFS χωρίς παραμόρφωση.' },
        { title: 'Ακούστε το δοκιμαστικό κλιπ', desc: 'Βεβαιωθείτε ότι δεν υπάρχει βόμβος, ηχώ ή πνιγμένος ήχος.' }
      ],
      faqHeading: 'Ερωτήσεις μικροφώνου για Teams & Zoom',
      faqLead: 'Λύστε προβλήματα ήχου πριν ξεκινήσει η βιντεοκλήση.',
      faqs: [
        { q: 'Εδώ δουλεύει το μικρόφωνο, αλλά στο Teams δεν με ακούν – γιατί;', a: 'Ανοίξτε Ρυθμίσεις > Συσκευές στο Teams και επιλέξτε ακριβώς το ίδιο μικρόφωνο που δείχνει σήμα εδώ.' },
        { q: 'Γιατί ακούγομαι μακριά στο Zoom ή το Meet;', a: 'Ο υπολογιστής συχνά επιλέγει το ενσωματωμένο μικρόφωνο αντί για το headset. Ελέγξτε την ενεργή συσκευή εδώ.' },
        { q: 'Μπορεί μια ενεργή κλήση να μπλοκάρει τη δοκιμή στον browser;', a: 'Ναι, αν άλλη εφαρμογή δεσμεύει αποκλειστικά τη συσκευή στα Windows. Κλείστε την κλήση και ξαναδοκιμάστε.' },
        { q: 'Χρειάζομαι ακουστικά για ζωντανή ακρόαση;', a: 'Ναι, συνδέστε πάντα ακουστικά πριν το live loopback για να αποφύγετε σφύριγμα.' }
      ]
    },
    airpods: {
      title: 'Δοκιμή Μικροφώνου AirPods & Bluetooth — Ασύρματο Τεστ',
      description: 'Δοκιμάστε το μικρόφωνο AirPods, AirPods Pro και ακουστικών Bluetooth στον browser. Ελέγξτε καθαρότητα φωνής, Hands-Free και αναπαραγωγή.',
      badge: 'AirPods & Bluetooth • 100% Τοπικά',
      heading: '<h1>Δοκιμάστε το μικρόφωνο <span>AirPods</span></h1>',
      heroDescription: 'Ελέγξτε AirPods, AirPods Pro και ασύρματα ακουστικά Bluetooth στον browser με live dBFS και άμεση τοπική αναπαραγωγή.',
      button: 'Έναρξη δοκιμής AirPods',
      breadcrumbLabel: 'Δοκιμή AirPods',
      featuresHeading: 'Ειδικά για AirPods & ακουστικά Bluetooth.',
      featuresLead: 'Επιβεβαιώστε τη λειτουργία Hands-Free, την καθαρότητα και τη σταθερότητα.',
      features: [
        { title: 'Έλεγχος αριστερού & δεξιού AirPod', desc: 'Δοκιμάστε αν το αριστερό, το δεξί ή το αυτόματο μικρόφωνο καταγράφει καθαρά.' },
        { title: 'Έλεγχος Bluetooth Hands-Free', desc: 'Βεβαιωθείτε ότι ο υπολογιστής χρησιμοποιεί τα AirPods και όχι το ενσωματωμένο μικρόφωνο.' },
        { title: 'Εντοπισμός διακοπών', desc: 'Εγγράψτε ένα κλιπ 5 δευτερολέπτων για να εντοπίσετε διακοπές Bluetooth ή θόρυβο αέρα.' }
      ],
      howHeading: 'Δοκιμάστε AirPods σε 3 βήματα.',
      howLead: 'Λειτουργεί με AirPods, AirPods Pro, Max και ακουστικά Sony, Bose, Jabra.',
      steps: [
        { title: 'Συνδέστε τα AirPods με Bluetooth', desc: 'Φορέστε τα AirPods, επιβεβαιώστε τη σύνδεση και πατήστε Εμφάνιση μικροφώνων.' },
        { title: 'Επιλέξτε AirPods ως είσοδο', desc: 'Διαλέξτε AirPods (ή Hands-Free AG Audio στα Windows) από τη λίστα.' },
        { title: 'Ηχογραφήστε και ακούστε', desc: 'Μιλήστε για 5 δευτερόλεπτα και παίξτε το κλιπ για έλεγχο έντασης και καθαρότητας.' }
      ],
      faqHeading: 'Ερωτήσεις για μικρόφωνο AirPods & Bluetooth',
      faqLead: 'Λύσεις για συμπιεσμένο ήχο στα Windows, Hands-Free και χαμηλά AirPods.',
      faqs: [
        { q: 'Γιατί τα AirPods ακούγονται πιο συμπιεσμένα στα Windows με ενεργό μικρόφωνο;', a: 'Το Bluetooth αλλάζει από stereo A2DP σε Hands-Free (HFP) όταν ανοίγει το μικρόφωνο. Επιλέξτε Hands-Free AG Audio και μείνετε κοντά στον υπολογιστή.' },
        { q: 'Πώς δοκιμάζω μόνο το αριστερό ή δεξί μικρόφωνο AirPods;', a: 'Στις ρυθμίσεις Bluetooth των AirPods σε iPhone ή Mac επιλέξτε Πάντα αριστερό ή Πάντα δεξί και συγκρίνετε δύο κλιπ εδώ.' },
        { q: 'Γιατί ο υπολογιστής χρησιμοποιεί το δικό του μικρόφωνο αντί για AirPods;', a: 'Πατήστε Εμφάνιση μικροφώνων, επιλέξτε χειροκίνητα τα AirPods και ορίστε τα ως προεπιλεγμένη είσοδο.' },
        { q: 'Πώς βελτιώνω ένα πνιγμένο μικρόφωνο AirPods;', a: 'Καθαρίστε απαλά το πλέγμα στο κάτω άκρο και ελέγξτε τη βελτίωση με τοπική εγγραφή.' }
      ]
    }
  }
};
