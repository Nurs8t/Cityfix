/* CityFix core: тілдер, тақырып, деректер қоймасы, карта, гео, көмекші функциялар */
(function(){
'use strict';
const CFG=window.CITYFIX_CONFIG||{};

/* ---------- localStorage ---------- */
const LS={get(k,d){try{const v=localStorage.getItem('cf_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('cf_'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- сөздік ---------- */
const DICT={
kk:{appName:'CityFix',tag:'Қаладағы мәселелерді хабарлау',dashTag:'Қала қызметінің панелі',district:'Бостандық ауданы',
demoMode:'Демо режим: Firebase қосылмаған, деректер осы браузерде сақталады',liveOn:'Нақты уақыт · {0} өтініш',liveLost:'Байланыс үзілді, бетті жаңартыңыз',connecting:'Қосылуда…',
tMap:'Карта',tMine:'Өтініштерім',tAlerts:'Хабарламалар',tProfile:'Профиль',hello:'Сәлем!',around:'Айналадағы мәселелер',report:'Хабарлау',nearby:'Жақын маңда',nActive:'{0} белсенді',noActive:'Белсенді өтініш жоқ',sup:'{0} қолдау',
myLoc:'Менің орным',locating:'Орын анықталуда…',geoErr:'Орынды анықтау мүмкін болмады. Картаны жылжытып белгілеңіз.',geoDenied:'Геолокацияға рұқсат берілмеді. Картаны жылжытып белгілеңіз.',
myTitle:'Менің өтініштерім',all:'Барлығы',activeL:'Белсенді',resolvedL:'Шешілді',noMine:'Әзірге өтініш жоқ',noMineTx:'Көшеде мәселе көрсеңіз, «Хабарлау» батырмасын басыңыз.',reportBtn:'Мәселені хабарлау',supported:'Мен қолдағандар',
alertsT:'Хабарламалар',noAlerts:'Өтініш жібергеннен кейін оның барысы туралы хабарламалар осында көрінеді.',newL:'Жаңа',
newRep:'Жаңа өтініш',back:'Артқа',close:'Жабу',stepOf:'{0}-қадам / 4 · {1}',sPhoto:'Фото',sPlace:'Орын',sType:'Түрі',sDesc:'Сипаттама',
photoT:'Мәселені суретке түсіріңіз',takePhoto:'Суретке түсіру',fromGallery:'Галереядан таңдау',photoAlt:'Мәселенің фотосы',changePhoto:'Фотоны ауыстыру',photoHint:'Фото қызметке мәселені тез түсінуге көмектеседі. Қаласаңыз, онсыз да жалғастыруға болады.',next:'Келесі',
whereT:'Мәселе қай жерде?',moveMap:'Картаны жылжытып, белгіні мәселенің дәл үстіне қойыңыз.',addrLoading:'Мекенжай анықталуда…',noAddr:'Мекенжайы белгісіз нүкте',confirmPlace:'Осы орынды растау',
dupT:'Бұл мәселе туралы хабарланған болуы мүмкін',dupTx:'Жақын жерде ұқсас өтініш бар. Егер бұл сол мәселе болса, оған қосылыңыз: қайталама өтініш болмайды, ал қолдау көп болса, ол тезірек шешіледі.',m:'{0} м',yesToo:'Иә, мен де кездестірдім',noOther:'Жоқ, бұл басқа мәселе',
typeT:'Мәселенің түрін таңдаңыз',checkT:'Тексеріп, жіберіңіз',onePhoto:'1 фото',noPhoto:'Фотосыз',change:'Өзгерту',descL:'Сипаттама (міндетті емес)',descPh:'Мысалы: жолдың ортасында терең шұңқыр бар',hideL:'Атымды жасыру',hideTx:'Басқа тұрғындар атыңызды көрмейді',send:'Өтінішті жіберу',sending:'Жіберілуде…',
sentT:'Өтініш жіберілді!',sentTx:'Өтініш «{0}» бөліміне жіберілді. Статус өзгерген сайын хабарлама келеді.',track:'Өтінішті қадағалау',home:'Басты бетке',supT:'Қолдауыңыз қосылды',supTx:'«{0}» өтінішін енді {1} адам қолдайды. Ол шешілгенде сізге де хабарлама келеді.',seeRep:'Өтінішті көру',
notFound:'Өтініш табылмады',dept:'Жауапты қызмет',tbd:'Анықталуда',deadline:'Күтілетін мерзім',supporters:'Қолдағандар',people:'{0} адам',youSup:'Сіз қолдадыңыз',meToo:'Мен де кездестірдім (+1)',city:'Қала қызметі',photoWill:'Фото-дәлелмен хабарлаймыз',
rateT:'Мәселе шешілді! Нәтижені бағалаңыз',svc:'Қызмет',star:'{0} жұлдыз',thanks:'Рақмет! Бағаңыз: {0} / 5',sendRate:'Бағаны жіберу',reopenQ:'Мәселе әлі бар ма? Қайта ашу',
profT:'Профиль',me:'Тұрғын',myStats:'өтініш',myRes:'шешілді',mySup:'қолдау',lang:'Тіл',theme:'Тақырып',thSys:'Жүйелік',thLight:'Жарық',thDark:'Қараңғы',hideDef:'Атымды әдепкі бойынша жасыру',install:'Қосымшаны телефонға орнату',iosInstall:'iPhone: Safari-де «Бөлісу» → «Басты экранға қосу» басыңыз.',installed:'Қосымша орнатылған',openDash:'Қала қызметі панелін ашу',openApp:'Тұрғын қосымшасын ашу',
opPanel:'оператор панелі',reports:'Өтініштер',kNew:'Жаңа өтініштер',kNewS:'тағайындауды күтуде',kWork:'Орындалуда',kWorkS:'тағайындалған және жұмыста',kOver:'Мерзімі өткен',kOverS:'SLA бұзылды',kOverOk:'бәрі мерзімінде',kAvg:'Орташа шешу уақыты',kAvgS:'{0} шешілген өтініш бойынша',byCat:'Санаттар бойынша',
allCat:'Барлық санат',search:'Іздеу: №, мекенжай, мәселе',cat:'Санат',list:'Тізім',noRows:'Бұл сүзгі бойынша өтініш жоқ',empty:'Әзірге өтініш жоқ. Тұрғын қосымшасынан өтініш жіберіңіз немесе үлгі деректерді жүктеңіз.',seed:'Үлгі деректерді жүктеу',seeding:'Жүктелуде… {0}/{1}',
cNo:'№',cIssue:'Мәселе',cPrio:'Басымдық',cSup:'Қолдау',cSla:'Мерзім (SLA)',cStatus:'Статус',dup:'Дубликат? {0}',
deptL:'Жауапты бөлім',byCatRec:'Санат бойынша',prio:'Басымдық',dueIn:'Орындау мерзімі',days:'{0} күн',cancel:'Бас тарту',assign:'Тағайындау',whatDone:'Тұрғынға не істелгенін жазыңыз',msgRes:'Тұрғынға хабарлама',resPh:'Мысалы: шұңқыр асфальтпен жабылды',notePh:'Мысалы: бригада ертең шығады',markRes:'Шешілді деп белгілеу',sendMsg:'Жіберу',start:'Жұмысты бастау',writeRes:'Тұрғынға жазу',
addr:'Мекенжай',resident:'Тұрғын',hidden:'Аты жасырылған',registered:'Тіркелген тұрғын',due:'Мерзім',dups:'Ықтимал дубликаттар · {0}',merge:'Біріктіру',activity:'Белсенділік',openMaps:'Картада ашу',
tAssigned:'Тағайындалды, тұрғынға хабарлама кетті',tStarted:'Статус: Орындалуда',tResolved:'Шешілді, тұрғын бағалай алады',tMsg:'Хабарлама жіберілді',tMerged:'Біріктірілді',tReopened:'Өтініш қайта ашылды',tNew:'Жаңа өтініш: {0}',tSaveErr:'Сақтау сәтсіз аяқталды, қайталап көріңіз',tPhotoErr:'Фотоны оқу мүмкін болмады',tOffline:'Интернет жоқ: өтініш желі қалпына келгенде жіберіледі',
today:'Бүгін',yday:'Кеше',dShort:'{0} күн',hShort:'{0} сағ',left:'{0} қалды',late:'{0} кешікті',endsToday:'Бүгін бітеді',resolvedOn:'Шешілді {0}',
h_sent:'Тұрғын өтініш жіберді',h_sentP:'Тұрғын өтініш жіберді · 1 фото',h_assigned:'Өтініш «{0}» бөліміне тағайындалды. Мерзімі: {1}',h_started:'Жұмыс басталды: бригада орынға шықты',h_resolved:'Мәселе шешілді: {0}',h_support:'Тағы бір тұрғын қолдау білдірді',h_rated:'Тұрғын нәтижені бағалады: {0} / 5',h_reopened:'Тұрғын өтінішті қайта ашты: мәселе әлі бар',h_mergedIn:'{0} өтінішімен біріктірілді',h_mergedTo:'Өтініш {0} өтінішіне біріктірілді',defRes:'Мәселе жойылды',
st:{received:'Қабылданды',assigned:'Тағайындалды',progress:'Орындалуда',resolved:'Шешілді'},pr:{high:'Жоғары',mid:'Орташа',low:'Төмен'},
mon:['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'],
cats:{road:['Жол және шұңқыр','Жолдағы шұңқыр'],light:['Көше жарығы','Көше шамы жанбайды'],trash:['Қоқыс','Толып кеткен қоқыс'],play:['Ойын алаңы','Ойын алаңы бұзылған'],green:['Ағаштар мен көгал','Ағаш немесе көгал зақымданған'],water:['Су және кәріз','Су құбыры ағып жатыр'],snow:['Қар және мұз','Тротуардағы мұз'],other:['Басқа','Басқа мәселе']},
depts:{road:'Жол қызметі',light:'Жарықтандыру қызметі',clean:'Тазалық қызметі',green:'Көгалдандыру басқармасы',water:'Су арнасы',akimat:'Аудан әкімдігі'}},
ru:{appName:'CityFix',tag:'Сообщайте о проблемах в городе',dashTag:'Панель городской службы',district:'Бостандыкский район',
demoMode:'Демо-режим: Firebase не подключён, данные хранятся в этом браузере',liveOn:'В реальном времени · {0} обращений',liveLost:'Связь прервана, обновите страницу',connecting:'Подключение…',
tMap:'Карта',tMine:'Мои обращения',tAlerts:'Уведомления',tProfile:'Профиль',hello:'Здравствуйте!',around:'Проблемы рядом',report:'Сообщить',nearby:'Рядом',nActive:'{0} активных',noActive:'Активных обращений нет',sup:'{0} поддержек',
myLoc:'Моё местоположение',locating:'Определяем место…',geoErr:'Не удалось определить место. Отметьте его на карте.',geoDenied:'Доступ к геолокации не разрешён. Отметьте место на карте.',
myTitle:'Мои обращения',all:'Все',activeL:'Активные',resolvedL:'Решено',noMine:'Пока нет обращений',noMineTx:'Увидели проблему на улице? Нажмите «Сообщить».',reportBtn:'Сообщить о проблеме',supported:'Я поддержал',
alertsT:'Уведомления',noAlerts:'После отправки обращения здесь появятся уведомления о его ходе.',newL:'Новое',
newRep:'Новое обращение',back:'Назад',close:'Закрыть',stepOf:'Шаг {0} из 4 · {1}',sPhoto:'Фото',sPlace:'Место',sType:'Тип',sDesc:'Описание',
photoT:'Сфотографируйте проблему',takePhoto:'Сделать фото',fromGallery:'Выбрать из галереи',photoAlt:'Фото проблемы',changePhoto:'Заменить фото',photoHint:'Фото помогает службе быстрее понять проблему. Можно продолжить и без него.',next:'Далее',
whereT:'Где проблема?',moveMap:'Двигайте карту, чтобы метка встала точно на место проблемы.',addrLoading:'Определяем адрес…',noAddr:'Точка без адреса',confirmPlace:'Подтвердить место',
dupT:'Возможно, об этом уже сообщили',dupTx:'Рядом есть похожее обращение. Если это та же проблема, присоединитесь: дубликата не будет, а чем больше поддержки, тем быстрее решение.',m:'{0} м',yesToo:'Да, я тоже это вижу',noOther:'Нет, это другая проблема',
typeT:'Выберите тип проблемы',checkT:'Проверьте и отправьте',onePhoto:'1 фото',noPhoto:'Без фото',change:'Изменить',descL:'Описание (необязательно)',descPh:'Например: посреди дороги глубокая яма',hideL:'Скрыть моё имя',hideTx:'Другие жители не увидят ваше имя',send:'Отправить обращение',sending:'Отправляем…',
sentT:'Обращение отправлено!',sentTx:'Обращение передано в «{0}». Мы сообщим при каждой смене статуса.',track:'Отслеживать обращение',home:'На главную',supT:'Ваша поддержка учтена',supTx:'Обращение «{0}» теперь поддерживают {1} чел. Когда его решат, вы тоже получите уведомление.',seeRep:'Открыть обращение',
notFound:'Обращение не найдено',dept:'Ответственная служба',tbd:'Определяется',deadline:'Ожидаемый срок',supporters:'Поддержали',people:'{0} чел.',youSup:'Вы поддержали',meToo:'Я тоже это вижу (+1)',city:'Городская служба',photoWill:'Сообщим с фото-подтверждением',
rateT:'Проблема решена! Оцените результат',svc:'Служба',star:'{0} звезды',thanks:'Спасибо! Ваша оценка: {0} / 5',sendRate:'Отправить оценку',reopenQ:'Проблема осталась? Открыть заново',
profT:'Профиль',me:'Житель',myStats:'обращений',myRes:'решено',mySup:'поддержек',lang:'Язык',theme:'Тема',thSys:'Системная',thLight:'Светлая',thDark:'Тёмная',hideDef:'Скрывать моё имя по умолчанию',install:'Установить приложение на телефон',iosInstall:'iPhone: в Safari нажмите «Поделиться» → «На экран „Домой“».',installed:'Приложение установлено',openDash:'Открыть панель городской службы',openApp:'Открыть приложение жителя',
opPanel:'панель оператора',reports:'Обращения',kNew:'Новые обращения',kNewS:'ждут назначения',kWork:'В работе',kWorkS:'назначены и выполняются',kOver:'Просрочено',kOverS:'нарушен SLA',kOverOk:'всё в срок',kAvg:'Среднее время решения',kAvgS:'по {0} решённым',byCat:'По категориям',
allCat:'Все категории',search:'Поиск: №, адрес, проблема',cat:'Категория',list:'Список',noRows:'По этому фильтру обращений нет',empty:'Обращений пока нет. Отправьте обращение из приложения жителя или загрузите примеры.',seed:'Загрузить примеры',seeding:'Загрузка… {0}/{1}',
cNo:'№',cIssue:'Проблема',cPrio:'Приоритет',cSup:'Поддержка',cSla:'Срок (SLA)',cStatus:'Статус',dup:'Дубликат? {0}',
deptL:'Ответственный отдел',byCatRec:'По категории',prio:'Приоритет',dueIn:'Срок выполнения',days:'{0} дн.',cancel:'Отмена',assign:'Назначить',whatDone:'Напишите жителю, что сделано',msgRes:'Сообщение жителю',resPh:'Например: яма заделана асфальтом',notePh:'Например: бригада выедет завтра',markRes:'Отметить решённым',sendMsg:'Отправить',start:'Начать работу',writeRes:'Написать жителю',
addr:'Адрес',resident:'Житель',hidden:'Имя скрыто',registered:'Зарегистрированный житель',due:'Срок',dups:'Возможные дубликаты · {0}',merge:'Объединить',activity:'Активность',openMaps:'Открыть на карте',
tAssigned:'Назначено, житель получил уведомление',tStarted:'Статус: В работе',tResolved:'Решено, житель может оценить',tMsg:'Сообщение отправлено',tMerged:'Объединено',tReopened:'Обращение открыто заново',tNew:'Новое обращение: {0}',tSaveErr:'Не удалось сохранить, попробуйте ещё раз',tPhotoErr:'Не удалось прочитать фото',tOffline:'Нет интернета: обращение отправится, когда сеть появится',
today:'Сегодня',yday:'Вчера',dShort:'{0} дн.',hShort:'{0} ч',left:'осталось {0}',late:'просрочено на {0}',endsToday:'Истекает сегодня',resolvedOn:'Решено {0}',
h_sent:'Житель отправил обращение',h_sentP:'Житель отправил обращение · 1 фото',h_assigned:'Обращение назначено: «{0}». Срок: {1}',h_started:'Работа начата: бригада на месте',h_resolved:'Проблема решена: {0}',h_support:'Ещё один житель поддержал обращение',h_rated:'Житель оценил результат: {0} / 5',h_reopened:'Житель открыл обращение заново: проблема осталась',h_mergedIn:'Объединено с обращением {0}',h_mergedTo:'Обращение объединено с {0}',defRes:'Проблема устранена',
st:{received:'Принято',assigned:'Назначено',progress:'В работе',resolved:'Решено'},pr:{high:'Высокий',mid:'Средний',low:'Низкий'},
mon:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],
cats:{road:['Дороги и ямы','Яма на дороге'],light:['Освещение','Не горит фонарь'],trash:['Мусор','Переполненные баки'],play:['Детские площадки','Сломана детская площадка'],green:['Деревья и газоны','Повреждено дерево или газон'],water:['Вода и канализация','Протечка водопровода'],snow:['Снег и лёд','Гололёд на тротуаре'],other:['Другое','Другая проблема']},
depts:{road:'Дорожная служба',light:'Служба освещения',clean:'Служба санитарии',green:'Управление озеленения',water:'Водоканал',akimat:'Акимат района'}},
en:{appName:'CityFix',tag:'Report problems in your city',dashTag:'City service dashboard',district:'Bostandyk district',
demoMode:'Demo mode: Firebase is not connected, data is stored in this browser',liveOn:'Live · {0} reports',liveLost:'Connection lost, reload the page',connecting:'Connecting…',
tMap:'Map',tMine:'My reports',tAlerts:'Alerts',tProfile:'Profile',hello:'Hello!',around:'Issues around you',report:'Report',nearby:'Nearby',nActive:'{0} active',noActive:'No active reports',sup:'{0} supports',
myLoc:'My location',locating:'Finding your location…',geoErr:'Could not find your location. Mark the spot on the map.',geoDenied:'Location access was not allowed. Mark the spot on the map.',
myTitle:'My reports',all:'All',activeL:'Active',resolvedL:'Resolved',noMine:'No reports yet',noMineTx:'Seen a problem on the street? Tap “Report”.',reportBtn:'Report an issue',supported:'Reports I support',
alertsT:'Alerts',noAlerts:'Once you send a report, updates on its progress appear here.',newL:'New',
newRep:'New report',back:'Back',close:'Close',stepOf:'Step {0} of 4 · {1}',sPhoto:'Photo',sPlace:'Place',sType:'Type',sDesc:'Details',
photoT:'Take a photo of the issue',takePhoto:'Take a photo',fromGallery:'Choose from gallery',photoAlt:'Photo of the issue',changePhoto:'Replace photo',photoHint:'A photo helps the service understand the issue faster. You can also continue without one.',next:'Next',
whereT:'Where is the issue?',moveMap:'Move the map so the pin sits exactly on the issue.',addrLoading:'Finding the address…',noAddr:'Point without an address',confirmPlace:'Confirm this place',
dupT:'This may already be reported',dupTx:'There is a similar report nearby. If it is the same issue, join it: no duplicate is created, and more support means a faster fix.',m:'{0} m',yesToo:'Yes, I see it too',noOther:'No, this is a different issue',
typeT:'Choose the type of issue',checkT:'Review and send',onePhoto:'1 photo',noPhoto:'No photo',change:'Change',descL:'Description (optional)',descPh:'For example: a deep pothole in the middle of the road',hideL:'Hide my name',hideTx:'Other residents won’t see your name',send:'Send report',sending:'Sending…',
sentT:'Report sent!',sentTx:'Your report went to “{0}”. You’ll be notified every time the status changes.',track:'Track the report',home:'Back to home',supT:'Your support was added',supTx:'“{0}” is now supported by {1} people. You’ll be notified when it is fixed.',seeRep:'Open the report',
notFound:'Report not found',dept:'Responsible service',tbd:'Being assigned',deadline:'Expected by',supporters:'Supporters',people:'{0} people',youSup:'You support this',meToo:'I see it too (+1)',city:'City service',photoWill:'We’ll confirm with a photo',
rateT:'Fixed! Rate the result',svc:'Service',star:'{0} stars',thanks:'Thank you! Your rating: {0} / 5',sendRate:'Send rating',reopenQ:'Still a problem? Reopen',
profT:'Profile',me:'Resident',myStats:'reports',myRes:'resolved',mySup:'supports',lang:'Language',theme:'Theme',thSys:'System',thLight:'Light',thDark:'Dark',hideDef:'Hide my name by default',install:'Install the app on your phone',iosInstall:'iPhone: in Safari tap “Share” → “Add to Home Screen”.',installed:'The app is installed',openDash:'Open the city service dashboard',openApp:'Open the resident app',
opPanel:'operator panel',reports:'Reports',kNew:'New reports',kNewS:'waiting for assignment',kWork:'In progress',kWorkS:'assigned and in work',kOver:'Overdue',kOverS:'SLA breached',kOverOk:'all on time',kAvg:'Avg. time to fix',kAvgS:'across {0} resolved',byCat:'By category',
allCat:'All categories',search:'Search: no., address, issue',cat:'Category',list:'List',noRows:'No reports for this filter',empty:'No reports yet. Send one from the resident app or load the sample data.',seed:'Load sample data',seeding:'Loading… {0}/{1}',
cNo:'No.',cIssue:'Issue',cPrio:'Priority',cSup:'Support',cSla:'Due (SLA)',cStatus:'Status',dup:'Duplicate? {0}',
deptL:'Responsible department',byCatRec:'Matches category',prio:'Priority',dueIn:'Time to complete',days:'{0} d',cancel:'Cancel',assign:'Assign',whatDone:'Tell the resident what was done',msgRes:'Message to resident',resPh:'For example: the pothole was patched',notePh:'For example: the crew will come tomorrow',markRes:'Mark as resolved',sendMsg:'Send',start:'Start work',writeRes:'Message resident',
addr:'Address',resident:'Resident',hidden:'Name hidden',registered:'Registered resident',due:'Due',dups:'Possible duplicates · {0}',merge:'Merge',activity:'Activity',openMaps:'Open in maps',
tAssigned:'Assigned, the resident was notified',tStarted:'Status: In progress',tResolved:'Resolved, the resident can rate it',tMsg:'Message sent',tMerged:'Merged',tReopened:'Report reopened',tNew:'New report: {0}',tSaveErr:'Could not save, try again',tPhotoErr:'Could not read the photo',tOffline:'No internet: the report will be sent when you are back online',
today:'Today',yday:'Yesterday',dShort:'{0} d',hShort:'{0} h',left:'{0} left',late:'{0} overdue',endsToday:'Due today',resolvedOn:'Resolved {0}',
h_sent:'Resident sent the report',h_sentP:'Resident sent the report · 1 photo',h_assigned:'Assigned to “{0}”. Due: {1}',h_started:'Work started: the crew is on site',h_resolved:'Issue fixed: {0}',h_support:'Another resident added support',h_rated:'Resident rated the result: {0} / 5',h_reopened:'Resident reopened the report: still a problem',h_mergedIn:'Merged with report {0}',h_mergedTo:'Merged into report {0}',defRes:'Issue fixed',
st:{received:'Received',assigned:'Assigned',progress:'In progress',resolved:'Resolved'},pr:{high:'High',mid:'Medium',low:'Low'},
mon:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
cats:{road:['Roads & potholes','Pothole on the road'],light:['Street lighting','Street light is out'],trash:['Garbage','Overflowing bins'],play:['Playgrounds','Broken playground'],green:['Trees & lawns','Damaged tree or lawn'],water:['Water & sewage','Water pipe leak'],snow:['Snow & ice','Ice on the sidewalk'],other:['Other','Other issue']},
depts:{road:'Road service',light:'Street lighting service',clean:'Sanitation service',green:'Parks & greenery dept.',water:'Water utility',akimat:'District akimat'}}};

/* Кіру, onboarding, хабарламалар, панельдің қосымша функциялары */
Object.assign(DICT.kk,{chooseLang:'Тілді таңдаңыз',cont:'Жалғастыру',skip:'Өткізу',startBtn:'Бастау',
onb1T:'Мәселені бір минутта хабарлаңыз',onb1X:'Суретке түсіріңіз, орнын белгілеңіз — өтінішті жауапты қызметке біз жеткіземіз.',onb2T:'Барысын қадағалаңыз',onb2X:'Қабылданды, тағайындалды, орындалуда, шешілді — әр қадам туралы хабарлама келеді.',onb3T:'Көршілеріңізбен бірге',onb3X:'Ұқсас мәселеге қолдау білдіріңіз: қолдау көп болса, ол тезірек шешіледі.',
phoneT:'Телефон нөміріңізді енгізіңіз',phoneX:'Растау үшін SMS-код жібереміз. Нөмір өтініштің күйі туралы хабарлау үшін ғана қолданылады.',phoneL:'Телефон нөмірі',getCode:'Код алу',badPhone:'Нөмірді толық енгізіңіз: 10 сан',privacyNote:'Атыңызды басқа тұрғындардан жасыруға болады — тек қала қызметі көреді.',
codeT:'SMS-кодты енгізіңіз',codeX:'4 таңбалы код мына нөмірге жіберілді: {0}',demoCode:'Демо режим: SMS провайдері қосылмаған. Сіздің кодыңыз: {0}',changeNum:'Нөмірді өзгерту',resendIn:'Кодты қайта жіберу: {0}',resend:'Кодты қайта жіберу',confirm:'Растау',badCode:'Код қате, қайталап көріңіз',logout:'Шығу',phoneShown:'Телефон',
pushL:'Телефонға хабарламалар',pushX:'Статус өзгерсе, телефонға хабарлама келеді',pushDenied:'Хабарламаларға рұқсат берілмеген. Браузер баптауларынан рұқсат беріңіз.',pushNo:'Бұл браузер хабарламаларды қолдамайды',pushOn:'Хабарламалар қосылды',draftBack:'Аяқталмаған өтінішіңіз сақталды, жалғастырыңыз',
before:'Бұрын',after:'Кейін',afterL:'«Кейін» фотосы (міндетті)',afterAdd:'Фото қосу',afterReq:'Шешілгенін растайтын фото қосыңыз',
tplL:'Жылдам жауаптар',tpl1:'Бригада ертең орынға шығады',tpl2:'Материалдар күтілуде, жұмыс 2–3 күнде басталады',tpl3:'Жұмыс аяқталуға жақын, рақмет шыдамдылығыңызға',
selected:'{0} таңдалды',bulkAssign:'Таңдалғандарды тағайындау',bulkDone:'{0} өтініш тағайындалды',selAll:'Барлығын таңдау',deptAuto:'Әр өтініштің санатына сай бөлім',clearSel:'Таңдауды тазалау'});
Object.assign(DICT.ru,{chooseLang:'Выберите язык',cont:'Продолжить',skip:'Пропустить',startBtn:'Начать',
onb1T:'Сообщите о проблеме за минуту',onb1X:'Сфотографируйте, отметьте место — мы передадим обращение ответственной службе.',onb2T:'Следите за ходом',onb2X:'Принято, назначено, в работе, решено — уведомление о каждом шаге.',onb3T:'Вместе с соседями',onb3X:'Поддержите похожее обращение: чем больше поддержки, тем быстрее решение.',
phoneT:'Введите номер телефона',phoneX:'Мы отправим SMS-код для подтверждения. Номер нужен только для уведомлений о статусе.',phoneL:'Номер телефона',getCode:'Получить код',badPhone:'Введите номер полностью: 10 цифр',privacyNote:'Имя можно скрыть от других жителей — его увидит только городская служба.',
codeT:'Введите SMS-код',codeX:'4-значный код отправлен на номер {0}',demoCode:'Демо-режим: SMS-провайдер не подключён. Ваш код: {0}',changeNum:'Изменить номер',resendIn:'Отправить код снова: {0}',resend:'Отправить код снова',confirm:'Подтвердить',badCode:'Неверный код, попробуйте ещё раз',logout:'Выйти',phoneShown:'Телефон',
pushL:'Уведомления на телефон',pushX:'При смене статуса придёт уведомление',pushDenied:'Уведомления не разрешены. Разрешите их в настройках браузера.',pushNo:'Этот браузер не поддерживает уведомления',pushOn:'Уведомления включены',draftBack:'Ваше незавершённое обращение сохранено, продолжите',
before:'До',after:'После',afterL:'Фото «после» (обязательно)',afterAdd:'Добавить фото',afterReq:'Добавьте фото, подтверждающее решение',
tplL:'Быстрые ответы',tpl1:'Бригада выедет на место завтра',tpl2:'Ожидаем материалы, работы начнутся через 2–3 дня',tpl3:'Работы почти завершены, спасибо за терпение',
selected:'Выбрано: {0}',bulkAssign:'Назначить выбранные',bulkDone:'Назначено обращений: {0}',selAll:'Выбрать все',deptAuto:'Отдел по категории каждого обращения',clearSel:'Сбросить выбор'});
Object.assign(DICT.en,{chooseLang:'Choose your language',cont:'Continue',skip:'Skip',startBtn:'Get started',
onb1T:'Report an issue in a minute',onb1X:'Take a photo and mark the spot — we deliver the report to the right service.',onb2T:'Follow the progress',onb2X:'Received, assigned, in progress, resolved — you get notified at every step.',onb3T:'Together with neighbours',onb3X:'Support a similar report: more support means a faster fix.',
phoneT:'Enter your phone number',phoneX:'We’ll send an SMS code to confirm. The number is only used for status updates.',phoneL:'Phone number',getCode:'Get code',badPhone:'Enter the full number: 10 digits',privacyNote:'You can hide your name from other residents — only the city service sees it.',
codeT:'Enter the SMS code',codeX:'A 4-digit code was sent to {0}',demoCode:'Demo mode: no SMS provider is connected. Your code: {0}',changeNum:'Change number',resendIn:'Resend code in {0}',resend:'Resend code',confirm:'Confirm',badCode:'Wrong code, try again',logout:'Sign out',phoneShown:'Phone',
pushL:'Phone notifications',pushX:'Get notified when the status changes',pushDenied:'Notifications are blocked. Allow them in the browser settings.',pushNo:'This browser does not support notifications',pushOn:'Notifications are on',draftBack:'Your unfinished report was saved — continue',
before:'Before',after:'After',afterL:'“After” photo (required)',afterAdd:'Add photo',afterReq:'Add a photo that confirms the fix',
tplL:'Quick replies',tpl1:'The crew will be on site tomorrow',tpl2:'Waiting for materials, work starts in 2–3 days',tpl3:'Work is almost done, thank you for your patience',
selected:'{0} selected',bulkAssign:'Assign selected',bulkDone:'{0} reports assigned',selAll:'Select all',deptAuto:'Department matching each report’s category',clearSel:'Clear selection'});

let lang=LS.get('lang','kk');if(!DICT[lang])lang='kk';
const t=(k,...a)=>{let s=DICT[lang][k];if(s==null)s=DICT.kk[k]??k;return typeof s==='string'?s.replace(/\{(\d)\}/g,(_,i)=>a[i]??''):s};
const setLang=l=>{if(DICT[l]){lang=l;LS.set('lang',l);document.documentElement.lang=l}};

/* ---------- тақырып ---------- */
const isDark=()=>{const a=document.documentElement.getAttribute('data-theme');return a?a==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
function setTheme(v){if(v==='sys'){document.documentElement.removeAttribute('data-theme');LS.set('theme',null)}else{document.documentElement.setAttribute('data-theme',v);LS.set('theme',v)}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=isDark()?'#0D1E31':'#1D4ED8'}

/* ---------- тұрақтылар ---------- */
const CATP={road:'<path d="M3 17l4-10h10l4 10z"/><ellipse cx="12" cy="14" rx="4" ry="1.6"/>',light:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',play:'<path d="M5 21V8l7-5 7 5v13M5 13h14"/>',green:'<path d="M12 22v-6M7 16h10l-5-13z"/>',water:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',snow:'<path d="M12 2v20M4 6l16 12M20 6L4 18"/>',other:'<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>'};
const CATDEPT={road:'road',light:'light',trash:'clean',play:'green',green:'green',water:'water',snow:'road',other:'akimat'};
const DEPTS=['road','light','clean','green','water','akimat'];
const STC={received:'#64748B',assigned:'#2563EB',progress:'#F59E0B',resolved:'#15803D'};
const STP={received:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',assigned:'<circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/>',progress:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2 2"/>',resolved:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'};
const ORDER=['received','assigned','progress','resolved'];
const I={back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',list:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',pin:'<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',locate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',people:'<circle cx="9" cy="8" r="3.5"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M3 20c.8-3.6 3.2-5.5 6-5.5s5.2 1.9 6 5.5M15 14.6c2.6-.2 4.6 1.5 5.5 4.4"/>',chev:'<path d="M9 6l6 6-6 6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V4h12"/>',msg:'<path d="M4 5h16v11H8l-4 4z"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',reopen:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>'};

/* ---------- форматтау ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(p,s=22,c='currentColor',w=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const p2=n=>String(n).padStart(2,'0');
const hm=x=>{const d=new Date(x);return p2(d.getHours())+':'+p2(d.getMinutes())};
const dk=x=>new Date(x).toDateString();
const sd=x=>{const d=new Date(x);return lang==='en'?DICT.en.mon[d.getMonth()]+' '+d.getDate():d.getDate()+' '+t('mon')[d.getMonth()]};
const fmt=x=>{const n=Date.now();if(dk(x)===dk(n))return t('today')+', '+hm(x);if(dk(x)===dk(n-864e5))return t('yday')+', '+hm(x);return sd(x)+', '+hm(x)};
const dur=ms=>ms>=864e5?t('dShort',Math.round(ms/864e5)):t('hShort',Math.max(1,Math.round(ms/36e5)));
const sla=r=>{if(r.status==='resolved')return{t:t('resolvedOn',sd(r.resolvedAt||r.updatedAt)),k:'ok'};const d=r.deadline-Date.now();if(d<0)return{t:t('late',dur(-d)),k:'over'};if(dk(r.deadline)===dk(Date.now()))return{t:t('endsToday'),k:'today'};return{t:t('left',dur(d)),k:'ok'}};
const catName=c=>(t('cats')[c]||t('cats').other)[0];
const title=r=>(t('cats')[r.cat]||t('cats').other)[1];
const deptName=d=>d?(t('depts')[d]||d):'';
const addr=r=>r.addr||t('noAddr');
const chip=s=>`<span class="chip st-${s}">${ic(STP[s],12,s==='progress'?'#0F172A':'#fff',3)}${t('st')[s]}</span>`;
const histText=h=>{if(!h.k)return h.text||'';const p=h.p||{};switch(h.k){case 'h_assigned':return t('h_assigned',deptName(p.dept),p.due?sd(p.due):'');case 'h_resolved':return t('h_resolved',p.note||t('defRes'));case 'h_note':return p.text||'';case 'h_rated':return t('h_rated',p.n);case 'h_mergedIn':case 'h_mergedTo':return t(h.k,p.id);default:return t(h.k)}};
const legend=()=>`<div class="legend">${ORDER.map(s=>`<span><i style="background:${STC[s]}"></i>${t('st')[s]}</span>`).join('')}</div>`;

/* ---------- гео ---------- */
const distM=(a,b)=>{const R=6371000,toR=x=>x*Math.PI/180;const dLat=toR(b.lat-a.lat),dLng=toR(b.lng-a.lng);const h=Math.sin(dLat/2)**2+Math.cos(toR(a.lat))*Math.cos(toR(b.lat))*Math.sin(dLng/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const DUP_M=60;
const geoCache={};let geoLast=0;
async function reverseGeocode(lat,lng){const key=lat.toFixed(5)+','+lng.toFixed(5)+','+lang;if(geoCache[key])return geoCache[key];
 const wait=Math.max(0,1100-(Date.now()-geoLast));if(wait)await new Promise(r=>setTimeout(r,wait));geoLast=Date.now();
 try{const res=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${lat}&lon=${lng}&accept-language=${lang==='kk'?'kk,ru':lang}`);if(!res.ok)throw 0;const j=await res.json();const a=j.address||{};
  const road=a.road||a.pedestrian||a.footway||a.neighbourhood||a.suburb||'';const s=road?(a.house_number?(lang==='en'?a.house_number+' '+road:road+', '+a.house_number):road):(j.display_name||'').split(',').slice(0,2).join(',');
  return geoCache[key]=s.trim()||null}catch(e){return null}}
function locate(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no('unsupported');navigator.geolocation.getCurrentPosition(p=>ok({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}),e=>no(e&&e.code===1?'denied':'error'),{enableHighAccuracy:true,timeout:12000,maximumAge:30000})})}

/* ---------- карта (Leaflet + OpenStreetMap) ---------- */
const maps={};
function mapAvail(){return typeof window.L!=='undefined'&&window.L.map}
function makeMap(el,opt={}){if(!mapAvail()){el.innerHTML=`<div class="mapfail">${t('noAddr')}</div>`;return null}
 const m=L.map(el,{zoomControl:opt.zoomControl!==false,attributionControl:true,scrollWheelZoom:opt.wheel!==false}).setView(opt.center||CFG.center||[43.2275,76.902],opt.zoom||CFG.zoom||15);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);
 return m}
function markers(m,list,{sel,onClick}={}){const g=L.layerGroup().addTo(m);list.forEach(r=>{const isSel=sel===r.id;const c=L.circleMarker([r.lat,r.lng],{radius:isSel?12:9,color:'#fff',weight:3,fillColor:STC[r.status],fillOpacity:1});c.bindTooltip(esc(title(r))+' · '+t('st')[r.status]);if(onClick)c.on('click',()=>onClick(r.id));c.addTo(g)});return g}
function mountMap(id,setup){const el=document.getElementById(id);const prev=maps[id];let view=null;if(prev){try{view={c:prev.getCenter(),z:prev.getZoom()};prev.remove()}catch(e){}delete maps[id]}if(!el)return null;const m=setup(el,view);if(m)maps[id]=m;return m}
function unmountAll(keep){Object.keys(maps).forEach(id=>{if(keep&&keep.includes(id))return;const el=document.getElementById(id);if(!el){try{maps[id].remove()}catch(e){}delete maps[id]}})}

/* ---------- фото ---------- */
function shrink(file,max=900,q=.7){return new Promise((ok,no)=>{const img=new Image();const url=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);ok(c.toDataURL('image/jpeg',q))};img.onerror=no;img.src=url})}

/* ---------- toast ---------- */
let tt;function toast(m){let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=m;el.hidden=false;clearTimeout(tt);tt=setTimeout(()=>el.hidden=true,3400)}

/* ---------- деректер қоймасы ---------- */
let me=LS.get('me',null);if(!me){me='r-'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);LS.set('me',me)}
const Store={mode:CFG.firebase?'firebase':'local',list:[],loaded:false,online:true,_cb:null,_db:null,_bc:null,
 init(cb){this._cb=cb;
  if(this.mode==='firebase'&&window.firebase){try{if(!firebase.apps.length)firebase.initializeApp(CFG.firebase);this._db=firebase.firestore();try{this._db.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){}
    this._db.collection('reports').onSnapshot(s=>{const added=[];s.docChanges().forEach(ch=>{if(ch.type==='added')added.push(ch.doc.data())});this.list=s.docs.map(d=>d.data());const first=!this.loaded;this.loaded=true;this.online=true;cb({first,added})},()=>{this.online=false;cb({first:false,added:[]})});return}catch(e){console.warn('Firebase init failed, falling back to local',e);this.mode='local'}}
  this.mode='local';this.list=LS.get('local',[]);this.loaded=true;
  try{this._bc=new BroadcastChannel('cityfix');this._bc.onmessage=e=>{const before=new Set(this.list.map(r=>r.id));this.list=LS.get('local',[]);cb({first:false,added:this.list.filter(r=>!before.has(r.id))})}}catch(e){}
  window.addEventListener('storage',e=>{if(e.key==='cf_local'){const before=new Set(this.list.map(r=>r.id));this.list=LS.get('local',[]);cb({first:false,added:this.list.filter(r=>!before.has(r.id))})}});
  setTimeout(()=>cb({first:true,added:[]}),0)},
 async put(r){r.updatedAt=Date.now();if(this.mode==='firebase'){try{if(!navigator.onLine)toast(t('tOffline'));await this._db.collection('reports').doc(r.id).set(r)}catch(e){console.error(e);toast(t('tSaveErr'))}}
  else{const i=this.list.findIndex(x=>x.id===r.id);if(i<0)this.list.push(r);else this.list[i]=r;try{localStorage.setItem('cf_local',JSON.stringify(this.list))}catch(e){toast(t('tSaveErr'))}if(this._bc)this._bc.postMessage('changed');this._cb&&this._cb({first:false,added:[]})}},
 async change(id,fn){const r=this.byId(id);if(!r)return;const c=JSON.parse(JSON.stringify(r));fn(c);await this.put(c)},
 byId(id){return this.list.find(r=>r.id===id)},
 active(){return this.list.filter(r=>!r.mergedInto)}};
const hist=(r,s,k,p,by)=>{r.history=(r.history||[]).concat([{t:Date.now(),s,k,p:p||{},by}])};
const dupsOf=p=>Store.active().filter(r=>r.status!=='resolved'&&r.id!==p.id&&p.lat!=null).map(r=>({r,dd:distM(r,p)})).filter(o=>o.dd<DUP_M).sort((a,b)=>a.dd-b.dd).slice(0,2);
const newId=()=>'CF-26-'+String(Date.now()).slice(-5)+Math.floor(Math.random()*10);

/* ---------- жалпы басқару элементтері ---------- */
function langSeg(){return ['kk','ru','en'].map(l=>`<button data-a="lang" data-l="${l}" aria-pressed="${lang===l}" aria-label="${{kk:'Қазақша',ru:'Русский',en:'English'}[l]}">${{kk:'ҚАЗ',ru:'РУС',en:'ENG'}[l]}</button>`).join('')}
function themeBtn(){const d=isDark();return `<button class="tbtn" data-a="theme" aria-label="${d?esc(t('thLight')):esc(t('thDark'))}" title="${d?esc(t('thLight')):esc(t('thDark'))}">${ic(d?I.sun:I.moon,20,'#fff')}</button>`}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{setTheme(LS.get('theme',null)||'sys');window.dispatchEvent(new Event('cf-theme'))});

/* ---------- PWA ---------- */
let installEvt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;window.dispatchEvent(new Event('cf-install'))});
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
async function promptInstall(){if(!installEvt)return false;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;return true}
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

window.CF={CFG,LS,DICT,t,get lang(){return lang},setLang,isDark,setTheme,CATP,CATDEPT,DEPTS,STC,STP,ORDER,I,esc,ic,sd,fmt,sla,catName,title,deptName,addr,chip,histText,legend,distM,DUP_M,reverseGeocode,locate,maps,makeMap,markers,mountMap,unmountAll,mapAvail,shrink,toast,Store,hist,dupsOf,newId,me,langSeg,themeBtn,get installEvt(){return installEvt},isStandalone,promptInstall};
})();
