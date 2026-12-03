// Native localized subpage metadata, platform features, steps, and FAQs
// Part 2: 16 Global languages (ru, tr, sk, bg, hr, uk, ja, ko, zh-cn, zh-tw, ar, he, th, vi, id, hi)

export const SUBPAGE_I18N_GLOBAL = {
  ru: {
    windows: {
      title: 'Проверка Микрофона Windows 10 и 11 — Тест ПК Онлайн',
      description: 'Проверьте микрофон на Windows 10, Windows 11 или ноутбуке онлайн. Тест Realtek, USB и гарнитур с уровнем dBFS и локальным воспроизведением.',
      badge: 'Windows 10 и 11 • 100% Локально',
      heading: '<h1>Проверка микрофона в <span>Windows</span></h1>',
      heroDescription: 'Проверьте микрофон Realtek, USB, веб-камеру или гарнитуру в Windows 10 и 11 прямо в браузере—живой уровень dBFS и мгновенная запись.',
      button: 'Начать тест в Windows',
      breadcrumbLabel: 'Тест Микрофона Windows',
      featuresHeading: 'Для проверки звука в Windows 10 и 11.',
      featuresLead: 'Быстро выявите выключенный вход, неверный разъём или тихое усиление.',
      features: [
        { title: 'Проверка приватности Windows', desc: 'Убедитесь, что Параметры > Конфиденциальность > Микрофон разрешают доступ браузеру.' },
        { title: 'Выбор Realtek и USB', desc: 'Переключайтесь между Realtek Audio, USB-микрофоном, веб-камерой и гарнитурой 3,5 мм.' },
        { title: 'Уровень dBFS и фоновый шум', desc: 'Заметьте тихий голос или шипение от усиления Windows через локальное воспроизведение.' }
      ],
      howHeading: 'Проверьте микрофон Windows за 3 шага.',
      howLead: 'Работает в Edge, Chrome и Firefox без установки программ.',
      steps: [
        { title: 'Разрешите доступ в Windows', desc: 'Нажмите Начать тест в Windows и выберите Разрешить. При необходимости проверьте настройки приватности.' },
        { title: 'Выберите микрофон ПК', desc: 'Укажите в списке Realtek, USB-микрофон или гарнитуру и скажите пару фраз.' },
        { title: 'Проверьте dBFS и прослушайте', desc: 'Оптимальные пики — от -24 до -6 dBFS. Воспроизведите короткую запись для проверки чистоты.' }
      ],
      faqHeading: 'Вопросы о микрофоне в Windows 10 и 11',
      faqLead: 'Быстрые решения, если микрофон на ПК молчит, шумит или не отображается.',
      faqs: [
        { q: 'Почему микрофон в Windows 11 не виден в Chrome или Edge?', a: 'Откройте Параметры > Конфиденциальность и защита > Микрофон и включите доступ к микрофону и доступ для классических приложений.' },
        { q: 'Как сделать тихий микрофон Realtek громче в Windows?', a: 'Перейдите в Параметры > Система > Звук > Ввод, выберите микрофон и поднимите громкость до 80–100%.' },
        { q: 'Можно ли проверить USB-микрофон или гарнитуру на ноутбуке?', a: 'Да. Подключите устройство, нажмите Показать микрофоны, выберите его и запустите тест.' },
        { q: 'Почему в записи Windows слышен шум или треск?', a: 'В Панели звука > Запись > Уровни снизьте Усиление микрофона до +0 дБ или +10 дБ и проверьте снова.' }
      ]
    },
    mac: {
      title: 'Проверка Микрофона Mac и Safari — Тест macOS Онлайн',
      description: 'Проверьте микрофон MacBook, iMac или Mac mini в Safari и Chrome. Тест встроенного микрофона, USB-C аудиоинтерфейсов и прав macOS локально.',
      badge: 'macOS и Safari • 100% Локально',
      heading: '<h1>Проверка микрофона на <span>Mac</span></h1>',
      heroDescription: 'Проверьте встроенный микрофон MacBook, AirPods или USB-C микрофон прямо в Safari и Chrome—100% локально с dBFS и прослушиванием.',
      button: 'Начать тест на Mac',
      breadcrumbLabel: 'Тест Микрофона Mac',
      featuresHeading: 'Оптимизировано для macOS, MacBook и Safari.',
      featuresLead: 'Проверьте Core Audio, разрешения Safari и Изоляцию голоса за секунды.',
      features: [
        { title: 'Права macOS и Safari', desc: 'Убедитесь, что Системные настройки > Конфиденциальность > Микрофон разрешают браузер.' },
        { title: 'Встроенный и USB-C вход', desc: 'Сравните микрофон MacBook с внешним USB-C микрофоном или аудиоинтерфейсом.' },
        { title: 'Тест Изоляции голоса macOS', desc: 'Запишите короткий клип, чтобы сравнить Стандартный режим и Изоляцию голоса.' }
      ],
      howHeading: 'Проверьте микрофон Mac за 3 шага.',
      howLead: 'Мгновенная проверка в Safari, Chrome и Firefox на macOS.',
      steps: [
        { title: 'Разрешите Safari или Chrome', desc: 'Нажмите Начать тест на Mac и подтвердите доступ к микрофону.' },
        { title: 'Выберите вход в macOS', desc: 'Укажите микрофон MacBook или внешний USB-C микрофон и произнесите фразу.' },
        { title: 'Прослушайте локальную запись', desc: 'Оцените форму волны и воспроизведите клип, чтобы проверить громкость и эхо.' }
      ],
      faqHeading: 'Вопросы о микрофоне на Mac и в Safari',
      faqLead: 'Решение блокировки в Safari, громкости входа macOS и внешних USB-C микрофонов.',
      faqs: [
        { q: 'Почему Safari блокирует микрофон на Mac?', a: 'Откройте Safari > Настройки > Веб-сайты > Микрофон и выберите Разрешить для testyourmicrophone.com. Также проверьте Конфиденциальность в macOS.' },
        { q: 'Как увеличить громкость микрофона на MacBook?', a: 'Откройте Системные настройки > Звук > Вход, выберите микрофон и переместите ползунок громкости вправо.' },
        { q: 'Работает ли тест с USB-C микрофоном на Mac?', a: 'Да. Подключите его, нажмите Показать микрофоны и проверьте частоту дискретизации и уровень dBFS.' },
        { q: 'Можно ли проверить Изоляцию голоса macOS здесь?', a: 'Да. Нажмите оранжевый значок микрофона в строке меню во время теста и сравните две записи.' }
      ]
    },
    teams: {
      title: 'Тест Микрофона для Teams и Zoom — Проверка Перед Звонком',
      description: 'Проверьте микрофон перед звонком в Microsoft Teams, Zoom или Google Meet. Услышьте свой голос вживую или в записи, чтобы избежать сбоев.',
      badge: 'Teams, Zoom и Meet • 100% Локально',
      heading: '<h1>Проверка микрофона для <span>Teams и Zoom</span></h1>',
      heroDescription: 'Проверьте звук за 5 секунд до встречи в Microsoft Teams, Zoom или Google Meet. Убедитесь в чистоте речи и правильной гарнитуре.',
      button: 'Тест для Teams и Zoom',
      breadcrumbLabel: 'Тест Teams и Zoom',
      featuresHeading: 'Готовность к Teams, Zoom и Google Meet.',
      featuresLead: 'Проверьте гарнитуру, громкость речи и фоновый шум до входа в созвон.',
      features: [
        { title: 'Прослушивание до встречи', desc: 'Запишите короткое приветствие и услышьте точно то, что услышат коллеги.' },
        { title: 'Живой мониторинг (loopback)', desc: 'Наденьте наушники и включите мониторинг, чтобы подобрать расстояние до микрофона.' },
        { title: 'Проверка активного микрофона', desc: 'Убедитесь по имени устройства, что выбрана гарнитура, а не далёкая веб-камера.' }
      ],
      howHeading: 'Проверка за 5 секунд до видеозвонка.',
      howLead: 'Предотвратите выключенный звук и эхо до нажатия «Присоединиться».',
      steps: [
        { title: 'Выберите гарнитуру для звонков', desc: 'Нажмите Показать микрофоны и укажите то же устройство, что в Teams или Zoom.' },
        { title: 'Скажите фразу обычным голосом', desc: 'Запустите тест и проверьте пики от -18 до -6 dBFS без перегрузки.' },
        { title: 'Воспроизведите пробный клип', desc: 'Убедитесь в отсутствии гула, эха и глухого звука.' }
      ],
      faqHeading: 'Вопросы по микрофону для Teams и Zoom',
      faqLead: 'Быстрое устранение проблем со звуком перед онлайн-встречами.',
      faqs: [
        { q: 'Здесь микрофон работает, а в Teams меня не слышат — почему?', a: 'Откройте Настройки > Устройства в Teams и выберите точно тот же микрофон, который реагирует здесь.' },
        { q: 'Почему мой голос звучит издалека в Zoom или Meet?', a: 'Часто система использует встроенный микрофон ноутбука вместо гарнитуры. Проверьте здесь активное устройство.' },
        { q: 'Может ли активный звонок блокировать тест в браузере?', a: 'Да, если приложение захватило монопольный режим в Windows. Завершите звонок и повторите тест.' },
        { q: 'Нужны ли наушники для живого прослушивания?', a: 'Да, всегда подключайте наушники перед включением loopback, чтобы избежать свиста.' }
      ]
    },
    airpods: {
      title: 'Тест Микрофона AirPods и Bluetooth — Беспроводная Гарнитура',
      description: 'Проверьте микрофон AirPods, AirPods Pro и Bluetooth-наушников в браузере. Оцените чёткость речи, режим Hands-Free, dBFS и локальную запись.',
      badge: 'AirPods и Bluetooth • 100% Локально',
      heading: '<h1>Проверка микрофона <span>AirPods</span></h1>',
      heroDescription: 'Проверьте AirPods, AirPods Pro и Bluetooth-гарнитуру прямо в браузере—живые уровни, стабильность связи и прослушивание.',
      button: 'Начать тест AirPods',
      breadcrumbLabel: 'Тест AirPods',
      featuresHeading: 'Для AirPods и Bluetooth-гарнитур.',
      featuresLead: 'Проверьте переключение в Hands-Free, чёткость голоса и стабильность сигнала.',
      features: [
        { title: 'Левый и правый AirPod', desc: 'Проверьте, чисто ли записывает левый, правый или автоматический микрофон AirPods.' },
        { title: 'Проверка Bluetooth Hands-Free', desc: 'Убедитесь, что компьютер использует Bluetooth-микрофон, а не встроенный.' },
        { title: 'Выявление обрывов и хрипов', desc: 'Запишите 5-секундный клип, чтобы заметить прерывания Bluetooth или шум ветра.' }
      ],
      howHeading: 'Проверка AirPods за 3 шага.',
      howLead: 'Подходит для AirPods, AirPods Pro, Max, а также Sony, Bose и Jabra.',
      steps: [
        { title: 'Подключите AirPods по Bluetooth', desc: 'Вставьте наушники, проверьте подключение и нажмите Показать микрофоны.' },
        { title: 'Выберите AirPods как вход', desc: 'Укажите AirPods (в Windows часто Hands-Free AG Audio) в списке.' },
        { title: 'Запишите и прослушайте голос', desc: 'Говорите 5 секунд и прослушайте клип для оценки громкости и чёткости.' }
      ],
      faqHeading: 'Вопросы о микрофоне AirPods и Bluetooth',
      faqLead: 'Советы по сжатию звука в Windows, режиму Hands-Free и глухим AirPods.',
      faqs: [
        { q: 'Почему AirPods звучат глуше в Windows при включённом микрофоне?', a: 'Bluetooth переключается со стерео A2DP на узкополосный режим Hands-Free (HFP). Выберите Hands-Free AG Audio и держитесь ближе к ПК.' },
        { q: 'Как проверить отдельно левый и правый микрофон AirPods?', a: 'В настройках Bluetooth AirPods выберите «Всегда левый» или «Всегда правый» и сравните здесь две записи.' },
        { q: 'Почему компьютер пишет со встроенного микрофона вместо AirPods?', a: 'Нажмите Показать микрофоны, выберите AirPods вручную и назначьте их входом по умолчанию в системе.' },
        { q: 'Как исправить глухой звук микрофона AirPods?', a: 'Аккуратно очистите нижнюю сетку на ножке и проверьте улучшение в локальной записи.' }
      ]
    }
  },
  tr: {
    windows: {
      title: 'Windows 10 & 11 Mikrofon Testi — Ücretsiz PC Testi',
      description: 'Windows 10, Windows 11 veya dizüstü bilgisayarda mikrofonu hemen test edin. Realtek, USB ve kulaklık için canlı dBFS ve yerel dinleme.',
      badge: 'Windows 10 & 11 • %100 Yerel',
      heading: '<h1><span>Windows</span> Mikrofon Testi</h1>',
      heroDescription: 'Windows 10 ve 11’de Realtek, USB, web kamerası veya kulaklık mikrofonlarını ayarlara girmeden tarayıcıda canlı dBFS ve dinleme ile kontrol edin.',
      button: 'Windows testini başlat',
      breadcrumbLabel: 'Windows Mikrofon Testi',
      featuresHeading: 'Windows 10 & 11 ses kontrolleri için.',
      featuresLead: 'Sessize alınan girişleri, yanlış jakları veya düşük mikrofon kazancını anında tespit edin.',
      features: [
        { title: 'Windows gizlilik kontrolü', desc: 'Ayarlar > Gizlilik > Mikrofon bölümünün tarayıcıya izin verdiğini hemen doğrulayın.' },
        { title: 'Realtek & USB cihaz seçici', desc: 'Chrome veya Edge üzerinden Realtek Audio, USB mikrofon ve 3,5 mm kulaklık arasında geçin.' },
        { title: 'Canlı dBFS ve cızırtı testi', desc: 'Windows mikrofon güçlendirmesinden doğan cızırtıyı veya düşük sesi yerel kayıtla yakalayın.' }
      ],
      howHeading: 'Windows mikrofonunu 3 adımda test edin.',
      howLead: 'Edge, Chrome ve Firefox üzerinde indirme olmadan çalışır.',
      steps: [
        { title: 'Windows’ta tarayıcı izni verin', desc: 'Windows testini başlat’a tıklayın ve İzin ver seçin. Gerekirse Windows gizlilik ayarlarını kontrol edin.' },
        { title: 'PC mikrofonunuzu seçin', desc: 'Listeden Realtek, USB veya kulaklık mikrofonunu seçip normal sesle konuşun.' },
        { title: 'dBFS ve kaydı kontrol edin', desc: '-24 ile -6 dBFS arasını hedefleyin ve kısa yerel kaydı dinleyerek netliği doğrulayın.' }
      ],
      faqHeading: 'Windows 10 & 11 mikrofon soruları',
      faqLead: 'Windows PC mikrofonu kısık, sessiz veya görünmüyorsa hızlı çözümler.',
      faqs: [
        { q: 'Windows 11 mikrofonum Chrome veya Edge’de neden görünmüyor?', a: 'Ayarlar > Gizlilik ve güvenlik > Mikrofon bölümünü açın; hem Mikrofon erişimini hem de masaüstü uygulamalarının erişimini etkinleştirin.' },
        { q: 'Windows’ta kısık Realtek mikrofon sesi nasıl yükseltilir?', a: 'Ayarlar > Sistem > Ses > Giriş menüsünden mikrofonunuzu seçip giriş sesini %80–100 düzeyine çıkarın.' },
        { q: 'Windows dizüstü bilgisayarda USB veya kulaklık mikrofonu test edebilir miyim?', a: 'Evet. Cihazı takın, Mikrofonları göster’e tıklayın, listeden seçip testi başlatın.' },
        { q: 'Windows kaydımda neden cızırtı veya uğultu var?', a: 'Ses Denetim Masası > Kayıt > Düzeyler bölümünde Mikrofon Bası ayarını +0 dB veya +10 dB’ye düşürün.' }
      ]
    },
    mac: {
      title: 'Mac & Safari Mikrofon Testi — Ücretsiz macOS Testi',
      description: 'MacBook, iMac veya Mac mini mikrofonunu Safari ya da Chrome’da test edin. Dahili mikrofon, USB-C arayüz ve macOS izinlerini yerelde kontrol edin.',
      badge: 'macOS & Safari • %100 Yerel',
      heading: '<h1><span>Mac</span> Mikrofon Testi</h1>',
      heroDescription: 'MacBook dahili mikrofonunu, AirPods veya USB-C mikrofonları Safari ve Chrome’da %100 yerel canlı dBFS ve dinleme ile test edin.',
      button: 'Mac testini başlat',
      breadcrumbLabel: 'Mac Mikrofon Testi',
      featuresHeading: 'macOS, MacBook ve Safari için uyarlandı.',
      featuresLead: 'Core Audio girişi, Safari izinleri ve Ses İzolasyonu kalitesini saniyeler içinde doğrulayın.',
      features: [
        { title: 'macOS & Safari izin kontrolü', desc: 'Sistem Ayarları > Gizlilik ve Güvenlik > Mikrofon erişiminin tarayıcıya açık olduğunu doğrulayın.' },
        { title: 'Dahili ve USB-C karşılaştırma', desc: 'MacBook mikrofonu ile harici USB-C mikrofon veya ses kartını anında kıyaslayın.' },
        { title: 'macOS Ses İzolasyonu testi', desc: 'Kısa bir kayıt alıp Standart mod ile Ses İzolasyonu arasındaki farkı duyun.' }
      ],
      howHeading: 'Mac mikrofonunu 3 adımda test edin.',
      howLead: 'macOS’ta Safari, Chrome ve Firefox üzerinde anında çalışır.',
      steps: [
        { title: 'Safari veya Chrome iznini onaylayın', desc: 'Mac testini başlat’a tıklayıp tarayıcı mikrofon iznini kabul edin.' },
        { title: 'macOS giriş cihazını seçin', desc: 'Listeden MacBook veya harici USB-C mikrofonunu seçin ve bir cümle kurun.' },
        { title: 'Yerel kaydı dinleyin', desc: 'Dalga formunu inceleyin ve yankı ya da kısık ses olup olmadığını dinleyerek doğrulayın.' }
      ],
      faqHeading: 'Mac & Safari mikrofon soruları',
      faqLead: 'Safari engelleri, macOS giriş seviyesi ve USB-C mikrofon çözümleri.',
      faqs: [
        { q: 'Safari Mac’te mikrofonumu neden engelliyor?', a: 'Safari > Ayarlar > Web Siteleri > Mikrofon menüsünden testyourmicrophone.com için İzin Ver seçin ve macOS Gizlilik ayarlarını kontrol edin.' },
        { q: 'MacBook mikrofon giriş sesini nasıl artırırım?', a: 'Sistem Ayarları > Ses > Giriş’e gidin, mikrofonunuzu seçin ve giriş ses sürgüsünü sağa çekin.' },
        { q: 'Mac’te USB-C mikrofon veya ses kartı test edilebilir mi?', a: 'Evet. Cihazı bağlayın, Mikrofonları göster’e tıklayın ve örnekleme hızı ile dBFS değerini kontrol edin.' },
        { q: 'macOS Ses İzolasyonu’nu burada deneyebilir miyim?', a: 'Evet. Test sırasında menü çubuğundaki turuncu mikrofon simgesinden modu değiştirip iki kaydı kıyaslayın.' }
      ]
    },
    teams: {
      title: 'Teams & Zoom Mikrofon Testi — Toplantı Öncesi Kontrol',
      description: 'Microsoft Teams, Zoom veya Google Meet aramaları öncesi mikrofonunuzu test edin. Sesinizi canlı ya da yerel kayıtla dinleyip sürprizleri önleyin.',
      badge: 'Teams, Zoom & Meet • %100 Yerel',
      heading: '<h1><span>Teams & Zoom</span> Mikrofon Testi</h1>',
      heroDescription: 'Teams, Zoom veya Google Meet görüşmelerinden 5 saniye önce mikrofonunuzu doğrulayın. Kulaklığınızı, ses düzeyini ve netliği kontrol edin.',
      button: 'Teams & Zoom testini başlat',
      breadcrumbLabel: 'Teams & Zoom Testi',
      featuresHeading: 'Teams, Zoom ve Google Meet’e hazır.',
      featuresLead: 'Toplantıya katılmadan önce kulaklığı, ses netliğini ve arka plan gürültüsünü doğrulayın.',
      features: [
        { title: 'Toplantı öncesi ses dinleme', desc: 'Kısa bir selamlama kaydedin ve ekip arkadaşlarınızın sizi nasıl duyacağını dinleyin.' },
        { title: 'Canlı geri dinleme (loopback)', desc: 'Kulaklık takıp canlı dinlemeyi açarak mikrofon mesafesini ve oda yankısını ayarlayın.' },
        { title: 'Doğru mikrofonu doğrulama', desc: 'Yanlışlıkla uzak bir web kamerası yerine kulaklığınızın aktif olduğundan emin olun.' }
      ],
      howHeading: 'Arama öncesi 5 saniyelik hızlı kontrol.',
      howLead: 'Katıl düğmesine basmadan sessiz giriş ve yankı sorunlarını yakalayın.',
      steps: [
        { title: 'Toplantı kulaklığını seçin', desc: 'Mikrofonları göster’e tıklayıp Teams veya Zoom’da kullanacağınız cihazı seçin.' },
        { title: 'Normal toplantı sesiyle konuşun', desc: 'Testi başlatıp bozulma olmadan -18 ile -6 dBFS arasını hedefleyin.' },
        { title: 'Deneme kaydını dinleyin', desc: 'Uğultu, yankı veya boğuk ses olmadığını doğrulayın.' }
      ],
      faqHeading: 'Teams & Zoom mikrofon soruları',
      faqLead: 'Görüntülü toplantılar öncesi sık karşılaşılan mikrofon sorunlarına çözümler.',
      faqs: [
        { q: 'Mikrofon burada çalışıyor ama Teams’te sesim gitmiyor, neden?', a: 'Teams Ayarlar > Cihazlar bölümünü açın ve bu sayfada sinyal veren mikrofonla birebir aynı cihazı seçin.' },
        { q: 'Zoom veya Meet’te sesim neden uzaktan geliyor?', a: 'Bilgisayar kulaklık yerine dahili dizüstü mikrofonunu seçmiş olabilir. Aktif cihaz adını burada kontrol edin.' },
        { q: 'Açık bir toplantı bu tarayıcı testini engelleyebilir mi?', a: 'Evet, Windows’ta başka bir uygulama özel denetim tutuyorsa aramayı kapatıp tekrar deneyin.' },
        { q: 'Canlı dinleme için kulaklık gerekli mi?', a: 'Evet, hoparlör ötmesini (feedback) önlemek için canlı loopback açmadan önce kulaklık takın.' }
      ]
    },
    airpods: {
      title: 'AirPods & Bluetooth Mikrofon Testi — Kablosuz Kontrol',
      description: 'AirPods, AirPods Pro ve Bluetooth kulaklık mikrofonunu tarayıcıda test edin. Hands-Free modu, dBFS seviyesi ve ses netliğini anında kontrol edin.',
      badge: 'AirPods & Bluetooth • %100 Yerel',
      heading: '<h1><span>AirPods</span> Mikrofon Testi</h1>',
      heroDescription: 'AirPods, AirPods Pro ve Bluetooth kulaklıkları tarayıcıda test edin. Kablosuz ses kalitesini, seviyeyi ve kararlılığı aramadan önce doğrulayın.',
      button: 'AirPods testini başlat',
      breadcrumbLabel: 'AirPods Mikrofon Testi',
      featuresHeading: 'AirPods ve Bluetooth kulaklıklar için.',
      featuresLead: 'Hands-Free geçişini, konuşma netliğini ve kablosuz kararlılığı kontrol edin.',
      features: [
        { title: 'Sol ve sağ AirPod kontrolü', desc: 'Sol, sağ veya otomatik AirPod mikrofonunun sesinizi net alıp almadığını test edin.' },
        { title: 'Bluetooth Hands-Free doğrulama', desc: 'Bilgisayarın dahili mikrofon yerine Bluetooth kulaklığı kullandığından emin olun.' },
        { title: 'Kesinti ve cızırtı tespiti', desc: '5 saniyelik yerel kayıtla Bluetooth kopmalarını veya rüzgâr gürültüsünü yakalayın.' }
      ],
      howHeading: 'AirPods ve Bluetooth’u 3 adımda test edin.',
      howLead: 'AirPods, AirPods Pro, Max ile Sony, Bose ve Jabra kulaklıklarda çalışır.',
      steps: [
        { title: 'AirPods’u Bluetooth ile bağlayın', desc: 'AirPods’u takın, Bluetooth bağlantısını doğrulayın ve Mikrofonları göster’e tıklayın.' },
        { title: 'Giriş olarak AirPods seçin', desc: 'Listeden AirPods (Windows’ta genellikle Hands-Free AG Audio) cihazını seçin.' },
        { title: 'Kayıt alıp sesinizi dinleyin', desc: '5 saniye konuşun ve kaydı oynatarak netlik ile kararlılığı ölçün.' }
      ],
      faqHeading: 'AirPods & Bluetooth mikrofon soruları',
      faqLead: 'Windows’ta sıkıştırılmış Bluetooth sesi, Hands-Free ve boğuk AirPods çözümleri.',
      faqs: [
        { q: 'Windows’ta mikrofon açıkken AirPods sesi neden boğuklaşır?', a: 'Mikrofon etkinleştiğinde Bluetooth stereo A2DP yerine dar bantlı Hands-Free (HFP) profiline geçer. Hands-Free AG Audio seçin ve bilgisayara yakın kalın.' },
        { q: 'Sadece sol veya sağ AirPod mikrofonunu nasıl test ederim?', a: 'iPhone veya Mac’teki AirPods Bluetooth ayarlarında Her Zaman Sol veya Her Zaman Sağ seçip burada iki kısa kaydı karşılaştırın.' },
        { q: 'Bilgisayar AirPods yerine neden dahili mikrofonu kullanıyor?', a: 'Mikrofonları göster’e tıklayıp AirPods’u elle seçin ve sistem ses ayarlarında varsayılan giriş yapın.' },
        { q: 'Boğuk çıkan AirPods mikrofonu nasıl düzeltilir?', a: 'Sapın altındaki küçük ızgarayı nazikçe temizleyip yerel kayıtla tekrar test edin.' }
      ]
    }
  },
  sk: {
    windows: {
      title: 'Test Mikrofónu Windows 10 a 11 — Bezplatný PC Test',
      description: 'Otestujte mikrofón vo Windows 10, Windows 11 alebo notebooku online. Skontrolujte Realtek, USB mikrofón a slúchadlá s dBFS a prehratím.',
      badge: 'Windows 10 a 11 • 100% Lokálne',
      heading: '<h1>Otestujte mikrofón vo <span>Windows</span></h1>',
      heroDescription: 'Skontrolujte Realtek, USB, webkamerový alebo náhlavný mikrofón vo Windows 10 a 11 priamo v prehliadači—živé dBFS a okamžité prehratie.',
      button: 'Spustiť test pre Windows',
      breadcrumbLabel: 'Test Mikrofónu Windows',
      featuresHeading: 'Navrhnuté pre Windows 10 a Windows 11.',
      featuresLead: 'Okamžite odhalte stlmený vstup, nesprávny konektor alebo slabé zosilnenie.',
      features: [
        { title: 'Kontrola súkromia Windows', desc: 'Overte, že Nastavenia > Súkromie > Mikrofón povoľujú prístup prehliadaču.' },
        { title: 'Výber Realtek a USB', desc: 'Prepínajte medzi Realtek Audio, USB mikrofónom, webkamerou a 3,5 mm headsetom.' },
        { title: 'Živé dBFS a kontrola šumu', desc: 'Odhalte tichý vstup alebo šum zo zosilnenia Windows krátkou lokálnou nahrávkou.' }
      ],
      howHeading: 'Skontrolujte Windows mikrofón v 3 krokoch.',
      howLead: 'Funguje v Edge, Chrome aj Firefox na Windows 10 a 11 bez sťahovania.',
      steps: [
        { title: 'Povoľte mikrofón vo Windows', desc: 'Kliknite Spustiť test pre Windows a vyberte Povoliť. Skontrolujte súkromie Windows.' },
        { title: 'Vyberte PC mikrofón', desc: 'Zvoľte zo zoznamu Realtek, USB mikrofón alebo headset a prehovorte.' },
        { title: 'Overte dBFS a prehrajte klip', desc: 'Sledujte špičky medzi -24 a -6 dBFS a vypočujte si krátku lokálnu nahrávku.' }
      ],
      faqHeading: 'Otázky k mikrofónu vo Windows',
      faqLead: 'Rýchle riešenia, ak mikrofón vo Windows 10 alebo 11 nefunguje či je tichý.',
      faqs: [
        { q: 'Prečo sa môj mikrofón vo Windows 11 nezobrazuje v Chrome alebo Edge?', a: 'Otvorte Nastavenia > Súkromie a zabezpečenie > Mikrofón a zapnite prístup k mikrofónu aj pre počítačové aplikácie.' },
        { q: 'Ako zosilniť tichý mikrofón Realtek vo Windows?', a: 'V Nastavenia > Systém > Zvuk > Vstup vyberte mikrofón a nastavte hlasitosť na 80–100 %.' },
        { q: 'Môžem otestovať USB mikrofón alebo slúchadlá na notebooku Windows?', a: 'Áno. Pripojte zariadenie, kliknite Zobraziť mikrofóny, vyberte ho a spustite test.' },
        { q: 'Prečo v nahrávke z Windows počujem šum?', a: 'V Ovládacom paneli Zvuk > Nahrávanie > Úrovne znížte Zosilnenie mikrofónu na +0 dB alebo +10 dB.' }
      ]
    },
    mac: {
      title: 'Test Mikrofónu Mac a Safari — Bezplatný macOS Test',
      description: 'Otestujte mikrofón na MacBooku, iMacu alebo Mac mini v Safari a Chrome. Overte vstavaný mikrofón, USB-C rozhranie a oprávnenia macOS lokálne.',
      badge: 'macOS a Safari • 100% Lokálne',
      heading: '<h1>Otestujte mikrofón na <span>Macu</span></h1>',
      heroDescription: 'Skontrolujte vstavaný mikrofón MacBooku, AirPods alebo USB-C mikrofón v Safari a Chrome—100% lokálne s dBFS a prehratím.',
      button: 'Spustiť test pre Mac',
      breadcrumbLabel: 'Test Mikrofónu Mac',
      featuresHeading: 'Prispôsobené pre macOS, MacBook a Safari.',
      featuresLead: 'Overte Core Audio vstup, povolenia Safari a Izoláciu hlasu za pár sekúnd.',
      features: [
        { title: 'Oprávnenia macOS a Safari', desc: 'Potvrďte, že Systémové nastavenia > Súkromie a bezpečnosť > Mikrofón povoľujú prehliadač.' },
        { title: 'Interný vs. USB-C vstup', desc: 'Porovnajte mikrofón MacBooku s externým USB-C mikrofónom alebo zvukovou kartou.' },
        { title: 'Test Izolácie hlasu macOS', desc: 'Nahrajte krátky klip na porovnanie režimu Štandardný a Izolácia hlasu.' }
      ],
      howHeading: 'Otestujte mikrofón Mac v 3 krokoch.',
      howLead: 'Okamžitý test v Safari, Chrome a Firefox na macOS.',
      steps: [
        { title: 'Povoľte Safari alebo Chrome', desc: 'Kliknite Spustiť test pre Mac a potvrďte žiadosť o mikrofón.' },
        { title: 'Vyberte vstup macOS', desc: 'Zvoľte mikrofón MacBooku alebo externé USB-C zariadenie a povedzte vetu.' },
        { title: 'Vypočujte si záznam', desc: 'Skontrolujte priebeh vlny a prehrajte klip pre overenie čistoty.' }
      ],
      faqHeading: 'Otázky k mikrofónu na Macu a v Safari',
      faqLead: 'Riešenie blokovania v Safari, vstupnej hlasitosti macOS a USB-C mikrofónov.',
      faqs: [
        { q: 'Prečo Safari blokuje môj mikrofón na Macu?', a: 'Otvorte Safari > Nastavenia > Webové stránky > Mikrofón a nastavte Povoliť pre testyourmicrophone.com.' },
        { q: 'Ako zvýšiť hlasitosť mikrofónu na MacBooku?', a: 'Otvorte Systémové nastavenia > Zvuk > Vstup, vyberte mikrofón a posuňte hlasitosť vstupu doprava.' },
        { q: 'Funguje test s USB-C mikrofónom na Macu?', a: 'Áno. Pripojte ho, kliknite Zobraziť mikrofóny a overte vzorkovaciu frekvenciu a dBFS.' },
        { q: 'Môžem tu vyskúšať Izoláciu hlasu macOS?', a: 'Áno. Počas testu kliknite na oranžovú ikonu mikrofónu v lište a porovnajte dve nahrávky.' }
      ]
    },
    teams: {
      title: 'Test Mikrofónu Teams a Zoom — Kontrola Pred Hovorom',
      description: 'Otestujte mikrofón pred stretnutím v Microsoft Teams, Zoom alebo Google Meet. Vypočujte si hlas naživo či zo záznamu bez stresu.',
      badge: 'Teams, Zoom a Meet • 100% Lokálne',
      heading: '<h1>Otestujte mikrofón pre <span>Teams a Zoom</span></h1>',
      heroDescription: 'Overte mikrofón za 5 sekúnd pred hovorom v Teams, Zoom alebo Google Meet. Skontrolujte headset, hlasitosť a čistotu hlasu.',
      button: 'Testovať pre Teams a Zoom',
      breadcrumbLabel: 'Test Teams a Zoom',
      featuresHeading: 'Pripravené pre Teams, Zoom a Google Meet.',
      featuresLead: 'Skontrolujte slúchadlá, zrozumiteľnosť a ruch v pozadí pred pripojením.',
      features: [
        { title: 'Posluch pred stretnutím', desc: 'Nahrajte krátky pozdrav a počujte presne to, čo budú počuť kolegovia.' },
        { title: 'Živý odposluch (loopback)', desc: 'Použite slúchadlá a zapnite živý posluch na doladenie vzdialenosti.' },
        { title: 'Overenie správneho zariadenia', desc: 'Skontrolujte aktívny názov mikrofónu, aby Teams nepoužíval webkameru.' }
      ],
      howHeading: '5-sekundová kontrola pred videohovorom.',
      howLead: 'Predíďte tichu a ozvene ešte predtým, ako kliknete Pripojiť sa.',
      steps: [
        { title: 'Vyberte náhlavnú súpravu', desc: 'Kliknite Zobraziť mikrofóny a vyberte rovnaký mikrofón ako v Teams alebo Zoom.' },
        { title: 'Hovorte bežným hlasom', desc: 'Spustite test a sledujte špičky medzi -18 a -6 dBFS bez skreslenia.' },
        { title: 'Prehrajte skúšobný klip', desc: 'Skontrolujte, či v hlase nie je brum, ozvena ani tlmený zvuk.' }
      ],
      faqHeading: 'Otázky k mikrofónu pre Teams a Zoom',
      faqLead: 'Riešenie bežných zvukových problémov pred online schôdzkami.',
      faqs: [
        { q: 'Tu mikrofón funguje, ale v Teams ma nepočuť – prečo?', a: 'Otvorte Nastavenia > Zariadenia v Teams a vyberte presne ten mikrofón, ktorý reaguje na tejto stránke.' },
        { q: 'Prečo zniem v Zoom alebo Meet ako z diaľky?', a: 'Počítač často používa vstavaný mikrofón namiesto slúchadiel. Overte tu aktívne zariadenie.' },
        { q: 'Môže otvorený hovor zablokovať test v prehliadači?', a: 'Áno, ak iná aplikácia drží výhradný prístup vo Windows. Ukončite hovor a skúste znova.' },
        { q: 'Potrebujem slúchadlá na živý odposluch?', a: 'Áno, vždy pripojte slúchadlá pred zapnutím loopbacku, aby nevznikla spätná väzba.' }
      ]
    },
    airpods: {
      title: 'Test Mikrofónu AirPods a Bluetooth — Bezdrôtový Test',
      description: 'Otestujte mikrofón AirPods, AirPods Pro a Bluetooth slúchadiel v prehliadači. Overte Hands-Free režim, dBFS a čistotu hlasu lokálne.',
      badge: 'AirPods a Bluetooth • 100% Lokálne',
      heading: '<h1>Otestujte mikrofón <span>AirPods</span></h1>',
      heroDescription: 'Skontrolujte AirPods, AirPods Pro a Bluetooth slúchadlá priamo v prehliadači—živý signál a lokálne prehratie pred hovorom.',
      button: 'Spustiť test AirPods',
      breadcrumbLabel: 'Test AirPods',
      featuresHeading: 'Určené pre AirPods a Bluetooth slúchadlá.',
      featuresLead: 'Overte prepnutie do režimu Hands-Free a stabilitu bezdrôtového zvuku.',
      features: [
        { title: 'Test ľavého a pravého AirPodu', desc: 'Overte, či ľavý, pravý alebo automatický mikrofón sníma hlas čisto.' },
        { title: 'Kontrola Bluetooth Hands-Free', desc: 'Potvrďte, že počítač využíva Bluetooth mikrofón a nie mikrofón notebooku.' },
        { title: 'Odhalenie výpadkov', desc: 'Nahrajte 5-sekundový klip a skontrolujte prípadné praskanie alebo šum vetra.' }
      ],
      howHeading: 'Otestujte AirPods v 3 krokoch.',
      howLead: 'Funguje s AirPods, AirPods Pro, Max aj slúchadlami Sony, Bose a Jabra.',
      steps: [
        { title: 'Pripojte AirPods cez Bluetooth', desc: 'Vložte AirPods do uší, overte pripojenie a kliknite Zobraziť mikrofóny.' },
        { title: 'Vyberte AirPods ako vstup', desc: 'Zvoľte AirPods (vo Windows často Hands-Free AG Audio) v zozname.' },
        { title: 'Nahrajte a vypočujte si hlas', desc: 'Hovorte 5 sekúnd a prehrajte klip pre kontrolu jasnosti a hlasitosti.' }
      ],
      faqHeading: 'Otázky k mikrofónu AirPods a Bluetooth',
      faqLead: 'Riešenia pre komprimovaný zvuk vo Windows, Hands-Free a tlmené AirPods.',
      faqs: [
        { q: 'Prečo AirPods vo Windows pri zapnutom mikrofóne znejú horšie?', a: 'Bluetooth prepína zo stereo A2DP do úzkopásmového Hands-Free (HFP). Zvoľte Hands-Free AG Audio a ostaňte pri PC.' },
        { q: 'Ako otestujem len ľavý alebo pravý mikrofón AirPods?', a: 'V nastaveniach Bluetooth AirPods zvoľte Vždy ľavý alebo Vždy pravý a porovnajte tu dva klipy.' },
        { q: 'Prečo počítač namiesto AirPods používa vstavaný mikrofón?', a: 'Kliknite Zobraziť mikrofóny, zvoľte AirPods manuálne a nastavte ich ako predvolený vstup.' },
        { q: 'Ako vyriešiť tlmený mikrofón AirPods?', a: 'Jemne vyčistite mriežku na spodnej časti stopky a overte výsledok lokálnou nahrávkou.' }
      ]
    }
  },
  bg: {
    windows: {
      title: 'Тест на Микрофон Windows 10 и 11 — Безплатен PC Тест',
      description: 'Тествайте микрофона на Windows 10, Windows 11 или лаптоп онлайн. Проверете Realtek, USB и слушалки с dBFS ниво на живо и локален запис.',
      badge: 'Windows 10 и 11 • 100% Локално',
      heading: '<h1>Тествайте микрофона на <span>Windows</span></h1>',
      heroDescription: 'Проверете Realtek, USB, уебкамера или слушалки под Windows 10 и 11 директно в браузъра—dBFS метър на живо и незабавно прослушване.',
      button: 'Старт на Windows тест',
      breadcrumbLabel: 'Windows Тест на Микрофон',
      featuresHeading: 'Създаден за Windows 10 и 11 аудио проверки.',
      featuresLead: 'Открийте заглушени входове, грешен жак или слабо усилване за секунди.',
      features: [
        { title: 'Проверка на поверителност Windows', desc: 'Уверете се, че Настройки > Поверителност > Микрофон разрешават достъп на браузъра.' },
        { title: 'Избор на Realtek и USB', desc: 'Превключвайте между Realtek Audio, USB микрофон, камера и 3,5 мм слушалки.' },
        { title: 'Ниво dBFS и проверка за шум', desc: 'Уловете тих звук или свистене от усилването в Windows чрез локален запис.' }
      ],
      howHeading: 'Проверете Windows микрофона в 3 стъпки.',
      howLead: 'Работи в Edge, Chrome и Firefox без инсталация.',
      steps: [
        { title: 'Разрешете достъп в Windows', desc: 'Натиснете Старт на Windows тест и изберете Разреши. Проверете и поверителността в Windows.' },
        { title: 'Изберете PC микрофон', desc: 'Посочете Realtek, USB или слушалки от списъка и говорете нормално.' },
        { title: 'Проверете dBFS и чуйте записа', desc: 'Търсете нива между -24 и -6 dBFS и прослушайте кратък локален клип.' }
      ],
      faqHeading: 'Въпроси за микрофона в Windows',
      faqLead: 'Бързи решения при тих, заглушен или липсващ микрофон в Windows 10 и 11.',
      faqs: [
        { q: 'Защо микрофонът ми в Windows 11 не се появява в Chrome или Edge?', a: 'Отворете Настройки > Поверителност и защита > Микрофон и включете достъпа до микрофона и достъпа за настолни приложения.' },
        { q: 'Как да усиля тих микрофон Realtek в Windows?', a: 'Отидете в Настройки > Система > Звук > Вход, изберете микрофона и вдигнете силата до 80–100%.' },
        { q: 'Мога ли да тествам USB микрофон или слушалки на Windows лаптоп?', a: 'Да. Свържете устройството, натиснете Покажи микрофоните, изберете го и стартирайте.' },
        { q: 'Защо има шум или пращене в записа под Windows?', a: 'В Звук > Запис > Нива намалете Усилване на микрофона до +0 dB или +10 dB.' }
      ]
    },
    mac: {
      title: 'Тест на Микрофон Mac и Safari — Безплатен macOS Тест',
      description: 'Тествайте микрофона на MacBook, iMac или Mac mini в Safari и Chrome. Проверете вградения микрофон, USB-C устройства и права на macOS локално.',
      badge: 'macOS и Safari • 100% Локално',
      heading: '<h1>Тествайте микрофона на <span>Mac</span></h1>',
      heroDescription: 'Проверете вградения микрофон на MacBook, AirPods или USB-C аудио интерфейс в Safari и Chrome—100% локално с dBFS и прослушване.',
      button: 'Старт на Mac тест',
      breadcrumbLabel: 'Mac Тест на Микрофон',
      featuresHeading: 'Оптимизиран за macOS, MacBook и Safari.',
      featuresLead: 'Проверете Core Audio, правата в Safari и Изолацията на гласа за секунди.',
      features: [
        { title: 'Разрешения в macOS и Safari', desc: 'Уверете се, че Системни настройки > Поверителност и сигурност > Микрофон разрешава браузъра.' },
        { title: 'Вграден или USB-C вход', desc: 'Сравнете микрофона на MacBook с външен USB-C микрофон или аудио карта.' },
        { title: 'Тест на Изолация на гласа', desc: 'Запишете кратък клип, за да чуете разликата между Стандартен и Изолация на гласа.' }
      ],
      howHeading: 'Тествайте Mac микрофона в 3 стъпки.',
      howLead: 'Незабавна проверка в Safari, Chrome и Firefox под macOS.',
      steps: [
        { title: 'Разрешете Safari или Chrome', desc: 'Натиснете Старт на Mac тест и одобрете достъпа до микрофона.' },
        { title: 'Изберете вход в macOS', desc: 'Изберете микрофона на MacBook или външно USB-C устройство и кажете изречение.' },
        { title: 'Прослушайте записа', desc: 'Проверете звуковата вълна и пуснете клипа, за да оцените чистотата.' }
      ],
      faqHeading: 'Въпроси за микрофона на Mac и Safari',
      faqLead: 'Помощ при блокиране в Safari, входно ниво в macOS и USB-C микрофони.',
      faqs: [
        { q: 'Защо Safari блокира микрофона ми на Mac?', a: 'Отворете Safari > Настройки > Уебсайтове > Микрофон и изберете Разреши за testyourmicrophone.com.' },
        { q: 'Как да увелича силата на микрофона на MacBook?', a: 'В Системни настройки > Звук > Вход изберете микрофона и плъзнете силата на входа надясно.' },
        { q: 'Работи ли тестът с USB-C микрофон на Mac?', a: 'Да. Свържете го, натиснете Покажи микрофоните и проверете честотата и dBFS.' },
        { q: 'Мога ли да тествам Изолация на гласа в macOS тук?', a: 'Да. Отворете оранжевата икона за микрофон в лентата с менюта и сравнете два записа.' }
      ]
    },
    teams: {
      title: 'Тест на Микрофон Teams и Zoom — Провери Преди Разговор',
      description: 'Тествайте микрофона преди среща в Microsoft Teams, Zoom или Google Meet. Чуйте гласа си на живо или на запис, за да избегнете проблеми.',
      badge: 'Teams, Zoom и Meet • 100% Локално',
      heading: '<h1>Тест на микрофон за <span>Teams и Zoom</span></h1>',
      heroDescription: 'Проверете гласа си за 5 секунди преди срещи в Teams, Zoom или Google Meet. Уверете се в правилното устройство и чист звук.',
      button: 'Тест за Teams и Zoom',
      breadcrumbLabel: 'Тест Teams и Zoom',
      featuresHeading: 'Готови за Teams, Zoom и Google Meet.',
      featuresLead: 'Проверете слушалките, силата на гласа и шума преди да се включите.',
      features: [
        { title: 'Прослушване преди срещата', desc: 'Запишете кратък поздрав и чуйте точно как колегите ще ви чуват.' },
        { title: 'Мониторинг на живо (loopback)', desc: 'Сложете слушалки и включете живия мониторинг за оптимално разстояние.' },
        { title: 'Проверка на активния микрофон', desc: 'Вижте точното име на устройството, за да не ползвате далечна камера.' }
      ],
      howHeading: '5-секундна проверка преди видеоразговор.',
      howLead: 'Предотвратете заглушен звук и ехо преди да натиснете Присъединяване.',
      steps: [
        { title: 'Изберете слушалките за срещи', desc: 'Натиснете Покажи микрофоните и изберете устройството, което ползвате в Teams или Zoom.' },
        { title: 'Говорете с нормален глас', desc: 'Стартирайте теста и следете пикове от -18 до -6 dBFS без кривене.' },
        { title: 'Прослушайте пробния клип', desc: 'Уверете се, че няма бръмчене, ехо или заглушен звук.' }
      ],
      faqHeading: 'Въпроси за микрофона в Teams и Zoom',
      faqLead: 'Бързи решения за липсващ или далечен звук при онлайн срещи.',
      faqs: [
        { q: 'Тук микрофонът работи, но в Teams никой не ме чува — защо?', a: 'Отворете Настройки > Устройства в Teams и изберете абсолютно същия микрофон, който дава сигнал тук.' },
        { q: 'Защо звуча отдалеч в Zoom или Meet?', a: 'Компютърът често ползва вградения микрофон вместо слушалките. Проверете активното устройство тук.' },
        { q: 'Може ли активен разговор да блокира теста в браузъра?', a: 'Да, ако друго приложение държи изключителен достъп в Windows. Затворете разговора и опитайте пак.' },
        { q: 'Трябват ли слушалки за живия мониторинг?', a: 'Да, винаги слагайте слушалки преди loopback на живо, за да избегнете микрофония.' }
      ]
    },
    airpods: {
      title: 'Тест на Микрофон AirPods и Bluetooth — Безжичен Тест',
      description: 'Тествайте микрофона на AirPods, AirPods Pro и Bluetooth слушалки в браузъра. Проверете Hands-Free режима, dBFS и чистотата на гласа.',
      badge: 'AirPods и Bluetooth • 100% Локално',
      heading: '<h1>Тествайте микрофона на <span>AirPods</span></h1>',
      heroDescription: 'Проверете AirPods, AirPods Pro и Bluetooth слушалки директно в браузъра—ниво на живо и локално прослушване преди обаждане.',
      button: 'Старт на AirPods тест',
      breadcrumbLabel: 'Тест AirPods',
      featuresHeading: 'За AirPods и Bluetooth слушалки.',
      featuresLead: 'Проверете Hands-Free режима, чистотата на речта и стабилната връзка.',
      features: [
        { title: 'Ляв и десен AirPod', desc: 'Проверете дали левият, десният или автоматичният микрофон улавя гласа ясно.' },
        { title: 'Проверка Bluetooth Hands-Free', desc: 'Уверете се, че компютърът ползва Bluetooth микрофона, а не вградения.' },
        { title: 'Улавяне на прекъсвания', desc: 'Запишете 5-секунден клип, за да чуете евентуални Bluetooth смущения.' }
      ],
      howHeading: 'Тествайте AirPods в 3 стъпки.',
      howLead: 'Работи с AirPods, AirPods Pro, Max, Sony, Bose и Jabra.',
      steps: [
        { title: 'Свържете AirPods чрез Bluetooth', desc: 'Поставете AirPods, проверете връзката и натиснете Покажи микрофоните.' },
        { title: 'Изберете AirPods като вход', desc: 'Изберете AirPods (под Windows често Hands-Free AG Audio) от списъка.' },
        { title: 'Запишете и прослушайте гласа', desc: 'Говорете 5 секунди и чуйте клипа за оценка на силата и яснотата.' }
      ],
      faqHeading: 'Въпроси за микрофон AirPods и Bluetooth',
      faqLead: 'Съвети за компресиран звук под Windows, Hands-Free и заглушени AirPods.',
      faqs: [
        { q: 'Защо AirPods звучат по-компресирано в Windows при активен микрофон?', a: 'Bluetooth преминава от стерео A2DP към теснолентов Hands-Free (HFP). Изберете Hands-Free AG Audio и стойте близо до компютъра.' },
        { q: 'Как да тествам само левия или десния микрофон на AirPods?', a: 'В Bluetooth настройките на AirPods изберете Винаги ляв или Винаги десен и сравнете два клипа тук.' },
        { q: 'Защо компютърът използва вградения микрофон вместо AirPods?', a: 'Натиснете Покажи микрофоните, изберете AirPods ръчно и ги задайте като вход по подразбиране.' },
        { q: 'Как да оправя заглушен микрофон на AirPods?', a: 'Почистете внимателно долната решетка на стеблото и проверете резултата с локален запис.' }
      ]
    }
  },
  hr: {
    windows: {
      title: 'Test Mikrofona Windows 10 i 11 — Besplatan PC Test',
      description: 'Testirajte mikrofon na Windows 10, Windows 11 ili laptopu u pregledniku. Provjerite Realtek, USB mikrofon i slušalice uz dBFS i reprodukciju.',
      badge: 'Windows 10 i 11 • 100% Lokalno',
      heading: '<h1>Testirajte mikrofon na <span>Windowsu</span></h1>',
      heroDescription: 'Provjerite Realtek, USB, web-kameru ili slušalice na Windows 10 i 11 bez kopanja po postavkama—dBFS mjerač uživo i lokalna reprodukcija.',
      button: 'Pokreni Windows test',
      breadcrumbLabel: 'Windows Test Mikrofona',
      featuresHeading: 'Izrađeno za Windows 10 i 11 provjere zvuka.',
      featuresLead: 'Brzo otkrijte utišani ulaz, pogrešan priključak ili nisku razinu glasa.',
      features: [
        { title: 'Provjera privatnosti Windowsa', desc: 'Potvrdite odmah da Postavke > Privatnost > Mikrofon dopuštaju pristup pregledniku.' },
        { title: 'Izbor Realtek i USB uređaja', desc: 'Prebacujte se između Realtek Audio, USB mikrofona, kamere i 3,5 mm slušalica.' },
        { title: 'dBFS uživo i provjera šuma', desc: 'Uočite tih zvuk ili šum pojačanja Windows mikrofona kratkom lokalnom snimkom.' }
      ],
      howHeading: 'Provjerite Windows mikrofon u 3 koraka.',
      howLead: 'Radi u Edgeu, Chromeu i Firefoxu bez instalacije.',
      steps: [
        { title: 'Dopustite mikrofon na Windowsu', desc: 'Kliknite Pokreni Windows test i odaberite Dopusti. Provjerite postavke privatnosti po potrebi.' },
        { title: 'Odaberite PC mikrofon', desc: 'Izaberite Realtek, USB ili slušalice s popisa i govorite uobičajenim tonom.' },
        { title: 'Provjerite dBFS i poslušajte snimku', desc: 'Ciljajte vrhove između -24 i -6 dBFS te preslušajte kratki lokalni isječak.' }
      ],
      faqHeading: 'Česta pitanja o Windows mikrofonu',
      faqLead: 'Brza rješenja kad mikrofon na Windows 10 ili 11 ne radi ili je pretiho.',
      faqs: [
        { q: 'Zašto se moj Windows 11 mikrofon ne vidi u Chromeu ili Edgeu?', a: 'Otvorite Postavke > Privatnost i sigurnost > Mikrofon i uključite pristup mikrofonu te pristup za aplikacije za radnu površinu.' },
        { q: 'Kako pojačati tih Realtek mikrofon na Windowsu?', a: 'Idite u Postavke > Sustav > Zvuk > Ulaz, odaberite mikrofon i pojačajte glasnoću na 80–100 %.' },
        { q: 'Mogu li testirati USB mikrofon ili slušalice na Windows laptopu?', a: 'Da. Spojite uređaj, kliknite Prikaži mikrofone, odaberite ga i pokrenite test.' },
        { q: 'Zašto se čuje šum u snimci na Windowsu?', a: 'U Upravljačkoj ploči Zvuk > Snimanje > Razine smanjite Pojačanje mikrofona na +0 dB ili +10 dB.' }
      ]
    },
    mac: {
      title: 'Test Mikrofona Mac i Safari — Besplatan macOS Test',
      description: 'Testirajte mikrofon na MacBooku, iMacu ili Mac miniju u Safariju i Chromeu. Provjerite ugrađeni mikrofon, USB-C i macOS dozvole lokalno.',
      badge: 'macOS i Safari • 100% Lokalno',
      heading: '<h1>Testirajte mikrofon na <span>Macu</span></h1>',
      heroDescription: 'Provjerite ugrađeni mikrofon MacBooka, AirPods ili USB-C sučelje u Safariju i Chromeu—100% lokalno s dBFS mjeračem i reprodukcijom.',
      button: 'Pokreni Mac test',
      breadcrumbLabel: 'Mac Test Mikrofona',
      featuresHeading: 'Prilagođeno za macOS, MacBook i Safari.',
      featuresLead: 'Provjerite Core Audio ulaz, Safari dozvole i Izolaciju glasa u nekoliko sekundi.',
      features: [
        { title: 'Dozvole za macOS i Safari', desc: 'Provjerite dopuštaju li Postavke sustava > Privatnost i sigurnost > Mikrofon vaš preglednik.' },
        { title: 'Ugrađeni ili USB-C ulaz', desc: 'Usporedite mikrofon MacBooka s vanjskim USB-C mikrofonom ili zvučnom karticom.' },
        { title: 'Test Izolacije glasa macOS', desc: 'Snimite kratak isječak i usporedite Standardni način s Izolacijom glasa.' }
      ],
      howHeading: 'Testirajte Mac mikrofon u 3 koraka.',
      howLead: 'Brza provjera u Safariju, Chromeu i Firefoxu na macOS-u.',
      steps: [
        { title: 'Odobrite Safari ili Chrome', desc: 'Kliknite Pokreni Mac test i dopustite pristup mikrofonu.' },
        { title: 'Odaberite macOS ulaz', desc: 'Izaberite mikrofon MacBooka ili vanjski USB-C uređaj i izgovorite rečenicu.' },
        { title: 'Poslušajte lokalnu snimku', desc: 'Provjerite valni oblik i reproducirajte isječak radi procjene jasnoće.' }
      ],
      faqHeading: 'Česta pitanja o Mac i Safari mikrofonu',
      faqLead: 'Rješenja za Safari blokade, ulaznu glasnoću na macOS-u i USB-C mikrofone.',
      faqs: [
        { q: 'Zašto Safari blokira mikrofon na mom Macu?', a: 'Otvorite Safari > Postavke > Web stranice > Mikrofon i postavite Dopusti za testyourmicrophone.com.' },
        { q: 'Kako pojačati ulaznu glasnoću mikrofona na MacBooku?', a: 'Otvorite Postavke sustava > Zvuk > Ulaz, odaberite mikrofon i pomaknite klizač udesno.' },
        { q: 'Radi li test s USB-C mikrofonom na Macu?', a: 'Da. Spojite uređaj, kliknite Prikaži mikrofone i provjerite frekvenciju uzorkovanja i dBFS.' },
        { q: 'Mogu li ovdje testirati macOS Izolaciju glasa?', a: 'Da. Kliknite narančastu ikonu mikrofona u traci izbornika tijekom testa i usporedite dvije snimke.' }
      ]
    },
    teams: {
      title: 'Test Mikrofona Teams i Zoom — Provjera Prije Poziva',
      description: 'Testirajte mikrofon prije sastanka na Microsoft Teamsu, Zoomu ili Google Meetu. Poslušajte glas uživo ili snimku prije ulaska u poziv.',
      badge: 'Teams, Zoom i Meet • 100% Lokalno',
      heading: '<h1>Testirajte mikrofon za <span>Teams i Zoom</span></h1>',
      heroDescription: 'Provjerite glas u 5 sekundi prije poziva na Teamsu, Zoomu ili Google Meetu. Osigurajte čisti zvuk i pravi headset.',
      button: 'Testiraj za Teams i Zoom',
      breadcrumbLabel: 'Test Teams i Zoom',
      featuresHeading: 'Spremni za Teams, Zoom i Google Meet.',
      featuresLead: 'Provjerite slušalice, glasnoću i pozadinsku buku prije pridruživanja.',
      features: [
        { title: 'Preslušavanje prije sastanka', desc: 'Snimite kratki pozdrav i čujte točno kako vas drugi čuju u pozivu.' },
        { title: 'Praćenje uživo (loopback)', desc: 'Stavite slušalice i uključite praćenje uživo za idealnu udaljenost.' },
        { title: 'Potvrda pravog mikrofona', desc: 'Provjerite aktivni naziv uređaja kako se ne bi koristila udaljena kamera.' }
      ],
      howHeading: 'Provjera u 5 sekundi prije poziva.',
      howLead: 'Spriječite utišani mikrofon i jeku prije klika na Pridruži se.',
      steps: [
        { title: 'Odaberite slušalice za sastanak', desc: 'Kliknite Prikaži mikrofone i odaberite isti uređaj kao u Teamsu ili Zoomu.' },
        { title: 'Govorite normalnim glasom', desc: 'Pokrenite test ciljajući vrhove između -18 i -6 dBFS bez izobličenja.' },
        { title: 'Poslušajte probnu snimku', desc: 'Provjerite da nema zujanja, jeke ili prigušenog zvuka.' }
      ],
      faqHeading: 'Pitanja o mikrofonu za Teams i Zoom',
      faqLead: 'Brzo rješavanje problema sa zvukom prije video poziva.',
      faqs: [
        { q: 'Ovdje mikrofon radi, ali u Teamsu me nitko ne čuje – zašto?', a: 'Otvorite Postavke > Uređaji u Teamsu i odaberite potpuno isti mikrofon koji ovdje pokazuje signal.' },
        { q: 'Zašto zvučim udaljeno u Zoomu ili Meetu?', a: 'Računalo često koristi ugrađeni mikrofon umjesto slušalica. Provjerite aktivni uređaj ovdje.' },
        { q: 'Može li aktivni poziv blokirati test u pregledniku?', a: 'Da, ako druga aplikacija drži isključivu kontrolu na Windowsu. Zatvorite poziv i pokušajte opet.' },
        { q: 'Trebaju li mi slušalice za praćenje uživo?', a: 'Da, uvijek spojite slušalice prije uključenja live loopbacka radi izbjegavanja mikrofonije.' }
      ]
    },
    airpods: {
      title: 'Test Mikrofona AirPods i Bluetooth — Bežični Test',
      description: 'Testirajte mikrofon AirPods, AirPods Pro i Bluetooth slušalica u pregledniku. Provjerite Hands-Free način, dBFS i jasnoću glasa lokalno.',
      badge: 'AirPods i Bluetooth • 100% Lokalno',
      heading: '<h1>Testirajte mikrofon na <span>AirPods</span></h1>',
      heroDescription: 'Provjerite AirPods, AirPods Pro i Bluetooth slušalice u pregledniku—mjerač uživo i lokalna reprodukcija prije razgovora.',
      button: 'Pokreni AirPods test',
      breadcrumbLabel: 'Test AirPods',
      featuresHeading: 'Za AirPods i Bluetooth slušalice.',
      featuresLead: 'Provjerite prijelaz na Hands-Free način, jasnoću glasa i stabilnost veze.',
      features: [
        { title: 'Test lijevog i desnog AirPoda', desc: 'Provjerite snima li lijevi, desni ili automatski mikrofon jasno bez prigušenja.' },
        { title: 'Bluetooth Hands-Free provjera', desc: 'Potvrdite da računalo koristi Bluetooth mikrofon, a ne ugrađeni mikrofon.' },
        { title: 'Otkrivanje prekida i pucketanja', desc: 'Snimite 5-sekundni isječak kako biste čuli eventualne Bluetooth smetnje.' }
      ],
      howHeading: 'Testirajte AirPods u 3 koraka.',
      howLead: 'Radi s AirPods, AirPods Pro, Max te Sony, Bose i Jabra slušalicama.',
      steps: [
        { title: 'Spojite AirPods putem Bluetootha', desc: 'Stavite AirPods u uši, provjerite vezu i kliknite Prikaži mikrofone.' },
        { title: 'Odaberite AirPods kao ulaz', desc: 'Izaberite AirPods (na Windowsu često Hands-Free AG Audio) na popisu.' },
        { title: 'Snimite i poslušajte glas', desc: 'Govorite 5 sekundi i poslušajte snimku radi provjere jasnoće i glasnoće.' }
      ],
      faqHeading: 'Pitanja o AirPods i Bluetooth mikrofonu',
      faqLead: 'Savjeti za komprimirani zvuk na Windowsu, Hands-Free i prigušene AirPods.',
      faqs: [
        { q: 'Zašto AirPods zvuče komprimirano na Windowsu kad je mikrofon uključen?', a: 'Bluetooth prelazi sa stereo A2DP na uskopojasni Hands-Free (HFP) profil. Odaberite Hands-Free AG Audio i ostanite blizu računala.' },
        { q: 'Kako testirati samo lijevi ili desni AirPod mikrofon?', a: 'U Bluetooth postavkama za AirPods odaberite Uvijek lijevi ili Uvijek desni i usporedite dva isječka ovdje.' },
        { q: 'Zašto računalo koristi ugrađeni mikrofon umjesto AirPods?', a: 'Kliknite Prikaži mikrofone, ručno odaberite AirPods i postavite ih kao zadani ulaz u sustavu.' },
        { q: 'Kako popraviti prigušeni AirPods mikrofon?', a: 'Nježno očistite mrežicu na dnu drške i provjerite poboljšanje lokalnom snimkom.' }
      ]
    }
  },
  uk: {
    windows: {
      title: 'Перевірка Мікрофона Windows 10 і 11 — Тест ПК Онлайн',
      description: 'Перевірте мікрофон на Windows 10, Windows 11 або ноутбуці онлайн. Тест Realtek, USB і гарнітур із dBFS у реальному часі та прослуховуванням.',
      badge: 'Windows 10 і 11 • 100% Локально',
      heading: '<h1>Перевірка мікрофона у <span>Windows</span></h1>',
      heroDescription: 'Перевірте мікрофон Realtek, USB, вебкамеру чи гарнітуру у Windows 10 і 11 просто в браузері—живий рівень dBFS і миттєвий запис.',
      button: 'Почати тест у Windows',
      breadcrumbLabel: 'Тест Мікрофона Windows',
      featuresHeading: 'Для перевірки звуку у Windows 10 і 11.',
      featuresLead: 'Швидко виявіть вимкнений вхід, неправильний роз’єм або тихе підсилення.',
      features: [
        { title: 'Перевірка приватності Windows', desc: 'Переконайтеся, що Параметри > Конфіденційність > Мікрофон дозволяють доступ браузеру.' },
        { title: 'Вибір Realtek і USB', desc: 'Перемикайтеся між Realtek Audio, USB-мікрофоном, камерою та гарнітурою 3,5 мм.' },
        { title: 'Рівень dBFS та перевірка шуму', desc: 'Виявіть тихий голос або шипіння від підсилення Windows через локальний запис.' }
      ],
      howHeading: 'Перевірте мікрофон Windows за 3 кроки.',
      howLead: 'Працює в Edge, Chrome і Firefox без завантаження програм.',
      steps: [
        { title: 'Дозвольте доступ у Windows', desc: 'Натисніть Почати тест у Windows і виберіть Дозволити. Перевірте параметри конфіденційності.' },
        { title: 'Виберіть мікрофон ПК', desc: 'Вкажіть у списку Realtek, USB або гарнітуру та скажіть кілька фраз.' },
        { title: 'Перевірте dBFS і прослухайте', desc: 'Орієнтуйтеся на -24…-6 dBFS та відтворіть короткий локальний запис.' }
      ],
      faqHeading: 'Питання про мікрофон у Windows',
      faqLead: 'Швидкі рішення, якщо мікрофон на ПК не працює, шумить або тихий.',
      faqs: [
        { q: 'Чому мікрофон у Windows 11 не видно в Chrome або Edge?', a: 'Відкрийте Параметри > Конфіденційність і безпека > Мікрофон та увімкніть доступ до мікрофона й доступ для класичних програм.' },
        { q: 'Як зробити тихий мікрофон Realtek гучнішим у Windows?', a: 'Перейдіть у Параметри > Система > Звук > Вхід, виберіть мікрофон і підніміть гучність до 80–100%.' },
        { q: 'Чи можна перевірити USB-мікрофон або гарнітуру на ноутбуці?', a: 'Так. Підключіть пристрій, натисніть Показати мікрофони, виберіть його й запустіть тест.' },
        { q: 'Чому в записі Windows чути шум або тріск?', a: 'У Панелі звуку > Запис > Рівні знизьте Підсилення мікрофона до +0 дБ або +10 дБ.' }
      ]
    },
    mac: {
      title: 'Перевірка Мікрофона Mac і Safari — Тест macOS Онлайн',
      description: 'Перевірте мікрофон MacBook, iMac або Mac mini у Safari та Chrome. Тест вбудованого мікрофона, USB-C інтерфейсів і дозволів macOS локально.',
      badge: 'macOS і Safari • 100% Локально',
      heading: '<h1>Перевірка мікрофона на <span>Mac</span></h1>',
      heroDescription: 'Перевірте вбудований мікрофон MacBook, AirPods або USB-C мікрофон у Safari та Chrome—100% локально з dBFS і прослуховуванням.',
      button: 'Почати тест на Mac',
      breadcrumbLabel: 'Тест Мікрофона Mac',
      featuresHeading: 'Оптимізовано для macOS, MacBook і Safari.',
      featuresLead: 'Перевірте Core Audio, дозволи Safari та Ізоляцію голосу за секунди.',
      features: [
        { title: 'Дозволи macOS і Safari', desc: 'Переконайтеся, що Системні параметри > Приватність і безпека > Мікрофон дозволяють браузер.' },
        { title: 'Вбудований та USB-C вхід', desc: 'Порівняйте мікрофон MacBook із зовнішнім USB-C мікрофоном чи аудіоінтерфейсом.' },
        { title: 'Тест Ізоляції голосу macOS', desc: 'Запишіть короткий кліп, щоб порівняти Стандартний режим та Ізоляцію голосу.' }
      ],
      howHeading: 'Перевірте мікрофон Mac за 3 кроки.',
      howLead: 'Миттєва перевірка у Safari, Chrome і Firefox на macOS.',
      steps: [
        { title: 'Дозвольте Safari або Chrome', desc: 'Натисніть Почати тест на Mac і підтвердіть доступ до мікрофона.' },
        { title: 'Виберіть вхід у macOS', desc: 'Укажіть мікрофон MacBook або зовнішній USB-C пристрій і промовте фразу.' },
        { title: 'Прослухайте локальний запис', desc: 'Перевірте хвилю та відтворіть кліп для оцінки гучності й чистоти.' }
      ],
      faqHeading: 'Питання про мікрофон на Mac і в Safari',
      faqLead: 'Вирішення блокування у Safari, гучності входу macOS і USB-C мікрофонів.',
      faqs: [
        { q: 'Чому Safari блокує мікрофон на Mac?', a: 'Відкрийте Safari > Параметри > Вебсайти > Мікрофон і виберіть Дозволити для testyourmicrophone.com.' },
        { q: 'Як підвищити гучність мікрофона на MacBook?', a: 'Відкрийте Системні параметри > Звук > Вхід, виберіть мікрофон і пересуньте повзунок входу праворуч.' },
        { q: 'Чи працює тест із USB-C мікрофоном на Mac?', a: 'Так. Підключіть його, натисніть Показати мікрофони й перевірте частоту дискретизації та dBFS.' },
        { q: 'Чи можна перевірити Ізоляцію голосу macOS тут?', a: 'Так. Натисніть помаранчеву іконку мікрофона в рядку меню під час тесту та порівняйте два записи.' }
      ]
    },
    teams: {
      title: 'Тест Мікрофона для Teams і Zoom — Перевірка До Дзвінка',
      description: 'Перевірте мікрофон перед зустріччю в Microsoft Teams, Zoom або Google Meet. Почуйте свій голос наживо чи в записі перед приєднанням.',
      badge: 'Teams, Zoom і Meet • 100% Локально',
      heading: '<h1>Перевірка мікрофона для <span>Teams і Zoom</span></h1>',
      heroDescription: 'Перевірте звук за 5 секунд до дзвінка в Microsoft Teams, Zoom або Google Meet. Переконайтеся у чіткості голосу та правильній гарнітурі.',
      button: 'Тест для Teams і Zoom',
      breadcrumbLabel: 'Тест Teams і Zoom',
      featuresHeading: 'Готовність до Teams, Zoom і Google Meet.',
      featuresLead: 'Перевірте гарнітуру, гучність мовлення та фоновий шум перед входом.',
      features: [
        { title: 'Прослуховування до зустрічі', desc: 'Запишіть коротке вітання й почуйте точно те, що почують колеги.' },
        { title: 'Живий моніторинг (loopback)', desc: 'Одягніть навушники та увімкніть живий моніторинг, щоб налаштувати відстань.' },
        { title: 'Перевірка активного мікрофона', desc: 'Переконайтеся за назвою пристрою, що працює гарнітура, а не вебкамера.' }
      ],
      howHeading: 'Перевірка за 5 секунд до відеодзвінка.',
      howLead: 'Запобігайте вимкненому звуку та відлунню до натискання «Приєднатися».',
      steps: [
        { title: 'Виберіть гарнітуру для дзвінків', desc: 'Натисніть Показати мікрофони й оберіть той самий пристрій, що в Teams або Zoom.' },
        { title: 'Говоріть звичайним голосом', desc: 'Запустіть тест і перевірте піки від -18 до -6 dBFS без спотворень.' },
        { title: 'Прослухайте пробний запис', desc: 'Переконайтеся у відсутності гулу, луни чи приглушеного звуку.' }
      ],
      faqHeading: 'Питання щодо мікрофона для Teams і Zoom',
      faqLead: 'Швидке усунення проблем зі звуком перед онлайн-зустрічами.',
      faqs: [
        { q: 'Тут мікрофон працює, але в Teams мене не чують — чому?', a: 'Відкрийте Параметри > Пристрої в Teams і виберіть точно той мікрофон, який реагує тут.' },
        { q: 'Чому мій голос звучить здалеку в Zoom або Meet?', a: 'Комп’ютер часто обирає вбудований мікрофон ноутбука замість гарнітури. Перевірте активний пристрій тут.' },
        { q: 'Чи може активний дзвінок блокувати тест у браузері?', a: 'Так, якщо інша програма зайняла монопольний режим у Windows. Завершіть дзвінок і спробуйте ще раз.' },
        { q: 'Чи потрібні навушники для живого прослуховування?', a: 'Так, завжди підключайте навушники перед увімкненням loopback, щоб уникнути свисту.' }
      ]
    },
    airpods: {
      title: 'Тест Мікрофона AirPods і Bluetooth — Бездротовий Тест',
      description: 'Перевірте мікрофон AirPods, AirPods Pro та Bluetooth-навушників у браузері. Оцініть чіткість голосу, режим Hands-Free, dBFS і запис.',
      badge: 'AirPods і Bluetooth • 100% Локально',
      heading: '<h1>Перевірка мікрофона <span>AirPods</span></h1>',
      heroDescription: 'Перевірте AirPods, AirPods Pro і Bluetooth-гарнітуру у браузері—рівень у реальному часі та локальне прослуховування.',
      button: 'Почати тест AirPods',
      breadcrumbLabel: 'Тест AirPods',
      featuresHeading: 'Для AirPods та Bluetooth-гарнітур.',
      featuresLead: 'Перевірте режим Hands-Free, чіткість мовлення та стабільність з’єднання.',
      features: [
        { title: 'Лівий та правий AirPod', desc: 'Перевірте, чи чітко записує лівий, правий або автоматичний мікрофон AirPods.' },
        { title: 'Перевірка Bluetooth Hands-Free', desc: 'Переконайтеся, що комп’ютер використовує Bluetooth-мікрофон, а не вбудований.' },
        { title: 'Виявлення обривів і тріску', desc: 'Запишіть 5-секундний кліп, щоб помітити перебої Bluetooth чи шум вітру.' }
      ],
      howHeading: 'Перевірка AirPods за 3 кроки.',
      howLead: 'Підходить для AirPods, AirPods Pro, Max, Sony, Bose та Jabra.',
      steps: [
        { title: 'Підключіть AirPods через Bluetooth', desc: 'Вставте AirPods, перевірте з’єднання й натисніть Показати мікрофони.' },
        { title: 'Виберіть AirPods як вхід', desc: 'Укажіть AirPods (у Windows часто Hands-Free AG Audio) зі списку.' },
        { title: 'Запишіть і прослухайте голос', desc: 'Говоріть 5 секунд і прослухайте кліп для оцінки гучності й чіткості.' }
      ],
      faqHeading: 'Питання про мікрофон AirPods і Bluetooth',
      faqLead: 'Поради щодо стиснення звуку у Windows, Hands-Free і приглушених AirPods.',
      faqs: [
        { q: 'Чому AirPods звучать гірше у Windows із ввімкненим мікрофоном?', a: 'Bluetooth перемикається зі стерео A2DP на вузькосмуговий Hands-Free (HFP). Виберіть Hands-Free AG Audio і тримайтеся ближче до ПК.' },
        { q: 'Як перевірити окремо лівий або правий мікрофон AirPods?', a: 'У налаштуваннях Bluetooth AirPods виберіть Завжди лівий або Завжди правий і порівняйте тут два записи.' },
        { q: 'Чому комп’ютер записує з вбудованого мікрофона замість AirPods?', a: 'Натисніть Показати мікрофони, виберіть AirPods вручну та встановіть їх входом за замовчуванням.' },
        { q: 'Як покращити приглушений мікрофон AirPods?', a: 'Обережно очистьте нижню сітку на ніжці та перевірте результат локальним записом.' }
      ]
    }
  },
  ja: {
    windows: {
      title: 'Windows 10・11 マイクテスト — 無料PCマイク確認',
      description: 'Windows 10・11やノートPCのマイクをブラウザで即座にテスト。Realtek・USBマイク・ヘッドセットのdBFSレベルと録音再生を確認。',
      badge: 'Windows 10 & 11 • 100%ローカル処理',
      heading: '<h1><span>Windows</span> でマイクをテスト</h1>',
      heroDescription: 'Windows 10・11のRealtek内蔵マイク、USBマイク、ヘッドセットをコントロールパネルを開かずに即確認。リアルタイムdBFS表示とローカル再生に対応。',
      button: 'Windowsマイクテストを開始',
      breadcrumbLabel: 'Windowsマイクテスト',
      featuresHeading: 'Windows 10・11の音声確認に最適化。',
      featuresLead: 'ミュート設定、端子違い、音量不足やマイクブーストのノイズを数秒で特定します。',
      features: [
        { title: 'Windowsプライバシー権限チェック', desc: 'Windows設定＞プライバシー＞マイクでChromeやEdgeが許可されているか即確認できます。' },
        { title: 'Realtek・USBデバイス切替', desc: 'Realtek Audio、USBコンデンサー、Webカメラ、3.5mmヘッドセットを一覧から選択可能。' },
        { title: 'dBFS音量とノイズ確認', desc: 'Windowsのマイクブーストによる「サー」という雑音や音量不足をローカル録音で検証。' }
      ],
      howHeading: 'Windowsマイク確認の3ステップ。',
      howLead: 'Edge・Chrome・Firefoxでインストール不要ですぐに使えます。',
      steps: [
        { title: 'Windowsブラウザのマイクを許可', desc: 'テスト開始を押して「許可」を選択。反応しない場合はWindowsのプライバシー設定を確認します。' },
        { title: 'PCマイクを選択して発声', desc: '一覧からRealtekやUSBマイク、ヘッドセットを選び普段どおりの声で話します。' },
        { title: 'dBFSと録音再生で最終確認', desc: '-24〜-6 dBFSを目安に波形を確認し、短く録音してノイズや反響をチェックします。' }
      ],
      faqHeading: 'Windows 10・11マイクテストのよくある質問',
      faqLead: 'Windows PCでマイクが反応しない・小さい・雑音が入る時の解決策。',
      faqs: [
        { q: 'Windows 11でChromeやEdgeにマイクが表示されないのはなぜ？', a: '「設定＞プライバシーとセキュリティ＞マイク」を開き、「マイクへのアクセス」と「デスクトップアプリがマイクにアクセスできるようにする」の両方をオンにして再読み込みしてください。' },
        { q: 'WindowsでRealtekマイクの音量が小さい時の対処法は？', a: '「設定＞システム＞サウンド＞入力」からマイクを選び、入力音量を80〜100%に上げ、オーディオの強化をオフにして試してください。' },
        { q: 'WindowsノートPCでUSBマイクやヘッドセットもテストできますか？', a: 'はい。接続後に「マイクを表示」をクリックし、該当デバイスを選択してテストを開始してください。' },
        { q: 'Windowsの録音にホワイトノイズが入るのはなぜ？', a: 'サウンドコントロールパネルの「録音＞レベル」でマイクブーストを+0 dBまたは+10 dBに下げると改善します。' }
      ]
    },
    mac: {
      title: 'Mac・Safari マイクテスト — 無料macOSマイク確認',
      description: 'MacBook・iMac・Mac miniのマイクをSafariやChromeでテスト。内蔵マイクやUSB-Cオーディオインターフェース、macOS権限をローカルで確認。',
      badge: 'macOS & Safari • 100%ローカル処理',
      heading: '<h1><span>Mac</span> でマイクをテスト</h1>',
      heroDescription: 'MacBook内蔵マイク、AirPods、USB-CオーディオインターフェースをSafariやChromeで直接確認。サーバー送信なしの100%ローカル検証です。',
      button: 'Macマイクテストを開始',
      breadcrumbLabel: 'Macマイクテスト',
      featuresHeading: 'macOS・MacBook・Safari専用チェック。',
      featuresLead: 'Core Audioの入力選択、Safari権限、「声を分離」モードの効き方を数秒で確認。',
      features: [
        { title: 'macOSプライバシー＆Safari確認', desc: 'システム設定＞プライバシーとセキュリティ＞マイクでSafariやChromeが許可されているか確認。' },
        { title: '内蔵・USB-C入力を比較', desc: 'MacBook内蔵マイクと外部USB-Cマイクやインターフェースをワンクリックで切り替え。' },
        { title: 'macOS「声を分離」の検証', desc: '数秒録音して「標準」と「声を分離」で声の明瞭さがどう変わるか聞き比べられます。' }
      ],
      howHeading: 'Macマイク確認の3ステップ。',
      howLead: 'Safari・Chrome・Firefox上でmacOSの入力を即座にテスト。',
      steps: [
        { title: 'SafariまたはChromeで許可', desc: 'Macマイクテストを開始を押し、ブラウザのマイク使用許可を承認します。' },
        { title: 'macOS入力デバイスを選択', desc: 'MacBookのマイクやUSB-Cマイクを選び、普段の声量で話します。' },
        { title: 'ローカル録音で音質を確認', desc: 'リアルタイム波形と録音再生で、音量・ノイズ・部屋の響きをチェックします。' }
      ],
      faqHeading: 'Mac・Safariマイクテストのよくある質問',
      faqLead: 'Safariのマイク拒否、macOSサウンド入力設定、USB-C接続の対処法。',
      faqs: [
        { q: 'MacのSafariでマイクがブロックされる時は？', a: '「Safari＞設定＞Webサイト＞マイク」でtestyourmicrophone.comを「許可」にし、macOSの「プライバシーとセキュリティ＞マイク」も確認してください。' },
        { q: 'MacBookのマイク入力音量を上げる方法は？', a: '「システム設定＞サウンド＞入力」でマイクを選び、入力音量スライダーを右へ動かしながらこの画面のメーターを確認します。' },
        { q: 'Macに繋いだUSB-CマイクやオーディオIFも確認できますか？', a: 'はい。「マイクを表示」から選択すれば、サンプルレートとdBFSレベルをそのまま確認できます。' },
        { q: 'macOSの「声を分離」機能もテストできますか？', a: 'はい。テスト中にメニューバーのオレンジ色のマイクアイコンからモードを切り替え、録音再生で比較できます。' }
      ]
    },
    teams: {
      title: 'Teams・Zoom マイクテスト — Web会議前の音声確認',
      description: 'Microsoft Teams・Zoom・Google Meetの会議前にマイクをテスト。リアルタイムモニターやローカル録音で自分の声の聞こえ方を5秒で確認。',
      badge: 'Teams・Zoom・Meet • 100%ローカル',
      heading: '<h1><span>Teams・Zoom</span> 向けマイクテスト</h1>',
      heroDescription: 'Teams・Zoom・Google Meetの打ち合わせ前に「聞こえていますか？」の不安を解消。5秒でヘッドセット・音量・声のクリアさを確認できます。',
      button: 'Teams・Zoomテストを開始',
      breadcrumbLabel: 'Teams・Zoomテスト',
      featuresHeading: 'Teams・Zoom・Google Meet会議前に最適。',
      featuresLead: '入室前にマイク選択ミス、小さな声、生活音やエコーを素早くチェック。',
      features: [
        { title: '会議前の事前ボイス確認', desc: '短い挨拶を録音して再生すれば、会議相手に届くそのままの音質を確認できます。' },
        { title: 'リアルタイム返聴モニター', desc: 'イヤホン装着時にライブ返聴をオンにし、マイクとの距離やノイズを即調整。' },
        { title: '使用中デバイス名を可視化', desc: 'ヘッドセットではなく遠いWebカメラのマイクが選ばれていないか名称で確認。' }
      ],
      howHeading: '会議前5秒のクイックチェック。',
      howLead: '「参加」を押す前にミュートや入力間違いを防ぎます。',
      steps: [
        { title: '会議用ヘッドセットを選択', desc: '「マイクを表示」からTeamsやZoomで使うのと同じマイクを選びます。' },
        { title: '会議と同じ声量で話す', desc: 'テストを開始し、音割れしない-18〜-6 dBFS程度に収まるか確認します。' },
        { title: '録音再生でクリアさを確認', desc: '5秒録音して聞き直し、エアコン音や反響・こもりがないか確認します。' }
      ],
      faqHeading: 'Teams・Zoomマイクのよくある質問',
      faqLead: 'オンライン会議で声が届かない・遠い・ハウリングする時の対策。',
      faqs: [
        { q: 'ここでは反応するのにMicrosoft Teamsで声が届かないのは？', a: 'Teamsの「設定＞デバイス」を開き、このページで正常に動いたマイクと全く同じデバイス名を選択してください。' },
        { q: 'ZoomやGoogle Meetで声が遠く聞こえる原因は？', a: 'ヘッドセットではなくPC内蔵マイクが使われているケースが多いです。ここでアクティブなデバイス名を確認してください。' },
        { q: '通話中だとブラウザのマイクテストが動かないことがありますか？', a: 'はい。Windowsで別アプリが排他モードでマイクを占有している場合は通話を閉じてから再実行してください。' },
        { q: 'リアルタイム返聴を使う時はイヤホンが必要ですか？', a: 'はい。スピーカーからハウリングが起きるため、必ずイヤホンやヘッドホンを接続してから有効にしてください。' }
      ]
    },
    airpods: {
      title: 'AirPods・Bluetooth マイクテスト — ワイヤレス確認',
      description: 'AirPods・AirPods Pro・Bluetoothイヤホンのマイクをブラウザで確認。ハンズフリー音質、dBFSレベル、左右マイクと録音再生を即チェック。',
      badge: 'AirPods & Bluetooth • 100%ローカル',
      heading: '<h1><span>AirPods</span> のマイクをテスト</h1>',
      heroDescription: 'AirPods、AirPods Pro、Bluetoothヘッドセットのマイクを通話前にブラウザで確認。声の明瞭さ・途切れ・左右切替を即テスト。',
      button: 'AirPodsテストを開始',
      breadcrumbLabel: 'AirPodsマイクテスト',
      featuresHeading: 'AirPods・Bluetoothイヤホン専用設計。',
      featuresLead: 'ワイヤレス接続時のハンズフリー切替や音途切れ、こもりを一目で確認。',
      features: [
        { title: '左右AirPodマイク個別検証', desc: '左・右・自動設定それぞれのマイクがクリアに声を拾えているか確認できます。' },
        { title: 'Bluetoothハンズフリー確認', desc: 'PCやMacが内蔵マイクではなく正しくBluetoothマイクへ切り替わっているか確認。' },
        { title: '途切れ・風切り音チェック', desc: '5秒間のローカル録音でBluetooth特有の途切れやこもり音をすぐ発見。' }
      ],
      howHeading: 'AirPods・Bluetoothマイク確認の3ステップ。',
      howLead: 'AirPods、AirPods Pro、MaxやSony・Bose・Jabra製品に対応。',
      steps: [
        { title: 'AirPodsをBluetooth接続', desc: '耳に装着してBluetooth接続を確認したら「マイクを表示」をクリックします。' },
        { title: '入力にAirPodsを選択', desc: '一覧からAirPods（WindowsではHands-Free AG Audio）を選びます。' },
        { title: '録音再生で音声品質を確認', desc: '5秒ほど普段どおりに話し、再生してクリアさと接続の安定性を確認します。' }
      ],
      faqHeading: 'AirPods・Bluetoothマイクのよくある質問',
      faqLead: 'Windowsでの音質低下、左右チェック、こもった音声の解決方法。',
      faqs: [
        { q: 'Windowsでマイクを使うとAirPodsの音質が変わるのはなぜ？', a: 'マイク稼働時はBluetoothがステレオA2DPから通話用のHFP（Hands-Free）へ切り替わる仕様です。Hands-Free AG Audioを選びPCの近くで使用してください。' },
        { q: '左だけ・右だけのAirPodマイクを確認する方法は？', a: 'iPhoneやMacのAirPods Bluetooth設定で「常に左」「常に右」を切り替え、このページで2回録音して聞き比べてください。' },
        { q: 'AirPodsではなくPC内蔵マイクが使われてしまう時は？', a: '「マイクを表示」からAirPodsを手動選択し、OSのサウンド設定でも既定の入力をAirPodsにしてください。' },
        { q: 'AirPodsのマイク音声がこもる時の改善方法は？', a: 'ステム下部の小さなメッシュ部分を優しく清掃し、ローカル録音で改善を確認してください。' }
      ]
    }
  },
  ko: {
    windows: {
      title: 'Windows 10 & 11 마이크 테스트 — 무료 PC 마이크 확인',
      description: 'Windows 10, Windows 11 및 노트북 마이크를 브라우저에서 즉시 테스트하세요. Realtek, USB, 헤드셋 실시간 dBFS와 녹음 재생 확인.',
      badge: 'Windows 10 & 11 • 100% 로컬',
      heading: '<h1><span>Windows</span> 마이크 테스트</h1>',
      heroDescription: 'Windows 10·11의 Realtek 내장 마이크, USB 마이크, 헤드셋을 제어판 없이 바로 확인하세요—실시간 dBFS와 즉시 로컬 재생 지원.',
      button: 'Windows 마이크 테스트 시작',
      breadcrumbLabel: 'Windows 마이크 테스트',
      featuresHeading: 'Windows 10 & 11 오디오 점검에 최적화.',
      featuresLead: '음소거된 입력, 잘못된 단자, 낮은 증폭이나 잡음을 몇 초 만에 찾으세요.',
      features: [
        { title: 'Windows 개인정보 권한 확인', desc: '설정 > 개인 정보 > 마이크에서 Chrome·Edge 접근이 허용되었는지 바로 확인합니다.' },
        { title: 'Realtek & USB 장치 선택', desc: 'Realtek Audio, USB 마이크, 웹캠, 3.5mm 헤드셋을 목록에서 즉시 전환하세요.' },
        { title: '실시간 dBFS & 잡음 점검', desc: 'Windows 마이크 증폭으로 인한 화이트 노이즈나 작은 소리를 녹음 재생으로 확인합니다.' }
      ],
      howHeading: '3단계로 끝내는 Windows 마이크 점검.',
      howLead: 'Edge, Chrome, Firefox에서 별도 설치 없이 바로 작동합니다.',
      steps: [
        { title: 'Windows 브라우저 마이크 허용', desc: '테스트 시작을 누르고 허용을 선택하세요. 필요 시 Windows 개인 정보 설정을 확인합니다.' },
        { title: 'PC 마이크 선택 후 말하기', desc: '목록에서 Realtek, USB 또는 헤드셋 마이크를 선택하고 평소 목소리로 말하세요.' },
        { title: 'dBFS와 녹음 재생 확인', desc: '-24 ~ -6 dBFS 구간을 확인하고 짧은 녹음을 재생해 잡음 여부를 점검하세요.' }
      ],
      faqHeading: 'Windows 10 & 11 마이크 자주 묻는 질문',
      faqLead: 'Windows PC에서 마이크가 안 들리거나 작고 잡음이 날 때 해결 방법.',
      faqs: [
        { q: 'Windows 11에서 Chrome이나 Edge에 마이크가 안 보이는 이유는?', a: '설정 > 개인 정보 및 보안 > 마이크에서 "마이크 액세스"와 "데스크톱 앱에서 마이크에 액세스하도록 허용"을 모두 켠 뒤 새로고침하세요.' },
        { q: 'Windows에서 Realtek 마이크 소리가 너무 작을 때는?', a: '설정 > 시스템 > 소리 > 입력에서 마이크를 선택하고 입력 볼륨을 80~100%로 올린 뒤 오디오 향상을 꺼 보세요.' },
        { q: 'Windows 노트북에서 USB 마이크나 헤드셋도 테스트되나요?', a: '네. 장치를 연결하고 마이크 표시를 누른 뒤 해당 장치를 선택해 테스트하세요.' },
        { q: 'Windows 녹음에 지지직거리는 잡음이 들리는 이유는?', a: '소리 제어판 > 녹음 > 수준에서 마이크 증폭을 +0 dB 또는 +10 dB로 낮추고 다시 확인하세요.' }
      ]
    },
    mac: {
      title: 'Mac & Safari 마이크 테스트 — 무료 macOS 마이크 확인',
      description: 'MacBook, iMac, Mac mini 마이크를 Safari와 Chrome에서 테스트하세요. 내장 마이크, USB-C 오디오 인터페이스, macOS 권한을 로컬 확인.',
      badge: 'macOS & Safari • 100% 로컬',
      heading: '<h1><span>Mac</span> 마이크 테스트</h1>',
      heroDescription: 'MacBook 내장 마이크, AirPods, USB-C 오디오 인터페이스를 Safari와 Chrome에서 바로 점검—100% 로컬 실시간 dBFS와 녹음 재생.',
      button: 'Mac 마이크 테스트 시작',
      breadcrumbLabel: 'Mac 마이크 테스트',
      featuresHeading: 'macOS, MacBook, Safari 맞춤 점검.',
      featuresLead: 'Core Audio 입력, Safari 권한, macOS 음성 분리 모드를 몇 초 만에 확인하세요.',
      features: [
        { title: 'macOS 개인정보 & Safari 확인', desc: '시스템 설정 > 개인정보 보호 및 보안 > 마이크에서 브라우저 허용 여부를 확인합니다.' },
        { title: '내장 & USB-C 입력 비교', desc: 'MacBook 내장 마이크와 외장 USB-C 마이크 또는 오디오 인터페이스를 쉽게 비교하세요.' },
        { title: 'macOS 음성 분리 테스트', desc: '짧은 클립을 녹음해 표준 모드와 음성 분리 모드의 선명도 차이를 들어보세요.' }
      ],
      howHeading: '3단계 Mac 마이크 점검.',
      howLead: 'macOS Safari, Chrome, Firefox에서 즉시 작동합니다.',
      steps: [
        { title: 'Safari 또는 Chrome 권한 허용', desc: 'Mac 마이크 테스트 시작을 누르고 브라우저의 마이크 권한 요청을 승인하세요.' },
        { title: 'macOS 입력 장치 선택', desc: 'MacBook 마이크나 외장 USB-C 장치를 선택하고 한 문장을 말해 보세요.' },
        { title: '로컬 녹음으로 음질 확인', desc: '실시간 파형과 재생 기능으로 음량, 선명도, 울림을 확인하세요.' }
      ],
      faqHeading: 'Mac & Safari 마이크 자주 묻는 질문',
      faqLead: 'Safari 차단 해제, macOS 입력 음량, USB-C 마이크 문제 해결.',
      faqs: [
        { q: 'Mac Safari에서 마이크가 차단될 때는 어떻게 하나요?', a: 'Safari > 설정 > 웹 사이트 > 마이크에서 testyourmicrophone.com을 허용으로 바꾸고 macOS 개인정보 보호 설정도 확인하세요.' },
        { q: 'MacBook 마이크 입력 음량을 높이려면?', a: '시스템 설정 > 사운드 > 입력에서 마이크를 선택하고 입력 음량 슬라이더를 오른쪽으로 조절하세요.' },
        { q: 'Mac에 연결한 USB-C 마이크나 오디오 인터페이스도 되나요?', a: '네. 장치를 연결하고 마이크 표시를 눌러 샘플레이트와 dBFS 반응을 확인하세요.' },
        { q: 'macOS 음성 분리 모드도 테스트할 수 있나요?', a: '네. 테스트 중 메뉴 막대의 주황색 마이크 아이콘에서 모드를 바꿔가며 녹음해 비교해 보세요.' }
      ]
    },
    teams: {
      title: 'Teams & Zoom 마이크 테스트 — 화상 회의 전 음성 점검',
      description: 'Microsoft Teams, Zoom, Google Meet 회의 전 마이크를 테스트하세요. 실시간 모니터링과 녹음 재생으로 5초 만에 깨끗한 음성을 확인합니다.',
      badge: 'Teams, Zoom & Meet • 100% 로컬',
      heading: '<h1><span>Teams & Zoom</span> 마이크 테스트</h1>',
      heroDescription: 'Teams, Zoom, Google Meet 회의 시작 5초 전 마이크와 헤드셋을 점검하세요. 상대방에게 들리는 내 목소리를 미리 확인할 수 있습니다.',
      button: 'Teams & Zoom 테스트 시작',
      breadcrumbLabel: 'Teams & Zoom 테스트',
      featuresHeading: 'Teams, Zoom, Google Meet 회의 준비 완료.',
      featuresLead: '입장 전에 헤드셋 연결, 목소리 크기, 배경 소음을 한 번에 확인하세요.',
      features: [
        { title: '회의 전 목소리 미리듣기', desc: '짧은 인사를 녹음해 재생하면 회의 참가자가 듣는 실제 음질을 바로 확인합니다.' },
        { title: '실시간 루프백 모니터', desc: '이어폰을 연결하고 내 소리 듣기를 켜서 마이크 거리와 잡음을 조절하세요.' },
        { title: '활성 회의 마이크 확인', desc: '헤드셋 대신 먼 웹캠 마이크가 잡히지 않았는지 정확한 장치명으로 확인합니다.' }
      ],
      howHeading: '회의 전 5초 빠른 마이크 체크.',
      howLead: '참가 버튼을 누르기 전에 음소거와 에코를 예방하세요.',
      steps: [
        { title: '회의용 헤드셋 선택', desc: '마이크 표시를 눌러 Teams나 Zoom에서 사용할 마이크를 선택하세요.' },
        { title: '회의 볼륨으로 말하기', desc: '테스트를 시작하고 깨짐 없이 -18 ~ -6 dBFS 범위에 들어오는지 확인하세요.' },
        { title: '테스트 녹음 재생 확인', desc: '5초 녹음을 들어보며 웅웅거림, 에코, 먹먹함이 없는지 확인하세요.' }
      ],
      faqHeading: 'Teams & Zoom 마이크 자주 묻는 질문',
      faqLead: '화상 회의에서 목소리가 안 들리거나 멀게 들릴 때 빠른 해결책.',
      faqs: [
        { q: '여기서는 잘 되는데 Microsoft Teams에서 소리가 안 나요.', a: 'Teams 설정 > 장치에서 이 페이지에서 반응한 것과 완전히 동일한 마이크 장치를 선택하세요.' },
        { q: 'Zoom이나 Meet에서 목소리가 멀리서 들리는 이유는?', a: '헤드셋 대신 노트북 내장 마이크가 선택된 경우가 많습니다. 여기에서 활성 장치 이름을 확인하세요.' },
        { q: '통화 중이면 브라우저 마이크 테스트가 막히나요?', a: '네. Windows에서 다른 앱이 독점 모드로 마이크를 사용 중이면 통화를 종료한 뒤 다시 시도하세요.' },
        { q: '실시간 내 소리 듣기에는 이어폰이 필요한가요?', a: '네. 스피커 하울링을 막기 위해 실시간 루프백 전에 반드시 이어폰이나 헤드폰을 연결하세요.' }
      ]
    },
    airpods: {
      title: 'AirPods & 블루투스 마이크 테스트 — 무선 이어폰 확인',
      description: 'AirPods, AirPods Pro 및 블루투스 헤드셋 마이크를 브라우저에서 테스트하세요. 핸즈프리 음질, dBFS 레벨, 녹음 재생을 바로 확인.',
      badge: 'AirPods & Bluetooth • 100% 로컬',
      heading: '<h1><span>AirPods</span> 마이크 테스트</h1>',
      heroDescription: 'AirPods, AirPods Pro, 블루투스 이어폰 마이크를 브라우저에서 점검하세요. 통화 전 무선 음질과 연결 안정성을 바로 확인합니다.',
      button: 'AirPods 테스트 시작',
      breadcrumbLabel: 'AirPods 마이크 테스트',
      featuresHeading: 'AirPods & 블루투스 헤드셋 전용.',
      featuresLead: '핸즈프리 전환, 음성 선명도, 무선 끊김 여부를 즉시 확인하세요.',
      features: [
        { title: '왼쪽·오른쪽 AirPod 개별 확인', desc: '왼쪽, 오른쪽 또는 자동 설정 마이크가 모두 선명하게 수음하는지 확인합니다.' },
        { title: '블루투스 핸즈프리 확인', desc: 'PC나 Mac이 내장 마이크가 아니라 AirPods 입력을 사용 중인지 검증합니다.' },
        { title: '끊김 및 잡음 탐지', desc: '5초 로컬 녹음으로 블루투스 압축 음질이나 끊김, 바람 소리를 확인하세요.' }
      ],
      howHeading: '3단계 AirPods & 블루투스 점검.',
      howLead: 'AirPods, AirPods Pro, Max 및 Sony, Bose, Jabra 헤드셋 지원.',
      steps: [
        { title: 'AirPods 블루투스 연결', desc: 'AirPods를 착용하고 블루투스 연결을 확인한 뒤 마이크 표시를 누르세요.' },
        { title: '입력 장치로 AirPods 선택', desc: '목록에서 AirPods(Windows에서는 Hands-Free AG Audio)를 선택하세요.' },
        { title: '녹음 재생으로 선명도 확인', desc: '5초간 말한 뒤 재생해 음량, 명료도, 연결 안정성을 확인하세요.' }
      ],
      faqHeading: 'AirPods & 블루투스 마이크 질문',
      faqLead: 'Windows 음질 저하, 좌우 마이크 테스트, 먹먹한 소리 해결법.',
      faqs: [
        { q: 'Windows에서 마이크를 켜면 AirPods 음질이 낮아지는 이유는?', a: '마이크 사용 시 블루투스가 스테레오 A2DP에서 통화용 핸즈프리(HFP)로 전환되기 때문입니다. Hands-Free AG Audio를 선택하고 PC 가까이서 사용하세요.' },
        { q: '왼쪽 또는 오른쪽 AirPod 마이크만 따로 테스트하려면?', a: 'iPhone이나 Mac의 AirPods 블루투스 설정에서 항상 왼쪽 또는 항상 오른쪽으로 바꾼 뒤 여기서 두 번 녹음해 비교하세요.' },
        { q: 'AirPods 대신 노트북 내장 마이크가 작동하는 이유는?', a: '마이크 표시에서 AirPods를 직접 선택하고 시스템 사운드 설정에서도 기본 입력으로 지정하세요.' },
        { q: 'AirPods 마이크 소리가 먹먹할 때 해결법은?', a: '하단 스템의 마이크 그릴을 부드럽게 청소한 뒤 로컬 녹음으로 다시 확인하세요.' }
      ]
    }
  },
  'zh-cn': {
    windows: {
      title: 'Windows 10 & 11 麦克风测试 — 免费电脑麦检测',
      description: '在线测试 Windows 10、Windows 11 或笔记本麦克风。即时检测 Realtek、USB 麦克风与耳麦，提供实时 dBFS 电平与本地回放。',
      badge: 'Windows 10 & 11 • 100% 本地检测',
      heading: '<h1><span>Windows</span> 麦克风测试</h1>',
      heroDescription: '无需翻找控制面板，直接在浏览器中检测 Windows 10/11 的 Realtek、USB 麦克风或耳麦——实时 dBFS 波形与即时本地回放。',
      button: '开始 Windows 麦克风测试',
      breadcrumbLabel: 'Windows 麦克风测试',
      featuresHeading: '专为 Windows 10 & 11 音频检测打造。',
      featuresLead: '几秒内排查静音、插孔错误、音量过小或电流麦问题。',
      features: [
        { title: 'Windows 隐私权限检查', desc: '即时确认 设置 > 隐私 > 麦克风 是否已向 Chrome 或 Edge 开放权限。' },
        { title: 'Realtek 与 USB 设备切换', desc: '在 Realtek Audio、USB 电容麦、摄像头麦和 3.5mm 耳麦间一键切换。' },
        { title: '实时 dBFS 与底噪排查', desc: '通过本地录音回放，快速识别 Windows 麦克风加强引起的电流声或底噪。' }
      ],
      howHeading: '三步检测 Windows 麦克风。',
      howLead: '支持 Edge、Chrome 和 Firefox，无需下载安装任何软件。',
      steps: [
        { title: '允许浏览器使用 Windows 麦克风', desc: '点击开始测试并选择“允许”。若无反应，请检查 Windows 隐私中的麦克风开关。' },
        { title: '选择电脑输入设备', desc: '从列表中选择 Realtek、USB 麦克风或耳麦，以正常音量说话。' },
        { title: '查看 dBFS 并回放试听', desc: '建议峰值处于 -24 至 -6 dBFS，并录制几秒本地音频检查清晰度与底噪。' }
      ],
      faqHeading: 'Windows 10 & 11 麦克风常见问题',
      faqLead: '快速解决电脑麦克风没声音、声音小或有电流杂音的问题。',
      faqs: [
        { q: '为什么 Chrome 或 Edge 检测不到我的 Windows 11 麦克风？', a: '请打开 设置 > 隐私和安全性 > 麦克风，同时开启“麦克风访问权限”和“允许桌面应用访问麦克风”，然后刷新页面。' },
        { q: 'Windows 上的 Realtek 麦克风声音太小怎么办？', a: '进入 设置 > 系统 > 声音 > 输入，选择麦克风并将输入音量调至 80%–100%，如有发闷可关闭音频增强。' },
        { q: '可以测试 Windows 笔记本上的 USB 麦克风或耳麦吗？', a: '可以。插好设备后点击“显示麦克风”，在列表中选择对应设备即可开始测试。' },
        { q: '为什么 Windows 录音里有沙沙声或电流声？', a: '在声音控制面板 > 录制 > 级别中，将“麦克风加强”降至 +0 dB 或 +10 dB 后重试。' }
      ]
    },
    mac: {
      title: 'Mac & Safari 麦克风测试 — 免费 macOS 检测',
      description: '在 Safari 或 Chrome 中测试 MacBook、iMac 或 Mac mini 麦克风。100% 本地检测内置麦克风、USB-C 声卡与 macOS 权限。',
      badge: 'macOS & Safari • 100% 本地检测',
      heading: '<h1><span>Mac</span> 麦克风测试</h1>',
      heroDescription: '在 Safari 或 Chrome 中直接测试 MacBook 内置麦克风、AirPods 或 USB-C 声卡——全程本地处理，不上传录音。',
      button: '开始 Mac 麦克风测试',
      breadcrumbLabel: 'Mac 麦克风测试',
      featuresHeading: '专为 macOS、MacBook 与 Safari 优化。',
      featuresLead: '快速检查 Core Audio 输入、Safari 权限以及 macOS 语音突显效果。',
      features: [
        { title: 'macOS 隐私与 Safari 权限', desc: '确认 系统设置 > 隐私与安全性 > 麦克风 已允许 Safari 或 Chrome 访问。' },
        { title: '内置与 USB-C 麦克风对比', desc: '轻松在 MacBook 内置阵列麦与外接 USB-C 麦克风或声卡之间切换。' },
        { title: '测试 macOS 语音突显', desc: '录制几秒音频，直接对比“标准”与“语音突显”模式的人声清晰度。' }
      ],
      howHeading: '三步检测 Mac 麦克风。',
      howLead: '在 macOS 的 Safari、Chrome 与 Firefox 中即开即测。',
      steps: [
        { title: '授权 Safari 或 Chrome', desc: '点击开始 Mac 麦克风测试并同意浏览器的麦克风授权请求。' },
        { title: '选择 macOS 音频输入', desc: '从列表选择 MacBook 麦克风或外接 USB-C 设备并正常说话。' },
        { title: '回放录音检查音质', desc: '观察实时波形并播放本地录音，确认音量充足且无回声。' }
      ],
      faqHeading: 'Mac & Safari 麦克风常见问题',
      faqLead: '解决 Safari 拦截、macOS 输入音量过低及外接 USB-C 麦克风问题。',
      faqs: [
        { q: '为什么 Safari 阻止了我的 Mac 麦克风？', a: '打开 Safari > 设置 > 网站 > 麦克风，将 testyourmicrophone.com 设为“允许”，并检查 macOS 隐私与安全性设置。' },
        { q: '如何调高 MacBook 的麦克风输入音量？', a: '打开 系统设置 > 声音 > 输入，选中当前麦克风并将输入音量滑块向右拉动。' },
        { q: '支持测试 Mac 上的 USB-C 麦克风或声卡吗？', a: '支持。连接设备后点击“显示麦克风”选择即可查看采样率与 dBFS 电平。' },
        { q: '可以在这里测试 macOS 语音突显吗？', a: '可以。测试时点击菜单栏橙色麦克风图标切换模式，并用本地录音对比效果。' }
      ]
    },
    teams: {
      title: 'Teams & Zoom 麦克风测试 — 视频会议前试麦',
      description: '在 Microsoft Teams、Zoom 或 Google Meet 会议前免费测试麦克风。支持实时耳返与本地录音回放，避免静音和杂音尴尬。',
      badge: 'Teams、Zoom & Meet • 100% 本地',
      heading: '<h1><span>Teams & Zoom</span> 会议麦克风测试</h1>',
      heroDescription: '在进入 Teams、Zoom 或 Google Meet 视频会议前花 5 秒试麦，提前确认耳麦选择、音量和通话清晰度。',
      button: '开始 Teams & Zoom 测试',
      breadcrumbLabel: 'Teams & Zoom 测试',
      featuresHeading: '为 Teams、Zoom 与 Google Meet 做好准备。',
      featuresLead: '入会前快速确认耳麦、人声音量与环境噪音，告别“你没开麦”。',
      features: [
        { title: '会前人声回放试听', desc: '录制一句简短问候并回放，听到同事在会议中听到的真实音质。' },
        { title: '实时耳返监听', desc: '戴上耳机开启实时监听，立即调整麦距并检查房间回声。' },
        { title: '确认会议使用正确设备', desc: '核对当前活动设备名称，避免误用远处摄像头麦克风。' }
      ],
      howHeading: '视频会议前 5 秒快速试麦。',
      howLead: '点击“加入会议”前提前排除静音与设备选错问题。',
      steps: [
        { title: '选择会议用耳麦', desc: '点击“显示麦克风”，选择与 Teams 或 Zoom 中相同的耳麦或 USB 麦克风。' },
        { title: '以正常会议音量说话', desc: '开始测试并保持峰值在 -18 至 -6 dBFS 之间，避免爆音。' },
        { title: '回放试听确认清晰度', desc: '听一遍 5 秒本地录音，排除电流声、回声或声音发闷。' }
      ],
      faqHeading: 'Teams & Zoom 麦克风常见问题',
      faqLead: '解决线上会议无声、声音遥远或设备占用问题。',
      faqs: [
        { q: '这里麦克风正常，为什么 Teams 里别人听不到我？', a: '请打开 Teams 设置 > 设备，确保所选麦克风与本页测试正常的设备名称完全一致。' },
        { q: '为什么我在 Zoom 或 Meet 里听起来很远？', a: '电脑可能默认使用了笔记本内置麦而非耳麦。可在此核对活动设备名称。' },
        { q: '正在通话会影响浏览器麦克风测试吗？', a: '会的，如果 Windows 上有软件启用了独占模式，请先结束通话再重试。' },
        { q: '使用实时耳返需要戴耳机吗？', a: '需要。开启实时监听前请务必佩戴耳机，以免扬声器产生啸叫。' }
      ]
    },
    airpods: {
      title: 'AirPods & 蓝牙麦克风测试 — 无线耳机收音检测',
      description: '在线测试 AirPods、AirPods Pro 与蓝牙耳机麦克风。检查免提模式、实时 dBFS 电平与本地回放，通话前确认无线语音清晰度。',
      badge: 'AirPods & 蓝牙 • 100% 本地',
      heading: '<h1><span>AirPods</span> 麦克风测试</h1>',
      heroDescription: '在浏览器中直接检测 AirPods、AirPods Pro 与蓝牙耳机的收音清晰度、左右切换与连接稳定性。',
      button: '开始 AirPods 测试',
      breadcrumbLabel: 'AirPods 麦克风测试',
      featuresHeading: '专为 AirPods 与蓝牙耳机打造。',
      featuresLead: '验证免提模式切换、人声清晰度与无线抗断连表现。',
      features: [
        { title: '左右 AirPod 单独测试', desc: '检查左侧、右侧或自动切换的 AirPods 麦克风是否都能清晰收音。' },
        { title: '蓝牙免提输入验证', desc: '确认电脑确实使用了蓝牙耳机麦克风，而非笔记本内置麦。' },
        { title: '排查断续与电流杂音', desc: '录制 5 秒本地音频，快速发现蓝牙断音、压缩发闷或风噪。' }
      ],
      howHeading: '三步检测 AirPods 麦克风。',
      howLead: '适用于 AirPods、AirPods Pro、Max 及 Sony、Bose、Jabra 蓝牙耳机。',
      steps: [
        { title: '蓝牙连接 AirPods', desc: '戴上 AirPods 确认蓝牙已连接，然后点击“显示麦克风”。' },
        { title: '选择 AirPods 作为输入', desc: '在列表中选择 AirPods（Windows 下通常显示为 Hands-Free AG Audio）。' },
        { title: '录音回放检查语音清晰度', desc: '正常说话 5 秒并回放录音，确认音量与无线稳定性。' }
      ],
      faqHeading: 'AirPods & 蓝牙麦克风常见问题',
      faqLead: '解答 Windows 蓝牙音质变差、左右耳单独检测及声音发闷问题。',
      faqs: [
        { q: '为什么在 Windows 上开启麦克风后 AirPods 音质会变闷？', a: '启用麦克风时蓝牙会从立体声 A2DP 切换为窄带免提模式（HFP）。请选择 Hands-Free AG Audio 并靠近电脑使用。' },
        { q: '如何单独测试左耳或右耳 AirPod 麦克风？', a: '在 iPhone 或 Mac 的 AirPods 蓝牙设置中将麦克风设为“始终左耳”或“始终右耳”，然后在此录制两段对比。' },
        { q: '为什么电脑用了内置麦克风而不是我的 AirPods？', a: '点击“显示麦克风”手动选择 AirPods，并在系统声音设置中将其设为默认输入。' },
        { q: 'AirPods 收音发闷怎么改善？', a: '轻柔清理耳机柄底部的防尘网，再通过本地回放确认效果。' }
      ]
    }
  },
  'zh-tw': {
    windows: {
      title: 'Windows 10 & 11 麥克風測試 — 免費電腦測試',
      description: '線上測試 Windows 10、Windows 11 或筆電麥克風。即時檢查 Realtek、USB 麥克風與耳麥，提供即時 dBFS 電平與本機回放。',
      badge: 'Windows 10 & 11 • 100% 本機處理',
      heading: '<h1><span>Windows</span> 麥克風測試</h1>',
      heroDescription: '不必翻找控制台，直接在瀏覽器檢測 Windows 10/11 的 Realtek、USB 麥克風或耳麥——即時 dBFS 與立即本機播放。',
      button: '開始 Windows 麥克風測試',
      breadcrumbLabel: 'Windows 麥克風測試',
      featuresHeading: '專為 Windows 10 & 11 音訊檢查設計。',
      featuresLead: '幾秒內找出靜音、插孔錯誤、音量過小或電流雜音問題。',
      features: [
        { title: 'Windows 隱私權限檢查', desc: '立即確認 設定 > 隱私權 > 麥克風 是否已開放 Chrome 或 Edge 存取。' },
        { title: 'Realtek 與 USB 裝置切換', desc: '在 Realtek Audio、USB 麥克風、視訊鏡頭與 3.5mm 耳麥間快速切換。' },
        { title: '即時 dBFS 與雜訊排查', desc: '透過本機錄音回放，快速發現 Windows 麥克風增量造成的底噪。' }
      ],
      howHeading: '三步驟測試 Windows 麥克風。',
      howLead: '支援 Edge、Chrome 與 Firefox，免安裝即可使用。',
      steps: [
        { title: '允許 Windows 瀏覽器權限', desc: '點選開始測試並按「允許」。若無反應請檢查 Windows 隱私權麥克風開關。' },
        { title: '選擇電腦麥克風', desc: '從清單選擇 Realtek、USB 麥克風或耳麥，以正常音量說話。' },
        { title: '檢查 dBFS 並試聽回放', desc: '建議峰值落在 -24 至 -6 dBFS，並錄製短片確認無電流聲或回音。' }
      ],
      faqHeading: 'Windows 10 & 11 麥克風常見問題',
      faqLead: '快速排除電腦麥克風無聲、過小或有雜音的狀況。',
      faqs: [
        { q: '為什麼 Chrome 或 Edge 找不到我的 Windows 11 麥克風？', a: '請開啟 設定 > 隱私權與安全性 > 麥克風，開啟「麥克風存取權」與「允許傳統型應用程式存取您的麥克風」後重新整理。' },
        { q: 'Windows 上的 Realtek 麥克風聲音太小怎麼辦？', a: '前往 設定 > 系統 > 音效 > 輸入，選取麥克風並將輸入音量調至 80%–100%。' },
        { q: '可以測試 Windows 筆電的 USB 麥克風或耳麥嗎？', a: '可以。接上裝置後點選「顯示麥克風」，從清單選擇即可開始測試。' },
        { q: '為什麼 Windows 錄音有電流或嘶嘶聲？', a: '在音效控制台 > 錄製 > 等級中，將「麥克風增量」調降為 +0 dB 或 +10 dB 再試。' }
      ]
    },
    mac: {
      title: 'Mac & Safari 麥克風測試 — 免費 macOS 檢測',
      description: '在 Safari 或 Chrome 測試 MacBook、iMac 或 Mac mini 麥克風。100% 本機檢查內建麥克風、USB-C 錄音介面與 macOS 權限。',
      badge: 'macOS & Safari • 100% 本機處理',
      heading: '<h1><span>Mac</span> 麥克風測試</h1>',
      heroDescription: '在 Safari 或 Chrome 直接測試 MacBook 內建麥克風、AirPods 或 USB-C 介面——100% 本機即時 dBFS 與錄音播放。',
      button: '開始 Mac 麥克風測試',
      breadcrumbLabel: 'Mac 麥克風測試',
      featuresHeading: '專為 macOS、MacBook 與 Safari 最佳化。',
      featuresLead: '快速確認 Core Audio 輸入、Safari 權限與 macOS 語音隔離效果。',
      features: [
        { title: 'macOS 隱私與 Safari 權限', desc: '確認 系統設定 > 隱私權與安全性 > 麥克風 已允許瀏覽器存取。' },
        { title: '內建與 USB-C 輸入比較', desc: '輕鬆比較 MacBook 內建陣列麥克風與外接 USB-C 麥克風或介面。' },
        { title: '測試 macOS 語音隔離', desc: '錄製短片段比較「標準」與「語音隔離」模式下的人聲清晰度。' }
      ],
      howHeading: '三步驟檢查 Mac 麥克風。',
      howLead: '於 macOS 的 Safari、Chrome 與 Firefox 即時檢測。',
      steps: [
        { title: '允許 Safari 或 Chrome 權限', desc: '點選開始 Mac 麥克風測試並核准瀏覽器的麥克風存取要求。' },
        { title: '選擇 macOS 輸入裝置', desc: '選擇 MacBook 麥克風或外接 USB-C 麥克風後說一句話。' },
        { title: '播放錄音確認音質', desc: '觀察即時波形並試聽本機錄音，確認音量清晰無回音。' }
      ],
      faqHeading: 'Mac & Safari 麥克風常見問題',
      faqLead: '排除 Safari 封鎖、macOS 輸入音量設定與 USB-C 麥克風問題。',
      faqs: [
        { q: '為什麼 Safari 封鎖了我的 Mac 麥克風？', a: '開啟 Safari > 設定 > 網站 > 麥克風，將 testyourmicrophone.com 改為「允許」，並檢查 macOS 隱私權設定。' },
        { q: '如何調高 MacBook 的麥克風輸入音量？', a: '開啟 系統設定 > 聲音 > 輸入，選取麥克風並將輸入音量滑桿向右移。' },
        { q: '能測試 Mac 外接的 USB-C 麥克風或錄音介面嗎？', a: '可以。接上裝置後點選「顯示麥克風」，即可檢視取樣率與 dBFS 反應。' },
        { q: '可以在這裡測試 macOS 語音隔離嗎？', a: '可以。測試時點按選單列橘色麥克風圖示切換模式，並錄音比較差異。' }
      ]
    },
    teams: {
      title: 'Teams & Zoom 麥克風測試 — 視訊會議前試音',
      description: '在 Microsoft Teams、Zoom 或 Google Meet 會議前免費測試麥克風。支援即時監聽與本機錄音回放，避免靜音與雜音。',
      badge: 'Teams、Zoom & Meet • 100% 本機',
      heading: '<h1><span>Teams & Zoom</span> 會議麥克風測試</h1>',
      heroDescription: '進入 Teams、Zoom 或 Google Meet 會議前先測 5 秒，確認耳麥、音量與語音清晰度。',
      button: '開始 Teams & Zoom 測試',
      breadcrumbLabel: 'Teams & Zoom 測試',
      featuresHeading: '為 Teams、Zoom 與 Google Meet 做好準備。',
      featuresLead: '加入視訊會議前快速檢查耳麥、音量與背景雜音。',
      features: [
        { title: '會前人聲回放試聽', desc: '錄下一段簡短問候並播放，聽見與會者實際聽到的聲音效果。' },
        { title: '即時耳返監聽', desc: '戴上耳機開啟即時監聽，微調距離並檢查環境雜音。' },
        { title: '確認正確會議裝置', desc: '核對使用中的裝置名稱，避免誤用到遠處視訊鏡頭麥克風。' }
      ],
      howHeading: '會議前 5 秒快速試音。',
      howLead: '在按下「加入會議」前排除無聲與回音。',
      steps: [
        { title: '選擇會議耳麥', desc: '點選「顯示麥克風」，選擇與 Teams 或 Zoom 相同的裝置。' },
        { title: '以正常開會音量說話', desc: '開始測試並維持峰值於 -18 至 -6 dBFS 之間且不爆音。' },
        { title: '試聽測試錄音', desc: '播放 5 秒本機錄音，確認沒有雜訊、回音或悶音。' }
      ],
      faqHeading: 'Teams & Zoom 麥克風常見問題',
      faqLead: '快速排除視訊會議無聲、聲音遙遠與裝置衝突。',
      faqs: [
        { q: '這裡測試正常，為何 Teams 裡沒人聽得到我？', a: '請開啟 Teams 設定 > 裝置，確認所選麥克風與本頁測試正常的裝置名稱完全一致。' },
        { q: '為什麼在 Zoom 或 Meet 中聲音聽起來很遠？', a: '電腦可能預設了筆電內建麥克風而非耳麥。可在此確認目前啟用的裝置。' },
        { q: '正在通話會阻擋瀏覽器測試嗎？', a: '會的，若 Windows 有應用程式佔用獨佔控制權，請先結束通話再測試。' },
        { q: '開啟即時監聽需要戴耳機嗎？', a: '需要。啟用即時監聽前請先戴上耳機，避免喇叭回授產生尖銳嘯叫。' }
      ]
    },
    airpods: {
      title: 'AirPods & 藍牙麥克風測試 — 無線耳機收音檢查',
      description: '在瀏覽器測試 AirPods、AirPods Pro 與藍牙耳機麥克風。確認免持模式、即時 dBFS 與本機錄音清晰度。',
      badge: 'AirPods & 藍牙 • 100% 本機',
      heading: '<h1><span>AirPods</span> 麥克風測試</h1>',
      heroDescription: '在瀏覽器中直接檢查 AirPods、AirPods Pro 與藍牙耳機的收音品質、音量與連線穩定度。',
      button: '開始 AirPods 測試',
      breadcrumbLabel: 'AirPods 麥克風測試',
      featuresHeading: '專為 AirPods 與藍牙耳機設計。',
      featuresLead: '確認免持模式切換、語音清晰度與無線穩定度。',
      features: [
        { title: '左右 AirPod 單獨檢查', desc: '測試左側、右側或自動切換的 AirPods 麥克風是否都清晰收音。' },
        { title: '藍牙免持模式驗證', desc: '確認電腦使用的是藍牙耳機麥克風，而非筆電內建麥克風。' },
        { title: '揪出斷訊與雜音', desc: '錄製 5 秒本機片段，快速辨識藍牙斷續、壓縮悶音或風切聲。' }
      ],
      howHeading: '三步驟測試 AirPods 麥克風。',
      howLead: '支援 AirPods、AirPods Pro、Max 與 Sony、Bose、Jabra 藍牙耳機。',
      steps: [
        { title: '透過藍牙連線 AirPods', desc: '戴上 AirPods 確認已連線，再點選「顯示麥克風」。' },
        { title: '選擇 AirPods 作為輸入', desc: '從清單選取 AirPods（Windows 通常顯示 Hands-Free AG Audio）。' },
        { title: '錄音並回放確認清晰度', desc: '正常說話 5 秒並試聽回放，評估音量與穩定性。' }
      ],
      faqHeading: 'AirPods & 藍牙麥克風常見問題',
      faqLead: '解決 Windows 藍牙音質壓縮、左右耳測試與聲音發悶問題。',
      faqs: [
        { q: '為什麼在 Windows 開啟麥克風後 AirPods 音質變差？', a: '使用麥克風時藍牙會由立體聲 A2DP 切換至窄頻免持模式（HFP）。請選擇 Hands-Free AG Audio 並靠近電腦。' },
        { q: '怎麼單獨測試左耳或右耳 AirPod 麥克風？', a: '在 iPhone 或 Mac 的 AirPods 藍牙設定改為「永遠左耳」或「永遠右耳」，再於本頁錄製兩段比較。' },
        { q: '為什麼電腦用的是內建麥克風而非 AirPods？', a: '點選「顯示麥克風」手動選擇 AirPods，並在系統聲音設定將其設為預設輸入。' },
        { q: 'AirPods 麥克風聲音發悶怎麼處理？', a: '輕輕清潔耳機柄底部的網罩，再以本機錄音確認改善。' }
      ]
    }
  },
  ar: {
    windows: {
      title: 'اختبار الميكروفون على ويندوز 10 و 11 — فحص مجاني',
      description: 'اختبر الميكروفون على ويندوز 10 أو ويندوز 11 مباشرة في المتصفح. افحص ميكروفون Realtek و USB والسماعات بمقياس dBFS المباشر والتشغيل المحلي.',
      badge: 'ويندوز 10 و 11 • محلي 100%',
      heading: '<h1>اختبر الميكروفون على <span>ويندوز</span></h1>',
      heroDescription: 'تحقق من ميكروفونات Realtek و USB وسماعات الرأس على ويندوز 10 و 11 دون البحث في لوحة التحكم—مقياس dBFS مباشر وتشغيل فوري.',
      button: 'ابدأ اختبار ويندوز',
      breadcrumbLabel: 'اختبار ميكروفون ويندوز',
      featuresHeading: 'مصمم لفحص الصوت على ويندوز 10 و 11.',
      featuresLead: 'اكتشف كتم الإدخال أو المنفذ الخاطئ أو انخفاض الصوت خلال ثوانٍ.',
      features: [
        { title: 'فحص خصوصية ويندوز', desc: 'تأكد فورًا أن الإعدادات > الخصوصية > الميكروفون تسمح لمتصفح Chrome أو Edge بالوصول.' },
        { title: 'تبديل Realtek و USB', desc: 'بدّل بسهولة بين Realtek Audio وميكروفون USB وكاميرا الويب وسماعة 3.5 ملم.' },
        { title: 'مستوى dBFS وفحص التشويش', desc: 'اكتشف ضعف الصوت أو طنين تعزيز الميكروفون في ويندوز عبر تسجيل محلي سريع.' }
      ],
      howHeading: 'افحص ميكروفون ويندوز في 3 خطوات.',
      howLead: 'يعمل في Edge و Chrome و Firefox على ويندوز 10 و 11 دون تحميل.',
      steps: [
        { title: 'اسمح بالوصول على ويندوز', desc: 'اضغط ابدأ اختبار ويندوز واختر سماح. تأكد من تفعيل الميكروفون في إعدادات الخصوصية.' },
        { title: 'اختر ميكروفون الكمبيوتر', desc: 'حدد Realtek أو USB أو السماعة من القائمة وتحدث بصوتك الطبيعي.' },
        { title: 'راقب dBFS واستمع للتسجيل', desc: 'احرص على وصول المستوى بين -24 و -6 dBFS ثم استمع لمقطع قصير للتأكد من النقاء.' }
      ],
      faqHeading: 'أسئلة شائعة عن ميكروفون ويندوز',
      faqLead: 'حلول سريعة عند صمت الميكروفون أو انخفاضه في ويندوز 10 و 11.',
      faqs: [
        { q: 'لماذا لا يظهر ميكروفون ويندوز 11 في Chrome أو Edge؟', a: 'افتح الإعدادات > الخصوصية والأمان > الميكروفون وفعّل الوصول إلى الميكروفون والسماح لتطبيقات سطح المكتب ثم أعد تحميل الصفحة.' },
        { q: 'كيف أرفع صوت ميكروفون Realtek المنخفض في ويندوز؟', a: 'انتقل إلى الإعدادات > النظام > الصوت > الإدخال، اختر الميكروفون وارفع مستوى الإدخال إلى 80–100%.' },
        { q: 'هل يمكنني اختبار ميكروفون USB أو سماعة على لابتوب ويندوز؟', a: 'نعم. وصّل الجهاز، اضغط إظهار الميكروفونات، اختره من القائمة وابدأ الاختبار.' },
        { q: 'لماذا أسمع تشويشًا أو أزيزًا في تسجيل ويندوز؟', a: 'في لوحة الصوت > تسجيل > المستويات، خفّض تعزيز الميكروفون إلى +0 dB أو +10 dB وأعد التجربة.' }
      ]
    },
    mac: {
      title: 'اختبار الميكروفون على ماك وسفاري — فحص macOS مجاني',
      description: 'اختبر ميكروفون MacBook أو iMac أو Mac mini في Safari أو Chrome. افحص الميكروفون المدمج و USB-C وأذونات macOS محليًا.',
      badge: 'macOS و Safari • محلي 100%',
      heading: '<h1>اختبر الميكروفون على <span>ماك</span></h1>',
      heroDescription: 'افحص الميكروفون المدمج في MacBook أو AirPods أو واجهات USB-C في Safari و Chrome—محليًا 100% مع مقياس dBFS والتشغيل.',
      button: 'ابدأ اختبار ماك',
      breadcrumbLabel: 'اختبار ميكروفون ماك',
      featuresHeading: 'مخصص لأجهزة Mac و macOS و Safari.',
      featuresLead: 'تحقق من إدخال Core Audio وأذونات Safari وعزل الصوت في ثوانٍ.',
      features: [
        { title: 'أذونات macOS و Safari', desc: 'تأكد من أن إعدادات النظام > الخصوصية والأمان > الميكروفون تسمح لمتصفحك.' },
        { title: 'مقارنة المدمج مع USB-C', desc: 'بدّل فورًا بين ميكروفون MacBook المدمج وميكروفونات USB-C الخارجية.' },
        { title: 'اختبار عزل الصوت في macOS', desc: 'سجّل مقطعًا قصيرًا لسماع الفرق بين الوضع القياسي ووضع عزل الصوت.' }
      ],
      howHeading: 'اختبر ميكروفون ماك في 3 خطوات.',
      howLead: 'يعمل فورًا في Safari و Chrome و Firefox على macOS.',
      steps: [
        { title: 'امنح الإذن في Safari أو Chrome', desc: 'اضغط ابدأ اختبار ماك ووافق على طلب استخدام الميكروفون.' },
        { title: 'اختر جهاز الإدخال في macOS', desc: 'حدد ميكروفون MacBook أو جهاز USB-C وتحدث جملة طبيعية.' },
        { title: 'استمع للتسجيل المحلي', desc: 'راقب الموجة الصوتية وشغّل المقطع للتأكد من الوضوح وعدم وجود صدى.' }
      ],
      faqHeading: 'أسئلة شائعة عن ميكروفون ماك وسفاري',
      faqLead: 'حل مشكلات حظر Safari ومستوى إدخال الصوت وميكروفونات USB-C على ماك.',
      faqs: [
        { q: 'لماذا يحظر Safari الميكروفون على جهاز ماك؟', a: 'افتح Safari > الإعدادات > مواقع الويب > الميكروفون واختر السماح لموقع testyourmicrophone.com وتحقق من خصوصية macOS.' },
        { q: 'كيف أرفع مستوى صوت الميكروفون على MacBook؟', a: 'افتح إعدادات النظام > الصوت > الإدخال، اختر الميكروفون وحرّك شريط مستوى الإدخال لليمين.' },
        { q: 'هل يعمل الاختبار مع ميكروفون USB-C على ماك؟', a: 'نعم. وصّله واضغط إظهار الميكروفونات للتحقق من معدل العينة ومستوى dBFS.' },
        { q: 'هل يمكنني اختبار عزل الصوت في macOS هنا؟', a: 'نعم. اضغط أيقونة الميكروفون البرتقالية في شريط القوائم أثناء الاختبار وقارن بين تسجيلين.' }
      ]
    },
    teams: {
      title: 'اختبار الميكروفون لـ Teams و Zoom — فحص قبل المكالمة',
      description: 'اختبر الميكروفون قبل اجتماعات Microsoft Teams و Zoom و Google Meet. اسمع صوتك مباشرة أو عبر تسجيل محلي لتجنب مشاكل الصوت.',
      badge: 'Teams و Zoom و Meet • محلي 100%',
      heading: '<h1>اختبر الميكروفون لـ <span>Teams و Zoom</span></h1>',
      heroDescription: 'تأكد من وضوح صوتك في 5 ثوانٍ قبل اجتماعات Teams و Zoom و Google Meet عبر الفحص المحلي والاستماع المباشر.',
      button: 'اختبار Teams و Zoom',
      breadcrumbLabel: 'اختبار Teams و Zoom',
      featuresHeading: 'جاهز لاجتماعات Teams و Zoom و Meet.',
      featuresLead: 'افحص السماعة ومستوى الصوت وضجيج الخلفية قبل الانضمام للاجتماع.',
      features: [
        { title: 'معاينة صوتية قبل الاجتماع', desc: 'سجّل تحية قصيرة واسمع تمامًا كيف سيسمعك الزملاء في المكالمة.' },
        { title: 'مراقبة مباشرة للصوت', desc: 'استخدم سماعات الأذن وفعّل سماع صوتك مباشرًا لضبط المسافة المثالية.' },
        { title: 'التأكد من الميكروفون النشط', desc: 'راجع اسم الجهاز النشط كي لا يستخدم Teams ميكروفون كاميرا بعيدة.' }
      ],
      howHeading: 'فحص سريع خلال 5 ثوانٍ قبل المكالمة.',
      howLead: 'تجنب الصوت المكتوم والصدى قبل الضغط على انضمام.',
      steps: [
        { title: 'اختر سماعة الاجتماعات', desc: 'اضغط إظهار الميكروفونات واختر نفس الجهاز المستخدم في Teams أو Zoom.' },
        { title: 'تحدث بنبرة الاجتماع الطبيعية', desc: 'ابدأ الاختبار واستهدف ذروة بين -18 و -6 dBFS دون تشوه.' },
        { title: 'شغّل المقطع التجريبي', desc: 'تحقق من خلو الصوت من الطنين أو الصدى أو الكتم.' }
      ],
      faqHeading: 'أسئلة الميكروفون في Teams و Zoom',
      faqLead: 'حلول فورية لمشكلات الصوت قبل مكالمات الفيديو.',
      faqs: [
        { q: 'الميكروفون يعمل هنا لكن لا أحد يسمعني في Teams، لماذا؟', a: 'افتح الإعدادات > الأجهزة في Teams واختر نفس اسم الميكروفون الذي يستجيب في هذه الصفحة.' },
        { q: 'لماذا يبدو صوتي بعيدًا في Zoom أو Google Meet؟', a: 'غالبًا يستخدم الكمبيوتر الميكروفون المدمج بدلًا من السماعة. تحقق من الجهاز النشط هنا.' },
        { q: 'هل يمكن لمكالمة مفتوحة أن تعطل اختبار المتصفح؟', a: 'نعم إذا كان تطبيق آخر يستخدم التحكم الحصري في ويندوز. أغلق المكالمة وأعد التجربة.' },
        { q: 'هل أحتاج سماعات أذن لسماع صوتي مباشرة؟', a: 'نعم، وصّل سماعات دائمًا قبل تفعيل الاستماع المباشر لتجنب الصفير.' }
      ]
    },
    airpods: {
      title: 'اختبار ميكروفون AirPods وبلوتوث — سماعات لاسلكية',
      description: 'اختبر ميكروفون AirPods و AirPods Pro وسماعات البلوتوث في المتصفح. افحص جودة الصوت ووضع Hands-Free و dBFS والتسجيل المحلي.',
      badge: 'AirPods وبلوتوث • محلي 100%',
      heading: '<h1>اختبر ميكروفون <span>AirPods</span></h1>',
      heroDescription: 'افحص AirPods و AirPods Pro وسماعات البلوتوث في المتصفح—تحقق من نقاء الصوت وثبات الاتصال قبل مكالماتك.',
      button: 'ابدأ اختبار AirPods',
      breadcrumbLabel: 'اختبار AirPods',
      featuresHeading: 'مصمم لـ AirPods وسماعات البلوتوث.',
      featuresLead: 'تأكد من التحول إلى وضع المكالمات Hands-Free ونقاء الصوت اللاسلكي.',
      features: [
        { title: 'فحص AirPod اليسار واليمين', desc: 'تحقق مما إذا كان الميكروفون الأيسر أو الأيمن أو التلقائي يلتقط صوتك بوضوح.' },
        { title: 'تحقق Bluetooth Hands-Free', desc: 'تأكد أن الكمبيوتر يستخدم ميكروفون AirPods وليس الميكروفون المدمج.' },
        { title: 'كشف التقطيع والضوضاء', desc: 'سجّل مقطعًا لخمس ثوانٍ لاكتشاف أي تقطع بلوتوث أو صوت مكتوم.' }
      ],
      howHeading: 'اختبر AirPods في 3 خطوات.',
      howLead: 'يعمل مع AirPods و Pro و Max وسماعات Sony و Bose و Jabra.',
      steps: [
        { title: 'وصّل AirPods عبر البلوتوث', desc: 'ضع AirPods في أذنيك وتأكد من الاتصال ثم اضغط إظهار الميكروفونات.' },
        { title: 'اختر AirPods كإدخال', desc: 'حدد AirPods (أو Hands-Free AG Audio على ويندوز) من القائمة.' },
        { title: 'سجّل واستمع لصوتك', desc: 'تحدث لمدة 5 ثوانٍ وشغّل التسجيل لتقييم النقاء والعلو.' }
      ],
      faqHeading: 'أسئلة عن ميكروفون AirPods والبلوتوث',
      faqLead: 'حلول لضغط الصوت على ويندوز ووضع Hands-Free والميكروفون المكتوم.',
      faqs: [
        { q: 'لماذا تنخفض جودة صوت AirPods على ويندوز عند تشغيل الميكروفون؟', a: 'يتحول البلوتوث من وضع الستيريو A2DP إلى وضع المكالمات Hands-Free (HFP). اختر Hands-Free AG Audio وابقَ قريبًا من الجهاز.' },
        { q: 'كيف أختبر ميكروفون AirPod الأيسر أو الأيمن فقط؟', a: 'من إعدادات بلوتوث AirPods على آيفون أو ماك اختر دائمًا اليسار أو دائمًا اليمين ثم قارن تسجيلين هنا.' },
        { q: 'لماذا يستخدم الكمبيوتر الميكروفون المدمج بدل AirPods؟', a: 'اضغط إظهار الميكروفونات وحدد AirPods يدويًا واجعلها الإدخال الافتراضي في النظام.' },
        { q: 'كيف أحسّن صوت ميكروفون AirPods المكتوم؟', a: 'نظّف الشبكة السفلية للسماعة بلطف ثم أعد الاختبار بالتسجيل المحلي.' }
      ]
    }
  },
  he: {
    windows: {
      title: 'בדיקת מיקרופון Windows 10 ו-11 — בדיקת מחשב חינם',
      description: 'בדקו מיקרופון ב-Windows 10, Windows 11 או לפטופ בדפדפן. בדקו Realtek, מיקרופון USB ואוזניות עם מד dBFS והשמעה מקומית.',
      badge: 'Windows 10 & 11 • 100% מקומי',
      heading: '<h1>בדיקת מיקרופון ב-<span>Windows</span></h1>',
      heroDescription: 'בדקו מיקרופון Realtek, USB, מצלמת רשת או אוזניות ב-Windows 10 ו-11 ישירות בדפדפן—מד dBFS חי והשמעה מיידית.',
      button: 'התחל בדיקת Windows',
      breadcrumbLabel: 'בדיקת מיקרופון Windows',
      featuresHeading: 'מותאם לבדיקות שמע ב-Windows 10 ו-11.',
      featuresLead: 'אתרו במהירות כניסה מושתקת, שקע שגוי או עוצמת הגברה נמוכה.',
      features: [
        { title: 'בדיקת פרטיות Windows', desc: 'ודאו מיד שהגדרות > פרטיות > מיקרופון מאפשרות גישה ל-Chrome או Edge.' },
        { title: 'בורר Realtek ו-USB', desc: 'עברו בקלות בין Realtek Audio, מיקרופון USB, מצלמה ואוזניות 3.5 מ״מ.' },
        { title: 'מד dBFS ובדיקת רעש', desc: 'זהו ווליום נמוך או רעש מהגברת מיקרופון ב-Windows באמצעות הקלטה מקומית.' }
      ],
      howHeading: 'בדקו מיקרופון Windows ב-3 שלבים.',
      howLead: 'עובד ב-Edge, Chrome ו-Firefox ללא הורדה.',
      steps: [
        { title: 'אשרו גישה ב-Windows', desc: 'לחצו התחל בדיקת Windows ובחרו אפשר. בדקו גם את הגדרות הפרטיות של Windows.' },
        { title: 'בחרו מיקרופון מחשב', desc: 'בחרו Realtek, USB או אוזניות מהרשימה ודברו בקול רגיל.' },
        { title: 'בדקו dBFS והאזינו להקלטה', desc: 'כוונו לשיאים בין -24 ל--6 dBFS והשמיעו קליפ קצר לבדיקת צלילות.' }
      ],
      faqHeading: 'שאלות נפוצות על מיקרופון ב-Windows',
      faqLead: 'פתרונות מהירים למיקרופון מושתק, חלש או חסר ב-Windows 10 ו-11.',
      faqs: [
        { q: 'למה המיקרופון ב-Windows 11 לא מופיע ב-Chrome או Edge?', a: 'פתחו הגדרות > פרטיות ואבטחה > מיקרופון והפעילו גישה למיקרופון וגם גישה ליישומי שולחן עבודה.' },
        { q: 'איך מגבירים מיקרופון Realtek חלש ב-Windows?', a: 'כנסו להגדרות > מערכת > צליל > קלט, בחרו את המיקרופון והעלו את עוצמת הקלט ל-80–100%.' },
        { q: 'האם אפשר לבדוק מיקרופון USB או אוזניות בלפטופ Windows?', a: 'כן. חברו את ההתקן, לחצו הצג מיקרופונים, בחרו אותו והתחילו בבדיקה.' },
        { q: 'למה יש רחש או זמזום בהקלטה ב-Windows?', a: 'בלוח הצלילים > הקלטה > רמות הנמיכו את הגברת המיקרופון ל-+0 dB או +10 dB.' }
      ]
    },
    mac: {
      title: 'בדיקת מיקרופון Mac ו-Safari — בדיקת macOS חינם',
      description: 'בדקו את המיקרופון של MacBook, iMac או Mac mini ב-Safari ו-Chrome. בדקו מיקרופון מובנה, USB-C והרשאות macOS מקומית.',
      badge: 'macOS & Safari • 100% מקומי',
      heading: '<h1>בדיקת מיקרופון ב-<span>Mac</span></h1>',
      heroDescription: 'בדקו מיקרופון מובנה של MacBook, AirPods או ממשק USB-C ב-Safari ו-Chrome—100% מקומי עם dBFS והשמעה.',
      button: 'התחל בדיקת Mac',
      breadcrumbLabel: 'בדיקת מיקרופון Mac',
      featuresHeading: 'מותאם ל-macOS, MacBook ו-Safari.',
      featuresLead: 'ודאו כניסת Core Audio, הרשאות Safari ובידוד קול תוך שניות.',
      features: [
        { title: 'הרשאות macOS ו-Safari', desc: 'ודאו שהגדרות המערכת > פרטיות ואבטחה > מיקרופון מאפשרות לדפדפן גישה.' },
        { title: 'מובנה מול USB-C', desc: 'השוו בין מיקרופון ה-MacBook למיקרופון USB-C חיצוני או כרטיס קול.' },
        { title: 'בדיקת בידוד קול ב-macOS', desc: 'הקליטו קליפ קצר להשוואה בין מצב רגיל לבידוד קול.' }
      ],
      howHeading: 'בדקו מיקרופון Mac ב-3 שלבים.',
      howLead: 'בדיקה מיידית ב-Safari, Chrome ו-Firefox ב-macOS.',
      steps: [
        { title: 'אשרו ב-Safari או Chrome', desc: 'לחצו התחל בדיקת Mac ואשרו את בקשת הגישה למיקרופון.' },
        { title: 'בחרו כניסת שמע ב-macOS', desc: 'בחרו במיקרופון MacBook או בהתקן USB-C ודברו משפט.' },
        { title: 'האזינו להקלטה המקומית', desc: 'בדקו את גל הקול והשמיעו את הקליפ להערכת איכות והד.' }
      ],
      faqHeading: 'שאלות על מיקרופון Mac ו-Safari',
      faqLead: 'פתרון חסימות Safari, עוצמת קלט ב-macOS ומיקרופוני USB-C.',
      faqs: [
        { q: 'למה Safari חוסם לי את המיקרופון ב-Mac?', a: 'פתחו Safari > הגדרות > אתרים > מיקרופון והגדירו אפשר עבור testyourmicrophone.com, ובדקו גם פרטיות ב-macOS.' },
        { q: 'איך מעלים עוצמת מיקרופון ב-MacBook?', a: 'פתחו הגדרות מערכת > צליל > קלט, בחרו את המיקרופון והזיזו את עוצמת הקלט ימינה.' },
        { q: 'הבדיקה עובדת עם מיקרופון USB-C ב-Mac?', a: 'כן. חברו אותו, לחצו הצג מיקרופונים ובדקו קצב דגימה ורמת dBFS.' },
        { q: 'אפשר לבדוק כאן את בידוד הקול של macOS?', a: 'כן. לחצו על סמל המיקרופון הכתום בשורת התפריטים תוך כדי בדיקה והשוו שתי הקלטות.' }
      ]
    },
    teams: {
      title: 'בדיקת מיקרופון Teams ו-Zoom — בדיקה לפני שיחה',
      description: 'בדקו את המיקרופון לפני פגישות Microsoft Teams, Zoom ו-Google Meet. שמעו את עצמכם בשידור חי או בהקלטה למניעת תקלות.',
      badge: 'Teams, Zoom & Meet • 100% מקומי',
      heading: '<h1>בדיקת מיקרופון ל-<span>Teams ו-Zoom</span></h1>',
      heroDescription: 'ודאו שמיעה צלולה ב-5 שניות לפני פגישה ב-Teams, Zoom או Google Meet. בדקו אוזניות, ווליום והד מקומית.',
      button: 'התחל בדיקת Teams ו-Zoom',
      breadcrumbLabel: 'בדיקת Teams ו-Zoom',
      featuresHeading: 'מוכנים ל-Teams, Zoom ו-Google Meet.',
      featuresLead: 'בדקו אוזניות, עוצמת דיבור ורעש רקע לפני הכניסה לשיחה.',
      features: [
        { title: 'האזנה לפני פגישה', desc: 'הקליטו פתיחה קצרה ושמעו בדיוק איך המשתתפים ישמעו אתכם.' },
        { title: 'ניטור חי (loopback)', desc: 'חברו אוזניות והפעילו האזנה חיה לכיוון מרחק נכון מהמיקרופון.' },
        { title: 'אימות המיקרופון הנכון', desc: 'ודאו לפי שם ההתקן שהאוזניות פעילות ולא מצלמת רשת רחוקה.' }
      ],
      howHeading: 'בדיקת 5 שניות לפני שיחת וידאו.',
      howLead: 'מנעו השתק והד עוד לפני שלוחצים הצטרף.',
      steps: [
        { title: 'בחרו אוזניות לפגישה', desc: 'לחצו הצג מיקרופונים ובחרו באותו התקן שבשימוש ב-Teams או Zoom.' },
        { title: 'דברו בעוצמת פגישה רגילה', desc: 'התחילו בדיקה וכוונו לשיאים של -18 עד -6 dBFS ללא עיוות.' },
        { title: 'השמיעו את הקליפ', desc: 'ודאו שאין זמזום, הד או קול עמום לפני הפגישה.' }
      ],
      faqHeading: 'שאלות מיקרופון ל-Teams ו-Zoom',
      faqLead: 'פתרון מהיר לבעיות שמע נפוצות לפני שיחות וידאו.',
      faqs: [
        { q: 'כאן המיקרופון עובד אבל ב-Teams לא שומעים אותי – למה?', a: 'פתחו הגדרות > התקנים ב-Teams ובחרו בדיוק את אותו שם מיקרופון שמגיב בעמוד זה.' },
        { q: 'למה הקול שלי נשמע רחוק ב-Zoom או Meet?', a: 'לעיתים המחשב בוחר במיקרופון המובנה במקום האוזניות. בדקו כאן את ההתקן הפעיל.' },
        { q: 'שיחה פעילה יכולה לחסום את הבדיקה בדפדפן?', a: 'כן, אם יישום אחר מחזיק שליטה בלעדית ב-Windows. סגרו את השיחה ונסו שוב.' },
        { q: 'צריך אוזניות להאזנה חיה?', a: 'כן, חברו תמיד אוזניות לפני הפעלת loopback חי כדי למנוע שריקה.' }
      ]
    },
    airpods: {
      title: 'בדיקת מיקרופון AirPods ובלוטות׳ — אוזניות אלחוטיות',
      description: 'בדקו מיקרופון של AirPods, AirPods Pro ואוזניות בלוטות׳ בדפדפן. בדקו מצב Hands-Free, מד dBFS וצלילות הקול מקומית.',
      badge: 'AirPods ובלוטות׳ • 100% מקומי',
      heading: '<h1>בדיקת מיקרופון <span>AirPods</span></h1>',
      heroDescription: 'בדקו AirPods, AirPods Pro ואוזניות בלוטות׳ ישירות בדפדפן—איכות דיבור, יציבות והשמעה לפני שיחה.',
      button: 'התחל בדיקת AirPods',
      breadcrumbLabel: 'בדיקת AirPods',
      featuresHeading: 'מיועד ל-AirPods ואוזניות בלוטות׳.',
      featuresLead: 'ודאו מעבר למצב Hands-Free, צלילות דיבור ויציבות אלחוטית.',
      features: [
        { title: 'בדיקת AirPod שמאל וימין', desc: 'ודאו שהמיקרופון השמאלי, הימני או האוטומטי קולט קול חד.' },
        { title: 'אימות Bluetooth Hands-Free', desc: 'ודאו שהמחשב משתמש באוזניות הבלוטות׳ ולא במיקרופון המובנה.' },
        { title: 'זיהוי קטיעות ורעשים', desc: 'הקליטו 5 שניות מקומית לגילוי ניתוקי בלוטות׳ או רעש רוח.' }
      ],
      howHeading: 'בדקו AirPods ב-3 שלבים.',
      howLead: 'תומך ב-AirPods, Pro, Max ואוזניות Sony, Bose ו-Jabra.',
      steps: [
        { title: 'חברו AirPods בבלוטות׳', desc: 'שימו AirPods באוזניים, ודאו חיבור ולחצו הצג מיקרופונים.' },
        { title: 'בחרו AirPods כקלט', desc: 'בחרו AirPods (ב-Windows לרוב Hands-Free AG Audio) מהרשימה.' },
        { title: 'הקליטו והאזינו לקול', desc: 'דברו 5 שניות והשמיעו את ההקלטה לבדיקת איכות ועוצמה.' }
      ],
      faqHeading: 'שאלות על מיקרופון AirPods ובלוטות׳',
      faqLead: 'טיפים לצליל דחוס ב-Windows, מצב Hands-Free ומיקרופון עמום.',
      faqs: [
        { q: 'למה AirPods נשמעים דחוסים יותר ב-Windows כשהמיקרופון פועל?', a: 'בלוטות׳ עובר מסטריאו A2DP למצב Hands-Free (HFP) בעת הפעלת מיקרופון. בחרו Hands-Free AG Audio והישארו קרוב למחשב.' },
        { q: 'איך בודקים רק את המיקרופון השמאלי או הימני של AirPods?', a: 'בהגדרות הבלוטות׳ של AirPods בחרו תמיד שמאל או תמיד ימין והשוו כאן שתי הקלטות.' },
        { q: 'למה המחשב משתמש במיקרופון המובנה במקום ב-AirPods?', a: 'לחצו הצג מיקרופונים, בחרו AirPods ידנית והגדירו אותן כקלט ברירת מחדל במערכת.' },
        { q: 'איך משפרים מיקרופון AirPods עמום?', a: 'נקו בעדינות את הרשת בתחתית הגבעול ובדקו שוב בהקלטה המקומית.' }
      ]
    }
  },
  th: {
    windows: {
      title: 'ทดสอบไมโครโฟน Windows 10 และ 11 — เช็กไมค์ PC ฟรี',
      description: 'ทดสอบไมโครโฟนบน Windows 10, Windows 11 หรือโน้ตบุ๊กทันทีในเบราว์เซอร์ เช็กไมค์ Realtek, USB และหูฟัง พร้อมค่า dBFS และฟังเสียงย้อนหลัง',
      badge: 'Windows 10 & 11 • ประมวลผลในเครื่อง 100%',
      heading: '<h1>ทดสอบไมโครโฟนบน <span>Windows</span></h1>',
      heroDescription: 'ตรวจสอบไมค์ Realtek, USB, เว็บแคม และหูฟังบน Windows 10 และ 11 ได้ทันทีผ่านเบราว์เซอร์ พร้อมระดับ dBFS สดและฟังเสียงบันทึกทันที',
      button: 'เริ่มทดสอบไมค์ Windows',
      breadcrumbLabel: 'ทดสอบไมค์ Windows',
      featuresHeading: 'ออกแบบเพื่อการเช็กเสียงบน Windows 10 และ 11',
      featuresLead: 'ตรวจพบไมค์ถูกปิดเสียง ช่องเสียบผิด หรือเสียงเบาได้ในไม่กี่วินาที',
      features: [
        { title: 'ตรวจสิทธิ์ความเป็นส่วนตัว Windows', desc: 'เช็กทันทีว่า Settings > Privacy > Microphone อนุญาตให้ Chrome หรือ Edge ใช้งานแล้ว' },
        { title: 'สลับอุปกรณ์ Realtek และ USB', desc: 'เลือกสลับระหว่าง Realtek Audio, ไมค์ USB, เว็บแคม และหูฟัง 3.5 มม. ได้ทันที' },
        { title: 'เช็ก dBFS และเสียงซ่า', desc: 'ตรวจจับเสียงเบาหรือเสียงซ่าจาก Microphone Boost ของ Windows ด้วยการฟังบันทึกในเครื่อง' }
      ],
      howHeading: 'เช็กไมค์ Windows ใน 3 ขั้นตอน',
      howLead: 'ใช้งานได้บน Edge, Chrome และ Firefox โดยไม่ต้องดาวน์โหลด',
      steps: [
        { title: 'อนุญาตไมโครโฟนบน Windows', desc: 'คลิกเริ่มทดสอบไมค์ Windows แล้วกดอนุญาต หากไม่ขึ้นให้ตรวจสิทธิ์ความเป็นส่วนตัว Windows' },
        { title: 'เลือกไมค์ของคอมพิวเตอร์', desc: 'เลือก Realtek, ไมค์ USB หรือหูฟังจากรายการ แล้วพูดด้วยระดับเสียงปกติ' },
        { title: 'ตรวจระดับ dBFS และฟังคลิป', desc: 'ดูให้ระดับเสียงอยู่ราว -24 ถึง -6 dBFS และกดฟังเสียงบันทึกสั้นๆ เพื่อเช็กความชัด' }
      ],
      faqHeading: 'คำถามที่พบบ่อยเกี่ยวกับไมค์ Windows',
      faqLead: 'วิธีแก้ด่วนเมื่อไมค์บน Windows 10 หรือ 11 เงียบ เบา หรือหาไม่เจอ',
      faqs: [
        { q: 'ทำไมไมโครโฟน Windows 11 ไม่ขึ้นใน Chrome หรือ Edge?', a: 'เปิด Settings > Privacy & security > Microphone แล้วเปิดทั้ง Microphone access และ Let desktop apps access your microphone จากนั้นรีเฟรชหน้านี้' },
        { q: 'แก้ไมค์ Realtek เสียงเบาบน Windows ยังไง?', a: 'ไปที่ Settings > System > Sound > Input เลือกไมค์แล้วปรับ Input volume เป็น 80–100%' },
        { q: 'ทดสอบไมค์ USB หรือหูฟังบนโน้ตบุ๊ก Windows ได้ไหม?', a: 'ได้ เสียบอุปกรณ์แล้วคลิก แสดงไมโครโฟน เลือกอุปกรณ์ของคุณแล้วเริ่มทดสอบได้เลย' },
        { q: 'ทำไมบันทึกเสียงบน Windows แล้วมีเสียงซ่า?', a: 'ใน Sound Control Panel > Recording > Levels ให้ลด Microphone Boost เหลือ +0 dB หรือ +10 dB' }
      ]
    },
    mac: {
      title: 'ทดสอบไมโครโฟน Mac และ Safari — เช็กไมค์ macOS ฟรี',
      description: 'ทดสอบไมค์ MacBook, iMac หรือ Mac mini บน Safari และ Chrome ตรวจไมค์ในตัว อินเทอร์เฟซ USB-C และสิทธิ์ macOS แบบส่วนตัว 100%',
      badge: 'macOS & Safari • ประมวลผลในเครื่อง 100%',
      heading: '<h1>ทดสอบไมโครโฟนบน <span>Mac</span></h1>',
      heroDescription: 'เช็กไมค์ในตัว MacBook, AirPods หรือไมค์ USB-C ผ่าน Safari และ Chrome แบบส่วนตัว 100% พร้อมระดับ dBFS และฟังย้อนหลัง',
      button: 'เริ่มทดสอบไมค์ Mac',
      breadcrumbLabel: 'ทดสอบไมค์ Mac',
      featuresHeading: 'ปรับแต่งเพื่อ macOS, MacBook และ Safari',
      featuresLead: 'ตรวจอินพุต Core Audio สิทธิ์ Safari และโหมดแยกเสียงพูดได้ในไม่กี่วินาที',
      features: [
        { title: 'ตรวจสิทธิ์ macOS และ Safari', desc: 'ยืนยันว่า System Settings > Privacy & Security > Microphone อนุญาตเบราว์เซอร์แล้ว' },
        { title: 'เทียบไมค์ในตัวกับ USB-C', desc: 'สลับเปรียบเทียบไมค์ MacBook กับไมค์ USB-C หรือออดิโออินเทอร์เฟซได้ทันที' },
        { title: 'ทดสอบ Voice Isolation บน macOS', desc: 'อัดเสียงสั้นๆ เพื่อฟังความต่างระหว่างโหมด Standard และ Voice Isolation' }
      ],
      howHeading: 'เช็กไมค์ Mac ใน 3 ขั้นตอน',
      howLead: 'ใช้งานทันทีบน Safari, Chrome และ Firefox สำหรับ macOS',
      steps: [
        { title: 'อนุญาต Safari หรือ Chrome', desc: 'คลิกเริ่มทดสอบไมค์ Mac แล้วกดยินยอมสิทธิ์ใช้งานไมโครโฟน' },
        { title: 'เลือกอินพุตเสียง macOS', desc: 'เลือก MacBook Microphone หรือไมค์ USB-C ที่เชื่อมต่อ แล้วลองพูดหนึ่งประโยค' },
        { title: 'ฟังเสียงบันทึกในเครื่อง', desc: 'ดูคลื่นเสียงสดและกดเล่นคลิปเพื่อเช็กความคมชัดและเสียงสะท้อน' }
      ],
      faqHeading: 'คำถามเกี่ยวกับไมโครโฟน Mac และ Safari',
      faqLead: 'แก้ปัญหา Safari บล็อกไมค์ เสียงเข้าเบาบน macOS และไมค์ USB-C',
      faqs: [
        { q: 'ทำไม Safari บล็อกไมโครโฟนบน Mac?', a: 'เปิด Safari > Settings > Websites > Microphone แล้วตั้ง testyourmicrophone.com เป็น Allow พร้อมตรวจ Privacy & Security ใน macOS' },
        { q: 'เพิ่มความดังไมค์บน MacBook ทำอย่างไร?', a: 'เปิด System Settings > Sound > Input เลือกไมค์แล้วเลื่อนแถบ Input volume ไปทางขวา' },
        { q: 'ทดสอบไมค์ USB-C หรือออดิโออินเทอร์เฟซบน Mac ได้ไหม?', a: 'ได้ เสียบอุปกรณ์แล้วกด แสดงไมโครโฟน เพื่อตรวจ Sample rate และค่า dBFS' },
        { q: 'ทดสอบโหมด Voice Isolation ของ macOS ที่นี่ได้ไหม?', a: 'ได้ คลิกไอคอนไมค์สีส้มบนแถบเมนูขณะทดสอบ แล้วอัดคลิปเทียบสองโหมดได้เลย' }
      ]
    },
    teams: {
      title: 'ทดสอบไมค์ Teams และ Zoom — เช็กเสียงก่อนประชุม',
      description: 'ทดสอบไมโครโฟนก่อนเข้าประชุม Microsoft Teams, Zoom หรือ Google Meet ฟังเสียงตัวเองสดหรืออัดเสียงเช็กความชัดใน 5 วินาที',
      badge: 'Teams, Zoom & Meet • ในเครื่อง 100%',
      heading: '<h1>ทดสอบไมค์สำหรับ <span>Teams และ Zoom</span></h1>',
      heroDescription: 'มั่นใจว่าเสียงชัดก่อนเริ่มประชุม Teams, Zoom หรือ Google Meet เช็กหูฟัง ระดับเสียง และเสียงรบกวนได้ใน 5 วินาที',
      button: 'เริ่มทดสอบ Teams & Zoom',
      breadcrumbLabel: 'ทดสอบ Teams & Zoom',
      featuresHeading: 'พร้อมสำหรับ Teams, Zoom และ Google Meet',
      featuresLead: 'เช็กหูฟัง ความชัดของเสียงพูด และเสียงรบกวนรอบข้างก่อนกดเข้าร่วมประชุม',
      features: [
        { title: 'ฟังเสียงตัวเองก่อนประชุม', desc: 'อัดคำทักทายสั้นๆ แล้วฟังดูว่าเพื่อนร่วมงานจะได้ยินเสียงคุณชัดแค่ไหน' },
        { title: 'มอนิเตอร์เสียงสด (Loopback)', desc: 'ใส่หูฟังแล้วเปิดฟังเสียงสดเพื่อปรับระยะห่างและลดเสียงก้อง' },
        { title: 'เช็กชื่อไมค์ที่ใช้งานจริง', desc: 'ตรวจสอบให้แน่ใจว่าใช้หูฟัง ไม่ใช่ไมค์เว็บแคมที่อยู่ไกล' }
      ],
      howHeading: 'เช็กไมค์ไวใน 5 วินาทีก่อนเข้าคอล',
      howLead: 'ป้องกันอาการลืมเปิดไมค์ เสียงเบา หรือเสียงก้องก่อนเริ่มประชุม',
      steps: [
        { title: 'เลือกหูฟังที่ใช้ประชุม', desc: 'กด แสดงไมโครโฟน แล้วเลือกอุปกรณ์เดียวกับที่ใช้ใน Teams หรือ Zoom' },
        { title: 'พูดด้วยน้ำเสียงประชุมปกติ', desc: 'เริ่มทดสอบโดยให้ยอดเสียงอยู่ช่วง -18 ถึง -6 dBFS ไม่แตกพร่า' },
        { title: 'เปิดฟังคลิปทดสอบ', desc: 'ตรวจสอบว่าไม่มีเสียงฮัม เสียงสะท้อน หรือเสียงอู้อี้' }
      ],
      faqHeading: 'คำถามไมค์สำหรับ Teams และ Zoom',
      faqLead: 'แก้ปัญหาเสียงไม่เข้า เสียงไกล และอุปกรณ์ชนกันก่อนประชุมออนไลน์',
      faqs: [
        { q: 'ไมค์ใช้ได้ที่นี่แต่ใน Teams ไม่มีใครได้ยินเพราะอะไร?', a: 'เปิด Settings > Devices ใน Teams แล้วเลือกไมโครโฟนชื่อเดียวกับที่ทำงานได้บนหน้านี้' },
        { q: 'ทำไมเสียงดูไกลใน Zoom หรือ Google Meet?', a: 'คอมพิวเตอร์มักเลือกไมค์โน้ตบุ๊กแทนหูฟัง ให้เช็กชื่ออุปกรณ์ที่ใช้งานอยู่ตรงนี้' },
        { q: 'การโทรที่เปิดค้างไว้อาจบล็อกการทดสอบไหม?', a: 'ใช่ หากแอปอื่นถือสิทธิ์ Exclusive บน Windows ให้ปิดสายก่อนแล้วลองใหม่' },
        { q: 'ต้องใส่หูฟังตอนเปิดฟังเสียงสดไหม?', a: 'จำเป็น ควรใส่หูฟังก่อนเปิด Live loopback เสมอเพื่อป้องกันเสียงหอน' }
      ]
    },
    airpods: {
      title: 'ทดสอบไมค์ AirPods และ Bluetooth — เช็กหูฟังไร้สาย',
      description: 'ทดสอบไมค์ AirPods, AirPods Pro และหูฟัง Bluetooth บนเบราว์เซอร์ เช็กโหมด Hands-Free ระดับ dBFS และฟังเสียงบันทึกทันที',
      badge: 'AirPods & Bluetooth • ในเครื่อง 100%',
      heading: '<h1>ทดสอบไมโครโฟน <span>AirPods</span></h1>',
      heroDescription: 'เช็กไมค์ AirPods, AirPods Pro และหูฟังไร้สาย Bluetooth ในเบราว์เซอร์ ตรวจความชัดของเสียงและความเสถียรก่อนโทร',
      button: 'เริ่มทดสอบ AirPods',
      breadcrumbLabel: 'ทดสอบ AirPods',
      featuresHeading: 'สำหรับ AirPods และหูฟัง Bluetooth',
      featuresLead: 'เช็กการสลับโหมด Hands-Free ความชัดของเสียงพูด และอาการเสียงขาดหาย',
      features: [
        { title: 'เช็ก AirPod ซ้ายและขวา', desc: 'ทดสอบว่าไมค์ข้างซ้าย ข้างขวา หรือโหมดอัตโนมัติรับเสียงได้คมชัด' },
        { title: 'ตรวจโหมด Bluetooth Hands-Free', desc: 'ยืนยันว่าคอมพิวเตอร์ใช้ไมค์ Bluetooth จริง ไม่ใช่ไมค์ในตัวเครื่อง' },
        { title: 'จับเสียงขาดหรือเสียงลม', desc: 'อัดเสียงในเครื่อง 5 วินาทีเพื่อตรวจอาการสัญญาณกระตุกหรือเสียงอู้' }
      ],
      howHeading: 'ทดสอบ AirPods ใน 3 ขั้นตอน',
      howLead: 'รองรับ AirPods, AirPods Pro, Max รวมถึง Sony, Bose และ Jabra',
      steps: [
        { title: 'เชื่อมต่อ AirPods ผ่าน Bluetooth', desc: 'ใส่ AirPods ตรวจการเชื่อมต่อ Bluetooth แล้วคลิก แสดงไมโครโฟน' },
        { title: 'เลือก AirPods เป็นอินพุต', desc: 'เลือก AirPods (บน Windows มักขึ้น Hands-Free AG Audio) จากรายการ' },
        { title: 'อัดเสียงและฟังความชัด', desc: 'พูดปกติ 5 วินาทีแล้วเปิดฟังเพื่อเช็กความดังและความเสถียร' }
      ],
      faqHeading: 'คำถามไมค์ AirPods และ Bluetooth',
      faqLead: 'คำแนะนำเรื่องเสียงบีบอัดบน Windows โหมด Hands-Free และไมค์อู้อี้',
      faqs: [
        { q: 'ทำไม AirPods เสียงดรอปบน Windows เมื่อเปิดไมค์?', a: 'Bluetooth จะสลับจากสเตอริโอ A2DP เป็นโหมดสนทนา Hands-Free (HFP) เมื่อใช้ไมค์ ให้เลือก Hands-Free AG Audio และอยู่ใกล้เครื่อง' },
        { q: 'ทดสอบเฉพาะไมค์ AirPod ข้างซ้ายหรือขวาทำอย่างไร?', a: 'ตั้งค่า Bluetooth ของ AirPods เป็น ซ้ายเสมอ หรือ ขวาเสมอ แล้วอัดเทียบสองคลิปบนหน้านี้' },
        { q: 'ทำไมคอมพิวเตอร์ใช้ไมค์ในตัวแทน AirPods?', a: 'คลิก แสดงไมโครโฟน เพื่อเลือก AirPods เอง และตั้งเป็น Default Input ในการตั้งค่าเสียง' },
        { q: 'แก้ไมค์ AirPods เสียงอู้อี้อย่างไร?', a: 'ทำความสะอาดตะแกรงปลายก้านเบาๆ แล้วทดสอบฟังเสียงบันทึกอีกครั้ง' }
      ]
    }
  },
  vi: {
    windows: {
      title: 'Kiểm Tra Mic Windows 10 & 11 — Test Micro PC Miễn Phí',
      description: 'Test micro trên Windows 10, Windows 11 hoặc laptop ngay trên trình duyệt. Kiểm tra mic Realtek, USB, tai nghe với mức dBFS trực tiếp và phát lại.',
      badge: 'Windows 10 & 11 • 100% Cục Bộ',
      heading: '<h1>Kiểm tra micro trên <span>Windows</span></h1>',
      heroDescription: 'Kiểm tra micro Realtek, USB, webcam hoặc tai nghe trên Windows 10 & 11 không cần vào Control Panel—đo dBFS trực tiếp và nghe lại tức thì.',
      button: 'Bắt đầu test mic Windows',
      breadcrumbLabel: 'Test Micro Windows',
      featuresHeading: 'Tối ưu cho kiểm tra âm thanh Windows 10 & 11.',
      featuresLead: 'Phát hiện nhanh đầu vào bị tắt tiếng, cắm nhầm giắc hoặc âm lượng quá nhỏ.',
      features: [
        { title: 'Kiểm tra quyền riêng tư Windows', desc: 'Xác nhận ngay Settings > Privacy > Microphone đã cấp quyền cho Chrome hoặc Edge.' },
        { title: 'Chọn thiết bị Realtek & USB', desc: 'Chuyển đổi nhanh giữa Realtek Audio, micro USB, webcam và tai nghe 3.5mm.' },
        { title: 'Mức dBFS & kiểm tra nhiễu rè', desc: 'Phát hiện tiếng rè từ Windows Microphone Boost hoặc âm nhỏ bằng bản ghi cục bộ.' }
      ],
      howHeading: 'Kiểm tra mic Windows trong 3 bước.',
      howLead: 'Chạy ngay trên Edge, Chrome, Firefox không cần cài phần mềm.',
      steps: [
        { title: 'Cho phép quyền mic trên Windows', desc: 'Nhấn Bắt đầu test mic Windows và chọn Cho phép. Kiểm tra quyền riêng tư Windows nếu cần.' },
        { title: 'Chọn micro máy tính', desc: 'Chọn Realtek, micro USB hoặc tai nghe trong danh sách rồi nói bình thường.' },
        { title: 'Xem dBFS và nghe lại bản ghi', desc: 'Giữ mức đỉnh khoảng -24 đến -6 dBFS và phát lại đoạn ghi ngắn để kiểm tra tiếng rè.' }
      ],
      faqHeading: 'Câu hỏi thường gặp về micro Windows',
      faqLead: 'Cách xử lý nhanh khi micro trên Windows 10 hoặc 11 bị nhỏ, mất tiếng hoặc không hiện.',
      faqs: [
        { q: 'Tại sao micro Windows 11 không hiện trên Chrome hoặc Edge?', a: 'Mở Settings > Privacy & security > Microphone, bật cả Microphone access và Let desktop apps access your microphone rồi tải lại trang.' },
        { q: 'Làm sao tăng âm lượng micro Realtek bị nhỏ trên Windows?', a: 'Vào Settings > System > Sound > Input, chọn micro và kéo Input volume lên 80–100%.' },
        { q: 'Có test được micro USB hoặc tai nghe trên laptop Windows không?', a: 'Có. Cắm thiết bị vào, nhấn Hiển thị micro, chọn đúng thiết bị và bắt đầu kiểm tra.' },
        { q: 'Vì sao bản ghi trên Windows có tiếng rè hoặc ù?', a: 'Trong Sound Control Panel > Recording > Levels, hạ Microphone Boost xuống +0 dB hoặc +10 dB rồi thử lại.' }
      ]
    },
    mac: {
      title: 'Kiểm Tra Mic Mac & Safari — Test Micro macOS Miễn Phí',
      description: 'Test micro trên MacBook, iMac hoặc Mac mini bằng Safari hay Chrome. Kiểm tra micro tích hợp, USB-C và quyền macOS hoàn toàn cục bộ.',
      badge: 'macOS & Safari • 100% Cục Bộ',
      heading: '<h1>Kiểm tra micro trên <span>Mac</span></h1>',
      heroDescription: 'Kiểm tra micro tích hợp MacBook, AirPods hoặc thiết bị USB-C ngay trên Safari và Chrome—100% cục bộ với mức dBFS và phát lại.',
      button: 'Bắt đầu test mic Mac',
      breadcrumbLabel: 'Test Micro Mac',
      featuresHeading: 'Dành riêng cho macOS, MacBook & Safari.',
      featuresLead: 'Kiểm tra Core Audio, quyền Safari và chế độ Tách giọng nói chỉ trong vài giây.',
      features: [
        { title: 'Quyền macOS & Safari', desc: 'Đảm bảo System Settings > Privacy & Security > Microphone cho phép trình duyệt truy cập.' },
        { title: 'So sánh mic tích hợp & USB-C', desc: 'Chuyển nhanh giữa mic MacBook tích hợp và micro USB-C hay soundcard rời.' },
        { title: 'Thử Tách giọng nói macOS', desc: 'Ghi âm nhanh để so sánh độ trong giữa chế độ Chuẩn và Tách giọng nói (Voice Isolation).' }
      ],
      howHeading: 'Kiểm tra mic Mac trong 3 bước.',
      howLead: 'Hoạt động tức thì trên Safari, Chrome và Firefox trên macOS.',
      steps: [
        { title: 'Cấp quyền trên Safari hoặc Chrome', desc: 'Nhấn Bắt đầu test mic Mac và đồng ý yêu cầu quyền micro.' },
        { title: 'Chọn thiết bị đầu vào macOS', desc: 'Chọn MacBook Microphone hoặc micro USB-C ngoài rồi đọc thử một câu.' },
        { title: 'Nghe lại bản ghi cục bộ', desc: 'Xem sóng âm trực tiếp và nghe lại để kiểm tra âm lượng, độ rõ và tiếng vang.' }
      ],
      faqHeading: 'Câu hỏi về micro trên Mac & Safari',
      faqLead: 'Khắc phục lỗi Safari chặn micro, âm lượng macOS thấp và micro USB-C.',
      faqs: [
        { q: 'Tại sao Safari chặn micro trên máy Mac?', a: 'Mở Safari > Settings > Websites > Microphone, đặt testyourmicrophone.com thành Allow và kiểm tra Privacy & Security trong macOS.' },
        { q: 'Làm sao tăng âm lượng micro trên MacBook?', a: 'Vào System Settings > Sound > Input, chọn micro đang dùng và kéo thanh Input volume sang phải.' },
        { q: 'Có test được micro USB-C hoặc soundcard trên Mac không?', a: 'Có. Kết nối thiết bị, nhấn Hiển thị micro rồi xem tần số lấy mẫu và mức dBFS.' },
        { q: 'Tôi có thể kiểm tra Voice Isolation của macOS tại đây không?', a: 'Có. Nhấn biểu tượng micro màu cam trên thanh menu macOS khi đang test và ghi âm so sánh.' }
      ]
    },
    teams: {
      title: 'Test Mic Teams & Zoom — Kiểm Tra Trước Khi Họp Online',
      description: 'Kiểm tra micro trước cuộc họp Microsoft Teams, Zoom hoặc Google Meet. Nghe giọng trực tiếp hoặc phát lại cục bộ để tránh lỗi mất tiếng.',
      badge: 'Teams, Zoom & Meet • 100% Cục Bộ',
      heading: '<h1>Kiểm tra micro cho <span>Teams & Zoom</span></h1>',
      heroDescription: 'Đảm bảo giọng nói rõ ràng trong 5 giây trước cuộc họp Teams, Zoom hay Google Meet. Kiểm tra tai nghe, âm lượng và tiếng ồn ngay tại đây.',
      button: 'Test cho Teams & Zoom',
      breadcrumbLabel: 'Test Teams & Zoom',
      featuresHeading: 'Sẵn sàng cho Teams, Zoom & Google Meet.',
      featuresLead: 'Kiểm tra tai nghe, độ rõ giọng nói và tạp âm trước khi bấm Tham gia.',
      features: [
        { title: 'Nghe thử trước cuộc họp', desc: 'Ghi một lời chào ngắn để nghe chính xác âm thanh đồng nghiệp sẽ nhận được.' },
        { title: 'Nghe giọng trực tiếp (Loopback)', desc: 'Đeo tai nghe và bật nghe trực tiếp để chỉnh khoảng cách micro phù hợp.' },
        { title: 'Xác nhận đúng micro cuộc họp', desc: 'Kiểm tra tên thiết bị đang chạy để tránh dùng nhầm mic webcam ở xa.' }
      ],
      howHeading: 'Kiểm tra nhanh 5 giây trước cuộc gọi.',
      howLead: 'Tránh bị tắt tiếng, vọng âm hay chọn sai thiết bị trước khi họp.',
      steps: [
        { title: 'Chọn tai nghe họp trực tuyến', desc: 'Nhấn Hiển thị micro và chọn đúng thiết bị bạn dùng trong Teams hoặc Zoom.' },
        { title: 'Nói với âm lượng họp bình thường', desc: 'Bắt đầu test và giữ đỉnh âm quanh -18 đến -6 dBFS không bị rè.' },
        { title: 'Phát lại đoạn thử', desc: 'Kiểm tra xem có tiếng ù, vọng hay nghẹt tiếng trước khi vào phòng họp.' }
      ],
      faqHeading: 'Câu hỏi micro cho Teams & Zoom',
      faqLead: 'Xử lý nhanh lỗi mất tiếng, giọng xa hoặc xung đột thiết bị khi họp online.',
      faqs: [
        { q: 'Ở đây micro chạy bình thường nhưng trong Teams không ai nghe?', a: 'Mở Settings > Devices trong Teams và chọn đúng tên micro đang hiển thị tín hiệu tại trang này.' },
        { q: 'Tại sao giọng tôi nghe xa trong Zoom hoặc Google Meet?', a: 'Máy tính thường dùng micro tích hợp thay vì tai nghe. Hãy kiểm tra tên thiết bị đang hoạt động ở đây.' },
        { q: 'Cuộc gọi đang mở có chặn bài test trình duyệt không?', a: 'Có, nếu ứng dụng khác đang chiếm quyền độc quyền trên Windows. Hãy đóng cuộc gọi rồi thử lại.' },
        { q: 'Có cần đeo tai nghe khi bật nghe giọng trực tiếp không?', a: 'Có, luôn dùng tai nghe trước khi bật loopback trực tiếp để tránh hú loa.' }
      ]
    },
    airpods: {
      title: 'Test Mic AirPods & Bluetooth — Kiểm Tra Tai Nghe Không Dây',
      description: 'Kiểm tra micro AirPods, AirPods Pro và tai nghe Bluetooth trên trình duyệt. Xác nhận chế độ Hands-Free, mức dBFS và độ trong giọng nói.',
      badge: 'AirPods & Bluetooth • 100% Cục Bộ',
      heading: '<h1>Kiểm tra micro <span>AirPods</span></h1>',
      heroDescription: 'Test micro AirPods, AirPods Pro và tai nghe Bluetooth ngay trên trình duyệt—kiểm tra độ rõ, âm lượng và kết nối trước khi gọi.',
      button: 'Bắt đầu test AirPods',
      breadcrumbLabel: 'Test AirPods',
      featuresHeading: 'Thiết kế cho AirPods & tai nghe Bluetooth.',
      featuresLead: 'Xác nhận chuyển chế độ Hands-Free, độ rõ giọng nói và độ ổn định không dây.',
      features: [
        { title: 'Kiểm tra AirPod trái & phải', desc: 'Kiểm tra xem micro tai trái, tai phải hay chế độ tự động thu âm có rõ không.' },
        { title: 'Xác nhận Bluetooth Hands-Free', desc: 'Đảm bảo máy tính đang thu từ tai nghe Bluetooth chứ không phải mic laptop.' },
        { title: 'Phát hiện giật tiếng & rè', desc: 'Ghi âm cục bộ 5 giây để phát hiện mất tiếng Bluetooth hoặc tiếng gió.' }
      ],
      howHeading: 'Kiểm tra AirPods trong 3 bước.',
      howLead: 'Hoạt động với AirPods, AirPods Pro, Max và tai nghe Sony, Bose, Jabra.',
      steps: [
        { title: 'Kết nối AirPods qua Bluetooth', desc: 'Đeo AirPods, kiểm tra kết nối Bluetooth rồi nhấn Hiển thị micro.' },
        { title: 'Chọn AirPods làm đầu vào', desc: 'Chọn AirPods (trên Windows thường là Hands-Free AG Audio) trong danh sách.' },
        { title: 'Ghi âm và nghe lại giọng nói', desc: 'Nói trong 5 giây rồi phát lại để đánh giá độ rõ và độ ổn định.' }
      ],
      faqHeading: 'Câu hỏi về micro AirPods & Bluetooth',
      faqLead: 'Cách xử lý âm nén trên Windows, Hands-Free và mic AirPods bị nghẹt.',
      faqs: [
        { q: 'Tại sao AirPods nghe bị nén trên Windows khi bật micro?', a: 'Bluetooth chuyển từ stereo A2DP sang chế độ đàm thoại Hands-Free (HFP) khi dùng mic. Chọn Hands-Free AG Audio và ngồi gần máy tính.' },
        { q: 'Làm sao test riêng micro tai trái hoặc tai phải của AirPods?', a: 'Trong cài đặt Bluetooth AirPods trên iPhone/Mac chọn Luôn bên trái hoặc Luôn bên phải rồi ghi 2 đoạn so sánh tại đây.' },
        { q: 'Sao máy tính vẫn dùng micro tích hợp thay vì AirPods?', a: 'Nhấn Hiển thị micro, chọn thủ công AirPods và đặt làm thiết bị đầu vào mặc định trong hệ thống.' },
        { q: 'Cách khắc phục micro AirPods bị nhỏ hoặc nghẹt?', a: 'Vệ sinh nhẹ lưới micro ở cuối thân tai nghe rồi kiểm tra lại bằng phát lại cục bộ.' }
      ]
    }
  },
  id: {
    windows: {
      title: 'Tes Mikrofon Windows 10 & 11 — Cek Mic PC Gratis',
      description: 'Tes mikrofon di Windows 10, Windows 11, atau laptop langsung di browser. Cek mic Realtek, USB, dan headset dengan meter dBFS dan putar ulang.',
      badge: 'Windows 10 & 11 • 100% Lokal',
      heading: '<h1>Tes mikrofon di <span>Windows</span></h1>',
      heroDescription: 'Periksa mikrofon Realtek, USB, webcam, atau headset di Windows 10 & 11 tanpa repot membuka pengaturan—level dBFS langsung dan pemutaran lokal.',
      button: 'Mulai tes mic Windows',
      breadcrumbLabel: 'Tes Mic Windows',
      featuresHeading: 'Dirancang untuk pengecekan audio Windows 10 & 11.',
      featuresLead: 'Temukan input yang bisu, colokan salah, atau volume terlalu pelan dalam hitungan detik.',
      features: [
        { title: 'Cek privasi mikrofon Windows', desc: 'Pastikan langsung bahwa Settings > Privacy > Microphone mengizinkan akses browser.' },
        { title: 'Pemilih Realtek & USB', desc: 'Beralih mudah antara Realtek Audio, mic USB, webcam, dan headset 3,5 mm.' },
        { title: 'Level dBFS & cek desis PC', desc: 'Deteksi suara pelan atau desis dari Microphone Boost Windows lewat rekaman lokal.' }
      ],
      howHeading: 'Cek mikrofon Windows dalam 3 langkah.',
      howLead: 'Berjalan di Edge, Chrome, dan Firefox tanpa instalasi.',
      steps: [
        { title: 'Izinkan mikrofon di Windows', desc: 'Klik Mulai tes mic Windows lalu pilih Izinkan. Cek pengaturan privasi Windows jika perlu.' },
        { title: 'Pilih mikrofon PC Anda', desc: 'Pilih Realtek, mic USB, atau headset dari daftar lalu bicara normal.' },
        { title: 'Cek dBFS dan putar rekaman', desc: 'Usahakan puncak di -24 hingga -6 dBFS dan dengarkan klip lokal singkat untuk memastikan jernih.' }
      ],
      faqHeading: 'Pertanyaan seputar mikrofon Windows',
      faqLead: 'Solusi cepat jika mikrofon Windows 10 atau 11 bisu, pelan, atau tidak terdeteksi.',
      faqs: [
        { q: 'Mengapa mikrofon Windows 11 tidak muncul di Chrome atau Edge?', a: 'Buka Settings > Privacy & security > Microphone lalu aktifkan Microphone access serta Let desktop apps access your microphone, kemudian muat ulang halaman.' },
        { q: 'Bagaimana cara mengeraskan mic Realtek yang pelan di Windows?', a: 'Masuk ke Settings > System > Sound > Input, pilih mikrofon Anda, dan naikkan Input volume ke 80–100%.' },
        { q: 'Bisakah saya mengetes mic USB atau headset di laptop Windows?', a: 'Bisa. Sambungkan perangkat, klik Tampilkan mikrofon, pilih dari daftar, lalu mulai tes.' },
        { q: 'Kenapa rekaman di Windows terdengar berdengung atau berdesis?', a: 'Di Sound Control Panel > Recording > Levels, turunkan Microphone Boost ke +0 dB atau +10 dB.' }
      ]
    },
    mac: {
      title: 'Tes Mikrofon Mac & Safari — Cek Mic macOS Gratis',
      description: 'Tes mikrofon MacBook, iMac, atau Mac mini di Safari dan Chrome. Cek mic bawaan, antarmuka USB-C, serta izin macOS secara lokal.',
      badge: 'macOS & Safari • 100% Lokal',
      heading: '<h1>Tes mikrofon di <span>Mac</span></h1>',
      heroDescription: 'Periksa mikrofon bawaan MacBook, AirPods, atau mic USB-C langsung di Safari dan Chrome—100% lokal dengan dBFS dan pemutaran instan.',
      button: 'Mulai tes mic Mac',
      breadcrumbLabel: 'Tes Mic Mac',
      featuresHeading: 'Dioptimalkan untuk macOS, MacBook & Safari.',
      featuresLead: 'Cek input Core Audio, izin Safari, dan mode Isolasi Suara dalam sekejap.',
      features: [
        { title: 'Izin macOS & Safari', desc: 'Pastikan System Settings > Privacy & Security > Microphone mengizinkan browser Anda.' },
        { title: 'Bandingkan bawaan & USB-C', desc: 'Bandingkan mikrofon MacBook dengan mic USB-C eksternal atau audio interface.' },
        { title: 'Tes Voice Isolation macOS', desc: 'Rekam klip singkat untuk mendengar beda mode Standard dan Voice Isolation.' }
      ],
      howHeading: 'Cek mikrofon Mac dalam 3 langkah.',
      howLead: 'Langsung bekerja di Safari, Chrome, dan Firefox pada macOS.',
      steps: [
        { title: 'Berikan izin di Safari atau Chrome', desc: 'Klik Mulai tes mic Mac dan setujui permintaan akses mikrofon.' },
        { title: 'Pilih perangkat input macOS', desc: 'Pilih MacBook Microphone atau perangkat USB-C lalu ucapkan satu kalimat.' },
        { title: 'Dengarkan rekaman lokal', desc: 'Lihat gelombang suara langsung dan putar klip untuk mengecek kejernihan dan gema.' }
      ],
      faqHeading: 'Pertanyaan mikrofon Mac & Safari',
      faqLead: 'Cara mengatasi blokir Safari, volume input macOS, dan mikrofon USB-C.',
      faqs: [
        { q: 'Mengapa Safari memblokir mikrofon di Mac saya?', a: 'Buka Safari > Settings > Websites > Microphone, ubah testyourmicrophone.com menjadi Allow, lalu cek juga Privacy & Security macOS.' },
        { q: 'Bagaimana menaikkan volume mikrofon di MacBook?', a: 'Buka System Settings > Sound > Input, pilih mikrofon Anda, lalu geser Input volume ke kanan.' },
        { q: 'Apakah tes ini mendukung mic USB-C atau audio interface di Mac?', a: 'Ya. Sambungkan perangkat, klik Tampilkan mikrofon, dan lihat sample rate serta level dBFS.' },
        { q: 'Bisakah saya mengetes Voice Isolation macOS di sini?', a: 'Bisa. Klik ikon mikrofon oranye di bilah menu saat tes berlangsung lalu bandingkan dua rekaman.' }
      ]
    },
    teams: {
      title: 'Tes Mikrofon Teams & Zoom — Cek Sebelum Rapat',
      description: 'Tes mikrofon sebelum panggilan Microsoft Teams, Zoom, atau Google Meet. Dengarkan suara langsung atau lewat rekaman lokal agar bebas kendala.',
      badge: 'Teams, Zoom & Meet • 100% Lokal',
      heading: '<h1>Tes mikrofon untuk <span>Teams & Zoom</span></h1>',
      heroDescription: 'Pastikan suara Anda jernih dalam 5 detik sebelum masuk rapat Teams, Zoom, atau Google Meet. Cek headset, volume, dan kejernihan secara lokal.',
      button: 'Mulai tes Teams & Zoom',
      breadcrumbLabel: 'Tes Teams & Zoom',
      featuresHeading: 'Siap untuk Teams, Zoom & Google Meet.',
      featuresLead: 'Cek headset, kejernihan vokal, dan kebisingan ruangan sebelum bergabung.',
      features: [
        { title: 'Pratinjau suara sebelum rapat', desc: 'Rekam sapaan singkat untuk mendengar persis bagaimana rekan kerja mendengar Anda.' },
        { title: 'Monitor langsung (loopback)', desc: 'Pasang headphone dan nyalakan dengar langsung untuk mengatur jarak mic.' },
        { title: 'Pastikan perangkat rapat benar', desc: 'Lihat nama perangkat aktif agar tidak salah memakai mic webcam yang jauh.' }
      ],
      howHeading: 'Cek cepat 5 detik sebelum panggilan.',
      howLead: 'Hindari mic bisu dan gema sebelum menekan Gabung.',
      steps: [
        { title: 'Pilih headset rapat Anda', desc: 'Klik Tampilkan mikrofon dan pilih perangkat yang sama dengan di Teams atau Zoom.' },
        { title: 'Bicara dengan suara rapat normal', desc: 'Mulai tes dan targetkan puncak -18 hingga -6 dBFS tanpa pecah.' },
        { title: 'Putar klip uji coba', desc: 'Pastikan tidak ada dengung, gema, atau suara teredam.' }
      ],
      faqHeading: 'Pertanyaan mikrofon Teams & Zoom',
      faqLead: 'Atasi masalah suara hilang, jauh, atau bentrok perangkat sebelum rapat online.',
      faqs: [
        { q: 'Di sini mic berfungsi, tapi di Teams tidak terdengar—kenapa?', a: 'Buka Settings > Devices di Teams dan pilih nama mikrofon yang sama persis dengan yang aktif di halaman ini.' },
        { q: 'Mengapa suara saya terdengar jauh di Zoom atau Meet?', a: 'Laptop sering memakai mic bawaan alih-alih headset. Pastikan perangkat aktifnya di sini.' },
        { q: 'Apakah panggilan aktif bisa memblokir tes browser ini?', a: 'Ya, jika aplikasi lain memegang kontrol eksklusif di Windows. Tutup panggilan lalu coba lagi.' },
        { q: 'Perlukah headphone untuk fitur dengar langsung?', a: 'Ya, selalu pakai headphone sebelum menyalakan loopback langsung agar tidak berdenging.' }
      ]
    },
    airpods: {
      title: 'Tes Mikrofon AirPods & Bluetooth — Headset Nirkabel',
      description: 'Tes mikrofon AirPods, AirPods Pro, dan headset Bluetooth di browser. Cek kejernihan suara, mode Hands-Free, dBFS, dan rekaman lokal.',
      badge: 'AirPods & Bluetooth • 100% Lokal',
      heading: '<h1>Tes mikrofon <span>AirPods</span></h1>',
      heroDescription: 'Periksa AirPods, AirPods Pro, dan earbud Bluetooth langsung di browser—uji kejernihan vokal, volume, dan kestabilan sebelum menelepon.',
      button: 'Mulai tes AirPods',
      breadcrumbLabel: 'Tes AirPods',
      featuresHeading: 'Khusus untuk AirPods & headset Bluetooth.',
      featuresLead: 'Pastikan mode Hands-Free aktif, suara jernih, dan koneksi tidak putus-putus.',
      features: [
        { title: 'Cek AirPod kiri & kanan', desc: 'Uji apakah mikrofon kiri, kanan, atau otomatis menangkap suara dengan jernih.' },
        { title: 'Verifikasi Bluetooth Hands-Free', desc: 'Pastikan PC atau Mac memakai mikrofon Bluetooth, bukan mikrofon bawaan laptop.' },
        { title: 'Deteksi putus-putus & kresek', desc: 'Rekam klip lokal 5 detik untuk mendeteksi gangguan Bluetooth atau suara angin.' }
      ],
      howHeading: 'Tes AirPods dalam 3 langkah.',
      howLead: 'Mendukung AirPods, AirPods Pro, Max, serta Sony, Bose, dan Jabra.',
      steps: [
        { title: 'Hubungkan AirPods lewat Bluetooth', desc: 'Pasang AirPods di telinga, pastikan tersambung, lalu klik Tampilkan mikrofon.' },
        { title: 'Pilih AirPods sebagai input', desc: 'Pilih AirPods (di Windows sering tertulis Hands-Free AG Audio) dari daftar.' },
        { title: 'Rekam dan dengarkan suara Anda', desc: 'Bicara 5 detik lalu putar rekaman untuk menilai kejernihan dan kestabilan.' }
      ],
      faqHeading: 'Pertanyaan mikrofon AirPods & Bluetooth',
      faqLead: 'Tips mengatasi suara terkompresi di Windows, Hands-Free, dan AirPods teredam.',
      faqs: [
        { q: 'Mengapa suara AirPods menurun di Windows saat mikrofon aktif?', a: 'Bluetooth beralih dari stereo A2DP ke mode pita sempit Hands-Free (HFP) saat mic dipakai. Pilih Hands-Free AG Audio dan tetap dekat dengan PC.' },
        { q: 'Bagaimana mengetes mic AirPod kiri atau kanan saja?', a: 'Di pengaturan Bluetooth AirPods pilih Selalu Kiri atau Selalu Kanan lalu bandingkan dua rekaman di sini.' },
        { q: 'Mengapa komputer memakai mic bawaan bukan AirPods?', a: 'Klik Tampilkan mikrofon, pilih AirPods secara manual, dan atur sebagai Default Input di sistem.' },
        { q: 'Cara memperbaiki mikrofon AirPods yang teredam?', a: 'Bersihkan kisi kecil di ujung bawah tangkai secara lembut lalu uji ulang lewat rekaman lokal.' }
      ]
    }
  },
  hi: {
    windows: {
      title: 'Windows 10 और 11 माइक टेस्ट — फ्री PC माइक्रोफ़ोन चेक',
      description: 'Windows 10, Windows 11 या लैपटॉप पर माइक्रोफ़ोन तुरंत टेस्ट करें। Realtek, USB और हेडसेट माइक का लाइव dBFS लेवल और लोकल प्लेबैक सुनें।',
      badge: 'Windows 10 और 11 • 100% लोकल',
      heading: '<h1><span>Windows</span> पर माइक टेस्ट करें</h1>',
      heroDescription: 'Windows 10 और 11 पर Realtek, USB, वेबकैम या हेडसेट माइक को बिना कंट्रोल पैनल खोले ब्राउज़र में लाइव dBFS और प्लेबैक के साथ जाँचें।',
      button: 'Windows माइक टेस्ट शुरू करें',
      breadcrumbLabel: 'Windows माइक टेस्ट',
      featuresHeading: 'Windows 10 और 11 ऑडियो जाँच के लिए तैयार।',
      featuresLead: 'म्यूट इनपुट, गलत जैक या कम वॉल्यूम को कुछ ही सेकंड में पहचानें।',
      features: [
        { title: 'Windows प्राइवेसी अनुमति जाँच', desc: 'तुरंत पक्का करें कि Settings > Privacy > Microphone ने Chrome या Edge को अनुमति दी है।' },
        { title: 'Realtek और USB डिवाइस चयन', desc: 'Realtek Audio, USB माइक, वेबकैम और 3.5mm हेडसेट के बीच सीधे स्विच करें।' },
        { title: 'लाइव dBFS और नॉइज़ चेक', desc: 'Windows माइक बूस्ट से आने वाली खरखराहट या धीमी आवाज़ लोकल रिकॉर्डिंग से पकड़ें।' }
      ],
      howHeading: '3 आसान चरणों में Windows माइक जाँचें।',
      howLead: 'Edge, Chrome और Firefox में बिना किसी डाउनलोड के तुरंत चलता है।',
      steps: [
        { title: 'Windows ब्राउज़र को अनुमति दें', desc: 'Windows माइक टेस्ट शुरू करें पर क्लिक कर Allow चुनें। ज़रूरत हो तो Windows प्राइवेसी सेटिंग जाँचें।' },
        { title: 'अपना PC माइक चुनें', desc: 'लिस्ट से Realtek, USB या हेडसेट माइक चुनें और सामान्य आवाज़ में बोलें।' },
        { title: 'dBFS देखें और रिकॉर्डिंग सुनें', desc: '-24 से -6 dBFS का स्तर देखें और साफ़ आवाज़ के लिए छोटी क्लिप चलाकर सुनें।' }
      ],
      faqHeading: 'Windows 10 और 11 माइक से जुड़े सवाल',
      faqLead: 'Windows PC पर माइक बंद, धीमा या न दिखने पर तुरंत समाधान।',
      faqs: [
        { q: 'Windows 11 में मेरा माइक Chrome या Edge में क्यों नहीं दिख रहा?', a: 'Settings > Privacy & security > Microphone खोलें और "Microphone access" तथा "Let desktop apps access your microphone" दोनों ऑन करके पेज रीलोड करें।' },
        { q: 'Windows में धीमे Realtek माइक की आवाज़ कैसे बढ़ाएँ?', a: 'Settings > System > Sound > Input में माइक चुनें और Input volume को 80–100% करें।' },
        { q: 'क्या मैं Windows लैपटॉप पर USB माइक या हेडसेट टेस्ट कर सकता हूँ?', a: 'हाँ। डिवाइस जोड़ें, माइक्रोफ़ोन दिखाएँ पर क्लिक करें, उसे चुनें और टेस्ट शुरू करें।' },
        { q: 'Windows रिकॉर्डिंग में खरखराहट या शोर क्यों आता है?', a: 'Sound Control Panel > Recording > Levels में Microphone Boost को +0 dB या +10 dB पर कम करें।' }
      ]
    },
    mac: {
      title: 'Mac और Safari माइक टेस्ट — फ्री macOS माइक्रोफ़ोन चेक',
      description: 'MacBook, iMac या Mac mini का माइक Safari या Chrome में टेस्ट करें। इनबिल्ट माइक, USB-C इंटरफ़ेस और macOS अनुमतियाँ 100% लोकल जाँचें।',
      badge: 'macOS और Safari • 100% लोकल',
      heading: '<h1><span>Mac और Safari</span> पर माइक टेस्ट करें</h1>',
      heroDescription: 'MacBook इनबिल्ट माइक, AirPods या USB-C ऑडियो इंटरफ़ेस को Safari और Chrome में लाइव dBFS और प्लेबैक के साथ 100% लोकल जाँचें।',
      button: 'Mac माइक टेस्ट शुरू करें',
      breadcrumbLabel: 'Mac माइक टेस्ट',
      featuresHeading: 'macOS, MacBook और Safari के लिए खास।',
      featuresLead: 'Core Audio इनपुट, Safari अनुमतियाँ और Voice Isolation की स्पष्टता तुरंत जाँचें।',
      features: [
        { title: 'macOS और Safari अनुमति जाँच', desc: 'पक्का करें कि System Settings > Privacy & Security > Microphone ब्राउज़र को अनुमति देता है।' },
        { title: 'इनबिल्ट बनाम USB-C तुलना', desc: 'MacBook के इनबिल्ट माइक की तुलना एक्सटर्नल USB-C माइक या ऑडियो इंटरफ़ेस से करें।' },
        { title: 'macOS Voice Isolation टेस्ट', desc: 'एक छोटी क्लिप रिकॉर्ड करके Standard और Voice Isolation मोड का फ़र्क सुनें।' }
      ],
      howHeading: '3 चरणों में Mac माइक टेस्ट करें।',
      howLead: 'macOS पर Safari, Chrome और Firefox में तुरंत काम करता है।',
      steps: [
        { title: 'Safari या Chrome में अनुमति दें', desc: 'Mac माइक टेस्ट शुरू करें पर क्लिक करें और ब्राउज़र की अनुमति स्वीकार करें।' },
        { title: 'macOS इनपुट डिवाइस चुनें', desc: 'MacBook Microphone या USB-C माइक चुनें और एक सामान्य वाक्य बोलें।' },
        { title: 'लोकल रिकॉर्डिंग सुनें', desc: 'लाइव वेवफ़ॉर्म देखें और आवाज़ की स्पष्टता व इको जाँचने के लिए क्लिप चलाएँ।' }
      ],
      faqHeading: 'Mac और Safari माइक के सवाल',
      faqLead: 'Safari ब्लॉक हटाने, macOS इनपुट वॉल्यूम और USB-C माइक सेटअप में मदद।',
      faqs: [
        { q: 'Safari मेरे Mac पर माइक क्यों ब्लॉक कर रहा है?', a: 'Safari > Settings > Websites > Microphone में testyourmicrophone.com को Allow करें और macOS Privacy & Security भी जाँचें।' },
        { q: 'MacBook माइक का इनपुट वॉल्यूम कैसे बढ़ाएँ?', a: 'System Settings > Sound > Input खोलें, अपना माइक चुनें और Input volume स्लाइडर दाईं ओर बढ़ाएँ।' },
        { q: 'क्या Mac पर USB-C माइक या ऑडियो इंटरफ़ेस टेस्ट होगा?', a: 'हाँ। डिवाइस जोड़ें, माइक्रोफ़ोन दिखाएँ चुनें और सैंपल रेट व dBFS स्तर देखें।' },
        { q: 'क्या मैं यहाँ macOS Voice Isolation टेस्ट कर सकता हूँ?', a: 'हाँ। टेस्ट के दौरान मेनू बार के नारंगी माइक आइकन से मोड बदलकर दो रिकॉर्डिंग की तुलना करें।' }
      ]
    },
    teams: {
      title: 'Teams और Zoom माइक टेस्ट — कॉल से पहले आवाज़ जाँचें',
      description: 'Microsoft Teams, Zoom या Google Meet कॉल से पहले माइक टेस्ट करें। लाइव लूपबैक और लोकल प्लेबैक से 5 सेकंड में साफ़ आवाज़ पक्की करें।',
      badge: 'Teams, Zoom और Meet • 100% लोकल',
      heading: '<h1><span>Teams और Zoom</span> के लिए माइक टेस्ट</h1>',
      heroDescription: 'Microsoft Teams, Zoom या Google Meet मीटिंग से 5 सेकंड पहले अपना हेडसेट, वॉल्यूम और आवाज़ की स्पष्टता जाँचें।',
      button: 'Teams & Zoom टेस्ट शुरू करें',
      breadcrumbLabel: 'Teams और Zoom टेस्ट',
      featuresHeading: 'Teams, Zoom और Google Meet के लिए तैयार।',
      featuresLead: 'मीटिंग जॉइन करने से पहले हेडसेट, आवाज़ और बैकग्राउंड शोर की जाँच करें।',
      features: [
        { title: 'मीटिंग से पहले प्रीव्यू प्लेबैक', desc: 'एक छोटा परिचय रिकॉर्ड कर सुनें कि सहकर्मी आपकी आवाज़ ठीक वैसी ही कैसे सुनेंगे।' },
        { title: 'लाइव लूपबैक मॉनिटर', desc: 'हेडफ़ोन लगाकर अपनी आवाज़ लाइव सुनें और माइक की सही दूरी सेट करें।' },
        { title: 'सही मीटिंग माइक की पुष्टि', desc: 'एक्टिव डिवाइस का नाम देखें ताकि गलती से दूर का वेबकैम माइक न चुना जाए।' }
      ],
      howHeading: 'कॉल से पहले 5 सेकंड का क्विक चेक।',
      howLead: 'Join दबाने से पहले म्यूट माइक और इको की समस्या रोकें।',
      steps: [
        { title: 'मीटिंग हेडसेट चुनें', desc: 'माइक्रोफ़ोन दिखाएँ दबाकर वही डिवाइस चुनें जो आप Teams या Zoom में उपयोग करते हैं।' },
        { title: 'सामान्य मीटिंग स्वर में बोलें', desc: 'टेस्ट शुरू करें और बिना फटी आवाज़ के -18 से -6 dBFS का स्तर देखें।' },
        { title: 'टेस्ट क्लिप चलाकर सुनें', desc: 'पुष्टि करें कि आवाज़ में गुंजन, इको या दबी हुई ध्वनि नहीं है।' }
      ],
      faqHeading: 'Teams और Zoom माइक से जुड़े सवाल',
      faqLead: 'वीडियो मीटिंग से पहले आवाज़ न आने या धीमेपन की समस्या का हल।',
      faqs: [
        { q: 'यहाँ माइक चल रहा है, पर Teams में आवाज़ क्यों नहीं जा रही?', a: 'Teams में Settings > Devices खोलें और ठीक वही माइक चुनें जो इस पेज पर सिग्नल दिखा रहा है।' },
        { q: 'Zoom या Meet में मेरी आवाज़ दूर से क्यों आती है?', a: 'कई बार लैपटॉप हेडसेट के बजाय इनबिल्ट माइक चुन लेता है। यहाँ एक्टिव डिवाइस नाम जाँचें।' },
        { q: 'क्या चलती हुई कॉल इस ब्राउज़र टेस्ट को रोक सकती है?', a: 'हाँ, यदि Windows पर किसी ऐप ने एक्सक्लूसिव कंट्रोल ले रखा हो। कॉल बंद करके फिर से जाँचें।' },
        { q: 'क्या लाइव आवाज़ सुनने के लिए हेडफ़ोन ज़रूरी है?', a: 'हाँ, स्पीकर की सीटी (फीडबैक) से बचने के लिए लाइव लूपबैक से पहले हेडफ़ोन लगाएँ।' }
      ]
    },
    airpods: {
      title: 'AirPods और Bluetooth माइक टेस्ट — वायरलेस हेडसेट चेक',
      description: 'AirPods, AirPods Pro और Bluetooth हेडसेट माइक ब्राउज़र में टेस्ट करें। Hands-Free ऑडियो, dBFS स्तर और लोकल प्लेबैक तुरंत जाँचें।',
      badge: 'AirPods और Bluetooth • 100% लोकल',
      heading: '<h1><span>AirPods</span> माइक टेस्ट करें</h1>',
      heroDescription: 'AirPods, AirPods Pro और ब्लूटूथ ईयरबड्स का माइक ब्राउज़र में जाँचें—कॉल से पहले आवाज़ की स्पष्टता और कनेक्शन परखें।',
      button: 'AirPods टेस्ट शुरू करें',
      breadcrumbLabel: 'AirPods माइक टेस्ट',
      featuresHeading: 'AirPods और Bluetooth हेडसेट के लिए।',
      featuresLead: 'Hands-Free स्विचिंग, स्पष्ट आवाज़ और वायरलेस स्थिरता की पुष्टि करें।',
      features: [
        { title: 'बाएँ और दाएँ AirPod की जाँच', desc: 'पता लगाएँ कि बायाँ, दायाँ या ऑटोमैटिक AirPod माइक साफ़ आवाज़ पकड़ रहा है या नहीं।' },
        { title: 'Bluetooth Hands-Free पुष्टि', desc: 'पक्का करें कि कंप्यूटर लैपटॉप माइक के बजाय ब्लूटूथ हेडसेट का उपयोग कर रहा है।' },
        { title: 'आवाज़ कटने और शोर की पहचान', desc: '5 सेकंड की लोकल रिकॉर्डिंग से ब्लूटूथ ड्रॉपआउट या हवा का शोर तुरंत पकड़ें।' }
      ],
      howHeading: '3 चरणों में AirPods टेस्ट करें।',
      howLead: 'AirPods, AirPods Pro, Max के साथ Sony, Bose और Jabra पर भी काम करता है।',
      steps: [
        { title: 'AirPods को Bluetooth से जोड़ें', desc: 'AirPods कान में लगाएँ, कनेक्शन पक्का करें और माइक्रोफ़ोन दिखाएँ पर क्लिक करें।' },
        { title: 'इनपुट में AirPods चुनें', desc: 'लिस्ट से AirPods (Windows पर अक्सर Hands-Free AG Audio) चुनें।' },
        { title: 'रिकॉर्ड करें और आवाज़ सुनें', desc: '5 सेकंड सामान्य बोलें और स्पष्टता व स्थिरता जाँचने के लिए क्लिप चलाएँ।' }
      ],
      faqHeading: 'AirPods और Bluetooth माइक के सवाल',
      faqLead: 'Windows पर दबी ब्लूटूथ आवाज़, Hands-Free और AirPods माइक के समाधान।',
      faqs: [
        { q: 'माइक चालू होने पर Windows में AirPods की आवाज़ अलग क्यों लगती है?', a: 'माइक सक्रिय होते ही Bluetooth स्टीरियो A2DP से Hands-Free (HFP) मोड में चला जाता है। Hands-Free AG Audio चुनें और PC के पास रहें।' },
        { q: 'सिर्फ़ बाएँ या दाएँ AirPod का माइक कैसे टेस्ट करें?', a: 'iPhone या Mac की AirPods Bluetooth सेटिंग में Always Left या Always Right चुनकर यहाँ दो क्लिप की तुलना करें।' },
        { q: 'कंप्यूटर AirPods के बजाय इनबिल्ट माइक क्यों इस्तेमाल कर रहा है?', a: 'माइक्रोफ़ोन दिखाएँ पर क्लिक करके AirPods चुनें और सिस्टम साउंड में उसे Default Input सेट करें।' },
        { q: 'दबी हुई AirPods माइक आवाज़ कैसे ठीक करें?', a: 'स्टेम के निचले हिस्से की जाली को हल्के से साफ़ करें और लोकल प्लेबैक से दोबारा जाँचें।' }
      ]
    }
  }
};
