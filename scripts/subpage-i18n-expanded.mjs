// Native localized subpage metadata, platform features, steps, and FAQs
// Part 3: Wave 1 Expansion languages (ms, fil, bn, sr, sl, lt, ca, fa)

export const SUBPAGE_I18N_EXPANDED = {
  ms: {
    windows: {
      title: 'Uji Mikrofon Windows 10 & 11 – Semak Mic PC Percuma',
      description: 'Uji mikrofon anda pada Windows 10, Windows 11 atau komputer riba secara online. Semak Realtek, USB dan set kepala dengan meter dBFS langsung.',
      badge: 'Windows 10 & 11 • 100% Tempatan',
      heading: '<h1>Uji mikrofon <span>Windows</span></h1>',
      heroDescription: 'Semak mikrofon Realtek, USB, kamera web atau set kepala pada Windows 10 dan 11 terus dalam pelayar—dengan meter dBFS langsung dan main balik segera.',
      button: 'Mulakan ujian Windows',
      breadcrumbLabel: 'Ujian Mikrofon Windows',
      featuresHeading: 'Direka untuk semakan audio Windows 10 & 11.',
      featuresLead: 'Kesan input bisu, bicu yang salah atau tahap gain mikrofon yang rendah dengan pantas.',
      features: [
        { title: 'Semakan privasi Windows', desc: 'Sahkan Settings > Privacy > Microphone membenarkan pelayar anda mengakses mikrofon.' },
        { title: 'Pemilih Realtek & USB', desc: 'Tukar antara Realtek Audio, mikrofon USB, kamera web dan set kepala 3.5mm dalam Chrome atau Edge.' },
        { title: 'dBFS langsung & kesan statik', desc: 'Kesan suara perlahan atau bunyi statik daripada Windows Microphone Boost melalui main balik tempatan.' }
      ],
      howHeading: 'Uji mikrofon Windows dalam 3 langkah.',
      howLead: 'Berfungsi pada Edge, Chrome dan Firefox tanpa sebarang pemasangan.',
      steps: [
        { title: 'Benarkan akses dalam Windows', desc: 'Klik Mulakan ujian Windows dan pilih Benarkan. Jika tersekat, semak tetapan privasi mikrofon Windows.' },
        { title: 'Pilih mikrofon PC anda', desc: 'Pilih Realtek, mikrofon USB atau set kepala daripada senarai dan bercakap seperti biasa.' },
        { title: 'Semak dBFS dan main balik', desc: 'Sasarkan puncak antara -24 hingga -6 dBFS dan mainkan klip pendek untuk memastikan suara jelas.' }
      ],
      faqHeading: 'Soalan mikrofon Windows 10 & 11',
      faqLead: 'Penyelesaian pantas apabila mikrofon PC Windows perlahan, senyap atau tidak dikesan.',
      faqs: [
        { q: 'Mengapa mikrofon Windows 11 saya tidak muncul dalam Chrome atau Edge?', a: 'Buka Settings > Privacy & security > Microphone dan pastikan akses mikrofon serta akses aplikasi desktop diaktifkan.' },
        { q: 'Bagaimana cara menguatkan mikrofon Realtek yang perlahan di Windows?', a: 'Buka Settings > System > Sound > Input, pilih mikrofon anda dan naikkan kelantangan input kepada 80–100%.' },
        { q: 'Bolehkah saya menguji mikrofon USB atau set kepala pada laptop Windows?', a: 'Ya. Sambungkan peranti, klik Tunjukkan mikrofon, pilih daripada senarai dan mulakan ujian.' },
        { q: 'Mengapa rakaman Windows saya berbunyi bising atau berdengung?', a: 'Dalam Sound Control Panel > Recording > Levels, turunkan Microphone Boost kepada +0 dB atau +10 dB dan uji semula.' }
      ]
    },
    mac: {
      title: 'Uji Mikrofon Mac & Safari – Semak Mic macOS Online',
      description: 'Uji mikrofon MacBook, iMac atau Mac mini dalam Safari dan Chrome. Semak mikrofon terbina dalam, USB-C dan kebenaran macOS secara tempatan.',
      badge: 'macOS & Safari • 100% Tempatan',
      heading: '<h1>Uji mikrofon <span>Mac</span></h1>',
      heroDescription: 'Semak mikrofon terbina dalam MacBook, AirPods atau mikrofon USB-C terus dalam Safari dan Chrome—100% tempatan dengan meter dBFS dan rakaman.',
      button: 'Mulakan ujian Mac',
      breadcrumbLabel: 'Ujian Mikrofon Mac',
      featuresHeading: 'Dioptimumkan untuk macOS, MacBook dan Safari.',
      featuresLead: 'Sahkan Core Audio, kebenaran laman web Safari dan Voice Isolation dalam beberapa saat.',
      features: [
        { title: 'Kebenaran macOS & Safari', desc: 'Pastikan System Settings > Privacy & Security > Microphone membenarkan pelayar anda.' },
        { title: 'Input terbina dalam & USB-C', desc: 'Bandingkan mikrofon MacBook dengan mikrofon USB-C luaran atau antara muka audio.' },
        { title: 'Ujian Voice Isolation macOS', desc: 'Rakam klip ringkas untuk membandingkan mod Standard dengan Voice Isolation.' }
      ],
      howHeading: 'Uji mikrofon Mac dalam 3 langkah.',
      howLead: 'Semakan segera dalam Safari, Chrome dan Firefox pada macOS.',
      steps: [
        { title: 'Benarkan Safari atau Chrome', desc: 'Klik Mulakan ujian Mac dan luluskan gesaan akses mikrofon.' },
        { title: 'Pilih input macOS anda', desc: 'Pilih mikrofon MacBook atau peranti USB-C luaran dan sebut beberapa perkataan.' },
        { title: 'Dengar main balik tempatan', desc: 'Perhatikan bentuk gelombang dan mainkan klip untuk memeriksa kelantangan serta gema.' }
      ],
      faqHeading: 'Soalan mikrofon Mac & Safari',
      faqLead: 'Penyelesaian untuk sekatan Safari, tahap input macOS dan mikrofon USB-C luaran.',
      faqs: [
        { q: 'Mengapa Safari menyekat mikrofon pada Mac saya?', a: 'Buka Safari > Settings > Websites > Microphone dan tetapkan testyourmicrophone.com kepada Allow. Semak juga Privacy macOS.' },
        { q: 'Bagaimana cara menaikkan kelantangan mikrofon MacBook?', a: 'Buka System Settings > Sound > Input, pilih mikrofon anda dan seret pelaras Input volume ke kanan.' },
        { q: 'Adakah ujian ini berfungsi dengan mikrofon USB-C pada Mac?', a: 'Ya. Sambungkan peranti, klik Tunjukkan mikrofon dan semak kadar sampel serta tahap dBFS.' },
        { q: 'Bolehkah saya menguji mod Voice Isolation macOS di sini?', a: 'Ya. Klik ikon mikrofon oren di bar menu macOS semasa ujian berjalan untuk membandingkan dua rakaman.' }
      ]
    },
    teams: {
      title: 'Uji Mikrofon Teams & Zoom – Semak Mic Sebelum Mesyuarat',
      description: 'Uji mikrofon anda sebelum panggilan Microsoft Teams, Zoom atau Google Meet. Dengar suara anda secara langsung untuk mengelakkan masalah audio.',
      badge: 'Teams, Zoom & Meet • 100% Tempatan',
      heading: '<h1>Uji mikrofon untuk <span>Teams & Zoom</span></h1>',
      heroDescription: 'Semak audio anda dalam 5 saat sebelum mesyuarat Microsoft Teams, Zoom atau Google Meet. Pastikan set kepala yang betul dipilih dan suara anda jelas.',
      button: 'Uji untuk Teams & Zoom',
      breadcrumbLabel: 'Ujian Teams & Zoom',
      featuresHeading: 'Sedia untuk panggilan Teams, Zoom dan Google Meet.',
      featuresLead: 'Sahkan set kepala, kelantangan suara dan bunyi latar sebelum menyertai bilik mesyuarat.',
      features: [
        { title: 'Main balik sebelum panggilan', desc: 'Rakam ucapan pembukaan ringkas dan dengar tepat seperti yang akan didengar rakan sekerja.' },
        { title: 'Pemantau langsung (loopback)', desc: 'Pakai fon kepala dan aktifkan loopback untuk melaraskan jarak mikrofon yang terbaik.' },
        { title: 'Sahkan peranti aktif', desc: 'Pastikan nama peranti menunjukkan set kepala anda, bukan mikrofon kamera web yang jauh.' }
      ],
      howHeading: 'Semakan 5 saat sebelum panggilan video.',
      howLead: 'Elakkan mikrofon bisu dan gema sebelum menekan butang Sertai.',
      steps: [
        { title: 'Pilih set kepala mesyuarat', desc: 'Klik Tunjukkan mikrofon dan pilih peranti yang sama seperti dalam Teams atau Zoom.' },
        { title: 'Bercakap pada nada biasa', desc: 'Mulakan ujian dan pastikan puncak kekal antara -18 hingga -6 dBFS tanpa herotan.' },
        { title: 'Mainkan klip ujian', desc: 'Pastikan tiada bunyi dengung kipas, gema bilik atau suara yang tenggelam.' }
      ],
      faqHeading: 'Soalan mikrofon Teams & Zoom',
      faqLead: 'Penyelesaian cepat untuk isu mikrofon sebelum mesyuarat dalam talian.',
      faqs: [
        { q: 'Mikrofon berfungsi di sini tetapi tiada suara dalam Teams — mengapa?', a: 'Buka Settings > Devices dalam Microsoft Teams dan pilih mikrofon yang sama seperti yang bergerak di sini.' },
        { q: 'Mengapa suara saya kedengaran jauh dalam Zoom atau Meet?', a: 'Komputer anda mungkin menggunakan mikrofon dalaman laptop dan bukannya set kepala. Sahkan input aktif di sini.' },
        { q: 'Adakah panggilan aktif boleh menyekat ujian pelayar?', a: 'Ya, jika aplikasi lain mengunci mod eksklusif Windows. Tamatkan panggilan tersebut dan uji semula.' },
        { q: 'Perlukah saya memakai fon kepala untuk pemantau langsung?', a: 'Ya, sentiasa sambungkan fon kepala sebelum menghidupkan loopback bagi mengelakkan bunyi maklum balas.' }
      ]
    },
    airpods: {
      title: 'Uji Mikrofon AirPods & Bluetooth – Semak Set Kepala Wayarles',
      description: 'Uji mikrofon AirPods, AirPods Pro dan fon telinga Bluetooth dalam pelayar. Semak kejelasan suara, mod Hands-Free, dBFS dan main balik tempatan.',
      badge: 'AirPods & Bluetooth • 100% Tempatan',
      heading: '<h1>Uji mikrofon <span>AirPods</span></h1>',
      heroDescription: 'Semak kualiti suara AirPods, AirPods Pro dan set kepala Bluetooth terus dalam pelayar—tahap langsung, kestabilan sambungan dan rakaman.',
      button: 'Mulakan ujian AirPods',
      breadcrumbLabel: 'Ujian AirPods',
      featuresHeading: 'Direka untuk AirPods dan set kepala Bluetooth.',
      featuresLead: 'Semak pertukaran mod Hands-Free, kejelasan suara dan kestabilan isyarat wayarles.',
      features: [
        { title: 'AirPod kiri dan kanan', desc: 'Uji sama ada mikrofon AirPod kiri, kanan atau automatik merakam dengan jelas.' },
        { title: 'Semakan Bluetooth Hands-Free', desc: 'Sahkan komputer anda benar-benar menggunakan mikrofon Bluetooth dan bukan mikrofon laptop.' },
        { title: 'Kesan putus-putus & bunyi statik', desc: 'Rakam klip 5 saat untuk mengesan gangguan Bluetooth atau bunyi angin.' }
      ],
      howHeading: 'Uji AirPods dalam 3 langkah.',
      howLead: 'Sesuai untuk AirPods, AirPods Pro, Max serta Sony, Bose dan Jabra.',
      steps: [
        { title: 'Sambungkan AirPods melalui Bluetooth', desc: 'Pakai AirPods anda, pastikan ia bersambung dan klik Tunjukkan mikrofon.' },
        { title: 'Pilih AirPods sebagai input', desc: 'Pilih AirPods (pada Windows biasanya Hands-Free AG Audio) daripada senarai.' },
        { title: 'Rakam dan dengar suara anda', desc: 'Bercakap selama 5 saat dan mainkan semula untuk menilai kelantangan dan kejelasan.' }
      ],
      faqHeading: 'Soalan mikrofon AirPods & Bluetooth',
      faqLead: 'Panduan untuk kualiti audio Windows, mod Hands-Free dan suara AirPods yang tenggelam.',
      faqs: [
        { q: 'Mengapa AirPods kedengaran tenggelam di Windows apabila mikrofon aktif?', a: 'Bluetooth bertukar daripada stereo A2DP ke mod Hands-Free (HFP). Pilih Hands-Free AG Audio dan kekal dekat dengan PC.' },
        { q: 'Bagaimana cara menguji mikrofon AirPod kiri dan kanan secara berasingan?', a: 'Dalam tetapan Bluetooth AirPods, tetapkan kepada Always Left atau Always Right dan bandingkan dua rakaman di sini.' },
        { q: 'Mengapa komputer masih menggunakan mikrofon laptop dan bukan AirPods?', a: 'Klik Tunjukkan mikrofon, pilih AirPods secara manual dan jadikan ia peranti input lalai sistem.' },
        { q: 'Bagaimana cara membaiki bunyi mikrofon AirPods yang perlahan?', a: 'Bersihkan jaring mikrofon di bahagian bawah batang AirPods dengan lembut dan uji semula menggunakan rakaman tempatan.' }
      ]
    }
  },
  fil: {
    windows: {
      title: 'Windows 10 at 11 Microphone Test – Libreng PC Mic Check',
      description: 'Subukan ang iyong mikropono sa Windows 10, Windows 11 o laptop online. I-check ang Realtek, USB at headset gamit ang live dBFS meter at playback.',
      badge: 'Windows 10 at 11 • 100% Lokal',
      heading: '<h1>Test ng Mikropono sa <span>Windows</span></h1>',
      heroDescription: 'I-check ang Realtek, USB, webcam o headset mic sa Windows 10 at 11 nang direkta sa browser—may live dBFS meter at instant playback.',
      button: 'Simulan ang Windows test',
      breadcrumbLabel: 'Windows Mic Test',
      featuresHeading: 'Ginawa para sa pagsusuri ng audio sa Windows 10 at 11.',
      featuresLead: 'Agad na makita ang naka-mute na input, maling jack o mahinang mic gain.',
      features: [
        { title: 'Windows privacy check', desc: 'Tiyaking pinapayagan ng Settings > Privacy > Microphone ang browser mong gumamit ng mic.' },
        { title: 'Realtek at USB selector', desc: 'Lumipat sa pagitan ng Realtek Audio, USB mic, webcam at 3.5mm headset sa Chrome o Edge.' },
        { title: 'Live dBFS at static check', desc: 'Tuklasin ang mahinang boses o static dulot ng Windows Microphone Boost sa lokal na playback.' }
      ],
      howHeading: 'Subukan ang Windows mic sa 3 hakbang.',
      howLead: 'Gumagana sa Edge, Chrome at Firefox nang walang kailangang i-install.',
      steps: [
        { title: 'Payagan ang browser sa Windows', desc: 'I-click ang Simulan ang Windows test at piliin ang Allow. Suriin ang Windows privacy settings kung naka-block.' },
        { title: 'Piliin ang iyong PC microphone', desc: 'Piliin ang Realtek, USB mic o headset mula sa listahan at magsalita nang normal.' },
        { title: 'Suriin ang dBFS at playback', desc: 'Targetin ang -24 hanggang -6 dBFS at i-play ang maikling recording upang matiyak na malinaw.' }
      ],
      faqHeading: 'Mga tanong sa mikropono ng Windows 10 at 11',
      faqLead: 'Mabilis na solusyon kapag mahina, tahimik o hindi nakikita ang mic sa Windows PC.',
      faqs: [
        { q: 'Bakit hindi lumalabas ang Windows 11 mic ko sa Chrome o Edge?', a: 'Buksan ang Settings > Privacy & security > Microphone at i-on ang Microphone access pati na ang access para sa desktop apps.' },
        { q: 'Paano palakasin ang mahinang Realtek mic sa Windows?', a: 'Pumunta sa Settings > System > Sound > Input, piliin ang mikropono mo at itaas ang volume sa 80–100%.' },
        { q: 'Puwede bang mag-test ng USB o headset mic sa Windows laptop?', a: 'Oo. Ikabit ang device, i-click ang Ipakita ang mga mikropono, piliin ito sa listahan at simulan ang test.' },
        { q: 'Bakit may static o ugong ang recording ko sa Windows?', a: 'Sa Sound Control Panel > Recording > Levels, ibaba ang Microphone Boost sa +0 dB o +10 dB at subukan ulit.' }
      ]
    },
    mac: {
      title: 'Mac at Safari Microphone Test – Online macOS Mic Check',
      description: 'Subukan ang mikropono ng MacBook, iMac o Mac mini sa Safari at Chrome. I-check ang built-in mic, USB-C interface at macOS permissions nang lokal.',
      badge: 'macOS at Safari • 100% Lokal',
      heading: '<h1>Test ng Mikropono sa <span>Mac</span></h1>',
      heroDescription: 'I-check ang built-in mic ng MacBook, AirPods o USB-C mic sa Safari at Chrome—100% lokal na may dBFS meter at recording.',
      button: 'Simulan ang Mac test',
      breadcrumbLabel: 'Mac Mic Test',
      featuresHeading: 'Iniaangkop para sa macOS, MacBook at Safari.',
      featuresLead: 'Suriin ang Core Audio, Safari website permissions at Voice Isolation sa ilang segundo.',
      features: [
        { title: 'macOS at Safari permissions', desc: 'Siguraduhing naka-check ang browser mo sa System Settings > Privacy & Security > Microphone.' },
        { title: 'Built-in at USB-C input', desc: 'Ihambing ang built-in MacBook mic laban sa external USB-C mic o audio interface.' },
        { title: 'Test ng macOS Voice Isolation', desc: 'Mag-record ng maikling clip upang ikumpara ang Standard mode at Voice Isolation.' }
      ],
      howHeading: 'Subukan ang Mac mic sa 3 hakbang.',
      howLead: 'Agarang pagsusuri sa Safari, Chrome at Firefox sa macOS.',
      steps: [
        { title: 'Payagan ang Safari o Chrome', desc: 'I-click ang Simulan ang Mac test at aprubahan ang microphone prompt.' },
        { title: 'Piliin ang macOS input mo', desc: 'Piliin ang MacBook mic o external USB-C device at magsalita nang normal.' },
        { title: 'Pakinggan ang lokal na playback', desc: 'Tingnan ang waveform at i-play ang clip upang suriin ang lakas at echo.' }
      ],
      faqHeading: 'Mga tanong sa Mac at Safari microphone',
      faqLead: 'Solusyon sa Safari blocking, macOS input volume at external USB-C mics.',
      faqs: [
        { q: 'Bakit bina-block ng Safari ang mikropono ko sa Mac?', a: 'Buksan ang Safari > Settings > Websites > Microphone at itakda ang testyourmicrophone.com sa Allow. Suriin din ang macOS Privacy.' },
        { q: 'Paano palakasin ang input volume ng MacBook mic?', a: 'Pumunta sa System Settings > Sound > Input, piliin ang mic at i-slide pakanan ang Input volume.' },
        { q: 'Gumagana ba ito sa USB-C mic sa Mac?', a: 'Oo. Ikabit ito, i-click ang Ipakita ang mga mikropono at tingnan ang sample rate at dBFS level.' },
        { q: 'Puwede ko bang i-test dito ang macOS Voice Isolation?', a: 'Oo. I-click ang orange mic icon sa macOS menu bar habang nagte-test at ikumpara ang dalawang recording.' }
      ]
    },
    teams: {
      title: 'Teams at Zoom Microphone Test – Mic Check Bago ang Call',
      description: 'Subukan ang iyong mikropono bago ang Microsoft Teams, Zoom o Google Meet call. Pakinggan ang sarili nang live upang iwasan ang aberya sa meeting.',
      badge: 'Teams, Zoom at Meet • 100% Lokal',
      heading: '<h1>Test ng Mikropono para sa <span>Teams at Zoom</span></h1>',
      heroDescription: 'I-check ang audio mo sa loob ng 5 segundo bago ang meeting sa Microsoft Teams, Zoom o Google Meet. Tiyaking malinaw ang boses at tamang headset ang gamit.',
      button: 'I-test para sa Teams at Zoom',
      breadcrumbLabel: 'Teams at Zoom Test',
      featuresHeading: 'Handa para sa work calls sa Teams, Zoom at Meet.',
      featuresLead: 'Suriin ang headset, lakas ng boses at ingay sa paligid bago pumasok sa meeting.',
      features: [
        { title: 'Playback bago mag-meeting', desc: 'Mag-record ng maikling pagbati at pakinggan ang eksaktong maririnig ng mga katrabaho mo.' },
        { title: 'Live loopback monitor', desc: 'Magsuot ng headphones at i-on ang loopback upang hanapin ang tamang layo ng mic.' },
        { title: 'Tiyakin ang aktibong headset', desc: 'Kumpirmahin sa pangalan ng device na headset ang gamit at hindi ang malayong webcam mic.' }
      ],
      howHeading: '5-segundong check bago ang video call.',
      howLead: 'Iwasan ang naka-mute na audio at echo bago pindutin ang Join.',
      steps: [
        { title: 'Piliin ang headset para sa call', desc: 'I-click ang Ipakita ang mga mikropono at piliin ang parehong device sa Teams o Zoom.' },
        { title: 'Magsalita sa normal na boses', desc: 'Simulan ang test at siguraduhing nasa -18 hanggang -6 dBFS ang peak nang walang distortion.' },
        { title: 'Pakinggan ang test clip', desc: 'Tiyaking walang ugong ng electric fan, echo o mahinang tunog.' }
      ],
      faqHeading: 'Mga tanong sa Teams at Zoom microphone',
      faqLead: 'Mabilis na pag-aayos ng audio bago ang online meetings at client calls.',
      faqs: [
        { q: 'Gumagana ang mic ko rito pero walang boses sa Teams — bakit?', a: 'Buksan ang Settings > Devices sa Teams at piliin ang eksaktong pangalan ng mikropono na gumagalaw dito.' },
        { q: 'Bakit parang malayo ang boses ko sa Zoom o Google Meet?', a: 'Maaaring built-in laptop mic ang ginagamit sa halip na headset. I-verify rito ang aktibong input.' },
        { q: 'Maaari bang i-block ng aktibong call ang browser test?', a: 'Oo, kung naka-exclusive mode ang ibang app sa Windows. Tapusin muna ang call at subukan ulit.' },
        { q: 'Kailangan ba ng headphones para sa live loopback?', a: 'Oo, laging gumamit ng headphones bago i-on ang loopback upang maiwasan ang matinis na feedback.' }
      ]
    },
    airpods: {
      title: 'AirPods at Bluetooth Microphone Test – Wireless Headset Check',
      description: 'Subukan ang mikropono ng AirPods, AirPods Pro at Bluetooth earphones sa browser. Suriin ang linaw ng boses, Hands-Free mode, dBFS at playback.',
      badge: 'AirPods at Bluetooth • 100% Lokal',
      heading: '<h1>Test ng Mikropono ng <span>AirPods</span></h1>',
      heroDescription: 'I-check ang boses ng AirPods, AirPods Pro at Bluetooth headset direkta sa browser—live meter, stability at lokal na playback.',
      button: 'Simulan ang AirPods test',
      breadcrumbLabel: 'AirPods Mic Test',
      featuresHeading: 'Ginawa para sa AirPods at Bluetooth headsets.',
      featuresLead: 'Suriin ang paglipat sa Hands-Free mode, linaw ng boses at katatagan ng signal.',
      features: [
        { title: 'Kaliwa at kanang AirPod', desc: 'Subukan kung malinaw na nagre-record ang kaliwa, kanan o automatic na mic ng AirPods.' },
        { title: 'Bluetooth Hands-Free check', desc: 'Siguraduhing Bluetooth mic ang ginagamit ng computer at hindi ang internal mic.' },
        { title: 'Suriin ang putol-putol na tunog', desc: 'Mag-record ng 5 segundong clip upang marinig kung may Bluetooth dropout o static.' }
      ],
      howHeading: 'Subukan ang AirPods sa 3 hakbang.',
      howLead: 'Gumagana para sa AirPods, AirPods Pro, Max pati Sony, Bose at Jabra.',
      steps: [
        { title: 'Ikonekta ang AirPods via Bluetooth', desc: 'Isuot ang AirPods, tiyaking konektado at i-click ang Ipakita ang mga mikropono.' },
        { title: 'Piliin ang AirPods bilang input', desc: 'Piliin ang AirPods (sa Windows kadalasang Hands-Free AG Audio) sa listahan.' },
        { title: 'Mag-record at pakinggan', desc: 'Magsalita nang 5 segundo at i-play upang suriin ang lakas at linaw ng boses.' }
      ],
      faqHeading: 'Mga tanong sa AirPods at Bluetooth mic',
      faqLead: 'Solusyon sa muffled audio sa Windows, Hands-Free mode at AirPods mic.',
      faqs: [
        { q: 'Bakit parang muffled ang AirPods sa Windows kapag naka-on ang mic?', a: 'Lumilipat ang Bluetooth mula stereo A2DP patungong Hands-Free (HFP). Piliin ang Hands-Free AG Audio at manatiling malapit sa PC.' },
        { q: 'Paano i-test nang hiwalay ang kaliwa at kanang AirPod mic?', a: 'Sa Bluetooth settings ng AirPods, itakda sa Always Left o Always Right at ikumpara ang dalawang clip dito.' },
        { q: 'Bakit internal laptop mic pa rin ang ginagamit imbes na AirPods?', a: 'I-click ang Ipakita ang mga mikropono, piliin nang manual ang AirPods at itakda itong default input sa system.' },
        { q: 'Paano ayusin ang mahina o muffled na AirPods mic?', a: 'Marahang linisin ang mic mesh sa ilalim ng stem ng AirPods at i-verify ang linaw sa lokal na recording.' }
      ]
    }
  },
  bn: {
    windows: {
      title: 'Windows 10 ও 11 মাইক্রোফোন টেস্ট – ফ্রি PC মাইক চেক',
      description: 'Windows 10, Windows 11 বা ল্যাপটপে অনলাইনে মাইক্রোফোন টেস্ট করুন। Realtek, USB ও হেডসেটের জন্য লাইভ dBFS মিটার এবং লোকাল প্লেব্যাক।',
      badge: 'Windows 10 ও 11 • ১০০% লোকাল',
      heading: '<h1><span>Windows</span> মাইক্রোফোন টেস্ট</h1>',
      heroDescription: 'Windows 10 ও 11-এ Realtek, USB, ওয়েবক্যাম বা হেডসেট মাইক সরাসরি ব্রাউজারে পরীক্ষা করুন—লাইভ dBFS মিটার এবং ইনস্ট্যান্ট রেকর্ডিংসহ।',
      button: 'Windows টেস্ট শুরু করুন',
      breadcrumbLabel: 'Windows মাইক্রোফোন টেস্ট',
      featuresHeading: 'Windows 10 ও 11 অডিও পরীক্ষার জন্য তৈরি।',
      featuresLead: 'মিউট করা ইনপুট, ভুল জ্যাক বা কম মাইক গেইন কয়েক সেকেন্ডেই ধরুন।',
      features: [
        { title: 'Windows প্রাইভেসি চেক', desc: 'নিশ্চিত করুন Settings > Privacy > Microphone থেকে ব্রাউজারে মাইক অনুমতি দেওয়া আছে।' },
        { title: 'Realtek ও USB ডিভাইস বাছাই', desc: 'Chrome বা Edge-এ Realtek Audio, USB মাইক ও ৩.৫ মিমি হেডসেটের মধ্যে সহজেই বদলান।' },
        { title: 'লাইভ dBFS ও নয়েজ পরীক্ষা', desc: 'Windows Microphone Boost থেকে হওয়া হিসহিস শব্দ বা কম ভলিউম লোকাল প্লেব্যাকে ধরুন।' }
      ],
      howHeading: '৩ ধাপে Windows মাইক্রোফোন টেস্ট করুন।',
      howLead: 'কোনো সফটওয়্যার ছাড়াই Edge, Chrome ও Firefox-এ কাজ করে।',
      steps: [
        { title: 'Windows-এ ব্রাউজার অনুমতি দিন', desc: 'Windows টেস্ট শুরু করুন ক্লিক করে Allow দিন। ব্লক থাকলে Windows প্রাইভেসি সেটিংস দেখুন।' },
        { title: 'PC মাইক্রোফোন বেছে নিন', desc: 'তালিকা থেকে Realtek, USB মাইক বা হেডসেট সিলেক্ট করে স্বাভাবিক স্বরে কথা বলুন।' },
        { title: 'dBFS ও প্লেব্যাক যাচাই করুন', desc: '-24 থেকে -6 dBFS এর মধ্যে সিগন্যাল দেখুন এবং ছোট ক্লিপ শুনে স্পষ্টতা নিশ্চিত করুন।' }
      ],
      faqHeading: 'Windows 10 ও 11 মাইক্রোফোন প্রশ্নোত্তর',
      faqLead: 'Windows PC-তে মাইক্রোফোন নীরব, কম শোনা বা না দেখালে দ্রুত সমাধান।',
      faqs: [
        { q: 'Windows 11-এ আমার মাইক্রোফোন Chrome বা Edge-এ দেখাচ্ছে না কেন?', a: 'Settings > Privacy & security > Microphone খুলে Microphone access এবং ডেস্কটপ অ্যাপ অ্যাক্সেস দুটিই চালু করুন।' },
        { q: 'Windows-এ কম শোনা Realtek মাইকের ভলিউম কীভাবে বাড়াব?', a: 'Settings > System > Sound > Input-এ গিয়ে আপনার মাইক সিলেক্ট করে ভলিউম ৮০–১০০% করুন।' },
        { q: 'Windows ল্যাপটপে কি USB বা হেডসেট মাইক টেস্ট করা যাবে?', a: 'হ্যাঁ। ডিভাইসটি লাগিয়ে মাইক্রোফোন দেখান ক্লিক করুন, তালিকা থেকে বেছে নিন এবং টেস্ট শুরু করুন।' },
        { q: 'Windows রেকর্ডিংয়ে শোঁ শোঁ শব্দ বা স্ট্যাটিক আসছে কেন?', a: 'Sound Control Panel > Recording > Levels থেকে Microphone Boost +0 dB বা +10 dB-তে নামিয়ে আবার পরীক্ষা করুন।' }
      ]
    },
    mac: {
      title: 'Mac ও Safari মাইক্রোফোন টেস্ট – অনলাইন macOS মাইক চেক',
      description: 'Safari ও Chrome-এ MacBook, iMac বা Mac mini মাইক্রোফোন টেস্ট করুন। বিল্ট-ইন মাইক, USB-C ও macOS পারমিশন ১০০% লোকালি যাচাই করুন।',
      badge: 'macOS ও Safari • ১০০% লোকাল',
      heading: '<h1><span>Mac</span> মাইক্রোফোন টেস্ট</h1>',
      heroDescription: 'Safari ও Chrome-এ সরাসরি আপনার MacBook বিল্ট-ইন মাইক, AirPods বা USB-C মাইক পরীক্ষা করুন—লাইভ dBFS ও প্লেব্যাকসহ।',
      button: 'Mac টেস্ট শুরু করুন',
      breadcrumbLabel: 'Mac মাইক্রোফোন টেস্ট',
      featuresHeading: 'macOS, MacBook ও Safari-র জন্য অপ্টিমাইজড।',
      featuresLead: 'Core Audio, Safari অনুমতি এবং Voice Isolation কয়েক সেকেন্ডেই যাচাই করুন।',
      features: [
        { title: 'macOS ও Safari অনুমতি', desc: 'নিশ্চিত করুন System Settings > Privacy & Security > Microphone-এ ব্রাউজার অনুমোদিত।' },
        { title: 'বিল্ট-ইন ও USB-C ইনপুট', desc: 'MacBook-এর নিজস্ব মাইক ও এক্সটার্নাল USB-C মাইকের স্পষ্টতা তুলনা করুন।' },
        { title: 'macOS Voice Isolation পরীক্ষা', desc: 'Standard ও Voice Isolation মোডের পার্থক্য বুঝতে ছোট ক্লিপ রেকর্ড করুন।' }
      ],
      howHeading: '৩ ধাপে Mac মাইক্রোফোন টেস্ট করুন।',
      howLead: 'macOS-এ Safari, Chrome ও Firefox-এ তাৎক্ষণিক পরীক্ষা।',
      steps: [
        { title: 'Safari বা Chrome অনুমতি দিন', desc: 'Mac টেস্ট শুরু করুন ক্লিক করে মাইক্রোফোন অ্যাক্সেস অনুমোদন করুন।' },
        { title: 'macOS ইনপুট নির্বাচন করুন', desc: 'MacBook মাইক বা এক্সটার্নাল USB-C ডিভাইস সিলেক্ট করে কথা বলুন।' },
        { title: 'লোকাল রেকর্ডিং শুনুন', desc: 'ওয়েভফর্ম দেখুন এবং ক্লিপ চালিয়ে ভলিউম ও ইকো যাচাই করুন।' }
      ],
      faqHeading: 'Mac ও Safari মাইক্রোফোন প্রশ্নোত্তর',
      faqLead: 'Safari ব্লক, macOS ইনপুট ভলিউম এবং USB-C মাইক্রোফোনের দ্রুত সমাধান।',
      faqs: [
        { q: 'Mac-এ Safari আমার মাইক্রোফোন ব্লক করছে কেন?', a: 'Safari > Settings > Websites > Microphone-এ গিয়ে testyourmicrophone.com-এর জন্য Allow দিন এবং macOS Privacy চেক করুন।' },
        { q: 'MacBook মাইক্রোফোনের ইনপুট ভলিউম কীভাবে বাড়াব?', a: 'System Settings > Sound > Input খুলে আপনার মাইক সিলেক্ট করে Input volume স্লাইডার ডানে নিন।' },
        { q: 'Mac-এ কি USB-C মাইক্রোফোন টেস্ট করা যায়?', a: 'হ্যাঁ। এটি কানেক্ট করে মাইক্রোফোন দেখান ক্লিক করুন এবং স্যাম্পল রেট ও dBFS দেখুন।' },
        { q: 'এখানে কি macOS Voice Isolation টেস্ট করা সম্ভব?', a: 'হ্যাঁ। টেস্ট চলাকালীন macOS মেনু বারের কমলা মাইক আইকনে ক্লিক করে দুটি রেকর্ডিং তুলনা করুন।' }
      ]
    },
    teams: {
      title: 'Teams ও Zoom মাইক্রোফোন টেস্ট – মিটিংয়ের আগে অডিও চেক',
      description: 'Microsoft Teams, Zoom বা Google Meet কলের আগে মাইক্রোফোন টেস্ট করুন। নিজের কণ্ঠ লাইভ শুনে মিটিংয়ে সাউন্ড সমস্যা এড়ান।',
      badge: 'Teams, Zoom ও Meet • ১০০% লোকাল',
      heading: '<h1><span>Teams ও Zoom</span> মাইক্রোফোন টেস্ট</h1>',
      heroDescription: 'Microsoft Teams, Zoom বা Google Meet মিটিংয়ের আগে ৫ সেকেন্ডে আপনার সাউন্ড যাচাই করুন। সঠিক হেডসেট ও স্পষ্ট কণ্ঠ নিশ্চিত করুন।',
      button: 'Teams ও Zoom টেস্ট করুন',
      breadcrumbLabel: 'Teams ও Zoom টেস্ট',
      featuresHeading: 'Teams, Zoom ও Google Meet কলের জন্য প্রস্তুত।',
      featuresLead: 'মিটিংয়ে ঢোকার আগেই হেডসেট, কণ্ঠের ভলিউম ও ব্যাকগ্রাউন্ড নয়েজ যাচাই করুন।',
      features: [
        { title: 'মিটিংয়ের আগে প্লেব্যাক', desc: 'ছোট একটি পরিচিতি রেকর্ড করে শুনুন সহকর্মীরা আপনার কণ্ঠ ঠিক কেমন শুনবেন।' },
        { title: 'লাইভ লুপব্যাক মনিটর', desc: 'হেডফোন লাগিয়ে লুপব্যাক চালু করুন এবং মাইকের সঠিক দূরত্ব ঠিক করুন।' },
        { title: 'সক্রিয় ডিভাইস নিশ্চিতকরণ', desc: 'ডিভাইসের নাম দেখে নিশ্চিত হোন দূরের ওয়েবক্যাম নয়, আপনার হেডসেটই সিলেক্ট আছে।' }
      ],
      howHeading: 'ভিডিও কলের আগে ৫ সেকেন্ডের পরীক্ষা।',
      howLead: 'Join ক্লিক করার আগেই মিউট বা ইকো সমস্যা দূর করুন।',
      steps: [
        { title: 'কলের হেডসেট সিলেক্ট করুন', desc: 'মাইক্রোফোন দেখান ক্লিক করে Teams বা Zoom-এর একই হেডসেট বেছে নিন।' },
        { title: 'স্বাভাবিক স্বরে কথা বলুন', desc: 'টেস্ট চালু করে দেখুন সিগন্যাল -18 থেকে -6 dBFS-এর মধ্যে পরিষ্কার আছে কিনা।' },
        { title: 'টেস্ট ক্লিপটি চালিয়ে শুনুন', desc: 'ফ্যানের শব্দ, ঘরের ইকো বা চাপা কণ্ঠ নেই তা নিশ্চিত করুন।' }
      ],
      faqHeading: 'Teams ও Zoom মাইক্রোফোন প্রশ্নোত্তর',
      faqLead: 'অনলাইন মিটিংয়ের আগে মাইক্রোফোন সমস্যার দ্রুত সমাধান।',
      faqs: [
        { q: 'এখানে মাইক কাজ করছে কিন্তু Teams-এ কথা শোনা যাচ্ছে না কেন?', a: 'Teams-এর Settings > Devices-এ গিয়ে ঠিক সেই মাইক্রোফোনটিই সিলেক্ট করুন যেটি এখানে কাজ করছে।' },
        { q: 'Zoom বা Meet-এ আমার কণ্ঠ দূর থেকে শোনা যাচ্ছে কেন?', a: 'অনেক সময় হেডসেটের বদলে ল্যাপটপের বিল্ট-ইন মাইক চালু থাকে। এখানে সক্রিয় ডিভাইস যাচাই করুন।' },
        { q: 'চলমান কল কি ব্রাউজার টেস্ট ব্লক করতে পারে?', a: 'হ্যাঁ, Windows-এ কোনো অ্যাপ এক্সক্লুসিভ মোডে মাইক ধরে রাখলে। কলটি কেটে আবার চেষ্টা করুন।' },
        { q: 'লাইভ লুপব্যাক শোনার জন্য কি হেডফোন জরুরি?', a: 'হ্যাঁ, স্পিকারের তীব্র ফিডব্যাক এড়াতে সবসময় হেডফোন ব্যবহার করে লুপব্যাক চালু করুন।' }
      ]
    },
    airpods: {
      title: 'AirPods ও Bluetooth মাইক্রোফোন টেস্ট – ওয়্যারলেস হেডসেট চেক',
      description: 'ব্রাউজারে AirPods, AirPods Pro ও Bluetooth হেডসেটের মাইক্রোফোন টেস্ট করুন। ভয়েস স্পষ্টতা, Hands-Free মোড ও dBFS পরীক্ষা করুন।',
      badge: 'AirPods ও Bluetooth • ১০০% লোকাল',
      heading: '<h1><span>AirPods</span> মাইক্রোফোন টেস্ট</h1>',
      heroDescription: 'AirPods, AirPods Pro ও Bluetooth হেডসেটের ভয়েস কোয়ালিটি সরাসরি ব্রাউজারে পরীক্ষা করুন—লাইভ মিটার ও লোকাল প্লেব্যাকসহ।',
      button: 'AirPods টেস্ট শুরু করুন',
      breadcrumbLabel: 'AirPods টেস্ট',
      featuresHeading: 'AirPods ও Bluetooth হেডসেটের জন্য বিশেষভাবে তৈরি।',
      featuresLead: 'Hands-Free সুইচিং, কণ্ঠের স্পষ্টতা এবং ওয়্যারলেস সংযোগের স্থায়িত্ব পরীক্ষা করুন।',
      features: [
        { title: 'বাম ও ডান AirPod যাচাই', desc: 'বাম, ডান নাকি অটোমেটিক AirPods মাইক্রোফোন পরিষ্কার রেকর্ড করছে তা পরীক্ষা করুন।' },
        { title: 'Bluetooth Hands-Free চেক', desc: 'নিশ্চিত হোন কম্পিউটার ল্যাপটপের নয় বরং Bluetooth মাইক্রোফোন ব্যবহার করছে।' },
        { title: 'ড্রপআউট ও স্ট্যাটিক শনাক্তকরণ', desc: '৫ সেকেন্ডের ক্লিপ রেকর্ড করে Bluetooth কেটে যাওয়া বা বাতাসের শব্দ ধরুন।' }
      ],
      howHeading: '৩ ধাপে AirPods মাইক্রোফোন টেস্ট করুন।',
      howLead: 'AirPods, AirPods Pro, Max এবং Sony, Bose ও Jabra হেডসেটে কাজ করে।',
      steps: [
        { title: 'Bluetooth দিয়ে AirPods যুক্ত করুন', desc: 'AirPods কানে দিন, সংযোগ নিশ্চিত করুন এবং মাইক্রোফোন দেখান ক্লিক করুন।' },
        { title: 'ইনপুট হিসেবে AirPods বেছে নিন', desc: 'তালিকা থেকে AirPods (Windows-এ সাধারণত Hands-Free AG Audio) সিলেক্ট করুন।' },
        { title: 'রেকর্ড করে নিজের কণ্ঠ শুনুন', desc: '৫ সেকেন্ড কথা বলে ক্লিপটি প্লে করুন এবং স্পষ্টতা যাচাই করুন।' }
      ],
      faqHeading: 'AirPods ও Bluetooth মাইক্রোফোন প্রশ্নোত্তর',
      faqLead: 'Windows অডিও কমপ্রেশন, Hands-Free মোড এবং চাপা শব্দের সমাধান।',
      faqs: [
        { q: 'মাইক চালু হলে Windows-এ AirPods-এর শব্দ চাপা শোনায় কেন?', a: 'Bluetooth স্টেরিও A2DP থেকে Hands-Free (HFP) মোডে চলে যায়। Hands-Free AG Audio সিলেক্ট করুন এবং PC-র কাছাকাছি থাকুন।' },
        { q: 'বাম ও ডান AirPod মাইক আলাদাভাবে কীভাবে টেস্ট করব?', a: 'AirPods Bluetooth সেটিংসে Always Left বা Always Right সিলেক্ট করে এখানে দুটি ক্লিপ তুলনা করুন।' },
        { q: 'AirPods-এর বদলে কম্পিউটার ল্যাপটপ মাইক ব্যবহার করছে কেন?', a: 'মাইক্রোফোন দেখান ক্লিক করে ম্যানুয়ালি AirPods বেছে নিন এবং সিস্টেম ডিফল্ট ইনপুট হিসেবে সেট করুন।' },
        { q: 'চাপা বা কম শোনা AirPods মাইক কীভাবে ঠিক করব?', a: 'AirPods-এর নিচের মাইক্রোফোন জালিটি আলতো করে পরিষ্কার করে লোকাল রেকর্ডিংয়ে উন্নতি দেখুন।' }
      ]
    }
  },
  sr: {
    windows: {
      title: 'Test mikrofona Windows 10 i 11 – Besplatna PC provera',
      description: 'Testirajte mikrofon na Windows 10, Windows 11 ili laptopu online. Proverite Realtek, USB i slušalice uz live dBFS merač i reprodukciju.',
      badge: 'Windows 10 i 11 • 100% Lokalno',
      heading: '<h1>Test mikrofona za <span>Windows</span></h1>',
      heroDescription: 'Proverite Realtek, USB, veb kameru ili slušalice na Windows 10 i 11 direktno u pregledaču—uživo dBFS merač i trenutni snimak.',
      button: 'Pokreni Windows test',
      breadcrumbLabel: 'Windows test mikrofona',
      featuresHeading: 'Prilagođeno za proveru zvuka na Windows 10 i 11.',
      featuresLead: 'Brzo otkrijte utišani ulaz, pogrešan priključak ili prenizak nivo mikrofona.',
      features: [
        { title: 'Provera Windows privatnosti', desc: 'Potvrdite da Settings > Privacy > Microphone dozvoljava pristup vašem pregledaču.' },
        { title: 'Izbor Realtek i USB uređaja', desc: 'Prebacujte se između Realtek Audio, USB mikrofona i 3,5 mm slušalica u Chrome-u ili Edge-u.' },
        { title: 'dBFS uživo i provera šuma', desc: 'Otkrijte tih glas ili šuštanje od Windows pojačanja mikrofona pomoću lokalne reprodukcije.' }
      ],
      howHeading: 'Testirajte Windows mikrofon u 3 koraka.',
      howLead: 'Radi u Edge-u, Chrome-u i Firefox-u bez instalacije programa.',
      steps: [
        { title: 'Dozvolite pristup u Windows-u', desc: 'Kliknite Pokreni Windows test i izaberite Dozvoli. Ako je blokirano, proverite Windows podešavanja privatnosti.' },
        { title: 'Izaberite PC mikrofon', desc: 'Odaberite Realtek, USB mikrofon ili slušalice sa liste i izgovorite nekoliko reči.' },
        { title: 'Proverite dBFS i snimak', desc: 'Ciljajte vrhove između -24 i -6 dBFS i pustite kratak snimak da proverite jasnoću.' }
      ],
      faqHeading: 'Pitanja za mikrofon u Windows 10 i 11',
      faqLead: 'Brza rešenja kada je PC mikrofon tih, nem ili se ne vidi u Windows-u.',
      faqs: [
        { q: 'Zašto se moj Windows 11 mikrofon ne vidi u Chrome-u ili Edge-u?', a: 'Otvorite Settings > Privacy & security > Microphone i uključite pristup mikrofonu kao i pristup za desktop aplikacije.' },
        { q: 'Kako da pojačam tih Realtek mikrofon na Windows-u?', a: 'Idite na Settings > System > Sound > Input, izaberite mikrofon i podignite jačinu ulaza na 80–100%.' },
        { q: 'Mogu li testirati USB mikrofon ili slušalice na Windows laptopu?', a: 'Da. Povežite uređaj, kliknite Prikaži mikrofone, izaberite ga sa liste i pokrenite test.' },
        { q: 'Zašto moj Windows snimak ima šum ili pucketanje?', a: 'U Sound Control Panel > Recording > Levels smanjite Microphone Boost na +0 dB ili +10 dB i testirajte ponovo.' }
      ]
    },
    mac: {
      title: 'Test mikrofona Mac i Safari – Online macOS provera',
      description: 'Testirajte mikrofon na MacBook, iMac ili Mac mini računaru u Safariju i Chrome-u. Proverite ugrađeni mikrofon, USB-C i macOS dozvole lokalno.',
      badge: 'macOS i Safari • 100% Lokalno',
      heading: '<h1>Test mikrofona za <span>Mac</span></h1>',
      heroDescription: 'Proverite ugrađeni mikrofon na MacBook-u, AirPods ili USB-C mikrofon direktno u Safariju i Chrome-u—100% lokalno uz dBFS i snimak.',
      button: 'Pokreni Mac test',
      breadcrumbLabel: 'Mac test mikrofona',
      featuresHeading: 'Optimizovano za macOS, MacBook i Safari.',
      featuresLead: 'Proverite Core Audio, Safari dozvole i Voice Isolation za nekoliko sekundi.',
      features: [
        { title: 'macOS i Safari dozvole', desc: 'Proverite da li je pregledač omogućen u System Settings > Privacy & Security > Microphone.' },
        { title: 'Ugrađeni i USB-C ulaz', desc: 'Uporedite mikrofon na MacBook-u sa eksternim USB-C mikrofonom ili audio interfejsom.' },
        { title: 'Provera macOS Voice Isolation', desc: 'Snimite kratak isečak da uporedite Standard režim i izolaciju glasa.' }
      ],
      howHeading: 'Testirajte Mac mikrofon u 3 koraka.',
      howLead: 'Trenutna provera u Safariju, Chrome-u i Firefox-u na macOS-u.',
      steps: [
        { title: 'Dozvolite Safariju ili Chrome-u', desc: 'Kliknite Pokreni Mac test i potvrdite dozvolu za mikrofon.' },
        { title: 'Izaberite macOS ulaz', desc: 'Odaberite MacBook mikrofon ili eksterni USB-C uređaj i govorite normalno.' },
        { title: 'Poslušajte lokalni snimak', desc: 'Proverite talasni oblik i pustite isečak da ocenite jačinu i eho.' }
      ],
      faqHeading: 'Pitanja za Mac i Safari mikrofon',
      faqLead: 'Rešenja za Safari blokadu, macOS jačinu ulaza i eksterne USB-C mikrofone.',
      faqs: [
        { q: 'Zašto Safari blokira moj mikrofon na Mac-u?', a: 'Otvorite Safari > Settings > Websites > Microphone i postavite Allow za testyourmicrophone.com, zatim proverite macOS Privacy.' },
        { q: 'Kako da pojačam ulazni zvuk mikrofona na MacBook-u?', a: 'Otvorite System Settings > Sound > Input, izaberite mikrofon i pomerite klizač Input volume udesno.' },
        { q: 'Da li test radi sa USB-C mikrofonom na Mac-u?', a: 'Da. Povežite ga, kliknite Prikaži mikrofone i proverite frekvenciju uzorkovanja i dBFS nivo.' },
        { q: 'Mogu li ovde da proverim macOS Voice Isolation?', a: 'Da. Kliknite narandžastu ikonu mikrofona u gornjoj traci tokom testa i uporedite dva snimka.' }
      ]
    },
    teams: {
      title: 'Test mikrofona za Teams i Zoom – Provera pre sastanka',
      description: 'Proverite mikrofon pre poziva u Microsoft Teams, Zoom ili Google Meet. Čujte svoj glas uživo ili u snimku i izbegnite probleme na sastanku.',
      badge: 'Teams, Zoom i Meet • 100% Lokalno',
      heading: '<h1>Test mikrofona za <span>Teams i Zoom</span></h1>',
      heroDescription: 'Proverite zvuk za 5 sekundi pre sastanka u Microsoft Teams-u, Zoom-u ili Google Meet-u. Osigurajte jasan govor i prave slušalice.',
      button: 'Testiraj za Teams i Zoom',
      breadcrumbLabel: 'Teams i Zoom test',
      featuresHeading: 'Spremni za pozive u Teams, Zoom i Google Meet.',
      featuresLead: 'Proverite slušalice, jačinu glasa i pozadinsku buku pre ulaska u sastanak.',
      features: [
        { title: 'Preslušavanje pre poziva', desc: 'Snimite kratak pozdrav i čujte tačno ono što će čuti vaše kolege.' },
        { title: 'Nadzor uživo (loopback)', desc: 'Stavite slušalice i uključite loopback da podesite idealnu udaljenost mikrofona.' },
        { title: 'Potvrda aktivnog uređaja', desc: 'Proverite po nazivu da su izabrane vaše slušalice, a ne udaljena veb kamera.' }
      ],
      howHeading: 'Provera za 5 sekundi pre video poziva.',
      howLead: 'Sprečite utišan zvuk i eho pre nego što kliknete Join.',
      steps: [
        { title: 'Izaberite slušalice za sastanak', desc: 'Kliknite Prikaži mikrofone i izaberite isti uređaj kao u Teams-u ili Zoom-u.' },
        { title: 'Govorite normalnim glasom', desc: 'Pokrenite test i proverite da su vrhovi između -18 i -6 dBFS bez izobličenja.' },
        { title: 'Pustite probni snimak', desc: 'Uverite se da nema šuma ventilatora, odjeka prostorije niti prigušenog tona.' }
      ],
      faqHeading: 'Pitanja o mikrofonu za Teams i Zoom',
      faqLead: 'Brza rešenja za probleme sa zvukom pre online sastanaka.',
      faqs: [
        { q: 'Ovde mikrofon radi, ali me u Teams-u ne čuju — zašto?', a: 'Otvorite Settings > Devices u Teams-u i izaberite tačno isti mikrofon koji reaguje na ovoj stranici.' },
        { q: 'Zašto moj glas zvuči udaljeno u Zoom-u ili Meet-u?', a: 'Sistem verovatno koristi ugrađeni mikrofon laptopa umesto slušalica. Ovde proverite aktivni ulaz.' },
        { q: 'Može li aktivan poziv da blokira test u pregledaču?', a: 'Da, ako aplikacija koristi ekskluzivni režim u Windows-u. Završite poziv i probajte ponovo.' },
        { q: 'Da li su potrebne slušalice za praćenje uživo?', a: 'Da, uvek priključite slušalice pre uključivanja loopback-a da izbegnete mikrofoniju.' }
      ]
    },
    airpods: {
      title: 'Test mikrofona AirPods i Bluetooth – Provera bežičnih slušalica',
      description: 'Testirajte mikrofon AirPods, AirPods Pro i Bluetooth slušalica u pregledaču. Proverite jasnoću glasa, Hands-Free režim, dBFS i snimak.',
      badge: 'AirPods i Bluetooth • 100% Lokalno',
      heading: '<h1>Test mikrofona za <span>AirPods</span></h1>',
      heroDescription: 'Proverite kvalitet glasa na AirPods, AirPods Pro i Bluetooth slušalicama direktno u pregledaču—uživo nivoi i lokalna reprodukcija.',
      button: 'Pokreni AirPods test',
      breadcrumbLabel: 'AirPods test',
      featuresHeading: 'Za AirPods i Bluetooth slušalice.',
      featuresLead: 'Proverite prebacivanje na Hands-Free, jasnoću govora i stabilnost veze.',
      features: [
        { title: 'Levi i desni AirPod', desc: 'Proverite da li levi, desni ili automatski AirPods mikrofon snima čisto.' },
        { title: 'Provera Bluetooth Hands-Free', desc: 'Uverite se da računar koristi Bluetooth mikrofon, a ne ugrađeni mikrofon laptopa.' },
        { title: 'Otkrivanje prekida i šuma', desc: 'Snimite isečak od 5 sekundi da primetite Bluetooth prekide ili šum vetra.' }
      ],
      howHeading: 'Provera AirPods-a u 3 koraka.',
      howLead: 'Radi za AirPods, AirPods Pro, Max, kao i Sony, Bose i Jabra slušalice.',
      steps: [
        { title: 'Povežite AirPods preko Bluetooth-a', desc: 'Stavite slušalice, proverite vezu i kliknite Prikaži mikrofone.' },
        { title: 'Izaberite AirPods kao ulaz', desc: 'Odaberite AirPods (u Windows-u često Hands-Free AG Audio) sa liste.' },
        { title: 'Snimite i preslušajte glas', desc: 'Govorite 5 sekundi i pustite snimak da proverite jačinu i jasnoću.' }
      ],
      faqHeading: 'Pitanja o AirPods i Bluetooth mikrofonu',
      faqLead: 'Saveti za kompresiju u Windows-u, Hands-Free režim i prigušen zvuk AirPods-a.',
      faqs: [
        { q: 'Zašto AirPods zvuče prigušeno u Windows-u kada je mikrofon uključen?', a: 'Bluetooth prelazi sa stereo A2DP na Hands-Free (HFP) profil. Izaberite Hands-Free AG Audio i ostanite blizu računara.' },
        { q: 'Kako testirati levi i desni AirPod mikrofon odvojeno?', a: 'U Bluetooth podešavanjima AirPods-a izaberite Always Left ili Always Right i uporedite dva snimka ovde.' },
        { q: 'Zašto računar snima sa ugrađenog mikrofona umesto AirPods-a?', a: 'Kliknite Prikaži mikrofone, ručno izaberite AirPods i podesite ih kao podrazumevani ulaz u sistemu.' },
        { q: 'Kako popraviti tih ili prigušen AirPods mikrofon?', a: 'Nežno očistite donju mrežicu na dršci slušalice i proverite poboljšanje na lokalnom snimku.' }
      ]
    }
  },
  sl: {
    windows: {
      title: 'Test mikrofona Windows 10 in 11 – Brezplačno preverjanje PC',
      description: 'Preizkusite mikrofon v sistemu Windows 10, Windows 11 ali na prenosniku. Preverite Realtek, USB in slušalke z dBFS merilnikom v živo.',
      badge: 'Windows 10 in 11 • 100 % Lokalno',
      heading: '<h1>Test mikrofona za <span>Windows</span></h1>',
      heroDescription: 'Preverite Realtek, USB, spletno kamero ali slušalke v Windows 10 in 11 neposredno v brskalniku—z merilnikom dBFS v živo in posnetkom.',
      button: 'Začni Windows test',
      breadcrumbLabel: 'Windows test mikrofona',
      featuresHeading: 'Zasnovano za preverjanje zvoka v Windows 10 in 11.',
      featuresLead: 'Hitro odkrijte utišan vhod, napačen priključek ali prenizko ojačanje mikrofona.',
      features: [
        { title: 'Preverjanje zasebnosti Windows', desc: 'Prepričajte se, da Nastavitve > Zasebnost > Mikrofon dovoljujejo dostop brskalniku.' },
        { title: 'Izbor Realtek in USB naprav', desc: 'Preklapljajte med Realtek Audio, USB mikrofonom in 3,5 mm slušalkami v Chromu ali Edgu.' },
        { title: 'dBFS v živo in zaznava šuma', desc: 'Zaznajte tih glas ali šumenje zaradi Windows Microphone Boost z lokalnim predvajanjem.' }
      ],
      howHeading: 'Preizkusite Windows mikrofon v 3 korakih.',
      howLead: 'Deluje v Edgu, Chromu in Firefoxu brez nameščanja programov.',
      steps: [
        { title: 'Dovolite dostop v Windows', desc: 'Kliknite Začni Windows test in izberite Dovoli. Po potrebi preverite nastavitve zasebnosti Windows.' },
        { title: 'Izberite mikrofon računalnika', desc: 'Na seznamu izberite Realtek, USB mikrofon ali slušalke in normalno govorite.' },
        { title: 'Preverite dBFS in posnetek', desc: 'Ciljajte na vrhove med -24 in -6 dBFS ter poslušajte kratek posnetek za oceno jasnosti.' }
      ],
      faqHeading: 'Vprašanja o mikrofonu v Windows 10 in 11',
      faqLead: 'Hitre rešitve, če je mikrofon na PC-ju tih, nem ali neviden.',
      faqs: [
        { q: 'Zakaj moj mikrofon v Windows 11 ni viden v Chromu ali Edgu?', a: 'Odprite Nastavitve > Zasebnost in varnost > Mikrofon ter omogočite dostop do mikrofona in dostop za namizne aplikacije.' },
        { q: 'Kako okrepim tih Realtek mikrofon v Windows?', a: 'Odprite Nastavitve > Sistem > Zvok > Vhod, izberite mikrofon in dvignite glasnost na 80–100 %.' },
        { q: 'Ali lahko na Windows prenosniku preizkusim USB mikrofon ali slušalke?', a: 'Da. Priključite napravo, kliknite Prikaži mikrofone, jo izberite in začnite test.' },
        { q: 'Zakaj ima posnetek v Windows šum ali prasketanje?', a: 'V Nadzorni plošči zvoka > Snemanje > Ravni znižajte Microphone Boost na +0 dB ali +10 dB in poskusite znova.' }
      ]
    },
    mac: {
      title: 'Test mikrofona Mac in Safari – Spletno preverjanje macOS',
      description: 'Preizkusite mikrofon MacBook, iMac ali Mac mini v Safariju in Chromu. Preverite vgrajeni mikrofon, USB-C in dovoljenja macOS lokalno.',
      badge: 'macOS in Safari • 100 % Lokalno',
      heading: '<h1>Test mikrofona za <span>Mac</span></h1>',
      heroDescription: 'Preverite vgrajeni mikrofon MacBooka, AirPods ali USB-C mikrofon neposredno v Safariju in Chromu—100 % lokalno z dBFS in posnetkom.',
      button: 'Začni Mac test',
      breadcrumbLabel: 'Mac test mikrofona',
      featuresHeading: 'Optimizirano za macOS, MacBook in Safari.',
      featuresLead: 'V nekaj sekundah preverite Core Audio, dovoljenja Safarija in Voice Isolation.',
      features: [
        { title: 'Dovoljenja macOS in Safari', desc: 'Preverite, da Sistemske nastavitve > Zasebnost in varnost > Mikrofon dovoljujejo brskalnik.' },
        { title: 'Vgrajeni in USB-C vhod', desc: 'Primerjajte mikrofon MacBooka z zunanjim USB-C mikrofonom ali zvočnim vmesnikom.' },
        { title: 'Test macOS Voice Isolation', desc: 'Posnemite kratek izsek za primerjavo med načinoma Standard in Voice Isolation.' }
      ],
      howHeading: 'Preizkusite Mac mikrofon v 3 korakih.',
      howLead: 'Takojšnje preverjanje v Safariju, Chromu in Firefoxu v sistemu macOS.',
      steps: [
        { title: 'Dovolite Safariju ali Chromu', desc: 'Kliknite Začni Mac test in potrdite dovoljenje za mikrofon.' },
        { title: 'Izberite vhod macOS', desc: 'Izberite mikrofon MacBooka ali zunanjo napravo USB-C in izgovorite nekaj besed.' },
        { title: 'Poslušajte lokalni posnetek', desc: 'Preverite valovno obliko in predvajajte izsek za oceno glasnosti in odmeva.' }
      ],
      faqHeading: 'Vprašanja o mikrofonu na Macu in v Safariju',
      faqLead: 'Rešitve za blokado v Safariju, glasnost vhoda macOS in zunanje USB-C mikrofone.',
      faqs: [
        { q: 'Zakaj Safari na Macu blokira moj mikrofon?', a: 'Odprite Safari > Nastavitve > Spletna mesta > Mikrofon in nastavite Dovoli za testyourmicrophone.com. Preverite tudi zasebnost macOS.' },
        { q: 'Kako povečam glasnost mikrofona na MacBooku?', a: 'Odprite Sistemske nastavitve > Zvok > Vhod, izberite mikrofon in premaknite drsnik glasnosti vhoda v desno.' },
        { q: 'Ali test deluje z USB-C mikrofonom na Macu?', a: 'Da. Priključite ga, kliknite Prikaži mikrofone in preverite frekvenco vzorčenja ter raven dBFS.' },
        { q: 'Ali lahko tukaj preizkusim macOS Voice Isolation?', a: 'Da. Med testom kliknite oranžno ikono mikrofona v menijski vrstici in primerjajte dva posnetka.' }
      ]
    },
    teams: {
      title: 'Test mikrofona za Teams in Zoom – Preverjanje pred klicem',
      description: 'Preizkusite mikrofon pred klicem v Microsoft Teams, Zoom ali Google Meet. Slišite svoj glas v živo ali na posnetku in se izognite težavam.',
      badge: 'Teams, Zoom in Meet • 100 % Lokalno',
      heading: '<h1>Test mikrofona za <span>Teams in Zoom</span></h1>',
      heroDescription: 'V 5 sekundah pred sestankom v Microsoft Teams, Zoom ali Google Meet preverite kakovost zvoka, glasnost in prave slušalke.',
      button: 'Preizkusi za Teams in Zoom',
      breadcrumbLabel: 'Teams in Zoom test',
      featuresHeading: 'Pripravljeni na klice v Teams, Zoom in Google Meet.',
      featuresLead: 'Pred vstopom v sestanek preverite slušalke, glasnost govora in hrup v ozadju.',
      features: [
        { title: 'Predvajanje pred sestankom', desc: 'Posnemite kratek pozdrav in slišite natanko to, kar bodo slišali sodelavci.' },
        { title: 'Spremljanje v živo (loopback)', desc: 'Nadenite slušalke in vklopite loopback za optimalno razdaljo od mikrofona.' },
        { title: 'Potrditev aktivnega mikrofona', desc: 'Po imenu naprave preverite, da so izbrane slušalke in ne oddaljena spletna kamera.' }
      ],
      howHeading: '5-sekundno preverjanje pred video klicem.',
      howLead: 'Preprečite izklopljen zvok in odmev še preden kliknete Pridruži se.',
      steps: [
        { title: 'Izberite slušalke za klic', desc: 'Kliknite Prikaži mikrofone in izberite isto napravo kot v Teams ali Zoom.' },
        { title: 'Govorite z običajnim glasom', desc: 'Začnite test in preverite vrhove med -18 in -6 dBFS brez popačenja.' },
        { title: 'Predvajajte testni posnetek', desc: 'Prepričajte se, da ni šuma ventilatorja, odmeva prostora ali zamolklega zvoka.' }
      ],
      faqHeading: 'Vprašanja o mikrofonu za Teams in Zoom',
      faqLead: 'Hitro odpravljanje težav z zvokom pred spletnimi sestanki.',
      faqs: [
        { q: 'Tukaj mikrofon deluje, v Teams pa me ne slišijo — zakaj?', a: 'V Teams odprite Nastavitve > Naprave in izberite natanko isti mikrofon, ki se odziva na tej strani.' },
        { q: 'Zakaj moj glas v Zoomu ali Meetu zveni oddaljeno?', a: 'Sistem morda uporablja vgrajeni mikrofon prenosnika namesto slušalk. Tukaj preverite aktivni vhod.' },
        { q: 'Ali lahko aktiven klic blokira test v brskalniku?', a: 'Da, če aplikacija uporablja izključni način v Windows. Zaključite klic in poskusite znova.' },
        { q: 'Ali za spremljanje v živo potrebujem slušalke?', a: 'Da, pred vklopom loopbacka vedno priključite slušalke, da preprečite piskanje.' }
      ]
    },
    airpods: {
      title: 'Test mikrofona AirPods in Bluetooth – Preverjanje brezžičnih slušalk',
      description: 'Preizkusite mikrofon AirPods, AirPods Pro in Bluetooth slušalk v brskalniku. Preverite jasnost govora, način Hands-Free, dBFS in posnetek.',
      badge: 'AirPods in Bluetooth • 100 % Lokalno',
      heading: '<h1>Test mikrofona <span>AirPods</span></h1>',
      heroDescription: 'Preverite AirPods, AirPods Pro in Bluetooth slušalke neposredno v brskalniku—ravni v živo, stabilnost povezave in lokalno predvajanje.',
      button: 'Začni AirPods test',
      breadcrumbLabel: 'AirPods test',
      featuresHeading: 'Za AirPods in Bluetooth slušalke.',
      featuresLead: 'Preverite preklop v način Hands-Free, jasnost glasu in stabilnost brezžičnega signala.',
      features: [
        { title: 'Levi in desni AirPod', desc: 'Preverite, ali levi, desni ali samodejni mikrofon AirPods snema čisto.' },
        { title: 'Preverjanje Bluetooth Hands-Free', desc: 'Prepričajte se, da računalnik uporablja Bluetooth mikrofon in ne vgrajenega.' },
        { title: 'Odkrivanje prekinitev in šuma', desc: 'Posnemite 5-sekundni izsek, da opazite prekinitve Bluetooth ali šum vetra.' }
      ],
      howHeading: 'Preizkus AirPods v 3 korakih.',
      howLead: 'Deluje za AirPods, AirPods Pro, Max ter slušalke Sony, Bose in Jabra.',
      steps: [
        { title: 'Povežite AirPods prek Bluetootha', desc: 'Vstavite slušalke, preverite povezavo in kliknite Prikaži mikrofone.' },
        { title: 'Izberite AirPods kot vhod', desc: 'Na seznamu izberite AirPods (v Windows pogosto Hands-Free AG Audio).' },
        { title: 'Posnemite in poslušajte glas', desc: 'Govorite 5 sekund in predvajajte posnetek za oceno glasnosti in jasnosti.' }
      ],
      faqHeading: 'Vprašanja o mikrofonu AirPods in Bluetooth',
      faqLead: 'Nasveti za stiskanje zvoka v Windows, način Hands-Free in zamolkle AirPods.',
      faqs: [
        { q: 'Zakaj AirPods v Windows zvenijo zamolklo ob vklopu mikrofona?', a: 'Bluetooth preklopi s stereo A2DP na ozkopasovni način Hands-Free (HFP). Izberite Hands-Free AG Audio in ostanite blizu PC-ja.' },
        { q: 'Kako ločeno preizkusim levi in desni mikrofon AirPods?', a: 'V nastavitvah Bluetooth za AirPods izberite Always Left ali Always Right in tukaj primerjajte dva posnetka.' },
        { q: 'Zakaj računalnik snema z vgrajenim mikrofonom namesto AirPods?', a: 'Kliknite Prikaži mikrofone, ročno izberite AirPods in jih nastavite kot privzeti vhod v sistemu.' },
        { q: 'Kako popraviti tih ali zamolkel mikrofon AirPods?', a: 'Nežno očistite spodnjo mrežico na steblu slušalke in preverite izboljšanje na lokalnem posnetku.' }
      ]
    }
  },
  lt: {
    windows: {
      title: 'Windows 10 ir 11 mikrofono testas – Nemokama PC patikra',
      description: 'Patikrinkite mikrofoną Windows 10, Windows 11 ar nešiojamajame kompiuteryje internetu. Realtek, USB ir ausinių patikra su dBFS matuokliu.',
      badge: 'Windows 10 ir 11 • 100 % Lokaliai',
      heading: '<h1><span>Windows</span> mikrofono testas</h1>',
      heroDescription: 'Patikrinkite Realtek, USB, internetinės kameros ar ausinių mikrofoną Windows 10 ir 11 tiesiai naršyklėje—tiesioginis dBFS ir atkūrimas.',
      button: 'Pradėti Windows testą',
      breadcrumbLabel: 'Windows mikrofono testas',
      featuresHeading: 'Sukurta Windows 10 ir 11 garso patikrai.',
      featuresLead: 'Greitai aptikite nutildytą įvestį, netinkamą lizdą arba per žemą mikrofono stiprinimą.',
      features: [
        { title: 'Windows privatumo patikra', desc: 'Patikrinkite, ar Nustatymai > Privatumas > Mikrofonas leidžia prieigą naršyklei.' },
        { title: 'Realtek ir USB pasirinkimas', desc: 'Lengvai perjunkite Realtek Audio, USB mikrofoną ir 3,5 mm ausines Chrome ar Edge naršyklėje.' },
        { title: 'Tiesioginis dBFS ir šnypštimas', desc: 'Nustatykite tylų balsą ar triukšmą dėl Windows Microphone Boost per vietinį įrašą.' }
      ],
      howHeading: 'Patikrinkite Windows mikrofoną per 3 žingsnius.',
      howLead: 'Veikia Edge, Chrome ir Firefox naršyklėse be jokio diegimo.',
      steps: [
        { title: 'Suteikite prieigą Windows sistemoje', desc: 'Spustelėkite Pradėti Windows testą ir pasirinkite Leisti. Jei blokuojama, patikrinkite Windows privatumą.' },
        { title: 'Pasirinkite PC mikrofoną', desc: 'Sąraše pasirinkite Realtek, USB mikrofoną arba ausines ir kalbėkite įprastai.' },
        { title: 'Patikrinkite dBFS ir perklausykite', desc: 'Siekite -24 iki -6 dBFS pikų ir perklausykite trumpą įrašą aiškumui įvertinti.' }
      ],
      faqHeading: 'Windows 10 ir 11 mikrofono klausimai',
      faqLead: 'Greiti sprendimai, kai Windows PC mikrofonas tylus, neveikia arba nematomas.',
      faqs: [
        { q: 'Kodėl mano Windows 11 mikrofonas nematomas Chrome ar Edge?', a: 'Atidarykite Nustatymai > Privatumas ir sauga > Mikrofonas ir įjunkite mikrofono prieigą bei prieigą darbalaukio programoms.' },
        { q: 'Kaip pagarsinti tylų Realtek mikrofoną Windows sistemoje?', a: 'Eikite į Nustatymai > Sistema > Garsas > Įvestis, pasirinkite mikrofoną ir padidinkite garsumą iki 80–100 %.' },
        { q: 'Ar galiu patikrinti USB arba ausinių mikrofoną Windows nešiojamajame kompiuteryje?', a: 'Taip. Prijunkite įrenginį, spustelėkite Rodyti mikrofonus, pasirinkite jį ir pradėkite testą.' },
        { q: 'Kodėl Windows įraše girdimas ūžesys arba traškėjimas?', a: 'Garso valdymo skydelyje > Įrašymas > Lygiai sumažinkite Microphone Boost iki +0 dB arba +10 dB ir bandykite dar kartą.' }
      ]
    },
    mac: {
      title: 'Mac ir Safari mikrofono testas – Internetinė macOS patikra',
      description: 'Patikrinkite MacBook, iMac ar Mac mini mikrofoną Safari ir Chrome naršyklėse. Integruoto mikrofono, USB-C ir macOS leidimų patikra.',
      badge: 'macOS ir Safari • 100 % Lokaliai',
      heading: '<h1><span>Mac</span> mikrofono testas</h1>',
      heroDescription: 'Patikrinkite integruotą MacBook mikrofoną, AirPods ar USB-C mikrofoną tiesiai Safari ir Chrome—100 % lokaliai su dBFS matuokliu.',
      button: 'Pradėti Mac testą',
      breadcrumbLabel: 'Mac mikrofono testas',
      featuresHeading: 'Optimizuota macOS, MacBook ir Safari.',
      featuresLead: 'Per kelias sekundes patikrinkite Core Audio, Safari leidimus ir balso izoliaciją.',
      features: [
        { title: 'macOS ir Safari leidimai', desc: 'Įsitikinkite, kad Sistemos nustatymai > Privatumas ir sauga > Mikrofonas leidžia naršyklę.' },
        { title: 'Integruota ir USB-C įvestis', desc: 'Palyginkite MacBook mikrofoną su išoriniu USB-C mikrofonu ar garso sąsaja.' },
        { title: 'macOS balso izoliacijos testas', desc: 'Įrašykite trumpą ištrauką, kad palygintumėte Standartinį ir Balso izoliacijos režimus.' }
      ],
      howHeading: 'Patikrinkite Mac mikrofoną per 3 žingsnius.',
      howLead: 'Momentinė patikra Safari, Chrome ir Firefox naršyklėse macOS sistemoje.',
      steps: [
        { title: 'Leiskite Safari arba Chrome', desc: 'Spustelėkite Pradėti Mac testą ir patvirtinkite prieigą prie mikrofono.' },
        { title: 'Pasirinkite macOS įvestį', desc: 'Pasirinkite MacBook mikrofoną ar išorinį USB-C įrenginį ir pasakykite kelis žodžius.' },
        { title: 'Perklausykite vietinį įrašą', desc: 'Įvertinkite garso bangą ir perklausykite klipą garsumui bei aidui patikrinti.' }
      ],
      faqHeading: 'Mac ir Safari mikrofono klausimai',
      faqLead: 'Sprendimai dėl Safari blokavimo, macOS įvesties garsumo ir išorinių USB-C mikrofonų.',
      faqs: [
        { q: 'Kodėl Safari blokuoja mano mikrofoną Mac kompiuteryje?', a: 'Atidarykite Safari > Nustatymai > Svetainės > Mikrofonas ir nustatykite Leisti svetainei testyourmicrophone.com.' },
        { q: 'Kaip padidinti MacBook mikrofono įvesties garsumą?', a: 'Atidarykite Sistemos nustatymai > Garsas > Įvestis, pasirinkite mikrofoną ir pastumkite garsumo slankiklį į dešinę.' },
        { q: 'Ar šis testas veikia su USB-C mikrofonu Mac kompiuteryje?', a: 'Taip. Prijunkite jį, spustelėkite Rodyti mikrofonus ir patikrinkite atrankos dažnį bei dBFS lygį.' },
        { q: 'Ar čia galiu išbandyti macOS balso izoliaciją?', a: 'Taip. Testo metu spustelėkite oranžinę mikrofono piktogramą meniu juostoje ir palyginkite du įrašus.' }
      ]
    },
    teams: {
      title: 'Teams ir Zoom mikrofono testas – Patikra prieš skambutį',
      description: 'Patikrinkite mikrofoną prieš Microsoft Teams, Zoom ar Google Meet susitikimą. Išgirskite savo balsą gyvai ir išvenkite garso trikdžių.',
      badge: 'Teams, Zoom ir Meet • 100 % Lokaliai',
      heading: '<h1>Mikrofono testas <span>Teams ir Zoom</span></h1>',
      heroDescription: 'Patikrinkite garsą per 5 sekundes prieš Microsoft Teams, Zoom ar Google Meet susitikimą. Užtikrinkite aiškų balsą ir tinkamas ausines.',
      button: 'Testuoti Teams ir Zoom',
      breadcrumbLabel: 'Teams ir Zoom testas',
      featuresHeading: 'Pasiruoškite Teams, Zoom ir Google Meet skambučiams.',
      featuresLead: 'Prieš jungiantis į susitikimą patikrinkite ausines, balso garsumą ir foninį triukšmą.',
      features: [
        { title: 'Perklausymas prieš susitikimą', desc: 'Įrašykite trumpą pasisveikinimą ir išgirskite tiksliai tai, ką girdės kolegos.' },
        { title: 'Tiesioginis stebėjimas (loopback)', desc: 'Užsidėkite ausines ir įjunkite loopback, kad parinktumėte geriausią atstumą iki mikrofono.' },
        { title: 'Aktyvaus įrenginio patvirtinimas', desc: 'Pagal pavadinimą įsitikinkite, kad naudojamos ausinės, o ne tolima internetinė kamera.' }
      ],
      howHeading: '5 sekundžių patikra prieš vaizdo skambutį.',
      howLead: 'Išvenkite nutildyto garso ir aido dar prieš spustelėdami Prisijungti.',
      steps: [
        { title: 'Pasirinkite skambučių ausines', desc: 'Spustelėkite Rodyti mikrofonus ir pasirinkite tą patį įrenginį kaip Teams ar Zoom.' },
        { title: 'Kalbėkite įprastu balsu', desc: 'Pradėkite testą ir patikrinkite, ar pikai yra tarp -18 ir -6 dBFS be iškraipymų.' },
        { title: 'Perklausykite bandomąjį įrašą', desc: 'Įsitikinkite, kad nėra ventiliatoriaus ūžesio, kambario aido ar duslaus garso.' }
      ],
      faqHeading: 'Teams ir Zoom mikrofono klausimai',
      faqLead: 'Greitas garso problemų sprendimas prieš internetinius susitikimus.',
      faqs: [
        { q: 'Čia mikrofonas veikia, bet Teams manęs negirdi — kodėl?', a: 'Atidarykite Nustatymai > Įrenginiai programoje Teams ir pasirinkite tiksliai tą patį mikrofoną kaip čia.' },
        { q: 'Kodėl mano balsas Zoom ar Meet skamba lyg iš toli?', a: 'Sistema gali naudoti integruotą nešiojamojo kompiuterio mikrofoną vietoj ausinių. Čia patikrinkite aktyvią įvestį.' },
        { q: 'Ar aktyvus skambutis gali blokuoti naršyklės testą?', a: 'Taip, jei kita programa užėmė išskirtinį Windows režimą. Baikite skambutį ir bandykite dar kartą.' },
        { q: 'Ar tiesioginiam stebėjimui reikalingos ausinės?', a: 'Taip, prieš įjungdami loopback visada prijunkite ausines, kad išvengtumėte švilpimo.' }
      ]
    },
    airpods: {
      title: 'AirPods ir Bluetooth mikrofono testas – Belaidžių ausinių patikra',
      description: 'Patikrinkite AirPods, AirPods Pro ir Bluetooth ausinių mikrofoną naršyklėje. Įvertinkite balso aiškumą, Hands-Free režimą ir dBFS.',
      badge: 'AirPods ir Bluetooth • 100 % Lokaliai',
      heading: '<h1><span>AirPods</span> mikrofono testas</h1>',
      heroDescription: 'Patikrinkite AirPods, AirPods Pro ir Bluetooth ausinių garso kokybę tiesiai naršyklėje—tiesioginiai lygiai ir vietinis atkūrimas.',
      button: 'Pradėti AirPods testą',
      breadcrumbLabel: 'AirPods testas',
      featuresHeading: 'Sukurta AirPods ir Bluetooth ausinėms.',
      featuresLead: 'Patikrinkite perjungimą į Hands-Free režimą, balso aiškumą ir belaidžio ryšio stabilumą.',
      features: [
        { title: 'Kairysis ir dešinysis AirPod', desc: 'Patikrinkite, ar kairysis, dešinysis ar automatinis AirPods mikrofonas įrašo aiškiai.' },
        { title: 'Bluetooth Hands-Free patikra', desc: 'Įsitikinkite, kad kompiuteris naudoja Bluetooth mikrofoną, o ne integruotą.' },
        { title: 'Trūkinėjimo ir triukšmo paieška', desc: 'Įrašykite 5 sekundžių klipą, kad pastebėtumėte Bluetooth pertrūkius ar vėjo triukšmą.' }
      ],
      howHeading: 'Patikrinkite AirPods per 3 žingsnius.',
      howLead: 'Tinka AirPods, AirPods Pro, Max bei Sony, Bose ir Jabra ausinėms.',
      steps: [
        { title: 'Prijunkite AirPods per Bluetooth', desc: 'Įsidėkite ausines, įsitikinkite, kad prijungtos, ir spustelėkite Rodyti mikrofonus.' },
        { title: 'Pasirinkite AirPods kaip įvestį', desc: 'Sąraše pasirinkite AirPods (Windows sistemoje dažnai Hands-Free AG Audio).' },
        { title: 'Įrašykite ir perklausykite balsą', desc: 'Kalbėkite 5 sekundes ir perklausykite klipą garsumui bei aiškumui įvertinti.' }
      ],
      faqHeading: 'AirPods ir Bluetooth mikrofono klausimai',
      faqLead: 'Patarimai dėl Windows garso suspaudimo, Hands-Free režimo ir duslaus AirPods garso.',
      faqs: [
        { q: 'Kodėl Windows sistemoje AirPods skamba dusliai įjungus mikrofoną?', a: 'Bluetooth persijungia iš stereo A2DP į Hands-Free (HFP) režimą. Pasirinkite Hands-Free AG Audio ir būkite arčiau PC.' },
        { q: 'Kaip atskirai patikrinti kairįjį ir dešinįjį AirPods mikrofonus?', a: 'AirPods Bluetooth nustatymuose pasirinkite Always Left arba Always Right ir čia palyginkite du įrašus.' },
        { q: 'Kodėl kompiuteris įrašo per integruotą mikrofoną vietoj AirPods?', a: 'Spustelėkite Rodyti mikrofonus, rankiniu būdu pasirinkite AirPods ir nustatykite juos kaip numatytąją įvestį.' },
        { q: 'Kaip pataisyti tylų ar duslų AirPods mikrofoną?', a: 'Švelniai nuvalykite apatinį mikrofono tinklelį ant kojelės ir patikrinkite rezultatą vietiniame įraše.' }
      ]
    }
  },
  ca: {
    windows: {
      title: 'Test de micròfon Windows 10 i 11 – Prova gratuïta de PC',
      description: 'Comprova el micròfon a Windows 10, Windows 11 o portàtil en línia. Prova Realtek, USB i auriculars amb mesurador dBFS en directe.',
      badge: 'Windows 10 i 11 • 100% Local',
      heading: '<h1>Prova de micròfon a <span>Windows</span></h1>',
      heroDescription: 'Comprova el micròfon Realtek, USB, càmera web o auriculars a Windows 10 i 11 directament al navegador—amb dBFS en directe i gravació local.',
      button: 'Iniciar prova a Windows',
      breadcrumbLabel: 'Test de micròfon Windows',
      featuresHeading: 'Dissenyat per comprovar el so a Windows 10 i 11.',
      featuresLead: 'Detecta a l\'instant entrades silenciades, connectors incorrectes o guany massa baix.',
      features: [
        { title: 'Revisió de privadesa de Windows', desc: 'Confirma que Configuració > Privadesa > Micròfon permet l\'accés al navegador.' },
        { title: 'Selector Realtek i USB', desc: 'Canvia entre Realtek Audio, micròfon USB i auriculars de 3,5 mm a Chrome o Edge.' },
        { title: 'dBFS en directe i detecció de soroll', desc: 'Detecta veu fluixa o soroll estàtic de l\'amplificació de Windows amb la reproducció local.' }
      ],
      howHeading: 'Comprova el micròfon de Windows en 3 passos.',
      howLead: 'Funciona a Edge, Chrome i Firefox sense instal·lar cap programa.',
      steps: [
        { title: 'Permet l\'accés a Windows', desc: 'Fes clic a Iniciar prova a Windows i prem Permet. Si queda bloquejat, revisa la privadesa de Windows.' },
        { title: 'Tria el micròfon del PC', desc: 'Selecciona Realtek, USB o auriculars de la llista i parla amb normalitat.' },
        { title: 'Revisa els dBFS i la gravació', desc: 'Busca pics entre -24 i -6 dBFS i escolta un clip breu per comprovar la nitidesa.' }
      ],
      faqHeading: 'Preguntes del micròfon a Windows 10 i 11',
      faqLead: 'Solucions ràpides si el micròfon del PC sona fluix, mut o no apareix.',
      faqs: [
        { q: 'Per què el meu micròfon de Windows 11 no apareix a Chrome o Edge?', a: 'Obre Configuració > Privadesa i seguretat > Micròfon i activa tant l\'accés al micròfon com l\'accés d\'aplicacions d\'escriptori.' },
        { q: 'Com puc apujar el volum d\'un micròfon Realtek fluix a Windows?', a: 'Ves a Configuració > Sistema > So > Entrada, tria el micròfon i puja el volum fins al 80–100%.' },
        { q: 'Puc provar un micròfon USB o auriculars en un portàtil Windows?', a: 'Sí. Connecta el dispositiu, fes clic a Mostrar micròfons, selecciona\'l i inicia la prova.' },
        { q: 'Per què la meva gravació a Windows té brunzit o estàtica?', a: 'Al Tauler de control de so > Gravació > Nivells, baixa l\'amplificació del micròfon a +0 dB o +10 dB.' }
      ]
    },
    mac: {
      title: 'Test de micròfon Mac i Safari – Prova macOS en línia',
      description: 'Comprova el micròfon del MacBook, iMac o Mac mini a Safari i Chrome. Verifica el micròfon integrat, USB-C i permisos de macOS en local.',
      badge: 'macOS i Safari • 100% Local',
      heading: '<h1>Prova de micròfon al <span>Mac</span></h1>',
      heroDescription: 'Comprova el micròfon integrat del MacBook, AirPods o micròfon USB-C a Safari i Chrome—100% local amb dBFS i reproducció.',
      button: 'Iniciar prova al Mac',
      breadcrumbLabel: 'Test de micròfon Mac',
      featuresHeading: 'Optimitzat per a macOS, MacBook i Safari.',
      featuresLead: 'Verifica Core Audio, els permisos de Safari i l\'Aïllament de veu en pocs segons.',
      features: [
        { title: 'Permisos de macOS i Safari', desc: 'Assegura\'t que Configuració del Sistema > Privadesa i seguretat > Micròfon autoritza el navegador.' },
        { title: 'Entrada integrada i USB-C', desc: 'Compara el micròfon del MacBook amb un micròfon USB-C extern o interfície d\'àudio.' },
        { title: 'Prova d\'Aïllament de veu macOS', desc: 'Grava un clip breu per comparar el mode Estàndard amb l\'Aïllament de veu.' }
      ],
      howHeading: 'Comprova el micròfon del Mac en 3 passos.',
      howLead: 'Verificació immediata a Safari, Chrome i Firefox a macOS.',
      steps: [
        { title: 'Autoritza Safari o Chrome', desc: 'Fes clic a Iniciar prova al Mac i accepta la sol·licitud del micròfon.' },
        { title: 'Selecciona l\'entrada macOS', desc: 'Tria el micròfon del MacBook o un dispositiu USB-C extern i digues unes paraules.' },
        { title: 'Escolta la gravació local', desc: 'Observa la forma d\'ona i reprodueix el clip per valorar el volum i l\'eco.' }
      ],
      faqHeading: 'Preguntes del micròfon al Mac i Safari',
      faqLead: 'Resolució de bloquejos a Safari, volum d\'entrada de macOS i micròfons USB-C.',
      faqs: [
        { q: 'Per què Safari bloqueja el meu micròfon al Mac?', a: 'Obre Safari > Configuració > Llocs web > Micròfon i selecciona Permet per a testyourmicrophone.com.' },
        { q: 'Com augmentar el volum d\'entrada del micròfon del MacBook?', a: 'Obre Configuració del Sistema > So > Entrada, tria el micròfon i desplaça el control de volum cap a la dreta.' },
        { q: 'Funciona la prova amb un micròfon USB-C al Mac?', a: 'Sí. Connecta\'l, prem Mostrar micròfons i comprova la freqüència de mostreig i els dBFS.' },
        { q: 'Puc provar aquí l\'Aïllament de veu de macOS?', a: 'Sí. Fes clic a la icona taronja del micròfon a la barra de menús durant la prova i compara dues gravacions.' }
      ]
    },
    teams: {
      title: 'Test de micròfon per a Teams i Zoom – Prova abans de trucar',
      description: 'Comprova el micròfon abans d\'una reunió a Microsoft Teams, Zoom o Google Meet. Escolta la teva veu en directe per evitar problemes.',
      badge: 'Teams, Zoom i Meet • 100% Local',
      heading: '<h1>Prova de micròfon per a <span>Teams i Zoom</span></h1>',
      heroDescription: 'Verifica l\'àudio en 5 segons abans d\'entrar a Microsoft Teams, Zoom o Google Meet. Assegura nitidesa i els auriculars correctes.',
      button: 'Provar per a Teams i Zoom',
      breadcrumbLabel: 'Test Teams i Zoom',
      featuresHeading: 'Preparat per a reunions a Teams, Zoom i Meet.',
      featuresLead: 'Comprova els auriculars, el volum de veu i el soroll de fons abans d\'entrar a la sala.',
      features: [
        { title: 'Reproducció abans de la reunió', desc: 'Grava una salutació breu i escolta exactament com et sentiran els companys.' },
        { title: 'Monitoratge en directe (loopback)', desc: 'Posa\'t auriculars i activa el loopback per trobar la distància òptima al micròfon.' },
        { title: 'Confirmació del dispositiu actiu', desc: 'Comprova pel nom que s\'estan usant els auriculars i no la càmera web.' }
      ],
      howHeading: 'Comprovació en 5 segons abans de la videotrucada.',
      howLead: 'Evita micròfons muts i ressò abans de prémer Unir-se.',
      steps: [
        { title: 'Tria els auriculars de reunió', desc: 'Prem Mostrar micròfons i selecciona el mateix dispositiu que a Teams o Zoom.' },
        { title: 'Parla amb to normal', desc: 'Inicia la prova i comprova pics entre -18 i -6 dBFS sense distorsió.' },
        { title: 'Escolta el clip de prova', desc: 'Assegura\'t que no hi ha brunzit de ventilador, eco ni so apagat.' }
      ],
      faqHeading: 'Preguntes del micròfon per a Teams i Zoom',
      faqLead: 'Solucions ràpides de so abans de reunions i classes en línia.',
      faqs: [
        { q: 'El micròfon funciona aquí però a Teams no em senten — per què?', a: 'Obre Configuració > Dispositius a Teams i selecciona exactament el mateix micròfon que respon aquí.' },
        { q: 'Per què la meva veu se sent llunyana a Zoom o Meet?', a: 'Pot ser que s\'estigui usant el micròfon integrat del portàtil en lloc dels auriculars. Revisa aquí l\'entrada activa.' },
        { q: 'Una trucada activa pot bloquejar la prova al navegador?', a: 'Sí, si una altra app usa el mode exclusiu a Windows. Finalitza la trucada i torna-ho a provar.' },
        { q: 'Calen auriculars per al monitoratge en directe?', a: 'Sí, connecta sempre auriculars abans d\'activar el loopback per evitar acoblaments.' }
      ]
    },
    airpods: {
      title: 'Test de micròfon AirPods i Bluetooth – Prova sense fils',
      description: 'Comprova el micròfon dels AirPods, AirPods Pro i auriculars Bluetooth al navegador. Revisa nitidesa, mode Hands-Free, dBFS i gravació.',
      badge: 'AirPods i Bluetooth • 100% Local',
      heading: '<h1>Prova de micròfon <span>AirPods</span></h1>',
      heroDescription: 'Comprova la qualitat de veu dels AirPods, AirPods Pro i auriculars Bluetooth al navegador—nivells en directe i reproducció local.',
      button: 'Iniciar prova AirPods',
      breadcrumbLabel: 'Test AirPods',
      featuresHeading: 'Pensat per a AirPods i auriculars Bluetooth.',
      featuresLead: 'Verifica el canvi a Hands-Free, la claredat de la veu i l\'estabilitat Bluetooth.',
      features: [
        { title: 'AirPod esquerre i dret', desc: 'Comprova si el micròfon esquerre, dret o automàtic dels AirPods grava amb nitidesa.' },
        { title: 'Revisió Bluetooth Hands-Free', desc: 'Confirma que l\'ordinador usa el micròfon Bluetooth i no el del portàtil.' },
        { title: 'Detecció de talls i estàtica', desc: 'Grava 5 segons per detectar micro-talls Bluetooth o soroll de vent.' }
      ],
      howHeading: 'Comprova els AirPods en 3 passos.',
      howLead: 'Vàlid per a AirPods, AirPods Pro, Max, Sony, Bose i Jabra.',
      steps: [
        { title: 'Connecta els AirPods per Bluetooth', desc: 'Posa\'t els AirPods, verifica la connexió i prem Mostrar micròfons.' },
        { title: 'Tria AirPods com a entrada', desc: 'Selecciona AirPods (a Windows sovint Hands-Free AG Audio) a la llista.' },
        { title: 'Grava i escolta la teva veu', desc: 'Parla 5 segons i reprodueix el clip per avaluar el volum i la claredat.' }
      ],
      faqHeading: 'Preguntes del micròfon AirPods i Bluetooth',
      faqLead: 'Consells sobre la compressió a Windows, mode Hands-Free i so apagat.',
      faqs: [
        { q: 'Per què els AirPods sonen apagats a Windows quan activo el micròfon?', a: 'El Bluetooth canvia d\'estèreo A2DP a perfil Hands-Free (HFP). Selecciona Hands-Free AG Audio i acosta\'t al PC.' },
        { q: 'Com provar per separat el micròfon esquerre i dret dels AirPods?', a: 'Als ajustos Bluetooth dels AirPods selecciona Sempre esquerre o Sempre dret i compara dues gravacions aquí.' },
        { q: 'Per què l\'ordinador grava amb el micròfon intern en lloc dels AirPods?', a: 'Prem Mostrar micròfons, selecciona manualment els AirPods i defineix-los com a entrada predeterminada.' },
        { q: 'Com millorar un micròfon d\'AirPods que sona fluix?', a: 'Neteja suaument la reixeta inferior de la tija dels AirPods i comprova la millora amb la gravació local.' }
      ]
    }
  },
  fa: {
    windows: {
      title: 'تست میکروفون ویندوز ۱۰ و ۱۱ – بررسی رایگان میکروفون کامپیوتر',
      description: 'میکروفون خود را در ویندوز ۱۰، ۱۱ یا لپ‌تاپ به‌صورت آنلاین تست کنید. بررسی Realtek، USB و هدست با نمایشگر زنده dBFS و پخش محلی.',
      badge: 'ویندوز ۱۰ و ۱۱ • ۱۰۰٪ محلی',
      heading: '<h1>تست میکروفون در <span>ویندوز</span></h1>',
      heroDescription: 'میکروفون Realtek، USB، وب‌کم یا هدست خود را در ویندوز ۱۰ و ۱۱ مستقیماً در مرورگر بررسی کنید—با نمایشگر dBFS زنده و ضبط فوری.',
      button: 'شروع تست ویندوز',
      breadcrumbLabel: 'تست میکروفون ویندوز',
      featuresHeading: 'طراحی‌شده برای بررسی صدای ویندوز ۱۰ و ۱۱.',
      featuresLead: 'ورودی قطع‌شده، جک اشتباه یا گین پایین میکروفون را در چند ثانیه شناسایی کنید.',
      features: [
        { title: 'بررسی حریم خصوصی ویندوز', desc: 'مطمئن شوید Settings > Privacy > Microphone دسترسی مرورگر را فعال کرده است.' },
        { title: 'انتخابگر Realtek و USB', desc: 'در Chrome یا Edge به‌راحتی بین Realtek Audio، میکروفون USB و هدست ۳.۵ میلی‌متری جابه‌جا شوید.' },
        { title: 'نمایشگر dBFS و تشخیص نویز', desc: 'صدای ضعیف یا خش‌خش ناشی از Microphone Boost ویندوز را در پخش محلی تشخیص دهید.' }
      ],
      howHeading: 'میکروفون ویندوز را در ۳ مرحله تست کنید.',
      howLead: 'در Edge، Chrome و Firefox بدون نصب هیچ نرم‌افزاری کار می‌کند.',
      steps: [
        { title: 'در ویندوز دسترسی بدهید', desc: 'روی شروع تست ویندوز کلیک کرده و Allow را بزنید. در صورت خطا تنظیمات حریم خصوصی ویندوز را بررسی کنید.' },
        { title: 'میکروفون کامپیوتر را انتخاب کنید', desc: 'از لیست، Realtek، میکروفون USB یا هدست را انتخاب کرده و عادی صحبت کنید.' },
        { title: 'سطح dBFS و ضبط را چک کنید', desc: 'اوج صدا بهتر است بین -24 تا -6 dBFS باشد. کلیپ کوتاه را پخش کرده و شفافیت را بررسی کنید.' }
      ],
      faqHeading: 'سوالات میکروفون در ویندوز ۱۰ و ۱۱',
      faqLead: 'راه‌حل‌های سریع وقتی میکروفون کامپیوتر کم‌صدا، بی‌صدا یا ناپدید است.',
      faqs: [
        { q: 'چرا میکروفون من در ویندوز ۱۱ داخل Chrome یا Edge دیده نمی‌شود؟', a: 'به Settings > Privacy & security > Microphone بروید و هم دسترسی میکروفون و هم دسترسی برنامه‌های دسکتاپ را روشن کنید.' },
        { q: 'چگونه صدای میکروفون ضعیف Realtek را در ویندوز بیشتر کنیم؟', a: 'در Settings > System > Sound > Input میکروفون را انتخاب کرده و ولوم ورودی را به ۸۰ تا ۱۰۰ درصد برسانید.' },
        { q: 'آیا می‌توانم میکروفون USB یا هدست را در لپ‌تاپ ویندوز تست کنم؟', a: 'بله. دستگاه را وصل کنید، روی نمایش میکروفون‌ها کلیک کنید، آن را انتخاب کرده و تست را بزنید.' },
        { q: 'چرا صدای ضبط‌شده در ویندوز نویز یا سوت دارد؟', a: 'در Sound Control Panel > Recording > Levels مقدار Microphone Boost را به +0 dB یا +10 dB کاهش دهید.' }
      ]
    },
    mac: {
      title: 'تست میکروفون مک و سافاری – بررسی آنلاین میکروفون macOS',
      description: 'میکروفون مک‌بوک، آی‌مک یا مک‌مینی را در Safari و Chrome تست کنید. بررسی میکروفون داخلی، USB-C و مجوزهای macOS به‌صورت محلی.',
      badge: 'macOS و Safari • ۱۰۰٪ محلی',
      heading: '<h1>تست میکروفون در <span>مک (Mac)</span></h1>',
      heroDescription: 'میکروفون داخلی MacBook، AirPods یا میکروفون USB-C را در Safari و Chrome بررسی کنید—۱۰۰٪ محلی با dBFS و پخش صدا.',
      button: 'شروع تست مک',
      breadcrumbLabel: 'تست میکروفون مک',
      featuresHeading: 'بهینه‌شده برای macOS، مک‌بوک و سافاری.',
      featuresLead: 'Core Audio، مجوزهای وب‌سایت سافاری و حالت Voice Isolation را در چند ثانیه بررسی کنید.',
      features: [
        { title: 'مجوزهای macOS و Safari', desc: 'اطمینان حاصل کنید مرورگر شما در System Settings > Privacy & Security > Microphone مجاز است.' },
        { title: 'ورودی داخلی و USB-C', desc: 'کیفیت میکروفون داخلی MacBook را با میکروفون اکسترنال USB-C یا کارت صدا مقایسه کنید.' },
        { title: 'تست ایزوله کردن صدا (Voice Isolation)', desc: 'کلیپ کوتاهی ضبط کنید تا حالت Standard و Voice Isolation مک را مقایسه نمایید.' }
      ],
      howHeading: 'میکروفون مک را در ۳ مرحله تست کنید.',
      howLead: 'بررسی فوری در Safari، Chrome و Firefox روی سیستم‌عامل macOS.',
      steps: [
        { title: 'به Safari یا Chrome مجوز بدهید', desc: 'روی شروع تست مک کلیک کرده و دسترسی میکروفون را تأیید کنید.' },
        { title: 'ورودی macOS را انتخاب کنید', desc: 'میکروفون MacBook یا دستگاه USB-C خارجی را انتخاب کرده و صحبت کنید.' },
        { title: 'ضبط محلی را گوش دهید', desc: 'شکل موج را بررسی کنید و فایل ضبط‌شده را برای سنجش وضوح و اکو پخش نمایید.' }
      ],
      faqHeading: 'سوالات میکروفون در مک و سافاری',
      faqLead: 'رفع مسدودیت سافاری، افزایش ولوم ورودی macOS و عیب‌یابی میکروفون USB-C.',
      faqs: [
        { q: 'چرا سافاری دسترسی میکروفون را در مک مسدود می‌کند؟', a: 'به Safari > Settings > Websites > Microphone بروید و برای testyourmicrophone.com گزینه Allow را انتخاب کنید.' },
        { q: 'چگونه صدای میکروفون مک‌بوک را بیشتر کنیم؟', a: 'در System Settings > Sound > Input میکروفون را انتخاب کرده و نوار Input volume را به سمت راست بکشید.' },
        { q: 'آیا این تست با میکروفون USB-C در مک کار می‌کند؟', a: 'بله. آن را وصل کنید، روی نمایش میکروفون‌ها بزنید و نرخ نمونه‌برداری و سطح dBFS را ببینید.' },
        { q: 'آیا می‌توانم حالت Voice Isolation مک را اینجا تست کنم؟', a: 'بله. هنگام تست روی آیکون نارنجی میکروفون در نوار منوی macOS کلیک کرده و دو ضبط را مقایسه کنید.' }
      ]
    },
    teams: {
      title: 'تست میکروفون برای Teams و Zoom – بررسی صدا پیش از جلسه',
      description: 'میکروفون خود را پیش از جلسه Microsoft Teams، Zoom یا Google Meet تست کنید. صدای خود را زنده بشنوید و از قطعی صدا جلوگیری کنید.',
      badge: 'Teams، Zoom و Meet • ۱۰۰٪ محلی',
      heading: '<h1>تست میکروفون برای <span>Teams و Zoom</span></h1>',
      heroDescription: 'پیش از تماس Microsoft Teams، Zoom یا Google Meet در ۵ ثانیه کیفیت صدا، بلندی گفتار و انتخاب صحیح هدست را بررسی کنید.',
      button: 'تست برای Teams و Zoom',
      breadcrumbLabel: 'تست Teams و Zoom',
      featuresHeading: 'آماده برای جلسات Teams، Zoom و Google Meet.',
      featuresLead: 'پیش از ورود به جلسه هدست، بلندی صدا و نویز محیط را بررسی کنید.',
      features: [
        { title: 'شنیدن صدا پیش از جلسه', desc: 'یک سلام کوتاه ضبط کنید تا دقیقاً همان صدایی را بشنوید که همکارانتان می‌شنوند.' },
        { title: 'مانیتورینگ زنده (Loopback)', desc: 'هدفون بزنید و Loopback را فعال کنید تا بهترین فاصله از میکروفون را پیدا کنید.' },
        { title: 'تأیید دستگاه فعال', desc: 'از روی نام دستگاه مطمئن شوید هدست شما انتخاب شده نه میکروفون دور وب‌کم.' }
      ],
      howHeading: 'بررسی ۵ ثانیه‌ای پیش از تماس ویدیویی.',
      howLead: 'پیش از زدن دکمه Join از بی‌صدایی و اکو جلوگیری کنید.',
      steps: [
        { title: 'هدست جلسه را انتخاب کنید', desc: 'روی نمایش میکروفون‌ها کلیک کرده و همان دستگاهی را انتخاب کنید که در Teams یا Zoom است.' },
        { title: 'با صدای معمولی صحبت کنید', desc: 'تست را آغاز کنید و ببینید اوج صدا بدون دیستورشن بین -18 تا -6 dBFS است.' },
        { title: 'کلیپ آزمایشی را پخش کنید', desc: 'مطمئن شوید صدای فن، پژواک اتاق یا صدای خفه در ضبط وجود ندارد.' }
      ],
      faqHeading: 'سوالات میکروفون برای Teams و Zoom',
      faqLead: 'رفع سریع مشکلات صدا پیش از جلسات آنلاین و کلاس‌های مجازی.',
      faqs: [
        { q: 'میکروفون اینجا کار می‌کند ولی در Teams صدایم نمی‌رود — چرا؟', a: 'در Teams به Settings > Devices بروید و دقیقاً همان میکروفونی را انتخاب کنید که اینجا سیگنال می‌دهد.' },
        { q: 'چرا صدای من در Zoom یا Meet از دور شنیده می‌شود؟', a: 'احتمالاً سیستم به‌جای هدست از میکروفون داخلی لپ‌تاپ استفاده می‌کند. اینجا دستگاه فعال را بررسی کنید.' },
        { q: 'آیا تماس فعال می‌تواند تست مرورگر را مسدود کند؟', a: 'بله، اگر برنامه دیگری حالت انحصاری ویندوز را گرفته باشد. تماس را قطع کرده و دوباره امتحان کنید.' },
        { q: 'آیا برای شنیدن زنده صدا به هدفون نیاز است؟', a: 'بله، برای جلوگیری از سوت بلندگو همیشه پیش از روشن کردن Loopback هدفون وصل کنید.' }
      ]
    },
    airpods: {
      title: 'تست میکروفون AirPods و بلوتوث – بررسی هدست بی‌سیم',
      description: 'میکروفون AirPods، AirPods Pro و هندزفری بلوتوث را در مرورگر تست کنید. بررسی وضوح صدا، حالت Hands-Free، dBFS و پخش محلی.',
      badge: 'AirPods و بلوتوث • ۱۰۰٪ محلی',
      heading: '<h1>تست میکروفون <span>AirPods</span></h1>',
      heroDescription: 'کیفیت میکروفون AirPods، AirPods Pro و هدست بلوتوث را مستقیماً در مرورگر بررسی کنید—نمایشگر زنده، پایداری اتصال و ضبط صدا.',
      button: 'شروع تست AirPods',
      breadcrumbLabel: 'تست AirPods',
      featuresHeading: 'ویژه AirPods و هدست‌های بلوتوث.',
      featuresLead: 'تغییر حالت Hands-Free، شفافیت صدا و پایداری سیگنال بی‌سیم را بررسی کنید.',
      features: [
        { title: 'تست گوشی چپ و راست AirPod', desc: 'بررسی کنید آیا میکروفون سمت چپ، راست یا خودکار AirPods شفاف ضبط می‌کند.' },
        { title: 'بررسی حالت Bluetooth Hands-Free', desc: 'مطمئن شوید کامپیوتر واقعاً از میکروفون بلوتوث استفاده می‌کند نه میکروفون لپ‌تاپ.' },
        { title: 'تشخیص قطعی و خش‌خش', desc: 'یک کلیپ ۵ ثانیه‌ای ضبط کنید تا قطعی بلوتوث یا نویز باد را بشنوید.' }
      ],
      howHeading: 'تست AirPods در ۳ مرحله.',
      howLead: 'مناسب برای AirPods، AirPods Pro، Max و همچنین Sony، Bose و Jabra.',
      steps: [
        { title: 'AirPods را با بلوتوث وصل کنید', desc: 'ایرپادها را در گوش بگذارید، اتصال را چک کرده و روی نمایش میکروفون‌ها بزنید.' },
        { title: 'AirPods را به‌عنوان ورودی انتخاب کنید', desc: 'از لیست، AirPods (در ویندوز معمولاً Hands-Free AG Audio) را برگزینید.' },
        { title: 'ضبط کنید و صدای خود را بشنوید', desc: '۵ ثانیه صحبت کرده و فایل را پخش کنید تا بلندی و وضوح مکالمه را بسنجید.' }
      ],
      faqHeading: 'سوالات میکروفون AirPods و بلوتوث',
      faqLead: 'راهنمای فشرده‌سازی صدا در ویندوز، حالت Hands-Free و صدای خفه AirPods.',
      faqs: [
        { q: 'چرا وقتی میکروفون فعال می‌شود صدای AirPods در ویندوز خفه می‌شود؟', a: 'بلوتوث از حالت استریو A2DP به پروفایل Hands-Free (HFP) می‌رود. گزینه Hands-Free AG Audio را انتخاب کرده و نزدیک کامپیوتر بمانید.' },
        { q: 'چگونه میکروفون چپ و راست AirPods را جداگانه تست کنم؟', a: 'در تنظیمات بلوتوث AirPods گزینه Always Left یا Always Right را انتخاب کرده و دو ضبط را اینجا مقایسه کنید.' },
        { q: 'چرا کامپیوتر به‌جای AirPods از میکروفون لپ‌تاپ ضبط می‌کند؟', a: 'روی نمایش میکروفون‌ها بزنید، AirPods را دستی انتخاب کرده و در تنظیمات سیستم ورودی پیش‌فرض قرار دهید.' },
        { q: 'چگونه صدای ضعیف یا خفه میکروفون AirPods را برطرف کنم؟', a: 'توری میکروفون در انتهای ساقه AirPods را به‌آرامی تمیز کرده و نتیجه را در ضبط محلی بررسی کنید.' }
      ]
    }
  }
};
