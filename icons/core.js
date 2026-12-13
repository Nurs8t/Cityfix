/* CityFix core: тілдер, тақырып, деректер қоймасы, карта, гео, көмекші функциялар */
(function(){
'use strict';
const CFG=window.CITYFIX_CONFIG||{};

/* ---------- localStorage ---------- */
const LS={get(k,d){try{const v=localStorage.getItem('cf_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('cf_'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- translations ----------
   Glossary: report = өтініш / обращение / report
   support  = Мен де кездестірдім (+1) / Я тоже сталкивался (+1) / Me too (+1)
   Values that are objects with one/few/many/other keys are plural forms (use tp()). */
const DICT={
kk:{
// app
appName:'CityFix',tag:'Қаладағы мәселелерді хабарлаңыз',dashTag:'Қала қызметінің панелі',district:'Бостандық ауданы',
demoMode:'Демо режимі: Firebase қосылмаған, деректер осы браузерде сақталады',liveOn:'Нақты уақытта · {0} өтініш',liveLost:'Байланыс үзілді. Бетті жаңартыңыз',connecting:'Қосылуда…',
// resident: tabs and home
tMap:'Карта',tMine:'Өтініштерім',tAlerts:'Хабарламалар',tProfile:'Профиль',hello:'Сәлем!',around:'Айналадағы мәселелер',report:'Хабарлау',nearby:'Жақын маңда',nActive:'{0} белсенді',noActive:'Белсенді өтініш жоқ',
sup:{one:'{0} қолдау',other:'{0} қолдау'},
myLoc:'Менің орным',mapOff:'Карта жүктелмеді',zoomIn:'Жақындату',zoomOut:'Алыстату',locating:'Орын анықталуда…',geoErr:'Орынды анықтау мүмкін болмады. Картадан өзіңіз белгілеңіз.',geoDenied:'Геолокацияға рұқсат жоқ. Картадан өзіңіз белгілеңіз.',
myTitle:'Менің өтініштерім',all:'Барлығы',activeL:'Белсенді',resolvedL:'Шешілді',noMine:'Әзірге өтініш жоқ',noMineTx:'Көшеде мәселе көрсеңіз, «Хабарлау» түймесін басыңыз.',reportBtn:'Мәселені хабарлау',supported:'Мен қолдағандар',
alertsT:'Хабарламалар',noAlerts:'Өтініш жібергенде, оның барысы туралы хабарламалар осында шығады.',newL:'Жаңа',
// report flow
newRep:'Жаңа өтініш',back:'Артқа',close:'Жабу',stepOf:'Қадам {0}/4 · {1}',sPhoto:'Фото',sPlace:'Орын',sType:'Түрі',sDesc:'Сипаттама',
photoT:'Мәселені суретке түсіріңіз',takePhoto:'Суретке түсіру',fromGallery:'Галереядан таңдау',photoAlt:'Мәселенің фотосы',changePhoto:'Фотоны ауыстыру',photoHint:'Фото мәселені тез түсінуге көмектеседі. Онсыз да жалғастыра аласыз.',next:'Келесі',doneBtn:'Дайын',
whereT:'Мәселе қай жерде?',moveMap:'Картаны жылжытып, белгіні мәселенің дәл үстіне қойыңыз.',addrLoading:'Мекенжай анықталуда…',noAddr:'Мекенжайсыз нүкте',confirmPlace:'Орынды растау',addrPh:'Мекенжайды жазыңыз',
dupT:'Бұл туралы бұрын хабарланған болуы мүмкін',dupTx:'Жақын жерде ұқсас өтініш бар. Егер мәселе сол болса, оған қосылыңыз: қайталама өтініш болмайды, ал қолдау көп болса, мәселе тезірек шешіледі.',m:'{0} м',yesToo:'Мен де кездестірдім (+1)',noOther:'Жоқ, бұл басқа мәселе',
typeT:'Мәселенің түрін таңдаңыз',checkT:'Тексеріп, жіберіңіз',onePhoto:'1 фото',noPhoto:'Фотосыз',change:'Өзгерту',descL:'Сипаттама (міндетті емес)',descPh:'Мысалы: жолдың ортасында терең шұңқыр бар',hideL:'Атымды жасыру',hideTx:'Басқа тұрғындар атыңызды көрмейді',send:'Өтінішті жіберу',sending:'Жіберілуде…',
sentT:'Өтініш жіберілді!',sentTx:'Өтініш «{0}» бөліміне жіберілді. Күйі өзгерген сайын хабарлама келеді.',track:'Өтінішті қадағалау',home:'Басты бетке',supT:'Қолдауыңыз қосылды',supTx:'«{0}» өтінішін енді {1} адам қолдайды. Мәселе шешілгенде сізге хабарлама келеді.',seeRep:'Өтінішті ашу',
// resident: report detail
notFound:'Өтініш табылмады',dept:'Жауапты қызмет',tbd:'Анықталуда',deadline:'Күтілетін мерзім',supporters:'Қолдағандар',people:{one:'{0} адам',other:'{0} адам'},youSup:'Сіз қолдадыңыз',meToo:'Мен де кездестірдім (+1)',city:'Қала қызметі',photoWill:'Шешімді фотомен растаймыз',
reportedBy:'Автор',anon:'Жасырын',
rateT:'Мәселе шешілді! Нәтижені бағалаңыз',svc:'Қызмет',star:'Баға: {0} / 5',thanks:'Рақмет! Бағаңыз: {0} / 5',sendRate:'Бағаны жіберу',
// reopen
reopenQ:'Мәселе әлі бар ма? Қайта ашу',reopenModalT:'{0} өтінішін қайта ашамыз ба?',reopenModalX:'Қала қызметі мәселені қайта тексереді. Фотоны, орынды, санатты немесе сипаттаманы жаңартуға болады.',reopenYes:'Иә, қайта ашу',
reopenHead:'Қайта ашу: {0}',reopenInfo:'{0} өтініші қала қызметіне қайта жіберіледі. Қолдаушылар сақталады, жаңа мерзім — 3 күн.',
reopenLateT:'Қайта ашу мерзімі өтті',reopenLateX:'Өтініш шешілгеннен кейін 7 күннен астам уақыт өтті. Мәселе әлі бар болса, жаңа өтініш жіберіңіз.',reopenNew:'Жаңа өтініш жіберу',
reopenedT:'Өтініш қайта ашылды',reopenedTx:'{0} өтініші қала қызметіне қайта жіберілді. Қолдаушылар сақталды, жаңа мерзім — 3 күн.',
// profile
profT:'Профиль',me:'Тұрғын',myStats:'өтініш',myRes:'шешілді',mySup:'қолдау',lang:'Тіл',theme:'Көрініс',thSys:'Жүйелік',thLight:'Жарық',thDark:'Қараңғы',hideDef:'Атымды әдепкіше жасыру',install:'Қосымшаны телефонға орнату',iosInstall:'iPhone: Safari-де «Бөлісу» → «Басты экранға қосу» түймесін басыңыз.',installed:'Қосымша орнатылған',
editProf:'Профильді өзгерту',publicAs:'Басқаларға көрінетін атыңыз: {0}',nameSec:'Аты-жөні',phoneSec:'Телефон',saveBtn:'Сақтау',
nameRule:'Атты 30 күнде бір рет қана өзгертуге болады.',nameLockedTx:'Атыңызды қайта өзгертуге болатын күн: {0}',nameConfirmT:'Атты өзгертеміз бе?',nameConfirmX:'Жаңа ат: {0}. Келесі рет 30 күннен кейін ғана өзгерте аласыз. Бұрынғы өтініштерде ескі ат сақталады.',yesChange:'Иә, өзгерту',nameSaved:'Ат сақталды',nameSame:'Ат өзгерген жоқ',
chPhone:'Телефонды өзгерту',newPhoneT:'Жаңа нөмірді енгізіңіз',newPhoneX:'Жаңа нөмірге SMS-код жібереміз. Растағанша ескі нөміріңіз қалады.',samePhone:'Бұл — қазіргі нөміріңіз',phoneSaved:'Телефон нөмірі жаңартылды',
// auth
chooseLang:'Тілді таңдаңыз',cont:'Жалғастыру',skip:'Өткізіп жіберу',startBtn:'Бастау',
onb1T:'Мәселені бір минутта хабарлаңыз',onb1X:'Суретке түсіріп, орнын белгілеңіз — өтінішті жауапты қызметке біз жеткіземіз.',onb2T:'Барысын қадағалаңыз',onb2X:'Қабылданды, тағайындалды, орындалуда, шешілді — әр қадам туралы хабарлама келеді.',onb3T:'Көршілермен бірге',onb3X:'Ұқсас өтінішті қолдаңыз: қолдау көп болса, мәселе тезірек шешіледі.',
phoneT:'Телефон нөміріңізді енгізіңіз',phoneX:'Растау үшін SMS-код жібереміз. Нөмір тек өтініштің күйі туралы хабарлау үшін қолданылады.',phoneL:'Телефон нөмірі',getCode:'Код алу',badPhone:'Нөмірді толық енгізіңіз: 10 сан',privacyNote:'Атыңызды басқа тұрғындардан жасыруға болады: оны тек қала қызметі көреді.',
codeT:'SMS-кодты енгізіңіз',codeX:'{0} нөміріне 4 таңбалы код жіберілді',demoCode:'Демо режимі: SMS-провайдер қосылмаған. Кодыңыз: {0}',changeNum:'Нөмірді өзгерту',resendIn:'Кодты қайта жіберу: {0}',resend:'Кодты қайта жіберу',confirm:'Растау',logout:'Шығу',
codeShort:'4 санды толық енгізіңіз',badCodeLeft:{one:'Код қате. Қалған әрекет: {0}',other:'Код қате. Қалған әрекет: {0}'},
lockT:'Нөмір уақытша бұғатталды',lockX:'Код 5 рет қате енгізілді. Қауіпсіздік үшін бұл нөмір 45 минутқа бұғатталды.',lockLeft:'Қайта көруге болады: {0}',
nameT:'Атыңызды жазыңыз',nameX:'Басқа тұрғындарға атыңыз «Аружан С.» түрінде көрінеді.',firstNameL:'Аты',lastNameL:'Тегі (міндетті емес)',
nameErr:'Атын 2–30 әріппен жазыңыз: кирилл немесе латын, дефис болады',lastErr:'Тегін 30 әріптен аспай жазыңыз: кирилл немесе латын, дефис болады',
pushL:'Телефондағы хабарламалар',pushX:'Күйі өзгергенде хабарлама келеді',pushDenied:'Хабарламаларға рұқсат берілмеген. Браузер баптауларынан рұқсат беріңіз.',pushNo:'Бұл браузер хабарламаларды қолдамайды',pushOn:'Хабарламалар қосылды',draftBack:'Аяқталмаған өтініш сақталған. Жалғастыра аласыз.',
// address search
searchPh:'Мекенжай, көше немесе аудан',searchLabel:'Мекенжай бойынша іздеу',searchClear:'Тазалау',searching:'Іздеуде…',searchNone:'Ештеңе табылмады. Жазылуын тексеріңіз немесе белгіні картаға қойыңыз.',addrFieldL:'Мәселенің мекенжайы',addrFieldPh:'Көшені және үй нөмірін енгізіңіз',reopenWhyL:'Не дұрыс емес?',reopenWhyPh:'Мәселені қысқаша сипаттаңыз',reopenWhyHint:'Кемінде 5 таңба',histT:'Өтініш тарихы',hv_received:'Өтініш қабылданды',hvNow:'қазір',hv_assigned:'«{0}» бөліміне берілді',hv_progress:'Жұмыс басталды',hv_resolved:'Мәселе шешілді',hv_reopened:'Қайта ашылды',hv_reason:'Сіздің себебіңіз: «{0}»',hv_due:'мерзімі: {0}',hv_city:'Қала жауабы',h_reopenedR:'Тұрғын өтінішті қайта ашты: «{0}»',searchErr:'Іздеу қолжетімсіз. Интернетті тексеріп, қайталап көріңіз.',searchRetry:'Қайталау',searchMin:'Кемінде 3 таңба енгізіңіз',
searchFound:{one:'{0} нәтиже',other:'{0} нәтиже'},
nearT:'Осы маңдағы өтініштер',nearNone:'Мұнда әзірге өтініш жоқ',nearNoneX:'Мәселе көрсеңіз, бірінші болып хабарлаңыз.',reportHere:'Осы жерден хабарлау',nearClose:'Нәтижелерді жабу',
// staff panel
opPanel:'оператор панелі',reports:'Өтініштер',kNew:'Жаңа өтініштер',kNewS:'тағайындауды күтуде',kWork:'Орындалуда',kWorkS:'тағайындалған және жұмыстағы',kOver:'Мерзімі өткен',kOverS:'SLA бұзылған',kOverOk:'бәрі мерзімінде',kAvg:'Шешудің орташа уақыты',kAvgS:'шешілгені: {0}',kReopen:'Қайта ашылған',kReopenS:'қайта тексеру керек',byCat:'Санаттар бойынша',
allCat:'Барлық санаттар',search:'Іздеу: №, мекенжай, мәселе',cat:'Санат',list:'Тізім',noRows:'Бұл сүзгі бойынша өтініш жоқ',empty:'Әзірге өтініш жоқ. Тұрғын қосымшасынан өтініш жіберіңіз немесе үлгі деректерді жүктеңіз.',seed:'Үлгі деректерді жүктеу',seeding:'Жүктелуде… {0}/{1}',
cNo:'№',cIssue:'Мәселе',cPrio:'Басымдық',cSup:'Қолдау',cSla:'Мерзімі',cStatus:'Күйі',dup:'Қайталама? {0}',
deptL:'Жауапты бөлім',byCatRec:'Санатқа сай',prio:'Басымдық',dueIn:'Орындау мерзімі',days:'{0} күн',cancel:'Бас тарту',assign:'Тағайындау',whatDone:'Тұрғынға не істелгенін жазыңыз',msgRes:'Тұрғынға хабарлама',resPh:'Мысалы: шұңқыр асфальтпен жабылды',notePh:'Мысалы: бригада ертең шығады',markRes:'Шешілді деп белгілеу',sendMsg:'Жіберу',start:'Жұмысты бастау',writeRes:'Тұрғынға жазу',
addr:'Мекенжай',resident:'Тұрғын',hidden:'Аты жасырылған',registered:'Тіркелген тұрғын',hiddenShort:'жасырын',due:'Мерзімі',dups:'Ықтимал қайталамалар · {0}',merge:'Біріктіру',activity:'Тарих',openMaps:'Картада ашу',
tAssigned:'Тағайындалды, тұрғынға хабарлама жіберілді',tStarted:'Күйі: Орындалуда',tResolved:'Шешілді, тұрғын баға бере алады',tMsg:'Хабарлама жіберілді',tMerged:'Біріктірілді',tReopened:'Өтініш қайта ашылды',tReopenedNew:'Қайта ашылды: {0}',tNew:'Жаңа өтініш: {0}',tSaveErr:'Сақталмады. Қайталап көріңіз',tPhotoErr:'Фотоны оқу мүмкін болмады',tOffline:'Интернет жоқ: желі қалпына келгенде өтініш жіберіледі',
// staff login
sLoginT:'Қызметкерлер кіруі',sLoginX:'Қала қызметінің панеліне кіру үшін жұмыс поштаңыз бен құпиясөзді енгізіңіз.',emailL:'Жұмыс поштасы',passL:'Құпиясөз',showPass:'Құпиясөзді көрсету',hidePass:'Құпиясөзді жасыру',signIn:'Кіру',
staffBad:'Пошта немесе құпиясөз қате',attLeft:{one:'Қалған әрекет: {0}',other:'Қалған әрекет: {0}'},staffLockT:'Кіру уақытша бұғатталды',staffLockX:'Қате құпиясөз 5 рет енгізілді. Кіру 15 минутқа бұғатталды.',
demoAcc:'Демо-аккаунт',demoAccX:'{0} / {1}',staffLogout:'Шығу',roleOp:'Оператор',emailBad:'Поштаны дұрыс енгізіңіз',
// dates and time
today:'Бүгін',yday:'Кеше',dShort:'{0} күн',hShort:'{0} сағ',left:'{0} қалды',late:'{0} кешікті',endsToday:'Бүгін аяқталады',resolvedOn:'Шешілді {0}',
// history log
h_sent:'Тұрғын өтініш жіберді',h_sentP:'Тұрғын өтініш жіберді · 1 фото',h_assigned:'Өтініш «{0}» бөліміне тағайындалды. Мерзімі: {1}',h_started:'Жұмыс басталды: бригада орынға шықты',h_resolved:'Мәселе шешілді: {0}',h_support:'Тағы бір тұрғын қолдады',h_rated:'Тұрғын нәтижені бағалады: {0} / 5',h_reopened:'Тұрғын өтінішті қайта ашты: мәселе әлі бар',h_mergedIn:'{0} өтінішімен біріктірілді',h_mergedTo:'Өтініш {0} өтінішіне біріктірілді',defRes:'Мәселе жойылды',
// staff extras
before:'Бұрын',after:'Кейін',afterL:'«Кейін» фотосы (міндетті)',afterAdd:'Фото қосу',afterReq:'Мәселенің шешілгенін растайтын фото қосыңыз',
tplL:'Жылдам жауаптар',tpl1:'Бригада ертең орынға шығады',tpl2:'Материалдар күтілуде, жұмыс 2–3 күнде басталады',tpl3:'Жұмыс аяқталуға жақын, шыдамдылығыңызға рақмет',
selected:'{0} таңдалды',bulkAssign:'Таңдалғандарды тағайындау',bulkDone:'{0} өтініш тағайындалды',selAll:'Барлығын таңдау',deptAuto:'Әр өтініштің санатына сай бөлім',clearSel:'Таңдауды тазалау',
st:{received:'Қабылданды',assigned:'Тағайындалды',progress:'Орындалуда',resolved:'Шешілді',reopened:'Қайта ашылды'},pr:{high:'Жоғары',mid:'Орташа',low:'Төмен'},
mon:['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'],
cats:{road:['Жол және шұңқыр','Жолдағы шұңқыр'],light:['Көше жарығы','Көше шамы жанбайды'],trash:['Қоқыс','Толып кеткен қоқыс'],play:['Ойын алаңы','Ойын алаңы бұзылған'],green:['Ағаштар мен көгал','Ағаш немесе көгал зақымданған'],water:['Су және кәріз','Су құбыры ағып жатыр'],snow:['Қар және мұз','Жаяу жолдағы мұз'],other:['Басқа','Басқа мәселе']},
depts:{road:'Жол қызметі',light:'Жарықтандыру қызметі',clean:'Тазалық қызметі',green:'Көгалдандыру басқармасы',water:'Су арнасы',akimat:'Аудан әкімдігі'}},

ru:{
// app
appName:'CityFix',tag:'Сообщайте о проблемах в городе',dashTag:'Панель городской службы',district:'Бостандыкский район',
demoMode:'Демо-режим: Firebase не подключён, данные хранятся в этом браузере',liveOn:'Онлайн · обращений: {0}',liveLost:'Связь прервана. Обновите страницу',connecting:'Подключение…',
// resident: tabs and home
tMap:'Карта',tMine:'Мои обращения',tAlerts:'Уведомления',tProfile:'Профиль',hello:'Здравствуйте!',around:'Проблемы рядом',report:'Сообщить',nearby:'Рядом',nActive:'Активных: {0}',noActive:'Активных обращений нет',
sup:{one:'{0} поддержка',few:'{0} поддержки',many:'{0} поддержек',other:'{0} поддержки'},
myLoc:'Моё местоположение',mapOff:'Карта не загрузилась',zoomIn:'Приблизить',zoomOut:'Отдалить',locating:'Определяем местоположение…',geoErr:'Не удалось определить местоположение. Отметьте точку на карте.',geoDenied:'Нет доступа к геолокации. Отметьте точку на карте.',
myTitle:'Мои обращения',all:'Все',activeL:'Активные',resolvedL:'Решено',noMine:'Пока нет обращений',noMineTx:'Заметили проблему? Нажмите «Сообщить».',reportBtn:'Сообщить о проблеме',supported:'Поддержанные мной',
alertsT:'Уведомления',noAlerts:'Когда вы отправите обращение, здесь появятся уведомления о ходе работы.',newL:'Новое',
// report flow
newRep:'Новое обращение',back:'Назад',close:'Закрыть',stepOf:'Шаг {0} из 4 · {1}',sPhoto:'Фото',sPlace:'Место',sType:'Тип',sDesc:'Описание',
photoT:'Сфотографируйте проблему',takePhoto:'Сделать фото',fromGallery:'Выбрать из галереи',photoAlt:'Фото проблемы',changePhoto:'Заменить фото',photoHint:'Фото поможет службе быстрее понять проблему. Можно продолжить и без него.',next:'Далее',doneBtn:'Готово',
whereT:'Где проблема?',moveMap:'Двигайте карту, чтобы метка встала точно на проблему.',addrLoading:'Определяем адрес…',noAddr:'Точка без адреса',confirmPlace:'Подтвердить место',addrPh:'Введите адрес',
dupT:'Возможно, об этом уже сообщили',dupTx:'Рядом есть похожее обращение. Если это та же проблема, присоединитесь: дубликата не будет, а чем больше поддержки, тем быстрее решение.',m:'{0} м',yesToo:'Я тоже сталкивался (+1)',noOther:'Нет, это другая проблема',
typeT:'Выберите тип проблемы',checkT:'Проверьте и отправьте',onePhoto:'1 фото',noPhoto:'Без фото',change:'Изменить',descL:'Описание (необязательно)',descPh:'Например: посреди дороги глубокая яма',hideL:'Скрыть моё имя',hideTx:'Другие жители не увидят ваше имя',send:'Отправить обращение',sending:'Отправляем…',
sentT:'Обращение отправлено!',sentTx:'Обращение передано в службу «{0}». Мы сообщим, когда статус изменится.',track:'Следить за обращением',home:'На главную',supT:'Ваша поддержка учтена',supTx:'Обращение «{0}» поддерживают {1} чел. Когда проблему решат, вы получите уведомление.',seeRep:'Открыть обращение',
// resident: report detail
notFound:'Обращение не найдено',dept:'Ответственная служба',tbd:'Определяется',deadline:'Ожидаемый срок',supporters:'Поддержали',people:{one:'{0} чел.',few:'{0} чел.',many:'{0} чел.',other:'{0} чел.'},youSup:'Вы поддержали',meToo:'Я тоже сталкивался (+1)',city:'Городская служба',photoWill:'Подтвердим решение фото',
reportedBy:'Автор',anon:'Скрыто',
rateT:'Проблема решена! Оцените результат',svc:'Служба',star:'Оценка: {0} из 5',thanks:'Спасибо! Ваша оценка: {0} из 5',sendRate:'Отправить оценку',
// reopen
reopenQ:'Проблема осталась? Открыть повторно',reopenModalT:'Открыть обращение {0} повторно?',reopenModalX:'Городская служба проверит его ещё раз. Можно обновить фото, место, категорию или описание.',reopenYes:'Да, открыть повторно',
reopenHead:'Повторное открытие {0}',reopenInfo:'Обращение {0} снова уйдёт в городскую службу. Поддержки сохранятся, новый срок — 3 дня.',
reopenLateT:'Срок повторного открытия истёк',reopenLateX:'С момента решения прошло больше 7 дней. Если проблема осталась, отправьте новое обращение.',reopenNew:'Отправить новое обращение',
reopenedT:'Обращение открыто повторно',reopenedTx:'Обращение {0} снова передано в городскую службу. Поддержки сохранены, новый срок — 3 дня.',
// profile
profT:'Профиль',me:'Житель',myStats:'обращений',myRes:'решено',mySup:'поддержек',lang:'Язык',theme:'Тема',thSys:'Системная',thLight:'Светлая',thDark:'Тёмная',hideDef:'Скрывать моё имя по умолчанию',install:'Установить приложение на телефон',iosInstall:'iPhone: в Safari нажмите «Поделиться» → «На экран „Домой“».',installed:'Приложение установлено',
editProf:'Редактировать профиль',publicAs:'Другие видят вас так: {0}',nameSec:'Имя',phoneSec:'Телефон',saveBtn:'Сохранить',
nameRule:'Имя можно менять только раз в 30 дней.',nameLockedTx:'Изменить имя снова можно {0}',nameConfirmT:'Изменить имя?',nameConfirmX:'Новое имя: {0}. Следующий раз его можно будет изменить только через 30 дней. В прежних обращениях останется старое имя.',yesChange:'Да, изменить',nameSaved:'Имя сохранено',nameSame:'Имя не изменилось',
chPhone:'Изменить телефон',newPhoneT:'Введите новый номер',newPhoneX:'Мы отправим SMS-код на новый номер. Пока вы не подтвердите его, останется прежний.',samePhone:'Это ваш текущий номер',phoneSaved:'Номер телефона обновлён',
// auth
chooseLang:'Выберите язык',cont:'Продолжить',skip:'Пропустить',startBtn:'Начать',
onb1T:'Сообщите о проблеме за минуту',onb1X:'Сфотографируйте и отметьте место — мы передадим обращение ответственной службе.',onb2T:'Следите за ходом',onb2X:'Принято, назначено, в работе, решено — уведомление о каждом шаге.',onb3T:'Вместе с соседями',onb3X:'Поддержите похожее обращение: чем больше поддержки, тем быстрее решение.',
phoneT:'Введите номер телефона',phoneX:'Мы отправим SMS-код для подтверждения. Номер нужен только для уведомлений о статусе обращений.',phoneL:'Номер телефона',getCode:'Получить код',badPhone:'Введите номер полностью: 10 цифр',privacyNote:'Имя можно скрыть от других жителей: его увидит только городская служба.',
codeT:'Введите код из SMS',codeX:'4-значный код отправлен на номер {0}',demoCode:'Демо-режим: SMS-провайдер не подключён. Ваш код: {0}',changeNum:'Изменить номер',resendIn:'Отправить код повторно через {0}',resend:'Отправить код повторно',confirm:'Подтвердить',logout:'Выйти',
codeShort:'Введите все 4 цифры',badCodeLeft:{one:'Неверный код. Осталась {0} попытка',few:'Неверный код. Осталось {0} попытки',many:'Неверный код. Осталось {0} попыток',other:'Неверный код. Осталось {0} попытки'},
lockT:'Номер временно заблокирован',lockX:'Код введён неверно 5 раз. В целях безопасности номер заблокирован на 45 минут.',lockLeft:'Повторить можно через {0}',
nameT:'Как вас зовут?',nameX:'Другие жители увидят ваше имя в виде «Аружан С.».',firstNameL:'Имя',lastNameL:'Фамилия (необязательно)',
nameErr:'Введите имя: 2–30 букв, кириллица или латиница, можно дефис',lastErr:'Фамилия: до 30 букв, кириллица или латиница, можно дефис',
pushL:'Push-уведомления',pushX:'Сообщим, когда изменится статус обращения',pushDenied:'Уведомления запрещены. Разрешите их в настройках браузера.',pushNo:'Этот браузер не поддерживает уведомления',pushOn:'Уведомления включены',draftBack:'Черновик обращения сохранён. Можно продолжить.',
// address search
searchPh:'Адрес, улица или район',searchLabel:'Поиск по адресу',searchClear:'Очистить',searching:'Ищем…',searchNone:'Ничего не найдено. Проверьте написание или поставьте метку на карте.',addrFieldL:'Адрес проблемы',addrFieldPh:'Введите улицу и номер дома',reopenWhyL:'Что не так?',reopenWhyPh:'Коротко опишите проблему',reopenWhyHint:'Не меньше 5 символов',histT:'История обращения',hv_received:'Обращение принято',hvNow:'сейчас',hv_assigned:'Передано в службу «{0}»',hv_progress:'Работы начаты',hv_resolved:'Проблема решена',hv_reopened:'Открыто повторно',hv_reason:'Ваша причина: «{0}»',hv_due:'срок: {0}',hv_city:'Ответ города',h_reopenedR:'Житель открыл обращение повторно: «{0}»',searchErr:'Поиск недоступен. Проверьте интернет и попробуйте ещё раз.',searchRetry:'Повторить',searchMin:'Введите не меньше 3 символов',
searchFound:{one:'Найден {0} результат',few:'Найдено {0} результата',many:'Найдено {0} результатов',other:'Найдено {0} результата'},
nearT:'Обращения рядом',nearNone:'Здесь пока нет обращений',nearNoneX:'Если видите проблему, сообщите первым.',reportHere:'Сообщить отсюда',nearClose:'Закрыть результаты',
// staff panel
opPanel:'панель оператора',reports:'Обращения',kNew:'Новые обращения',kNewS:'ждут назначения',kWork:'В работе',kWorkS:'назначены и выполняются',kOver:'Просрочено',kOverS:'нарушен SLA',kOverOk:'всё в срок',kAvg:'Среднее время решения',kAvgS:'решённых: {0}',kReopen:'Открыто повторно',kReopenS:'нужна повторная проверка',byCat:'По категориям',
allCat:'Все категории',search:'Поиск: №, адрес, проблема',cat:'Категория',list:'Список',noRows:'По этому фильтру обращений нет',empty:'Обращений пока нет. Отправьте обращение из приложения жителя или загрузите примеры.',seed:'Загрузить примеры',seeding:'Загрузка… {0}/{1}',
cNo:'№',cIssue:'Проблема',cPrio:'Приоритет',cSup:'Поддержка',cSla:'Срок',cStatus:'Статус',dup:'Дубль? {0}',
deptL:'Ответственный отдел',byCatRec:'По категории',prio:'Приоритет',dueIn:'Срок выполнения',days:'{0} дн.',cancel:'Отмена',assign:'Назначить',whatDone:'Напишите жителю, что сделано',msgRes:'Сообщение жителю',resPh:'Например: яма заделана асфальтом',notePh:'Например: бригада выедет завтра',markRes:'Отметить решённым',sendMsg:'Отправить',start:'Начать работу',writeRes:'Написать жителю',
addr:'Адрес',resident:'Житель',hidden:'Имя скрыто',registered:'Зарегистрированный житель',hiddenShort:'скрыто',due:'Срок',dups:'Возможные дубли · {0}',merge:'Объединить',activity:'История',openMaps:'Открыть на карте',
tAssigned:'Назначено, житель получил уведомление',tStarted:'Статус: В работе',tResolved:'Решено, житель может оценить',tMsg:'Сообщение отправлено',tMerged:'Объединено',tReopened:'Обращение открыто повторно',tReopenedNew:'Открыто повторно: {0}',tNew:'Новое обращение: {0}',tSaveErr:'Не удалось сохранить. Попробуйте ещё раз',tPhotoErr:'Не удалось прочитать фото',tOffline:'Нет интернета: обращение отправится, когда появится сеть',
// staff login
sLoginT:'Вход для сотрудников',sLoginX:'Чтобы открыть панель городской службы, введите рабочую почту и пароль.',emailL:'Рабочая почта',passL:'Пароль',showPass:'Показать пароль',hidePass:'Скрыть пароль',signIn:'Войти',
staffBad:'Неверная почта или пароль',attLeft:{one:'Осталась {0} попытка',few:'Осталось {0} попытки',many:'Осталось {0} попыток',other:'Осталось {0} попытки'},staffLockT:'Вход временно заблокирован',staffLockX:'Пароль введён неверно 5 раз. Вход заблокирован на 15 минут.',
demoAcc:'Демо-аккаунт',demoAccX:'{0} / {1}',staffLogout:'Выйти',roleOp:'Оператор',emailBad:'Введите почту полностью',
// dates and time
today:'Сегодня',yday:'Вчера',dShort:'{0} дн.',hShort:'{0} ч',left:'осталось {0}',late:'просрочено на {0}',endsToday:'Истекает сегодня',resolvedOn:'Решено {0}',
// history log
h_sent:'Житель отправил обращение',h_sentP:'Житель отправил обращение · 1 фото',h_assigned:'Обращение назначено: «{0}». Срок: {1}',h_started:'Работа начата: бригада на месте',h_resolved:'Проблема решена: {0}',h_support:'Ещё один житель поддержал обращение',h_rated:'Житель оценил результат: {0} из 5',h_reopened:'Житель открыл обращение повторно: проблема осталась',h_mergedIn:'Объединено с обращением {0}',h_mergedTo:'Обращение объединено с {0}',defRes:'Проблема устранена',
// staff extras
before:'До',after:'После',afterL:'Фото «после» (обязательно)',afterAdd:'Добавить фото',afterReq:'Добавьте фото, подтверждающее решение',
tplL:'Быстрые ответы',tpl1:'Бригада выедет на место завтра',tpl2:'Ждём материалы, работы начнутся через 2–3 дня',tpl3:'Работы почти завершены, спасибо за терпение',
selected:'Выбрано: {0}',bulkAssign:'Назначить выбранные',bulkDone:'Назначено: {0}',selAll:'Выбрать все',deptAuto:'Отдел по категории каждого обращения',clearSel:'Сбросить выбор',
st:{received:'Принято',assigned:'Назначено',progress:'В работе',resolved:'Решено',reopened:'Открыто повторно'},pr:{high:'Высокий',mid:'Средний',low:'Низкий'},
mon:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],
cats:{road:['Дороги и ямы','Яма на дороге'],light:['Освещение','Не горит фонарь'],trash:['Мусор','Переполненные баки'],play:['Детские площадки','Сломана детская площадка'],green:['Деревья и газоны','Повреждено дерево или газон'],water:['Вода и канализация','Протечка водопровода'],snow:['Снег и лёд','Гололёд на тротуаре'],other:['Другое','Другая проблема']},
depts:{road:'Дорожная служба',light:'Служба освещения',clean:'Служба санитарии',green:'Управление озеленения',water:'Водоканал',akimat:'Акимат района'}},

en:{
// app
appName:'CityFix',tag:'Report problems in your city',dashTag:'City service dashboard',district:'Bostandyk district',
demoMode:'Demo mode: Firebase is not connected, data is stored in this browser',liveOn:'Live · {0} reports',liveLost:'Connection lost. Reload the page',connecting:'Connecting…',
// resident: tabs and home
tMap:'Map',tMine:'My reports',tAlerts:'Notifications',tProfile:'Profile',hello:'Hello!',around:'Problems around you',report:'Report',nearby:'Nearby',nActive:'{0} active',noActive:'No active reports',
sup:{one:'{0} support',other:'{0} supports'},
myLoc:'My location',mapOff:'The map could not load',zoomIn:'Zoom in',zoomOut:'Zoom out',locating:'Finding your location…',geoErr:'Couldn’t find your location. Mark the spot on the map.',geoDenied:'Location access is off. Mark the spot on the map.',
myTitle:'My reports',all:'All',activeL:'Active',resolvedL:'Resolved',noMine:'No reports yet',noMineTx:'Spotted a problem? Tap “Report”.',reportBtn:'Report a problem',supported:'Reports I support',
alertsT:'Notifications',noAlerts:'After you send a report, updates about it will appear here.',newL:'New',
// report flow
newRep:'New report',back:'Back',close:'Close',stepOf:'Step {0} of 4 · {1}',sPhoto:'Photo',sPlace:'Place',sType:'Type',sDesc:'Details',
photoT:'Take a photo of the problem',takePhoto:'Take photo',fromGallery:'Choose from gallery',photoAlt:'Photo of the problem',changePhoto:'Replace photo',photoHint:'A photo helps the service understand the problem faster. You can also continue without one.',next:'Next',doneBtn:'Done',
whereT:'Where is the problem?',moveMap:'Move the map so the pin sits right on the problem.',addrLoading:'Finding the address…',noAddr:'Point without an address',confirmPlace:'Confirm location',addrPh:'Type the address',
dupT:'This may already be reported',dupTx:'There’s a similar report nearby. If it’s the same problem, join it: no duplicate is created, and more support means a faster fix.',m:'{0} m',yesToo:'Me too (+1)',noOther:'No, it’s a different problem',
typeT:'Choose the problem type',checkT:'Review and send',onePhoto:'1 photo',noPhoto:'No photo',change:'Change',descL:'Description (optional)',descPh:'For example: a deep pothole in the middle of the road',hideL:'Hide my name',hideTx:'Other residents won’t see your name',send:'Send report',sending:'Sending…',
sentT:'Report sent!',sentTx:'Your report went to “{0}”. You’ll be notified when its status changes.',track:'Track report',home:'Back to home',supT:'Your support was added',supTx:'{1} people now support “{0}”. You’ll be notified when it’s fixed.',seeRep:'Open report',
// resident: report detail
notFound:'Report not found',dept:'Responsible service',tbd:'To be assigned',deadline:'Expected by',supporters:'Supporters',people:{one:'{0} person',other:'{0} people'},youSup:'You support this',meToo:'Me too (+1)',city:'City service',photoWill:'We’ll confirm the fix with a photo',
reportedBy:'Author',anon:'Hidden',
rateT:'Problem solved! Rate the result',svc:'Service',star:'Rating: {0} of 5',thanks:'Thank you! Your rating: {0} / 5',sendRate:'Send rating',
// reopen
reopenQ:'Problem still there? Reopen',reopenModalT:'Reopen report {0}?',reopenModalX:'The city service will check it again. You can update the photo, place, category or description.',reopenYes:'Yes, reopen',
reopenHead:'Reopening {0}',reopenInfo:'Report {0} will go back to the city service. Supports are kept, the new deadline is 3 days.',
reopenLateT:'Reopening is no longer possible',reopenLateX:'More than 7 days have passed since the fix. If the problem is still there, send a new report.',reopenNew:'Send a new report',
reopenedT:'Report reopened',reopenedTx:'Report {0} went back to the city service. Supports are kept, the new deadline is 3 days.',
// profile
profT:'Profile',me:'Resident',myStats:'reports',myRes:'resolved',mySup:'supports',lang:'Language',theme:'Theme',thSys:'System',thLight:'Light',thDark:'Dark',hideDef:'Hide my name by default',install:'Install the app on your phone',iosInstall:'iPhone: in Safari, tap “Share” → “Add to Home Screen”.',installed:'App installed',
editProf:'Edit profile',publicAs:'Others see you as: {0}',nameSec:'Name',phoneSec:'Phone',saveBtn:'Save',
nameRule:'You can change your name once every 30 days.',nameLockedTx:'You can change your name again on {0}',nameConfirmT:'Change your name?',nameConfirmX:'New name: {0}. You can change it again only after 30 days. Earlier reports keep the old name.',yesChange:'Yes, change',nameSaved:'Name saved',nameSame:'The name hasn’t changed',
chPhone:'Change phone',newPhoneT:'Enter your new number',newPhoneX:'We’ll send an SMS code to the new number. Your current number stays until you confirm.',samePhone:'This is your current number',phoneSaved:'Phone number updated',
// auth
chooseLang:'Choose your language',cont:'Continue',skip:'Skip',startBtn:'Get started',
onb1T:'Report a problem in a minute',onb1X:'Take a photo and mark the spot — we’ll pass the report to the right service.',onb2T:'Follow the progress',onb2X:'Received, assigned, in progress, resolved — you’re notified at every step.',onb3T:'Together with neighbours',onb3X:'Support a similar report: more support means a faster fix.',
phoneT:'Enter your phone number',phoneX:'We’ll send an SMS code to confirm it. The number is only used for report status updates.',phoneL:'Phone number',getCode:'Get code',badPhone:'Enter the full number: 10 digits',privacyNote:'You can hide your name from other residents: only the city service sees it.',
codeT:'Enter the SMS code',codeX:'A 4-digit code was sent to {0}',demoCode:'Demo mode: no SMS provider is connected. Your code: {0}',changeNum:'Change number',resendIn:'Resend code in {0}',resend:'Resend code',confirm:'Confirm',logout:'Sign out',
codeShort:'Enter all 4 digits',badCodeLeft:{one:'Wrong code. {0} attempt left',other:'Wrong code. {0} attempts left'},
lockT:'Number temporarily blocked',lockX:'The code was entered wrong 5 times. For your security, this number is blocked for 45 minutes.',lockLeft:'You can try again in {0}',
nameT:'Your name',nameX:'Other residents will see your name as “Aruzhan S.”.',firstNameL:'First name',lastNameL:'Last name (optional)',
nameErr:'Enter 2–30 letters: Cyrillic or Latin, hyphen allowed',lastErr:'Last name: up to 30 letters, Cyrillic or Latin, hyphen allowed',
pushL:'Push notifications',pushX:'Get notified when a report’s status changes',pushDenied:'Notifications are blocked. Allow them in your browser settings.',pushNo:'This browser doesn’t support notifications',pushOn:'Notifications are on',draftBack:'Your unfinished report was saved. You can continue.',
// address search
searchPh:'Address, street or district',searchLabel:'Search by address',searchClear:'Clear',searching:'Searching…',searchNone:'Nothing found. Check the spelling or put the pin on the map.',addrFieldL:'Problem address',addrFieldPh:'Enter street and house number',reopenWhyL:'What’s wrong?',reopenWhyPh:'Briefly describe the problem',reopenWhyHint:'At least 5 characters',histT:'Report history',hv_received:'Report received',hvNow:'now',hv_assigned:'Assigned to “{0}”',hv_progress:'Work in progress',hv_resolved:'Resolved',hv_reopened:'Reopened',hv_reason:'Your reason: “{0}”',hv_due:'due: {0}',hv_city:'City reply',h_reopenedR:'Resident reopened the report: “{0}”',searchErr:'Search is unavailable. Check your connection and try again.',searchRetry:'Try again',searchMin:'Type at least 3 characters',
searchFound:{one:'{0} result',other:'{0} results'},
nearT:'Reports nearby',nearNone:'No reports here yet',nearNoneX:'If you see a problem, be the first to report it.',reportHere:'Report here',nearClose:'Close results',
// staff panel
opPanel:'operator panel',reports:'Reports',kNew:'New reports',kNewS:'awaiting assignment',kWork:'In progress',kWorkS:'assigned and being fixed',kOver:'Overdue',kOverS:'SLA breached',kOverOk:'all on time',kAvg:'Average time to fix',kAvgS:'resolved: {0}',kReopen:'Reopened',kReopenS:'need a repeat check',byCat:'By category',
allCat:'All categories',search:'Search: no., address, problem',cat:'Category',list:'List',noRows:'No reports match this filter',empty:'No reports yet. Send one from the resident app or load the sample data.',seed:'Load sample data',seeding:'Loading… {0}/{1}',
cNo:'No.',cIssue:'Problem',cPrio:'Priority',cSup:'Support',cSla:'Due',cStatus:'Status',dup:'Duplicate? {0}',
deptL:'Responsible department',byCatRec:'Matches category',prio:'Priority',dueIn:'Time to complete',days:'{0} d',cancel:'Cancel',assign:'Assign',whatDone:'Tell the resident what was done',msgRes:'Message to the resident',resPh:'For example: the pothole was patched',notePh:'For example: the crew will come tomorrow',markRes:'Mark as resolved',sendMsg:'Send',start:'Start work',writeRes:'Message the resident',
addr:'Address',resident:'Resident',hidden:'Name hidden',registered:'Registered resident',hiddenShort:'hidden',due:'Due',dups:'Possible duplicates · {0}',merge:'Merge',activity:'History',openMaps:'Open in maps',
tAssigned:'Assigned, the resident was notified',tStarted:'Status: In progress',tResolved:'Resolved, the resident can rate it',tMsg:'Message sent',tMerged:'Merged',tReopened:'Report reopened',tReopenedNew:'Reopened: {0}',tNew:'New report: {0}',tSaveErr:'Couldn’t save. Try again',tPhotoErr:'Couldn’t read the photo',tOffline:'No internet: the report will be sent when you’re back online',
// staff login
sLoginT:'Staff sign-in',sLoginX:'Enter your work email and password to open the city service panel.',emailL:'Work email',passL:'Password',showPass:'Show password',hidePass:'Hide password',signIn:'Sign in',
staffBad:'Wrong email or password',attLeft:{one:'{0} attempt left',other:'{0} attempts left'},staffLockT:'Sign-in temporarily blocked',staffLockX:'The password was entered wrong 5 times. Sign-in is blocked for 15 minutes.',
demoAcc:'Demo account',demoAccX:'{0} / {1}',staffLogout:'Sign out',roleOp:'Operator',emailBad:'Enter a valid email',
// dates and time
today:'Today',yday:'Yesterday',dShort:'{0} d',hShort:'{0} h',left:'{0} left',late:'{0} overdue',endsToday:'Due today',resolvedOn:'Resolved {0}',
// history log
h_sent:'Resident sent the report',h_sentP:'Resident sent the report · 1 photo',h_assigned:'Assigned to “{0}”. Due: {1}',h_started:'Work started: the crew is on site',h_resolved:'Problem fixed: {0}',h_support:'Another resident added support',h_rated:'Resident rated the result: {0} / 5',h_reopened:'Resident reopened the report: the problem is still there',h_mergedIn:'Merged with report {0}',h_mergedTo:'Merged into report {0}',defRes:'Problem fixed',
// staff extras
before:'Before',after:'After',afterL:'“After” photo (required)',afterAdd:'Add photo',afterReq:'Add a photo that confirms the fix',
tplL:'Quick replies',tpl1:'The crew will be on site tomorrow',tpl2:'Waiting for materials, work starts in 2–3 days',tpl3:'Work is almost done, thank you for your patience',
selected:'{0} selected',bulkAssign:'Assign selected',bulkDone:'{0} reports assigned',selAll:'Select all',deptAuto:'Department matching each report’s category',clearSel:'Clear selection',
st:{received:'Received',assigned:'Assigned',progress:'In progress',resolved:'Resolved',reopened:'Reopened'},pr:{high:'High',mid:'Medium',low:'Low'},
mon:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
cats:{road:['Roads & potholes','Pothole on the road'],light:['Street lighting','Street light is out'],trash:['Garbage','Overflowing bins'],play:['Playgrounds','Broken playground'],green:['Trees & lawns','Damaged tree or lawn'],water:['Water & sewage','Water pipe leak'],snow:['Snow & ice','Ice on the sidewalk'],other:['Other','Other problem']},
depts:{road:'Road service',light:'Street lighting service',clean:'Sanitation service',green:'Parks & greenery dept.',water:'Water utility',akimat:'District akimat'}}};

let lang=LS.get('lang','kk');if(!DICT[lang])lang='kk';
const t=(k,...a)=>{let s=DICT[lang][k];if(s==null)s=DICT.kk[k]??k;return typeof s==='string'?s.replace(/\{(\d)\}/g,(_,i)=>a[i]??''):s};
const setLang=l=>{if(DICT[l]){lang=l;LS.set('lang',l);document.documentElement.lang=l}};
/* Plural-aware translation: the dictionary value is an object {one,few,many,other} (or a plain string) */
const tp=(k,n)=>{const f=t(k);if(typeof f==='string')return f.replace(/\{0\}/g,n);const c=new Intl.PluralRules(lang).select(n);return(f[c]||f.other||f.many||'').replace(/\{0\}/g,n)};

/* ---------- тақырып ---------- */
const isDark=()=>{const a=document.documentElement.getAttribute('data-theme');return a?a==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
function setTheme(v){if(v==='sys'){document.documentElement.removeAttribute('data-theme');LS.set('theme',null)}else{document.documentElement.setAttribute('data-theme',v);LS.set('theme',v)}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=isDark()?'#0D1E31':'#1D4ED8'}

/* ---------- тұрақтылар ---------- */
const CATP={road:'<path d="M3 17l4-10h10l4 10z"/><ellipse cx="12" cy="14" rx="4" ry="1.6"/>',light:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',play:'<path d="M5 21V8l7-5 7 5v13M5 13h14"/>',green:'<path d="M12 22v-6M7 16h10l-5-13z"/>',water:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',snow:'<path d="M12 2v20M4 6l16 12M20 6L4 18"/>',other:'<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>'};
const CATDEPT={road:'road',light:'light',trash:'clean',play:'green',green:'green',water:'water',snow:'road',other:'akimat'};
const DEPTS=['road','light','clean','green','water','akimat'];
const STC={received:'#64748B',assigned:'#2563EB',progress:'#F59E0B',resolved:'#15803D',reopened:'#DC2626'};
const STP={received:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',assigned:'<circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/>',progress:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2 2"/>',resolved:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',reopened:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'};
const ORDER=['received','assigned','progress','resolved'];
/* All statuses incl. the one a resident can trigger after a fix; used by legends, filters and KPIs */
const ORDER_ALL=['received','assigned','progress','resolved','reopened'];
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
const histText=h=>{if(!h.k)return h.text||'';const p=h.p||{};switch(h.k){case 'h_assigned':return t('h_assigned',deptName(p.dept),p.due?sd(p.due):'');case 'h_resolved':return t('h_resolved',p.note||t('defRes'));case 'h_note':return p.text||'';case 'h_rated':return t('h_rated',p.n);case 'h_mergedIn':case 'h_mergedTo':return t(h.k,p.id);case 'h_reopened':return p.reason?t('h_reopenedR',p.reason):t('h_reopened');default:return t(h.k)}};
const legend=()=>`<div class="legend">${ORDER_ALL.map(s=>`<span><i style="background:${STC[s]}"></i>${t('st')[s]}</span>`).join('')}</div>`;

/* ---------- гео ---------- */
const distM=(a,b)=>{const R=6371000,toR=x=>x*Math.PI/180;const dLat=toR(b.lat-a.lat),dLng=toR(b.lng-a.lng);const h=Math.sin(dLat/2)**2+Math.cos(toR(a.lat))*Math.cos(toR(b.lat))*Math.sin(dLng/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const DUP_M=60;
const geoCache={};
/* Nominatim allows 1 request per second: every request (reverse + search) waits for its slot here */
let nomNext=0;
async function nomGate(){const now=Date.now(),at=Math.max(now,nomNext);nomNext=at+1100;if(at>now)await new Promise(r=>setTimeout(r,at-now))}
async function reverseGeocode(lat,lng){const key=lat.toFixed(5)+','+lng.toFixed(5)+','+lang;if(geoCache[key])return geoCache[key];
 await nomGate();
 try{const res=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${lat}&lon=${lng}&accept-language=${lang==='kk'?'kk,ru':lang}`);if(!res.ok)throw 0;const j=await res.json();const a=j.address||{};
  const road=a.road||a.pedestrian||a.footway||a.neighbourhood||a.suburb||'';const s=road?(a.house_number?(lang==='en'?a.house_number+' '+road:road+', '+a.house_number):road):(j.display_name||'').split(',').slice(0,2).join(',');
  return geoCache[key]=s.trim()||null}catch(e){return null}}
function locate(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no('unsupported');navigator.geolocation.getCurrentPosition(p=>ok({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}),e=>no(e&&e.code===1?'denied':'error'),{enableHighAccuracy:true,timeout:12000,maximumAge:30000})})}

/* ---------- карта (Leaflet + OpenStreetMap) ---------- */
const maps={};
function mapAvail(){return typeof window.L!=='undefined'&&window.L.map}
function makeMap(el,opt={}){if(!mapAvail()){el.innerHTML=`<div class="mapfail">${t('mapOff')}</div>`;return null}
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
/* One account per phone number: the number is turned into a short key (not reversible by eye),
   users/{key} keeps the profile and the account id (uid), so any device that confirms the number gets the same account */
const phoneKey=ph=>{const s='cityfix:'+String(ph||'').replace(/\D/g,'');const h=seed=>{let x=seed>>>0;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)>>>0}return x.toString(16).padStart(8,'0')};return 'p'+h(2166136261)+h(3355443211)};
const isFreshReopen=r=>{const h=(r.history||[]).slice(-1)[0];return r.status==='reopened'&&!!h&&h.k==='h_reopened'&&Date.now()-h.t<30000};
const Store={mode:CFG.firebase?'firebase':'local',list:[],loaded:false,online:true,_cb:null,_db:null,_bc:null,
 init(cb){this._cb=cb;
  if(this.mode==='firebase'&&window.firebase){try{if(!firebase.apps.length)firebase.initializeApp(CFG.firebase);this._db=firebase.firestore();try{this._db.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){}
    this._db.collection('reports').onSnapshot(s=>{const added=[],reopened=[];s.docChanges().forEach(ch=>{if(ch.type==='added')added.push(ch.doc.data());else if(ch.type==='modified'&&isFreshReopen(ch.doc.data()))reopened.push(ch.doc.data())});this.list=s.docs.map(d=>d.data());const first=!this.loaded;this.loaded=true;this.online=true;cb({first,added,reopened})},()=>{this.online=false;cb({first:false,added:[]})});return}catch(e){console.warn('Firebase init failed, falling back to local',e);this.mode='local'}}
  this.mode='local';this.list=LS.get('local',[]);this.loaded=true;
  try{this._bc=new BroadcastChannel('cityfix');this._bc.onmessage=()=>cb(this._syncLocal())}catch(e){}
  window.addEventListener('storage',e=>{if(e.key==='cf_local')cb(this._syncLocal())});
  setTimeout(()=>cb({first:true,added:[]}),0)},
 /* Reload the local list after another tab changed it; report new and freshly reopened reports */
 _syncLocal(){const before=new Map(this.list.map(r=>[r.id,r.status]));this.list=LS.get('local',[]);return{first:false,added:this.list.filter(r=>!before.has(r.id)),reopened:this.list.filter(r=>before.has(r.id)&&before.get(r.id)!=='reopened'&&r.status==='reopened')}},
 async put(r){r.updatedAt=Date.now();if(this.mode==='firebase'){try{if(!navigator.onLine)toast(t('tOffline'));await this._db.collection('reports').doc(r.id).set(r)}catch(e){console.error(e);toast(t('tSaveErr'))}}
  else{const i=this.list.findIndex(x=>x.id===r.id);if(i<0)this.list.push(r);else this.list[i]=r;try{localStorage.setItem('cf_local',JSON.stringify(this.list))}catch(e){toast(t('tSaveErr'))}if(this._bc)this._bc.postMessage('changed');this._cb&&this._cb({first:false,added:[]})}},
 async change(id,fn){const r=this.byId(id);if(!r)return;const c=JSON.parse(JSON.stringify(r));fn(c);await this.put(c)},
 /* Accounts: Firestore collection "users" when Firebase is on, otherwise this browser only */
 async getUser(key){if(this.mode==='firebase'&&this._db){try{const d=await Promise.race([this._db.collection('users').doc(key).get(),new Promise((_,no)=>setTimeout(()=>no('timeout'),6000))]);return d.exists?d.data():null}catch(e){console.warn('user read failed',e);return null}}
  return (LS.get('users',{})||{})[key]||null},
 async putUser(key,u){u={...u,updatedAt:Date.now()};if(this.mode==='firebase'&&this._db){try{await this._db.collection('users').doc(key).set(u)}catch(e){console.error(e)}return}
  const all=LS.get('users',{})||{};all[key]=u;LS.set('users',all)},
 async delUser(key){if(this.mode==='firebase'&&this._db){try{await this._db.collection('users').doc(key).delete()}catch(e){}return}
  const all=LS.get('users',{})||{};delete all[key];LS.set('users',all)},
 byId(id){return this.list.find(r=>r.id===id)},
 active(){return this.list.filter(r=>!r.mergedInto)}};
const hist=(r,s,k,p,by)=>{r.history=(r.history||[]).concat([{t:Date.now(),s,k,p:p||{},by}])};
const dupsOf=p=>Store.active().filter(r=>r.status!=='resolved'&&r.id!==p.id&&p.lat!=null).map(r=>({r,dd:distM(r,p)})).filter(o=>o.dd<DUP_M).sort((a,b)=>a.dd-b.dd).slice(0,2);
const newId=()=>'CF-26-'+String(Date.now()).slice(-5)+Math.floor(Math.random()*10);

/* ---------- жалпы басқару элементтері ---------- */
function langSeg(){return ['kk','ru','en'].map(l=>`<button data-a="lang" data-l="${l}" aria-pressed="${lang===l}" aria-label="${{kk:'Қазақша',ru:'Русский',en:'English'}[l]}">${{kk:'ҚАЗ',ru:'РУС',en:'ENG'}[l]}</button>`).join('')}
function themeBtn(){const d=isDark();return `<button class="tbtn" data-a="theme" aria-label="${d?esc(t('thLight')):esc(t('thDark'))}" title="${d?esc(t('thLight')):esc(t('thDark'))}">${ic(d?I.sun:I.moon,20,'#fff')}</button>`}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{setTheme(LS.get('theme',null)||'sys');window.dispatchEvent(new Event('cf-theme'))});

/* ---------- attempt limiter (SMS code, staff sign-in) ----------
   Per key we keep {n: failed attempts, until: unlock timestamp} in localStorage,
   so a lock survives reloads and going back to the phone screen. */
const Attempts={
 _all(){return LS.get('locks',{})||{}},
 status(key,max){
  const o=this._all()[key];
  if(!o)return{locked:false,left:max,until:0};
  if(o.until&&o.until>Date.now())return{locked:true,left:0,until:o.until};
  if(o.until){this.reset(key);return{locked:false,left:max,until:0}} // lock expired
  return{locked:false,left:Math.max(0,max-(o.n||0)),until:0}},
 fail(key,max,ms){
  if(this.status(key,max).locked)return this.status(key,max);
  const all=this._all(),o=all[key]||{n:0};
  o.n=(o.n||0)+1;
  if(o.n>=max)o.until=Date.now()+ms;
  all[key]=o;LS.set('locks',all);
  return this.status(key,max)},
 reset(key){const all=this._all();delete all[key];LS.set('locks',all)}};
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return p2(Math.floor(s/60))+':'+p2(s%60)};

/* ---------- names ---------- */
// Letters of Cyrillic or Latin, single hyphens between parts (Анна-Мария)
const NAME_RE=/^[\p{Script=Latin}\p{Script=Cyrillic}]+(?:-[\p{Script=Latin}\p{Script=Cyrillic}]+)*$/u;
const nameOk=(s,min)=>{s=String(s||'').trim();return s.length>=min&&s.length<=30&&NAME_RE.test(s)};
const capName=s=>String(s||'').trim().split('-').map(p=>p.charAt(0).toLocaleUpperCase()+p.slice(1)).join('-');
// Public display name: first name + initial of the last name, e.g. "Аружан С."
const pubName=p=>{if(!p||!p.firstName)return'';const l=String(p.lastName||'').trim();return p.firstName+(l?' '+l.charAt(0).toLocaleUpperCase()+'.':'')};

/* ---------- confirm modal (focus trap, Esc closes, aria-modal) ---------- */
let modalClose=null;
function modal({title,text,okLabel,cancelLabel,onOk,onCancel,field}){
 if(modalClose)modalClose(false);
 const prev=document.activeElement,id='md'+Date.now();
 const host=document.createElement('div');host.className='modalwrap';
 host.innerHTML=`<div class="scrim2" data-m="no"></div><div class="modal" role="dialog" aria-modal="true" aria-labelledby="${id}t" aria-describedby="${id}x">
  <h2 class="h2" id="${id}t">${esc(title)}</h2><p class="muted" id="${id}x" style="margin:0">${esc(text)}</p>
  ${field?`<div class="col" style="gap:6px"><label for="${id}f" style="font-weight:600">${esc(field.label)}</label><textarea id="${id}f" class="fld" rows="3" maxlength="${field.max}" placeholder="${esc(field.placeholder||'')}" aria-describedby="${id}h" style="min-height:84px;resize:vertical"></textarea><span class="muted xs" id="${id}h">${esc(field.hint||'')}</span></div>`:''}
  <div class="row mbtns"><button class="btn" data-m="no">${esc(cancelLabel||t('cancel'))}</button><button class="btn pri" data-m="ok">${esc(okLabel)}</button></div></div>`;
 document.body.appendChild(host);
 const btns=[...host.querySelectorAll('textarea,button')],ta=host.querySelector('textarea'),okBtn=host.querySelector('[data-m=ok]');
 if(ta){okBtn.disabled=true;ta.addEventListener('input',()=>{okBtn.disabled=ta.value.trim().length<field.min})}
 const done=ok=>{document.removeEventListener('keydown',onKey,true);host.remove();modalClose=null;if(prev&&prev.focus&&document.contains(prev))prev.focus();if(ok){onOk&&onOk(ta?ta.value.trim():undefined)}else{onCancel&&onCancel()}};
 function onKey(e){
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done(false)}
  else if(e.key==='Tab'){ // keep focus inside the dialog
   const i=btns.indexOf(document.activeElement);e.preventDefault();
   btns[(i+(e.shiftKey?-1:1)+btns.length)%btns.length].focus()}}
 host.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b&&!b.disabled)done(b.dataset.m==='ok')});
 document.addEventListener('keydown',onKey,true);
 modalClose=done;btns[0].focus();
 if(ta)ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!okBtn.disabled){e.preventDefault();done(true)}});
 return done}

/* ---------- address search (2GIS optional, Photon, Nominatim fallback) ---------- */
const NOM_SEARCH='https://nominatim.openstreetmap.org/search';
const NOM_BOX='76.75,43.40,77.15,43.15'; // Almaty: left,top,right,bottom
const ALM={w:76.75,s:43.15,e:77.15,n:43.40};
const inAlmaty=p=>p.lat>=ALM.s&&p.lat<=ALM.n&&p.lng>=ALM.w&&p.lng<=ALM.e;
const fmtAddr=(road,hn)=>road?(hn?(lang==='en'?hn+' '+road:road+', '+hn):road):'';
const searchCache=new Map();
let searchCtl=null;
const metersOf=bb=>{const [s,n,w,e]=bb.map(Number);return{h:distM({lat:s,lng:w},{lat:n,lng:w}),w:distM({lat:s,lng:w},{lat:s,lng:e})}};
const abortErr=()=>new DOMException('aborted','AbortError');
const isAbort=e=>e&&e.name==='AbortError';

/* --- text helpers: transliteration, edit distance, query parsing --- */
// Cyrillic (ru + kk letters) -> rough latin sounds, so "жандосова" and "zhandosova" meet in one key
const CYR_FROM='абвгдежзийклмнопрстуфхцчшщъыьэюяәғқңөұүһі';
const CYR_TO=['a','b','v','g','d','e','j','z','i','i','k','l','m','n','o','p','r','s','t','u','f','h','c','c','s','s','','i','','e','u','a','a','g','k','n','o','u','u','h','i'];
function canon(s){
 s=String(s||'').toLowerCase().replace(/ё/g,'е');
 let o='';for(const ch of s){const i=CYR_FROM.indexOf(ch);o+=i>=0?CYR_TO[i]:ch}
 o=o.replace(/zh/g,'j').replace(/kh/g,'h').replace(/sh/g,'s').replace(/ch|ts/g,'c').replace(/y[ua]/g,m=>m==='yu'?'u':'a').replace(/y[eo]/g,'e')
  .replace(/y/g,'i').replace(/w/g,'v').replace(/q/g,'k').replace(/x/g,'ks')
  .replace(/[^a-z0-9 ]/g,' ').replace(/(.)\1+/g,'$1').replace(/\s+/g,' ').trim();
 return o}
// Damerau-Levenshtein (optimal string alignment): counts a swap of two letters as one edit
function editDist(a,b){
 const n=a.length,m=b.length;if(!n)return m;if(!m)return n;
 const d=[];for(let i=0;i<=n;i++){d.push([i]);}for(let j=1;j<=m;j++)d[0][j]=j;
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){
  const c=a[i-1]===b[j-1]?0:1;
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);
  if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}
 return d[n][m]}
const strSim=(a,b)=>{const m=Math.max(a.length,b.length);return m?1-editDist(a,b)/m:0};
// Similarity of one typed word to one candidate word; a typed prefix counts as a match
function tokSim(q,c){
 if(!q||!c)return 0;
 if(c.startsWith(q))return q.length>=3?1:.8;
 return Math.max(strSim(q,c),.95*strSim(q,c.slice(0,q.length)))}
// Words that only say "street / avenue / microdistrict / house" and carry no name
const PREFIX_RE=/^(ул|улица|көше|көшесі|кошесі|пр|пр-т|пркт|проспект|даңғыл|даңғылы|дангылы|мкр|мкр-н|микрорайон|мөлтекаудан|шағынаудан|бульвар|бул|д|дом|үй|st|street|ave|avenue|str)$/;
const HOUSE_RE=/^\d+[a-zа-я]?(\/\d+)?$/;
// "Ул. Жандосва 55" -> {street:'жандосва', house:'55', toks:['жандосва'], full:'жандосва 55'}
function parseQuery(q){
 const all=String(q||'').toLowerCase().replace(/[.,;]/g,' ').replace(/\s+/g,' ').trim().split(' ').filter(Boolean);
 let house='';
 for(let i=all.length-1;i>=0;i--)if(HOUSE_RE.test(all[i])){house=all[i];all.splice(i,1);break}
 const toks=all.filter(w=>!PREFIX_RE.test(w));
 const street=toks.join(' ');
 return{street,house,toks,full:(street+(house?' '+house:'')).trim()}}
// Score a candidate against the parsed query: street-name similarity plus a house-number bonus
function scorePlace(p,qp){
 const own=parseQuery(p.label);
 const words=new Set(canon(p.street||'').split(' ').concat(canon(own.street).split(' ')).filter(Boolean));
 const qt=canon(qp.street).split(' ').filter(Boolean);
 let s=.5;
 if(qt.length){
  let tot=0;qt.forEach(q=>{let b=0;words.forEach(c=>{b=Math.max(b,tokSim(q,c))});tot+=b});
  s=tot/qt.length;
  if(s<.55)return 0}
 const ch=String(p.house||own.house||'').toLowerCase();
 if(qp.house){if(ch===qp.house)s+=.5;else if(ch&&ch.startsWith(qp.house))s+=.15;else if(ch)s-=.25}
 else if(!ch)s+=.1; // plain street first when no number was typed
 return s}
function rankPlaces(list,qp){
 const seen=new Set(),out=[];
 list.filter(inAlmaty).map((p,i)=>({p,i,s:scorePlace(p,qp)})).filter(o=>o.s>0).sort((a,b)=>b.s-a.s||a.i-b.i).forEach(o=>{
  const k=canon(o.p.label);if(seen.has(k))return;seen.add(k);out.push(o.p)});
 return out.slice(0,5)}
// Wrap the words that match what the user typed in <mark>; returns safe HTML
function hlText(label,q){
 const qp=parseQuery(q),qt=canon(qp.street).split(' ').filter(Boolean);
 return String(label).split(/([\s,]+)/).map(w=>{
  if(!w||/^[\s,]+$/.test(w))return esc(w);
  const hit=(qp.house&&w.toLowerCase()===qp.house)||(!/^\d/.test(w)&&qt.some(x=>tokSim(x,canon(w))>=.75));
  return hit?'<mark>'+esc(w)+'</mark>':esc(w)}).join('')}

/* --- providers --- */
const gateAt={};
// Per-provider rate limit: one request per `gap` ms; a slot is awaited unless the search was aborted
async function gate(name,gap,sig){
 const now=Date.now(),at=Math.max(now,gateAt[name]||0);gateAt[name]=at+gap;
 if(at>now)await new Promise(r=>setTimeout(r,at-now));
 if(sig&&sig.aborted)throw abortErr()}
const uniq=a=>a.filter((x,i)=>x&&a.indexOf(x)===i);
// Turn a raw Nominatim item into what the UI needs
function normPlace(it){
 const a=it.address||{},road=a.road||a.pedestrian||a.footway||'';
 const street=fmtAddr(road,a.house_number);
 const area=a.suburb||a.city_district||a.neighbourhood||a.quarter||'';
 const named=it.name&&it.name!==road?it.name:'';
 const main=named||street||String(it.display_name||'').split(',')[0];
 const sub=[named?street:'',area,a.city||a.town||''].filter((x,i,arr)=>x&&x!==main&&arr.indexOf(x)===i).join(', ');
 const bb=(it.boundingbox||[]).map(Number);
 const m=bb.length===4&&bb.every(isFinite)?metersOf(bb):null;
 // Buildings and small objects: zoom in; streets and districts: fit the bounding box
 const point=!!a.house_number||it.category==='building'||['house','building'].includes(it.addresstype)||!m||(m.h<250&&m.w<250);
 return{lat:+it.lat,lng:+it.lon,label:main,sub,addr:street||main,street:road,house:a.house_number||'',kind:point?'point':'area',bounds:point||!m?null:[[bb[0],bb[2]],[bb[1],bb[3]]]}}
async function nominatimSearch(q,sig){
 await nomGate();if(sig.aborted)throw abortErr();
 const res=await fetch(NOM_SEARCH+'?format=jsonv2&q='+encodeURIComponent(q)+'&viewbox='+NOM_BOX+'&bounded=1&addressdetails=1&limit=8&accept-language='+(lang==='kk'?'kk,ru':lang),{signal:sig});
 if(!res.ok)throw new Error('nominatim '+res.status);
 return(await res.json()).map(normPlace)}
let photonLang=true; // Photon supports only default/en/de/fr: send lang only for English
async function photonSearch(q,sig){
 const url=()=>'https://photon.komoot.io/api/?q='+encodeURIComponent(q)+'&limit=8'+(photonLang&&lang==='en'?'&lang=en':'')+'&bbox=76.75,43.15,77.15,43.40';
 await gate('photon',1000,sig);
 let res=await fetch(url(),{signal:sig});
 if(res.status===400&&photonLang){photonLang=false;await gate('photon',1000,sig);res=await fetch(url(),{signal:sig})}
 if(!res.ok)throw new Error('photon '+res.status);
 return((await res.json()).features||[]).map(f=>{
  const p=f.properties||{},c=(f.geometry||{}).coordinates||[];
  const road=p.street||(p.osm_key==='highway'?p.name:'');
  const named=p.name&&p.name!==road?p.name:'';
  const street=fmtAddr(road,p.housenumber);
  const label=named||street||p.name||'';
  const ex=Array.isArray(p.extent)&&p.extent.length===4?p.extent:null; // [minLon,maxLat,maxLon,minLat]
  const area=!p.housenumber&&!named&&ex;
  return{lat:c[1],lng:c[0],label,sub:uniq([named?street:'',p.district||p.suburb||p.locality||p.city||'']).filter(x=>x!==label).join(', '),addr:street||label,street:road,house:p.housenumber||'',kind:area?'area':'point',bounds:area?[[ex[3],ex[0]],[ex[1],ex[2]]]:null}
 }).filter(p=>p.label&&isFinite(p.lat)&&isFinite(p.lng))}
let dgisOff=0; // after an error or quota hit, skip 2GIS for a while
async function dgisSearch(q,key,sig){
 await gate('dgis',1000,sig);
 const url='https://catalog.api.2gis.com/3.0/suggests?q='+encodeURIComponent(q)+'&key='+encodeURIComponent(key)+'&location=76.9286,43.2567&locale=ru_KZ&fields=items.point&type=building,street,adm_div.district,adm_div.living_area&page_size=8';
 const res=await fetch(url,{signal:sig});
 if(!res.ok)throw new Error('2gis '+res.status);
 const j=await res.json();
 if(j.meta&&j.meta.code&&j.meta.code>=400)throw new Error('2gis '+j.meta.code);
 return(((j.result||{}).items)||[]).filter(it=>it.point).map(it=>{
  const label=it.type==='building'&&it.address_name?it.address_name:(it.name||it.address_name||'');
  const parts=label.split(',').map(x=>x.trim());
  const sub=uniq(String(it.full_name||'').split(',').map(x=>x.trim())).filter(x=>x&&!parts.includes(x)&&!/^(алматы|almaty)$/i.test(x)).join(', ');
  const own=parseQuery(label);
  return{lat:it.point.lat,lng:it.point.lon,label,sub,addr:label,street:own.street,house:own.house,kind:'point',bounds:null}
 }).filter(p=>p.label)}
const cachedPlaces=q=>searchCache.get(lang+'|'+parseQuery(q).full);
async function searchPlaces(q){
 const qp=parseQuery(q);
 if(!qp.full)return[];
 const key=lang+'|'+qp.full;
 if(searchCache.has(key))return searchCache.get(key);
 if(searchCtl)searchCtl.abort(); // a newer query makes the older one stale
 const ctl=searchCtl=new AbortController(),sig=ctl.signal;
 let ok=false,items=[];
 // Try one provider; real network errors are swallowed so the next provider can answer, aborts are not
 const tryRun=async fn=>{try{const raw=await fn();ok=true;items=rankPlaces(raw,qp)}catch(e){if(isAbort(e))throw e}};
 const dkey=(window.CITYFIX_CONFIG||{}).dgisKey;
 if(dkey&&Date.now()>dgisOff){
  try{const raw=await dgisSearch(qp.full,dkey,sig);ok=true;items=rankPlaces(raw,qp)}
  catch(e){if(isAbort(e))throw e;dgisOff=Date.now()+10*60*1000}} // silent fallback to Photon
 if(!items.length)await tryRun(()=>photonSearch(qp.full,sig));
 if(!items.length&&qp.house)await tryRun(()=>photonSearch(qp.street,sig)); // number may be missing in OSM: keep the street
 if(!items.length)await tryRun(()=>nominatimSearch(qp.full,sig));
 if(!ok)throw new Error('search failed');
 searchCache.set(key,items);
 return items}
/* One reusable combobox. `opts.state` ({q,items,status,active}) lives in the caller so the
   field survives re-renders. opts: id, state, onSelect(place), onClear(),
   optional: placeholder, noAriaLabel (caller renders a visible <label for=id>),
   fillText(place) -> text put in the field after a pick, onText(text) -> called while typing
   (free text is kept by the caller). Returns {input, setValue(text,placeholder), destroy()}. */
function addrSearch(host,opts){
 const st=opts.state,id=opts.id;
 Object.assign(st,{q:st.q||'',items:st.items||[],status:st.status||'idle',active:-1},{});
 const aria=opts.noAriaLabel?'':`aria-label="${esc(t('searchLabel'))}"`;
 host.innerHTML=`<div class="sbox"><div class="sfield">${ic('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',20,'currentColor',2)}
  <input id="${id}" type="text" role="combobox" aria-autocomplete="list" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-list" ${aria} placeholder="${esc(opts.placeholder||t('searchPh'))}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" value="${esc(st.q)}">
  <button type="button" class="sclear" aria-label="${esc(t('searchClear'))}" hidden>${ic(I.close,18)}</button></div>
  <div class="spop" hidden><ul id="${id}-list" role="listbox" aria-label="${esc(t('searchLabel'))}"></ul><div class="smsg"></div></div>
  <div class="vh" role="status" aria-live="polite"></div></div>`;
 const inp=host.querySelector('input'),clr=host.querySelector('.sclear'),pop=host.querySelector('.spop'),ul=host.querySelector('ul'),msg=host.querySelector('.smsg'),live=host.querySelector('[role=status]');
 let timer=null,showPop=false,dead=false;
 const optId=i=>id+'-o'+i;
 function paint(){
  if(dead)return;
  clr.hidden=!st.q;
  const hasItems=st.status==='ok'&&st.items.length>0;
  ul.innerHTML=hasItems?st.items.map((p,i)=>`<li role="option" id="${optId(i)}" data-i="${i}" class="sopt" aria-selected="${i===st.active}">${ic(I.pin,18,'var(--accent)')}<span class="grow"><b>${hlText(p.label,st.q)}</b>${p.sub?`<br><span class="muted xs">${esc(p.sub)}</span>`:''}</span></li>`).join(''):'';
  ul.hidden=!hasItems;
  // status line under/instead of the list
  let m='',retry=false;
  if(st.status==='loading')m=t('searching');
  else if(st.status==='none')m=t('searchNone');
  else if(st.status==='error'){m=t('searchErr');retry=true}
  else if(st.status==='min'&&st.q.trim())m=t('searchMin');
  msg.innerHTML=m?`<span>${esc(m)}</span>${retry?`<button type="button" class="link" data-retry>${esc(t('searchRetry'))}</button>`:''}`:'';
  msg.hidden=!m;
  const open=showPop&&(hasItems||!!m);
  pop.hidden=!open;
  inp.setAttribute('aria-expanded',String(open&&hasItems));
  if(open&&hasItems&&st.active>=0)inp.setAttribute('aria-activedescendant',optId(st.active));else inp.removeAttribute('aria-activedescendant');
  if(st.status==='ok')live.textContent=tp('searchFound',st.items.length);
  else if(st.status==='none'||st.status==='error')live.textContent=m;
  const act=ul.querySelector('[aria-selected=true]');if(act&&act.scrollIntoView)act.scrollIntoView({block:'nearest'})}
 st.paint=paint;
 async function run(){
  const q=st.q.trim();
  if(q.length<3)return;
  st.status='loading';paint();
  try{
   const items=await searchPlaces(q);
   if(st.q.trim()!==q)return; // the user typed on
   st.items=items;st.status=items.length?'ok':'none';st.active=-1;
  }catch(e){
   if(e&&e.name==='AbortError')return;
   if(st.q.trim()!==q)return;
   st.items=[];st.status='error'}
  st.paint&&st.paint()}
 function schedule(){
  clearTimeout(timer);
  const q=st.q.trim();
  if(q.length<3){if(searchCtl)searchCtl.abort();st.items=[];st.status=q?'min':'idle';st.active=-1;paint();return}
  const cached=cachedPlaces(q);
  if(cached){st.items=cached;st.status=cached.length?'ok':'none';st.active=-1;paint();return}
  st.status='loading';paint();
  timer=setTimeout(run,400)} // debounce
 function choose(i){
  const p=st.items[i];if(!p)return;
  const text=opts.fillText?opts.fillText(p):p.label;
  clearTimeout(timer);st.q=text;st.items=[];st.status='idle';st.active=-1;showPop=false;
  inp.value=text;paint();opts.onSelect&&opts.onSelect(p)}
 function clear(){
  clearTimeout(timer);if(searchCtl)searchCtl.abort();
  st.q='';st.items=[];st.status='idle';st.active=-1;inp.value='';showPop=false;paint();
  opts.onClear&&opts.onClear();inp.focus()}
 inp.addEventListener('input',()=>{st.q=inp.value;showPop=true;opts.onText&&opts.onText(st.q);schedule()});
 inp.addEventListener('focus',()=>{if(st.items.length||st.status==='min'){showPop=true;paint()}});
 inp.addEventListener('keydown',e=>{
  const n=st.items.length;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   if(!n)return;e.preventDefault();showPop=true;
   st.active=e.key==='ArrowDown'?(st.active+1)%n:(st.active-1+n)%n;paint()}
  else if(e.key==='Enter'){
   e.preventDefault();
   if(st.active>=0)choose(st.active);
   else if(opts.onText){showPop=false;paint()} // free-text field: keep what was typed
   else if(st.status==='ok'&&n)choose(0);
   else if(st.q.trim().length>=3){clearTimeout(timer);showPop=true;run()}} // search now, skip the debounce
  else if(e.key==='Escape'){
   if(pop.hidden){if(st.q){e.preventDefault();clear()}}
   else{e.preventDefault();showPop=false;st.active=-1;paint()}}});
 // mousedown (not click) so the input keeps focus and the blur handler does not close the list first
 pop.addEventListener('mousedown',e=>{
  const li=e.target.closest('[data-i]');
  if(li){e.preventDefault();choose(+li.dataset.i)}
  else if(e.target.closest('[data-retry]')){e.preventDefault();run()}});
 clr.addEventListener('click',clear);
 host.addEventListener('focusout',e=>{if(!host.contains(e.relatedTarget)){showPop=false;paint()}});
 paint();
 return{input:inp,
  // Set the text from outside (pin moved, GPS): no search, list closed
  setValue(text,placeholder){clearTimeout(timer);if(searchCtl)searchCtl.abort();st.q=text||'';st.items=[];st.status='idle';st.active=-1;showPop=false;inp.value=st.q;if(placeholder)inp.placeholder=placeholder;paint()},
  destroy(){dead=true;clearTimeout(timer);if(st.paint===paint)st.paint=null}}}

/* ---------- photo lightbox: any <button data-zoom><img></button> opens its image full size ---------- */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-zoom]');if(!b)return;
 const img=b.querySelector('img');if(!img)return;
 const prev=document.activeElement,host=document.createElement('div');host.className='modalwrap lightbox';
 host.innerHTML=`<div class="scrim2" data-x></div><div role="dialog" aria-modal="true" aria-label="${esc(img.alt)}" class="lbox"><img src="${img.src}" alt="${esc(img.alt)}"><button class="btn lbclose" data-x aria-label="${esc(t('close'))}">${ic(I.close,20)}</button></div>`;
 document.body.appendChild(host);
 const shut=()=>{document.removeEventListener('keydown',onKey,true);host.remove();if(prev&&prev.focus&&document.contains(prev))prev.focus()};
 const onKey=ev=>{if(ev.key==='Escape'||ev.key==='Tab'){ev.preventDefault();ev.stopPropagation();if(ev.key==='Escape')shut()}};
 document.addEventListener('keydown',onKey,true);
 host.addEventListener('click',()=>shut());
 host.querySelector('.lbclose').focus()});

/* ---------- PWA ---------- */
let installEvt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;window.dispatchEvent(new Event('cf-install'))});
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
async function promptInstall(){if(!installEvt)return false;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;return true}
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register((window.CF_BASE||'')+'sw.js').catch(()=>{}));

window.CF={CFG,LS,DICT,t,tp,get lang(){return lang},setLang,Attempts,mmss,nameOk,capName,pubName,modal,addrSearch,nomGate,ORDER_ALL,isDark,setTheme,CATP,CATDEPT,DEPTS,STC,STP,ORDER,I,esc,ic,sd,fmt,sla,catName,title,deptName,addr,chip,histText,legend,distM,DUP_M,reverseGeocode,locate,maps,makeMap,markers,mountMap,unmountAll,mapAvail,shrink,toast,Store,hist,dupsOf,newId,me,phoneKey,langSeg,themeBtn,get installEvt(){return installEvt},isStandalone,promptInstall};
})();
