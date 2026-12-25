/* Дополнения к урокам 31–50, устройство то же, что в th3.js. Порядок записей и групп не менять */
TH1.push(
{g:[15,18,11],add:`
## Один факт — пять способов сообщить
Возьмём событие: пожарные спасли троих детей.
| Способ | Фраза | Что на первом месте |
| активный залог | {Strażacy uratowali troje dzieci.} | кто сделал |
| страдательный | {Troje dzieci zostało uratowanych przez strażaków.} | о ком новость |
| -no, -to | {Uratowano troje dzieci.} | сам факт |
| существительное | {Akcja ratunkowa trwała godzinę.} | событие как явление |
| безличное с się | {W takich sytuacjach wzywa się straż.} | общее правило |
Журналист выбирает не случайно: в заголовке чаще -no, -to, в первом абзаце — {zostać}, дальше — активный залог.
## Zostać: формы, в которых ошибаются
| Кто | Прошедшее | Будущее |
| он | {został wybrany} | {zostanie wybrany} |
| она | {została wybrana} | {zostanie wybrana} |
| оно | {zostało wybrane} | {zostanie wybrane} |
| они с мужчиной | {zostali wybrani} | {zostaną wybrani} |
| они без мужчин | {zostały wybrane} | {zostaną wybrane} |
При количестве от пяти глагол в среднем роде, а причастие — в родительном: {Pięć osób zostało rannych.} — Ранены пять человек.
## Образование -no, -to: трудные глаголы
| Инфинитив | Форма | Перевод |
| {podjąć} | {podjęto} | приняли (решение) |
| {rozpocząć} | {rozpoczęto} | начали |
| {wykryć} | {wykryto} | обнаружили |
| {odkryć} | {odkryto} | открыли, раскрыли |
| {przeprowadzić} | {przeprowadzono} | провели |
| {zgłosić} | {zgłoszono} | сообщили, заявили |
| {odnaleźć} | {odnaleziono} | нашли |
| {przewieźć} | {przewieziono} | перевезли |
| {aresztować} | {aresztowano} | арестовали |
| {wprowadzić} | {wprowadzono} | ввели |
Чередования те же, что в страдательных причастиях: {zgłoszony} — {zgłoszono}.
= Форма на -no, -to возможна и от глаголов без дополнения: {Tańczono do rana.} — Танцевали до утра. Страдательного залога от них нет.
## Исключения: где пассив невозможен
Глаголы, требующие не винительного, пассива с {zostać} не образуют: {pomagać komu}, {szukać czego}, {używać czego} — исключение, ведь говорят {używany}. Решение — форма на -no или активная фраза: {Szukano zaginionego.} — Искали пропавшего. {Udzielono mu pomocy.} — Ему оказали помощь.
## Глаголы и формулы новостей
| Фраза | Управление | Перевод |
| {doszło do} | родительный | произошло: {Doszło do pożaru.} |
| {ucierpieć w} | предложный | пострадать: {W wypadku ucierpiały dwie osoby.} |
| {ponieść śmierć} | — | погибнуть |
| {trafić do szpitala} | {do} + родительный | попасть в больницу |
| {zapaść} | — | {Zapadła decyzja.} — Решение принято. |
| {wejść w życie} | — | {Ustawa wchodzi w życie w maju.} — Закон вступает в силу. |
| {podać do wiadomości} | — | довести до сведения |
| {wszcząć śledztwo} | винительный | начать расследование: {wszczęto śledztwo} |
{Poinformować} — кого о чём: {poinformować mieszkańców o zmianach}. {Oświadczyć} — заявить кому: {Minister oświadczył dziennikarzom, że…}
## Осторожность: как не утверждать лишнего
{podobno} — говорят; {rzekomo} — якобы; {domniemany sprawca} — предполагаемый виновник; {prawdopodobnie} — вероятно; {jak dotąd nie potwierdzono} — пока не подтверждено; {według świadków} — по словам свидетелей. {Mieć} и инфинитив передаёт чужие слова: {Sprawca miał uciec samochodem.} — Виновник, по сообщениям, скрылся на машине.
## Читаем заголовки
Заголовок часто опускает {został} и {jest}: {Zatrzymany podejrzany o kradzież} — Задержан подозреваемый в краже. Настоящее время говорит о прошедшем: {Sejm przyjmuje ustawę.} Полная фраза: {Podejrzany został zatrzymany.}
`,ex:[
["Трудные формы -no, -to","Впишите форму.",[
XA("___ śledztwo w sprawie pożaru. (rozpocząć)","-ęty → -ęto.","Rozpoczęto"),
XA("___ badania wśród studentów. (przeprowadzić)","dzi → dz.","Przeprowadzono"),
XA("Rannych ___ do szpitala. (przewieźć)","źć → zi.","przewieziono"),
XA("Kradzież ___ policji. (zgłosić)","si → sz.","zgłoszono"),
XA("Od stycznia ___ nowe opłaty. (wprowadzić)","dzi → dz.","wprowadzono")]],
["Формулы новостей","Выберите правильный вариант.",[
XO("Na autostradzie doszło ___.","dojść do + родительный.","do wypadku","wypadek","w wypadku"),
XO("Ustawa wchodzi ___ w maju.","Вступить в силу: w życie.","w życie","w życiu","do życia"),
XO("Pięć osób ___ rannych.","При пяти — средний род.","zostało","zostały","zostali"),
XO("Sprawca ___ uciec samochodem. (по сообщениям)","mieć + инфинитив: чужие слова.","miał","musiał się","powinien był się"),
XO("Искали пропавшего туриста.","szukać управляет родительным, пассива нет.","Szukano zaginionego turysty.","Zaginiony turysta został szukany.","Szukano zaginiony turysta."),
XO("Policja poinformowała mieszkańców ___.","informować o + предложный.","o zmianach","o zmiany","zmiany")]]]},
{g:[16,25,23],add:`
## Вид в просьбе: четыре интонации
| Фраза | Вид | Что слышит собеседник |
| {Proszę usiąść.} | сов. | сядьте: разовая просьба |
| {Proszę siadać.} | несов. | садитесь, не стесняйтесь: приглашение |
| {Proszę siedzieć.} | несов. | сидите, не вставайте |
| {Proszę nie siadać.} | несов. | не садитесь: запрет |
Радушное приглашение гостю — часто несовершенный вид: {Proszę wchodzić!}, {Proszę się częstować!} — Угощайтесь! Начальник, который торопит, тоже скажет {No, pisz!}
## Отрицание и инфинитив
= «Не надо делать» — несовершенный, «не могу, не удалось сделать» — совершенный.
| Несовершенный | Совершенный |
| {Nie trzeba dzwonić.} — Не надо звонить. | {Nie mogę zadzwonić.} — Не могу позвонить. |
| {Nie warto kupować.} — Не стоит покупать. | {Nie udało się kupić.} — Не удалось купить. |
| {Postanowiłem nie wracać.} — Решил не возвращаться. | {Obiecałam wrócić.} — Обещала вернуться. |
| {Tu nie wolno wchodzić.} — Сюда нельзя входить. | {Tu nie da się wejść.} — Сюда не войти. |
## Приставки: одна основа, много смыслов
Возьмём {pisać} — писать.
| Глагол | Значение | Пример |
| {napisać} | написать | {napisać list} |
| {zapisać} | записать | {zapisać numer} |
| {przepisać} | переписать; выписать лекарство | {Lekarz przepisał antybiotyk.} |
| {podpisać} | подписать | {podpisać zgodę} |
| {wypisać} | выписать | {wypisać receptę} |
| {opisać} | описать | {opisać objawy} — описать симптомы |
| {dopisać} | дописать; удаться | {Pogoda dopisała.} — Погода не подвела. |
| {odpisać} | ответить; списать | {odpisać na list} |
У каждого есть своя несовершенная пара на -ywać: {zapisywać}, {podpisywać}, {opisywać}. Она спрягается по типу -uję: {podpisuję}, {opisujesz}.
Так же раскладывается {brać}: {zabrać} — забрать, {wybrać} — выбрать, {odebrać} — получить, ответить на звонок, {przebrać się} — переодеться, {ubrać się} — одеться, {rozebrać się} — раздеться.
## Оттенки действия
| Оттенок | Приставка | Примеры |
| начать | {za-}, {roz-} | {zachorować}, {zapłakać}, {rozpłakać się} — расплакаться |
| немного, какое-то время | {po-} | {poczytać}, {pospacerować}, {porozmawiać} |
| вдоволь | {na-… się} | {najeść się}, {napić się}, {naczytać się} |
| до конца, чересчур | {prze-} | {przespać} — проспать, {przesolić} — пересолить |
| доделать | {do-} | {doczytać}, {dokończyć} |
| прекратить | {od-} | {odkochać się} — разлюбить, {odzwyczaić się} — отвыкнуть |
| одно за другим | {po-} | {pozamykać okna} — позакрывать окна |
{Napiję się wody.} — Выпью воды: повседневная фраза, {napić się} с родительным.
## Многократность и привычка
{bywać}, {miewać}, {jadać}, {sypiać} — обычно спать, {pisywać}, {grywać} — поигрывать. От них настоящее время: {bywam}, {sypiam źle}. В обычной речи их заменяет {często}, {zwykle} и простой глагол. Прошлая привычка: {Dawniej chodziliśmy tam co niedzielę.} — Раньше мы ходили туда каждое воскресенье.
## Самочувствие: управление и исключения
| Фраза | Падеж |
| {chorować na grypę} | {na} + винительный |
| {cierpieć na bezsenność} — страдать бессонницей | {na} + винительный |
| {skarżyć się na ból} — жаловаться на боль | {na} + винительный |
| {zarazić się od kogoś} — заразиться | {od} + родительный |
| {leczyć się u kogoś} — лечиться у | {u} + родительный |
| {przejść operację} — перенести операцию | винительный |
| {dojść do siebie} — прийти в себя | {do} + родительный |
| {bać się zastrzyków} — бояться уколов | родительный |
`,ex:[
["Приставка решает","Выберите глагол.",[
XO("Lekarz ___ mi antybiotyk.","Назначить лекарство: przepisać.","przepisał","odpisał","dopisał"),
XO("Proszę ___ zgodę na zabieg.","Подписать.","podpisać","opisać","zapisać"),
XO("Muszę ___ numer, bo zapomnę.","Записать.","zapisać","wypisać","przepisać się"),
XO("Szef nie ___ telefonu.","Ответить на звонок: odebrać.","odebrał","zabrał","wybrał się"),
XO("Pogoda nam ___.","Идиома: погода не подвела.","dopisała","napisała","odpisała")]],
["Вид инфинитива","Выберите подходящий вид.",[
XO("Nie trzeba ___, wszystko wiem.","Не надо: несовершенный.","tłumaczyć","wytłumaczyć","tłumaczę"),
XO("Nie udało mi się ___ do lekarza.","Не удалось: совершенный.","dodzwonić","dodzwaniać","dzwonię"),
XO("Proszę, niech pani ___, zaraz podam herbatę! (радушно)","Приглашение: несовершенный.","siada","usiadła","usiąść"),
XO("Nie warto ___ tego leku.","Не стоит: несовершенный.","kupować","kupić się","kupiłem")]],
["Падеж при болезни","Впишите слово в нужной форме.",[
XA("Pacjent skarży się na ___. (gorączka)","na + винительный.","gorączkę"),
XA("Babcia cierpi na ___. (bezsenność)","Женский на согласную: без изменений.","bezsenność"),
XA("Napiję się ___. (woda)","napić się + родительный.","wody"),
XA("Od dziecka boję się ___. (zastrzyki)","bać się + родительный.","zastrzyków")]]]},
{g:[13,15,12],add:`
## Полное склонение причастия
Причастие ведёт себя как прилагательное. Достаточно найти слово, к которому оно относится, и взять его род, число и падеж.
| Падеж | Мужской | Женский | Мужчины | Остальные |
| именительный | {czekający} | {czekająca} | {czekający} | {czekające} |
| родительный | {czekającego} | {czekającej} | {czekających} | {czekających} |
| дательный | {czekającemu} | {czekającej} | {czekającym} | {czekającym} |
| винительный | {czekającego} | {czekającą} | {czekających} | {czekające} |
| творительный | {czekającym} | {czekającą} | {czekającymi} | {czekającymi} |
| предложный | {czekającym} | {czekającej} | {czekających} | {czekających} |
- {Rozmawiałam z panem czekającym na korytarzu.}
- {Szukamy osób znających język ukraiński.}
## Замена который: когда можно, когда нельзя
| Придаточное | Причастие |
| {który} в именительном, настоящее | {-ący}: {ludzie mieszkający tu} |
| {który} в винительном | {-ny, -ony, -ty}: {list napisany wczoraj} |
| {który} в именительном, действие завершено | нельзя: {człowiek, który odszedł} |
| {który} с предлогом: {w którym}, {z którym} | нельзя: {dom, w którym mieszkam} |
| {który} в дательном | нельзя: {osoba, której pomogłem} |
Преобразование по шагам: {śmieci, które wyrzuciliśmy wczoraj}. {Które} — винительный, глагол {wyrzucić}, причастие {wyrzucony}, множественное без мужчин: {śmieci wyrzucone przez nas wczoraj}.
## Исключения и ложные причастия
| Слово | Значение | Замечание |
| {były} | бывший | {były prezydent}, {była żona} |
| {przyszły} | будущий | {przyszły rok} |
| {zeszły}, {ubiegły} | прошлый | {zeszły tydzień} |
| {zmarły} | покойный | от {umrzeć} |
| {dorosły} | взрослый | {dorośli} — взрослые |
| {zaginiony} | пропавший без вести | от {zaginąć} |
| {opóźniony} | задержанный, с опозданием | {pociąg opóźniony} |
| {dojrzały}, {zardzewiały} | зрелый, ржавый | состояние, форма на -ły |
Формы на -ły говорят о наступившем состоянии: {zwiędłe kwiaty} — увядшие цветы, {osiwiały mężczyzna} — поседевший мужчина. Это небольшой список, а не живая модель.
## Не: слитно или раздельно
С причастиями {nie} по современным правилам пишется слитно: {niepalący}, {nieużywany}, {niezamknięte drzwi}. С деепричастиями — раздельно: {nie wiedząc}. При противопоставлении раздельно: {nie zamknięte, lecz otwarte}.
## Порядок слов в книжной фразе
По-русски говорят «выброшенные вчера соседями бутылки», а по-польски зависимые слова лучше ставить после причастия и вместе с ним после существительного: {butelki wyrzucone wczoraj przez sąsiadów}. Короткое определение — перед: {wyrzucone butelki}.
Причастный оборот в середине фразы выделяют запятыми, если он вставлен как пояснение: {Rzeka, zanieczyszczona przez fabrykę, powoli się odradza.} Необходимое уточнение пишут без запятых.
## Экология: сочетания и управление
| Сочетание | Перевод |
| {segregować odpady} | сортировать отходы |
| {ograniczyć zużycie wody} | сократить расход воды |
| {dbać o środowisko} | заботиться об окружающей среде |
| {przyczyniać się do} + родительный | способствовать: {do ocieplenia klimatu} |
| {zapobiegać} + дательный | предотвращать: {zapobiegać powodziom} |
| {narazić na} + винительный | подвергнуть: {narażony na hałas} |
| {szkodzić} + дательный | вредить: {szkodzić zdrowiu} |
| {sprzyjać} + дательный | благоприятствовать: {sprzyjać przyrodzie} |
| {oszczędzać} + винительный | экономить: {oszczędzać energię} |
| {nadawać się do} + родительный | годиться: {do recyklingu} |
`,ex:[
["Причастие в падеже","Впишите причастие в нужной форме.",[
XA("Szukamy osób ___ czeski. (znać)","Родительный множественного: znających.","znających"),
XA("Rozmawiałem z panią ___ obok. (mieszkać)","Творительный женский: mieszkającą.","mieszkającą"),
XA("Pomogliśmy turyście ___ hotelu. (szukać)","Дательный мужской: szukającemu.","szukającemu"),
XA("W domu ___ sto lat temu są nowe okna. (zbudować)","Предложный мужской: zbudowanym.","zbudowanym"),
XA("Nie używam ___ toreb. (kupować, страдательное)","Родительный множественного: kupowanych.","kupowanych")]],
["Можно ли заменить?","Выберите правильный вариант.",[
XO("dom, w którym mieszkam","С предлогом причастие невозможно.","dom, w którym mieszkam","dom mieszkający przeze mnie","dom mieszkany"),
XO("list, który napisała Ewa","Винительный: страдательное.","list napisany przez Ewę","list pisząca Ewa","list napisawszy Ewa"),
XO("бывший президент","Особое слово были.","były prezydent","będący prezydent","zeszły prezydent"),
XO("человек, который уехал","Причастия нет.","człowiek, który wyjechał","człowiek wyjechający","wyjechany człowiek")]],
["Управление","Выберите правильную форму.",[
XO("Hałas szkodzi ___.","szkodzić + дательный.","zdrowiu","zdrowie","zdrowia"),
XO("To przyczynia się ___.","przyczyniać się do + родительный.","do ocieplenia klimatu","na ocieplenie klimatu","ociepleniu klimatu"),
XO("Musimy zapobiegać ___.","zapobiegać + дательный.","pożarom","pożary","pożarów")]]]},
{g:[14,15,18],add:`
## Как получить форму на -ąc
Берём «они» и добавляем -c. Поэтому все чередования «они» сохраняются.
| Инфинитив | Они | Деепричастие |
| {mieć} | {mają} | {mając} |
| {wiedzieć} | {wiedzą} | {wiedząc} |
| {chcieć} | {chcą} | {chcąc} |
| {móc} | {mogą} | {mogąc} |
| {brać} | {biorą} | {biorąc} |
| {jechać} | {jadą} | {jadąc} |
| {widzieć} | {widzą} | {widząc} |
| {jeść} | {jedzą} | {jedząc} |
| {bać się} | {boją się} | {bojąc się} |
| {być} | {są} | {będąc} — исключение |
{Się} сохраняется: {uśmiechając się} — улыбаясь.
## Как получить форму на -wszy, -łszy
| Инфинитив | Он | Деепричастие |
| {zobaczyć} | {zobaczył} | {zobaczywszy} |
| {usłyszeć} | {usłyszał} | {usłyszawszy} |
| {wziąć} | {wziął} | {wziąwszy} |
| {zamknąć} | {zamknął} | {zamknąwszy} |
| {usiąść} | {usiadł} | {usiadłszy} |
| {przyjść} | {przyszedł} | {przyszedłszy} |
| {zjeść} | {zjadł} | {zjadłszy} |
| {wrócić} | {wrócił} | {wróciwszy} |
Эту форму достаточно узнавать в тексте. В собственной речи замените её.
| Книжное | Обычное |
| {Usłyszawszy hałas, wstał.} | {Kiedy usłyszał hałas, wstał.} |
| {Wróciwszy do domu, zasnęła.} | {Po powrocie do domu zasnęła.} |
| {Wziąwszy klucze, wyszedł.} | {Wziął klucze i wyszedł.} |
## Проверка исполнителя за один шаг
Разверните оборот в полную фразу и назовите подлежащее в обеих частях.
- {Idąc do pracy, kupiłem gazetę.} Я шёл — я купил. Верно.
- «Idąc do pracy, zgubił mi się klucz.» Я шёл — ключ потерялся. Ошибка. Правильно: {Idąc do pracy, zgubiłem klucz.}
- «Będąc dzieckiem, mama czytała mi bajki.» Мама не была ребёнком. Правильно: {Kiedy byłem dzieckiem, mama czytała mi bajki.}
= С безличной главной частью оборот допустим, если действует один и тот же обобщённый человек: {Jadąc nocą, trzeba uważać.} — Когда едешь ночью, нужно быть осторожным.
## Четыре смысла и их союзы
| Оборот | Замена |
| {Czekając na autobus, marzłem.} | {Kiedy czekałem…} |
| {Nie mając pieniędzy, wróciła pieszo.} | {Ponieważ nie miała…} |
| {Mając mapę, trafiłbyś bez problemu.} | {Gdybyś miał mapę…} |
| {Zarabia, udzielając lekcji.} | {Zarabia w ten sposób, że…} |
| {Wiedząc o burzy, jednak wypłynęli.} | {Chociaż wiedzieli…} |
## Застывшие обороты: исключения из правила одного лица
Эти выражения стали вводными, поэтому лицо в них не проверяют.
| Выражение | Перевод |
| {szczerze mówiąc} | честно говоря |
| {prawdę mówiąc} | по правде говоря |
| {inaczej mówiąc} | иначе говоря |
| {mówiąc między nami} | между нами говоря |
| {biorąc pod uwagę} + винительный | принимая во внимание |
| {począwszy od} + родительный | начиная с |
| {pomijając} + винительный | не говоря о, исключая |
| {nie mówiąc już o} + предложный | не говоря уже о |
| {chcąc nie chcąc} | волей-неволей |
| {wyjąwszy} + винительный | за исключением |
## Рассказ о приключении: как сделать его живым
| Приём | Пример |
| фон в несовершенном | {Padał śnieg, wiał zimny wiatr.} |
| неожиданность | {Nagle coś trzasnęło.} — Вдруг что-то хрустнуло. |
| настоящее вместо прошедшего | {Wchodzę, patrzę, a tam niedźwiedź!} |
| чувства | {Serce mi stanęło.} — Сердце замерло. |
| пауза | {I wtedy…} — И тут… |
| развязка | {Na szczęście wszystko dobrze się skończyło.} |
Чередуйте: одно деепричастие на абзац достаточно, иначе текст становится тяжёлым.
`,ex:[
["Форма на -ąc: чередования","Впишите деепричастие.",[
XA("___ pod uwagę pogodę, zostajemy. (brać)","biorą → biorąc.","Biorąc"),
XA("___ się psa, przeszła na drugą stronę. (bać się)","boją → bojąc.","Bojąc"),
XA("Nie ___ zasnąć, czytałem. (móc)","mogą → mogąc.","mogąc"),
XA("___ autobus, zaczęła biec. (widzieć)","widzą → widząc.","Widząc"),
XA("___ przez las, śpiewali. (jechać)","jadą → jadąc.","Jadąc")]],
["Верно или ошибка?","Выберите правильную фразу.",[
XO("Когда я был ребёнком, мама читала мне сказки.","Лица разные: только придаточное.","Kiedy byłem dzieckiem, mama czytała mi bajki.","Będąc dzieckiem, mama czytała mi bajki.","Będący dzieckiem, mama czytała mi bajki."),
XO("Идя на работу, я потерял ключ.","Я шёл и я потерял.","Idąc do pracy, zgubiłem klucz.","Idąc do pracy, zgubił mi się klucz.","Idący do pracy, klucz się zgubił."),
XO("Начиная с понедельника","Застывшее począwszy od.","począwszy od poniedziałku","począwszy z poniedziałku","zaczynawszy poniedziałek"),
XO("волей-неволей","Застывшее выражение.","chcąc nie chcąc","chcący nie chcący","chciawszy nie chcąc")]],
["Замените книжную форму","Выберите разговорный вариант с тем же смыслом.",[
XO("{Usłyszawszy dzwonek, otworzyła drzwi.}","Сначала услышала, потом открыла.","Kiedy usłyszała dzwonek, otworzyła drzwi.","Zanim usłyszała dzwonek, otworzyła drzwi.","Słysząc dzwonek, nie otworzyła drzwi."),
XO("{Nie znając adresu, zadzwoniłam.}","Причина.","Zadzwoniłam, bo nie znałam adresu.","Zadzwoniłam, chociaż znałam adres.","Zadzwoniłam, żeby podać adres."),
XO("{Wróciwszy do domu, zasnął.}","После возвращения.","Po powrocie do domu zasnął.","Przed powrotem do domu zasnął.","Zamiast wrócić do domu, zasnął.")]]]},
{g:[17,20],add:`
## Число во фразе: три вопроса
Прежде чем поставить число, ответьте по порядку.
- Кого или что считаем? Мужчин, детей, смешанную группу или остальное.
- Какой падеж требует фраза? {z} — творительный, {bez} — родительный.
- Именительный или винительный? Тогда после пяти — родительный. Другой падеж? Тогда слово идёт в том же падеже, что число.
Пример: «с пятью коллегами (мужчинами)». Люди, творительный: {z pięcioma kolegami}. «Нет пяти стульев»: {nie ma pięciu krzeseł}.
## Полная таблица: 5, 12, 20, 100
| Падеж | 5 | 12 | 20 | 100 |
| именительный | {pięć}, {pięciu} | {dwanaście}, {dwunastu} | {dwadzieścia}, {dwudziestu} | {sto}, {stu} |
| родительный | {pięciu} | {dwunastu} | {dwudziestu} | {stu} |
| дательный | {pięciu} | {dwunastu} | {dwudziestu} | {stu} |
| творительный | {pięcioma}, {pięciu} | {dwunastoma}, {dwunastu} | {dwudziestoma}, {dwudziestu} | {stu}, {stoma} |
| предложный | {pięciu} | {dwunastu} | {dwudziestu} | {stu} |
Вторая форма в именительном — о мужчинах.
## Исключения: сотни и корни с чередованием
| Число | Косвенные падежи | Число | Косвенные падежи |
| {siedem} | {siedmiu} | {dwieście} | {dwustu} |
| {osiem} | {ośmiu} | {trzysta} | {trzystu} |
| {dziewięć} | {dziewięciu} | {czterysta} | {czterystu} |
| {dziesięć} | {dziesięciu} | {pięćset} | {pięciuset} |
| {jedenaście} | {jedenastu} | {sześćset} | {sześciuset} |
| {pięćdziesiąt} | {pięćdziesięciu} | {siedemset} | {siedmiuset} |
| {sześćdziesiąt} | {sześćdziesięciu} | {dziewięćset} | {dziewięciuset} |
{Tysiąc} и {milion} — обычные существительные: {tysiąca}, {tysiącem}, {tysiące}, {tysięcy}, {tysiącami}; {miliona}, {miliony}, {milionów}.
## Оба: четыре формы
| Кто | Именительный | Родительный | Творительный |
| двое мужчин | {obaj}, {obydwaj} | {obu} | {oboma}, {obu} |
| две женщины | {obie} | {obu} | {obiema}, {obu} |
| предметы м. и ср. рода | {oba} | {obu} | {oboma} |
| он и она | {oboje} | {obojga} | {obojgiem} |
{Oboje rodzice pracują.} — Оба родителя работают. {Oboje} здесь с множественным числом глагола — исключение: {Oboje są lekarzami.}
## Приблизительно и неопределённо
| Слово | Именительный | С мужчинами | Косвенные |
| несколько | {kilka} | {kilku} | {kilku} |
| много | {wiele} | {wielu} | {wielu} |
| сколько | {ile} | {ilu} | {ilu} |
| столько | {tyle} | {tylu} | {tylu} |
| десяток с лишним | {kilkanaście} | {kilkunastu} | {kilkunastu} |
{Dużo} и {mało} в косвенных падежах не употребляют: {z wieloma osobami}, а не «z dużo osobami». {Mniejszość} — меньшинство, {większość} — большинство: {Większość mieszkańców uważa…} — глагол в единственном.
## Язык статистики
| Движение | Глагол | Пример |
| рост | {wzrosnąć}, {zwiększyć się} | {Ceny wzrosły o połowę.} — выросли в полтора раза |
| падение | {spaść}, {zmniejszyć się}, {zmaleć} | {Bezrobocie spadło do pięciu procent.} |
| удвоение | {podwoić się} | {Liczba studentów podwoiła się.} |
| без изменений | {utrzymywać się na poziomie} | {utrzymuje się na poziomie dziesięciu procent} |
| доля | {stanowić} + винительный | {Kobiety stanowią połowę załogi.} |
| сумма | {wynosić} + винительный | {Średnia płaca wynosi…} |
| распределение | {przypadać na} + винительный | {na jednego mieszkańca przypada…} |
Предлоги решают всё: {o} — на сколько, {do} — до скольких, {z… na…} — с… до…: {z trzech na pięć procent}. «В два раза больше» — {dwa razy więcej} или {dwukrotnie}.
Порядок разбора графика: тема, самое большое, самое маленькое, изменение, вывод. {Z wykresu wynika, że…} — Из графика следует, что…
`,ex:[
["Числа с чередованием","Впишите число словом.",[
XA("Spotkanie trwało około ___ godzin. (8)","osiem → ośmiu.","ośmiu"),
XA("W ___ krajach nie ma metra. (50)","pięćdziesiąt → pięćdziesięciu.","pięćdziesięciu"),
XA("Bilet kosztuje około ___ złotych. (200)","dwieście → dwustu.","dwustu"),
XA("Rozmawiałem z ___ osobami. (7, творительный на -oma)","siedem → siedmioma.","siedmioma","siedmiu"),
XA("Zapłaciliśmy ponad pięć ___. (tysiąc)","После 5: tysięcy.","tysięcy")]],
["Оба, много, несколько","Выберите правильную форму.",[
XO("Rozmawiałam z ___ siostrami.","Женщины, творительный.","obiema","oboma","obojgiem"),
XO("___ rodzice pracują.","Он и она: oboje.","Oboje","Oba","Obie"),
XO("Byliśmy w ___ miastach.","dużo не склоняется, берём wiele.","wielu","dużo","wiele"),
XO("___ studentów zdało?","О мужчинах: ilu.","Ilu","Ile","Iloma"),
XO("Większość ankietowanych ___ zgodę.","Единственное число.","wyraziła","wyrazili","wyraziły")]],
["На, до, с","Выберите предлог или форму.",[
XO("Ceny wzrosły ___ pięć procent. (на пять)","На сколько: o.","o","do","na"),
XO("Bezrobocie spadło ___ pięciu procent.","До скольких: do.","do","o","na"),
XO("Kobiety ___ połowę załogi.","Составляют: stanowić.","stanowią","wynoszą","przypadają"),
XO("Liczba studentów wzrosła dwa ___.","В два раза.","razy","raz","razów")]]]},
{g:[18,22],add:`
## Карта союзов: от простого к книжному
| Отношение | Разговорное | Нейтральное | Книжное |
| причина | {bo} | {ponieważ}, {dlatego że} | {gdyż}, {albowiem}, {jako że} |
| следствие | {więc}, {no to} | {dlatego} | {zatem}, {toteż}, {w związku z tym} |
| уступка | {ale i tak} | {chociaż}, {mimo że} | {choć}, {aczkolwiek} |
| цель | {żeby} | {żeby}, {aby} | {by}, {ażeby} |
| условие | {jak} | {jeśli}, {jeżeli} | {o ile}, {jeśliby} |
| время | {jak} | {kiedy}, {gdy} | {podczas gdy}, {z chwilą gdy} |
| противопоставление | {a}, {ale} | {jednak}, {natomiast} | {lecz}, {zaś} |
Смешивать стили не стоит: {gdyż} в SMS звучит так же странно, как {bo} в начале абзаца сочинения.
## A, ale, lecz, natomiast, zaś
| Союз | Смысл | Пример |
| {a} | сопоставление, «а» | {Ja uczę, a brat studiuje.} |
| {ale} | возражение, «но» | {Kurs jest trudny, ale ciekawy.} |
| {lecz} | «но» книжное; «а» после отрицания | {To nie błąd, lecz wybór.} |
| {tylko}, {ale} | «а» после отрицания в речи | {Nie dziś, tylko jutro.} |
| {natomiast}, {zaś} | «же»: второе место или начало части | {Brat zaś woli matematykę.} |
| {tymczasem} | «между тем», контраст с ожиданием | {Miało być łatwo, tymczasem nikt nie zdał.} |
«Не сегодня, а завтра» — не {a}: после отрицания нужны {tylko}, {ale} или {lecz}.
## Условие: виды и оговорки
| Союз | Перевод | Пример |
| {pod warunkiem że} | при условии что | {Pomogę, pod warunkiem że zapytasz grzecznie.} |
| {chyba że} | разве что, если только не | {Zdam, chyba że zachoruję.} |
| {o ile} | если, поскольку | {O ile wiem, jest wolne miejsce.} — Насколько я знаю… |
| {w razie gdyby} | в случае если | {Weź parasol, w razie gdyby padało.} |
| {bez względu na to, czy} | независимо от того | {Idziemy, bez względu na to, czy pada.} |
| {byle}, {byleby} | лишь бы | {Rób co chcesz, byle cicho.} |
## Время: что раньше, что позже
{zanim} — прежде чем: {Zanim odpowiesz, pomyśl.} {Odkąd} — с тех пор как. {Dopóki} — пока: с {nie} — «пока не». {Aż} — пока не, до тех пор: {Czekałem, aż skończy.} {Ledwie}, {gdy tylko} — едва, как только: {Gdy tylko wstanę, włączam radio.} {W miarę jak} — по мере того как.
## Парные союзы: порядок и запятая
| Пара | Запятая |
| {zarówno… jak i…} | перед {jak i}, хотя допустимо и без неё |
| {nie tylko…, ale także…} | перед {ale} |
| {albo…, albo…} | перед вторым |
| {ani…, ani…} | перед вторым |
| {im…, tym…} | перед {tym} |
| {tak…, jak…} | перед {jak} |
| {czy…, czy…} | перед вторым |
| {i}, {lub}, {oraz} | запятая не нужна |
Части пары стоят перед одинаковыми членами: {uczy się nie tylko polskiego, ale także czeskiego}, а не «nie tylko uczy się polskiego, ale także czeskiego».
## Связки между предложениями
| Задача | Слова |
| начать | {na wstępie}, {zacznijmy od tego, że…} |
| добавить | {ponadto}, {co więcej}, {poza tym}, {oprócz tego} |
| уточнить | {to znaczy}, {innymi słowy}, {mianowicie} |
| привести пример | {na przykład}, {między innymi}, {chociażby} |
| сопоставить | {w przeciwieństwie do} + родительный, {w porównaniu z} + творительный |
| уступить | {co prawda…, ale…}, {wprawdzie…, jednak…} |
| подвести итог | {podsumowując}, {krótko mówiąc}, {a zatem} |
{Co prawda} — правда, хотя: {Co prawda kurs jest drogi, ale warto.} — Курс, правда, дорогой, но стоит того.
## Довод об образовании: образец абзаца
{Uważam, że nauka zdalna ma sens, o ile uczeń potrafi sam się zorganizować. Po pierwsze, oszczędza się czas na dojazdy. Ponadto można wracać do nagrań tyle razy, ile trzeba. Co prawda brakuje kontaktu z grupą, ale dobry nauczyciel umie temu zaradzić. Dlatego nie odrzucałbym tej formy, zwłaszcza w przypadku dorosłych.}
Найдите: условие, два довода, уступку, вывод.
`,ex:[
["Оттенок союза","Выберите подходящий союз.",[
XO("Nie dziś, ___ jutro.","После отрицания: tylko.","tylko","a","więc"),
XO("Kurs jest drogi, ___ bardzo dobry.","Возражение: ale.","ale","a","bo"),
XO("Ja uczę, ___ brat studiuje.","Сопоставление: a.","a","ale","tylko"),
XO("Czekałem, ___ skończy.","Пока не закончит: aż.","aż","odkąd","ledwie"),
XO("___ wiem, jest jeszcze miejsce.","Насколько я знаю.","O ile","Chyba że","Byle"),
XO("Miało być łatwo, ___ nikt nie zdał.","Контраст с ожиданием.","tymczasem","ponadto","mianowicie")]],
["Связка между мыслями","Выберите слово.",[
XO("___ kurs jest drogi, ale warto.","Уступка: co prawda.","Co prawda","Co więcej","Między innymi"),
XO("Kurs jest tani. ___ prowadzi go świetny nauczyciel.","Добавляем довод.","Co więcej,","Mimo to","W przeciwieństwie"),
XO("W przeciwieństwie ___ brata lubię matematykę.","w przeciwieństwie do.","do","z","od"),
XO("W porównaniu ___ zeszłym rokiem ceny spadły.","w porównaniu z + творительный.","z","do","od")]],
["Впишите союз","Одно или два слова.",[
XA("Pomogę ci, pod ___ że przyjdziesz punktualnie.","pod warunkiem że.","warunkiem"),
XA("___ tylko wstanę, włączam radio.","Как только: gdy tylko.","Gdy"),
XA("Weź parasol, w ___ gdyby padało.","w razie gdyby.","razie")]]]},
{g:[26,10,4],add:`
## Преобразование по шагам
Дано: {Zadzwonił, zanim przyjechał.} Нужно: {Zadzwonił przed…}
- Союз {zanim} соответствует предлогу {przed} с творительным.
- Глагол {przyjechać} превращается в {przyjazd}.
- Ставим в падеж: {przed przyjazdem}.
- Проверяем, чьё действие. Своё — оставляем так; чужое — добавляем {jego}, {jej} или имя: {przed przyjazdem gości}.
## Как образовать существительное
| Глагол | Существительное | Модель |
| {czekać} | {czekanie} | -ać → -anie |
| {spotkać się} | {spotkanie} | {się} исчезает |
| {zwiedzić} | {zwiedzenie} | -ić → -enie |
| {zaprosić} | {zaproszenie} | si → sz |
| {zapłacić} | {zapłacenie}, {zapłata} | ci → c |
| {wejść} | {wejście} | -ść → -ście |
| {zamknąć} | {zamknięcie} | -nąć → -nięcie |
| {rozpocząć} | {rozpoczęcie} | -ąć → -ęcie |
| {umyć} | {umycie} | -yć → -ycie |
| {znaleźć} | {znalezienie} | źć → zi |
| {zepsuć} | {zepsucie} | -uć → -ucie |
## Исключения: короткие имена действия
| Глагол | Имя | Глагол | Имя |
| {wyjechać} | {wyjazd} | {odpowiedzieć} | {odpowiedź} |
| {przyjechać} | {przyjazd} | {pomóc} | {pomoc} |
| {wrócić} | {powrót} | {prosić} | {prośba} |
| {zmienić} | {zmiana} | {zakupić} | {zakup} |
| {wybrać} | {wybór} | {odwołać się} | {odwołanie} |
| {sprzedać} | {sprzedaż} | {zdradzić} | {zdrada} |
| {uciec} | {ucieczka} | {zginąć}, {umrzeć} | {śmierć} |
| {śpiewać} | {śpiew} | {kraść} | {kradzież} |
| {żądać} | {żądanie} | {rozwijać się} | {rozwój} |
| {spóźnić się} | {spóźnienie} | {kłócić się} | {kłótnia} |
## Предлоги причины: тонкости
| Предлог | Падеж | Когда |
| {z powodu} | родительный | внешняя причина, чаще неприятная: {z powodu mgły} |
| {przez} | винительный | виновник, с досадой: {przez ciebie}, {przez korki} |
| {dzięki} | дательный | благодаря: {dzięki lekarzowi} |
| {ze względu na} | винительный | учитывая: {ze względu na bezpieczeństwo} |
| {w wyniku}, {wskutek} | родительный | в результате: {w wyniku wypadku} |
| {z} + чувство | родительный | {ze strachu} — от страха, {z radości} — от радости |
| {na skutek} | родительный | вследствие: {na skutek awarii} |
| {wobec} | родительный | ввиду: {wobec braku dowodów} — ввиду отсутствия доказательств |
## Условие, цель, замена, исключение
| Придаточное | Оборот |
| {jeśli będzie pożar} | {w razie pożaru} |
| {jeśli nie zapłacisz} | {w przypadku niezapłacenia} |
| {żeby poprawić wynik} | {w celu poprawienia wyniku}, {dla poprawy wyniku} |
| {zamiast pracować} | {zamiast pracy} |
| {nie pytając} | {bez pytania} |
| {nie licząc Anny} | {oprócz Anny}, {poza Anną} |
| {tak jak przewiduje umowa} | {zgodnie z umową} |
| {choć ma zakaz} | {wbrew zakazowi} |
| {od kiedy skończył studia} | {od ukończenia studiów} |
| {aż wrócisz} | {do twojego powrotu} |
## Глаголы, после которых нужен предлог и имя
| Глагол | Предлог, падеж | Вместо чего |
| {zależeć od} | родительный | {To zależy od pogody.} |
| {zachęcać do} | родительный | {zachęcać do czytania} |
| {zrezygnować z} | родительный | {zrezygnować z wyjazdu} — отказаться от поездки |
| {doprowadzić do} | родительный | {doprowadzić do kłótni} |
| {liczyć na} | винительный | {liczyć na zrozumienie} — рассчитывать на понимание |
| {zgodzić się na} | винительный | {zgodzić się na zmianę} |
| {przyznać się do} | родительный | {przyznać się do błędu} — признать ошибку |
| {bać się} | родительный | {bać się porażki} |
| {żałować} | родительный | {żałować decyzji} — жалеть о решении |
| {dążyć do} | родительный | {dążyć do zgody} — стремиться к согласию |
## Когда оборот делает фразу хуже
Три имени на -anie подряд читать тяжело. «Po zakończeniu przygotowania ogłoszenia» лучше сказать {Kiedy przygotowaliśmy ogłoszenie}. На экзамене в задании на преобразование нужен оборот, а в сочинении — равновесие.
`,ex:[
["Имя действия: исключения","Впишите существительное.",[
XA("wrócić → ___ do domu","powrót.","powrót"),
XA("wybrać → ___ zawodu","wybór.","wybór"),
XA("sprzedać → ___ mieszkania","sprzedaż.","sprzedaż"),
XA("rozwijać się → ___ miasta","rozwój.","rozwój"),
XA("zamknąć → ___ sklepu","-nięcie.","zamknięcie"),
XA("rozpocząć → ___ roku szkolnego","-ęcie.","rozpoczęcie")]],
["Причина: какой оборот?","Выберите правильный вариант.",[
XO("Spóźniłam się ___! (с досадой)","Виновник: przez + винительный.","przez ciebie","dzięki tobie","z powodu ty"),
XO("Dziecko płakało ___.","От чувства: ze + родительный.","ze strachu","przez strachem","od strach"),
XO("___ bezpieczeństwo zamknięto park.","Учитывая: ze względu na.","Ze względu na","W wyniku","Dzięki"),
XO("Zrobił to ___ zakazowi.","Вопреки: дательный.","wbrew","mimo","oprócz")]],
["Замените придаточное: ещё раз","Впишите пропущенное слово.",[
XA("Czekam, aż wrócisz. → Czekam do twojego ___.","powrót → powrotu.","powrotu"),
XA("Wyszedł i nie zapytał. → Wyszedł bez ___.","pytać → pytanie → pytania.","pytania"),
XA("Jeśli będzie awaria, dzwoń. → W razie ___ dzwoń.","awaria → awarii.","awarii"),
XA("Boję się, że przegram. → Boję się ___. (porażka)","bać się + родительный.","porażki")]]]},
{g:[19,20,11,12],add:`
## Князь и ксёндз: таблица, где всё неожиданно
| Падеж | książę | książęta | ksiądz | księża |
| именительный | {książę} | {książęta} | {ksiądz} | {księża} |
| родительный | {księcia} | {książąt} | {księdza} | {księży} |
| дательный | {księciu} | {książętom} | {księdzu} | {księżom} |
| винительный | {księcia} | {książąt} | {księdza} | {księży} |
| творительный | {księciem} | {książętami} | {księdzem} | {księżmi} |
| предложный | {księciu} | {książętach} | {księdzu} | {księżach} |
| звательный | {książę!} | {książęta!} | {księże!} | {księża!} |
{Księżna} — княгиня, склоняется почти как прилагательное: {księżnej}, {księżną}. {Księżniczka} — княжна, принцесса: обычное слово. {Król} — {króla}, {królowie}; {królowa} — королева, {królowej}, {królową}.
## Слова, у которых основа меняется
| Слово | Родительный | Множественное | Особенность |
| {przyjaciel} | {przyjaciela} | {przyjaciele}, {przyjaciół} | два корня |
| {brat} | {brata} | {bracia}, {braci} | особое склонение |
| {dzień} | {dnia} | {dni}, {dni} | e выпадает |
| {pies} | {psa} | {psy}, {psów} | ie выпадает |
| {orzeł} — орёл | {orła} | {orły}, {orłów} | rz → r |
| {kozioł} — козёл | {kozła} | {kozły} | io выпадает |
| {dech} — дыхание | {tchu} | — | {bez tchu} — не дыша |
| {deszcz} | {deszczu} | {deszcze} | старое {dżdżu} |
| {statua} — статуя | {statui} | {statuy} | иностранное |
| {idea} | {idei} | {idee}, {idei} | иностранное |
| {cześć} — честь | {czci} | — | {bez czci} |
## Только множественное и собирательные
{skrzypce} — скрипка: {skrzypiec}, {skrzypcami}; {organy} — орган: {organów}; {plecy}: {pleców}; {usta} — рот: {ust}; {wrota} — ворота: {wrót}; {dzieje} — история, судьбы: {dziejów}; {imieniny}: {imienin}.
{Państwo} «господа»: {państwa}, {państwu}, {państwem}, {o państwu}. А {państwo} «государство» в предложном — {w państwie}. Одно слово, разные окончания.
## Прилагательные, ставшие существительными
| Слово | Кого? | Кем? |
| {myśliwy} — охотник | {myśliwego} | {myśliwym} |
| {chorąży} — знаменосец, прапорщик | {chorążego} | {chorążym} |
| {znajomy} — знакомый | {znajomego} | {znajomym} |
| {narzeczona} — невеста | {narzeczonej} | {narzeczoną} |
| {bliscy} — близкие | {bliskich} | {bliskimi} |
| {luty} — февраль | {lutego} | {lutym} |
{Sędzia} — судья — склоняется смешанно: {sędziego}, {sędziemu}, {sędzią}, множественное {sędziowie}. {Hrabia} — граф: {hrabiego}, {hrabią}.
## Фамилии: полный набор
| Фамилия | Он: кого? | Она: кого? | Семья |
| {Kowalski} | {Kowalskiego} | {Kowalską} | {Kowalscy} |
| {Nowak} | {Nowaka} | {Nowak} | {Nowakowie} |
| {Wrona} | {Wronę} | {Wronę} | {Wronowie} |
| {Zając} | {Zająca} | {Zając} | {Zającowie} |
| {Fredro} | {Fredrę} | {Fredro} | {Fredrowie} |
| {Batory} | {Batorego} | {Batory} | {Batorowie} |
Иностранные имена склоняются по последнему звуку: {Szekspir} — {Szekspira}, {Goethe} — {Goethego}.
## Sobie, swój, się
| Форма | Пример | Смысл |
| {siebie} | {Dba tylko o siebie.} | о себе |
| {sobie} | {Kupił sobie rower.} | себе |
| {sobą} | {Jestem sobą.} | самим собой |
| {ze sobą} | {Weź ze sobą dokumenty.} | с собой |
| {siebie nawzajem} | {Pomagają sobie nawzajem.} | друг другу |
{Swój} в именительном почти не встречается: «его друг пришёл» — {Jego przyjaciel przyszedł}, а не «swój».
## Легенда: слова и приёмы
{Dawno, dawno temu…} — давным-давно; {za siedmioma górami, za siedmioma rzekami} — за тридевять земель; {żył sobie król} — жил-был король; {smok wawelski} — вавельский дракон; {zamek}, {rycerz}, {skarb} — клад, {klątwa} — проклятие; {i żyli długo i szczęśliwie} — и жили они долго и счастливо.
{Według legendy…} и {jak głosi legenda…} — «по легенде». Вежливая дистанция от правды: {podobno}, {miał zabić smoka} — якобы убил дракона.
`,ex:[
["Князь, ксёндз и другие","Поставьте слово в нужную форму.",[
XA("Rozmawialiśmy z ___ o ślubie. (ksiądz)","Творительный: księdzem.","księdzem"),
XA("Dwóch ___ walczyło o tron. (książę)","Родительный множественного: książąt.","książąt"),
XA("Legenda o białym ___. (orzeł)","rz → r, ł → l: orle.","orle"),
XA("Biegł bez ___. (dech)","bez tchu.","tchu"),
XA("Gra na ___. (skrzypce)","Предложный множественного.","skrzypcach"),
XA("Znam tego ___. (myśliwy)","Как прилагательное.","myśliwego")]],
["Фамилии и государство","Выберите правильную форму.",[
XO("Rozmawiałem z panią ___.","Женская на согласную не склоняется.","Nowak","Nowakiem","Nowaką"),
XO("Znam pana ___. (Wrona)","Мужская на -a: -ę.","Wronę","Wrona","Wronego"),
XO("W tym ___ jest monarchia. (государство)","Государство: w państwie.","państwie","państwu","państwo"),
XO("Dużo słyszałem o ___. (Вы, супруги)","Господа: o państwu.","państwu","państwie","państwem")]],
["Себя, свой, его","Выберите слово.",[
XO("Weź ___ dokumenty.","С собой: ze sobą.","ze sobą","ze sobie","z siebie"),
XO("___ przyjaciel jest rycerzem. (друг короля)","Подлежащее: jego.","Jego","Swój","Siebie"),
XO("Pomagają ___ nawzajem.","Дательный: sobie.","sobie","siebie","sobą")]]]},
{g:[13,20],add:`
## Как не запутаться: прилагательное, наречие, причастие
| Вопрос | Форма | Пример |
| какой? | прилагательное: {tańszy} | {tańszy bilet} |
| как? сколько? | наречие: {taniej} | {kupić taniej} |
| где? куда? | наречие: {dalej}, {bliżej} | {mieszkać dalej} |
После {być} о погоде, цене, обстановке — наречие: {Jest ciszej.}, {Będzie drożej.} О предмете — прилагательное: {Hotel jest droższy.}
## Исключения: сравнительная степень наречий
| Наречие | Сравнительная | Наречие | Сравнительная |
| {lekko} | {lżej} | {gorąco} | {goręcej} |
| {wąsko} | {węziej} | {szeroko} | {szerzej} |
| {krótko} | {krócej} | {długo} | {dłużej} |
| {rzadko} | {rzadziej} | {często} | {częściej} |
| {prosto} | {prościej} | {gęsto} | {gęściej} |
| {jasno} | {jaśniej} | {ciemno} | {ciemniej} |
| {słodko} | {słodziej} | {gorzko} | {bardziej gorzko} |
| {wcześnie} | {wcześniej} | {późno} | {później} |
## Прилагательные с двумя вариантами
Иногда верны обе формы: {gęsty} — {gęstszy}, {gęściejszy} (редко); {czysty} — {czystszy}, {częsty} — {częstszy}; {gorący} — {gorętszy} или {bardziej gorący}; {tłusty} — {tłustszy} или {bardziej tłusty}. Если не уверены, {bardziej} выручит с большинством длинных слов, но не с {dobry}, {zły}, {duży}, {mały}.
Не сравниваются вовсе: {martwy}, {pusty} в прямом смысле, {idealny}, {główny}, {ostateczny}, {drewniany} — материал.
## Степени усиления
| Насколько | Слова | Пример |
| безмерно | {o niebo}, {bez porównania} | {o niebo lepszy} — несравненно лучше |
| намного | {o wiele}, {znacznie}, {dużo} | {znacznie tańszy} |
| немного | {nieco}, {trochę}, {odrobinę} | {odrobinę cieplej} |
| ещё | {jeszcze} | {jeszcze większy} |
| постоянно | {coraz} | {coraz mniej} |
| чем больше | {im…, tym…} | {Im bliżej centrum, tym drożej.} |
| самый из возможных | {jak najbardziej}, {możliwie najtańszy} | {jak najtańszy bilet} |
{Jak najbardziej!} — ещё и ответ «Разумеется!».
## Сравнить, не повторяясь
| Отношение | Конструкция |
| равенство | {równie dobry jak}, {tak samo szybko jak} |
| равенство по признаку | {tej samej wielkości co} — той же величины, что и |
| почти равенство | {prawie taki sam jak}, {zbliżony do} |
| меньше | {nie tak drogi jak}, {mniej popularny niż} |
| предпочтение | {wolę kawę niż herbatę}, {wolę kawę od herbaty} |
| разница | {różnić się od} + родительный, {czym}: {Różni się od brata charakterem.} |
| превосходство | {przewyższać} + винительный |
| кратность | {dwa razy większy}, {o połowę mniejszy} |
{Taki sam jak}, но {ten sam co}: {Mam ten sam telefon co rok temu.} — тот же самый; {taki sam jak ty} — такой же, как у тебя.
## Устойчивые сравнения
| По-польски | По-русски |
| {zdrowy jak ryba} | здоров как бык |
| {głodny jak wilk} | голодный как волк |
| {uparty jak osioł} | упрямый как осёл |
| {blady jak ściana} | бледный как полотно |
| {cichy jak mysz} | тихий как мышь |
| {zimny jak lód} | холодный как лёд |
| {spać jak zabity} | спать как убитый |
| {pracować jak wół} | работать как вол |
| {znać jak własną kieszeń} | знать как свои пять пальцев |
| {podobni jak dwie krople wody} | похожи как две капли воды |
## Сравнение городов: образец
{Mieszkałam w Lublinie i w Warszawie. Lublin jest znacznie spokojniejszy i tańszy, za to w Warszawie łatwiej o dobrą pracę. Dojazdy zajmują tam jednak dwa razy więcej czasu. Im dłużej tam mieszkałam, tym bardziej tęskniłam za ciszą. Dziś wolę mniejsze miasto niż stolicę, choć nie wszyscy moi znajomi są tego samego zdania.}
`,ex:[
["Наречия: исключения","Впишите сравнительную степень.",[
XA("krótko → ___","krócej.","krócej"),
XA("rzadko → ___","rzadziej.","rzadziej"),
XA("gorąco → ___","goręcej.","goręcej"),
XA("szeroko → ___","szerzej.","szerzej"),
XA("prosto → ___","prościej.","prościej"),
XA("późno → ___","później.","później")]],
["Точное сравнение","Выберите правильный вариант.",[
XO("Mam ten sam telefon ___ rok temu.","ten sam co.","co","jak","niż"),
XO("Mam taki sam telefon ___ ty.","taki sam jak.","jak","niż","od"),
XO("Различаются характером: Różnią się ___.","różnić się + творительный.","charakterem","charakteru","od charakteru"),
XO("Этот отель несравненно лучше.","o niebo lepszy.","Ten hotel jest o niebo lepszy.","Ten hotel jest niebem lepszy.","Ten hotel jest bardziej lepszy."),
XO("Дальше будет дороже.","О ценах вообще: наречие.","Dalej będzie drożej.","Dalej będzie droższy.","Dalszy będzie drożej.")]],
["Устойчивые сравнения","Закончите выражение.",[
XO("zdrowy jak ___","Здоров как бык — как рыба.","ryba","wół","mysz"),
XO("uparty jak ___","Как осёл.","osioł","wilk","ryba"),
XO("blady jak ___","Как стена.","ściana","lód","śnieg w maju"),
XO("znać coś jak własną ___","Как собственный карман.","kieszeń","rękę","głowę")]]]},
{g:[26,18,17],add:`
## Как устроен закон: путь от идеи до дневника
| Этап | По-польски |
| проект | {projekt ustawy} |
| чтение, обсуждение | {czytanie}, {obrady} |
| поправка | {poprawka} |
| голосование | {głosowanie} |
| принятие | {uchwalenie ustawy}, {przyjęcie} |
| подпись президента | {podpis prezydenta} |
| публикация | {ogłoszenie w Dzienniku Ustaw} |
| вступление в силу | {wejście w życie} |
{Ustawa} — закон, {uchwała} — постановление, {rozporządzenie} — распоряжение министра, {przepis} — норма, правило, {konstytucja} — конституция, {dyrektywa} — директива ЕС.
## Кто есть кто
| Слово | Кто | Замечание |
| {poseł}, {posłanka} | депутат Сейма | {posłowie}, {posła} |
| {senator}, {senatorka} | сенатор | {senatorowie} |
| {wojewoda} | воевода, представитель правительства | мужчина на -a |
| {marszałek} | маршал Сейма или воеводства | {marszałka} |
| {burmistrz}, {prezydent miasta}, {wójt} | глава города, большого города, сельской общины | {wójtowie} |
| {radny}, {radna} | член совета | как прилагательное: {radni} |
| {rzecznik} | омбудсмен, пресс-секретарь | {Rzecznik Praw Obywatelskich} |
| {cudzoziemiec} | иностранец | {cudzoziemcy}, {cudzoziemcowi} |
## Обязанность и запрет в документе
| Строгость | Формула | Пример |
| обязан | {ma obowiązek}, {jest zobowiązany do} | {Najemca ma obowiązek opłacać czynsz.} |
| должен | {należy}, {powinien} | {Wniosek należy złożyć osobiście.} |
| вправе | {ma prawo}, {może}, {przysługuje mu} | {Przysługuje panu odwołanie.} — Вам положено обжалование. |
| запрещено | {zabrania się}, {nie wolno}, {zakazuje się} | {Zabrania się palenia.} |
| наказывается | {podlega karze}, {grozi} | {Grozi za to grzywna.} — За это грозит штраф. |
{Przysługiwać} — с дательным лица: {komu przysługuje}. {Zabrania się} — с родительным: {palenia}, {wstępu}.
## Управление юридической лексики
| Слово | Падеж | Пример |
| {odwołać się od} | родительный | {od decyzji urzędu} |
| {odwołać się do} | родительный | {do sądu} |
| {zastosować się do} | родительный | {do przepisów} — выполнить правила |
| {złamać}, {naruszyć} | винительный | {naruszyć prawo} |
| {skazać na} | винительный | {na karę grzywny} |
| {oskarżyć o} | винительный | {o kradzież} |
| {świadczyć o} | предложный | {To świadczy o błędzie.} |
| {domagać się} | родительный | {domagać się odszkodowania} — требовать возмещения |
| {zwolnić z} | родительный | {z opłaty} — освободить от платы |
| {uprawniać do} | родительный | {Karta uprawnia do zniżki.} |
## Письмо в учреждение: сроки и формулы
{w terminie czternastu dni od dnia doręczenia} — в течение 14 дней со дня вручения; {za pośrednictwem} + родительный — через, при посредничестве; {na podstawie artykułu piątego} — на основании статьи 5; {w związku z} + творительный — в связи с; {niniejszym oświadczam} — настоящим заявляю; {pod rygorem} — под угрозой; {za potwierdzeniem odbioru} — с уведомлением о вручении.
## Перевести с чиновничьего
| Документ | Обычная речь |
| {Uprzejmie informuję, iż wniosek został rozpatrzony pozytywnie.} | {Zgodzili się.} |
| {Brak uzupełnienia dokumentów skutkuje pozostawieniem sprawy bez rozpoznania.} | {Jeśli nie doniesie pan dokumentów, nic nie załatwimy.} |
| {Należy uiścić opłatę skarbową.} | {Trzeba zapłacić.} |
| {W razie niestawienia się…} | {Jeśli pan nie przyjdzie…} |
{Iż} — книжное {że}. {Uiścić} — заплатить. {Skutkować} — влечь за собой, с творительным.
## Повторение уроков 31–39: по одной ловушке
| Урок | Проверьте |
| 31 | после {-no}, {-to} нет {przez} |
| 32 | запрет — несовершенный, предостережение — совершенный |
| 33 | «сделавший» — только {który zrobił} |
| 34 | одно лицо в обеих частях |
| 35 | {pięć miast}, но {w pięciu miastach} |
| 36 | после отрицания {lecz}, {ale}, {tylko}, а не {a} |
| 37 | {dzięki} — дательный, {z powodu} — родительный |
| 38 | {o państwu}, но {w państwie} |
| 39 | без «bardziej lepszy» |
`,ex:[
["Язык права: падеж","Выберите правильную форму.",[
XO("Przysługuje ___ odwołanie.","przysługiwać — кому.","panu","pana","pan"),
XO("Zabrania się ___.","zabrania się + родительный.","palenia","palić się","paleniu"),
XO("Oskarżono go ___.","oskarżyć o + винительный.","o kradzież","o kradzieży","za kradzież"),
XO("Domagam się ___.","domagać się + родительный.","odszkodowania","odszkodowanie","odszkodowaniu"),
XO("Karta uprawnia ___.","uprawniać do + родительный.","do zniżki","na zniżkę","zniżkę"),
XO("Zwolniono ją ___.","zwolnić z + родительный.","z opłaty","od opłatą","opłatę")]],
["Слова государства","Выберите значение.",[
XO("{uchwała}","Решение совета или парламента.","постановление","поправка","выборы"),
XO("{wejście w życie}","Начало действия.","вступление в силу","вход в здание","рождение"),
XO("{radny}","Член местного совета.","член совета","советник по продажам","судья"),
XO("{uiścić opłatę}","Книжное «заплатить».","внести плату","отменить плату","снизить плату")]],
["Повторение: впишите форму","Одно слово.",[
XA("Pismo wysłano za ___ odbioru. (potwierdzenie)","za + творительный.","potwierdzeniem"),
XA("Decyzję wydano na ___ ustawy. (podstawa)","na podstawie.","podstawie"),
XA("Piszę w związku z ___ prawa. (zmiana, ед. ч.)","w związku z + творительный.","zmianą"),
XA("Rozmawialiśmy z trzema ___. (poseł)","Творительный множественного: posłami.","posłami")]]]},
{g:[26,10,5],add:`
## Как учить управление: глагол вместе с вопросом
Запоминайте не «zazdrościć — завидовать», а {zazdrościć komu? czego?}. Тогда падеж приходит сам.
- {Zazdroszczę bratu cierpliwości.} — Завидую терпению брата. {Komu?} — {bratu}, {czego?} — {cierpliwości}.
- {Gratuluję koleżance wygranej.} — Поздравляю коллегу с выигрышем.
## Исключения: где русский подсказывает неверно
| Глагол | По-польски | По-русски |
| {życzyć} | {komu czego}: {życzę panu powodzenia} | желать чего |
| {dziękować} | {komu za co}: {dziękuję pani za radę} | благодарить кого |
| {rozumieć} | {kogo, co}: {rozumiem ten problem} | понимать что |
| {uczyć} | {kogo czego}: {uczę dzieci muzyki} | учить кого чему |
| {uczyć się} | {czego}: {uczę się pływania} | учиться чему |
| {słuchać} | {kogo, czego}: {słuchaj szefa} | слушать кого, что |
| {bronić} | {kogo, czego}: {bronić swoich praw} | защищать что |
| {pilnować} | {kogo, czego}: {pilnuję terminów} — слежу за сроками | следить за чем |
| {doświadczyć} | {czego}: {doświadczyć trudności} | испытать что |
| {udzielić} | {komu czego}: {udzielić klientowi rabatu} — предоставить клиенту скидку | предоставить что |
| {odmówić} | {komu czego}: {odmówił mi pomocy} | отказать в чём |
| {brakować} | {komu czego}: {brakuje nam ludzi} | не хватает чего |
| {ufać} | {komu}: {ufam ci} | доверять кому |
| {przyglądać się} | {komu, czemu}: {przyglądam się wynikom} | присматриваться к чему |
## Один глагол, разные предлоги
| Глагол | С одним | С другим |
| {zgadzać się} | {z kim}: {zgadzam się z szefem} | {na co}: {zgadzam się na wyjazd} |
| {starać się} | {o co}: {staram się o awans} | инфинитив: {staram się pomóc} |
| {polegać} | {na kim}: {polegam na zespole} — полагаюсь | {na czym}: {Problem polega na tym, że…} — состоит в том, что |
| {odpowiadać} | {za co}: {odpowiadam za sprzedaż} | {na co}: {odpowiadam na pytania} |
| {zależeć} | {od czego}: {to zależy od ceny} | {komu na czym}: {zależy mi na czasie} — мне важно время |
| {liczyć} | {na co}: {liczę na wsparcie} | {co}: {liczę pieniądze} |
| {wpływać} | {na co}: {wpływa na wynik} — влияет | {do czego}: {wpłynąć do portu} |
| {narzekać} | {na co}: {narzekać na hałas} — жаловаться | — |
| {rezygnować} | {z czego}: {rezygnuję z premii} | — |
| {skupić się} | {na czym}: {skupmy się na faktach} — сосредоточимся | — |
= {zgadzać się na} + винительный — разрешаю, принимаю условие; {zgadzać się z} + творительный — думаю так же.
## Творительный: управлять и заниматься
{kierować działem}, {zarządzać firmą}, {zajmować się reklamą}, {dysponować budżetem} — располагать бюджетом, {interesować się rynkiem}, {dzielić się wiedzą} — делиться знаниями, {posługiwać się komputerem} — пользоваться компьютером. Исключение для русского уха: {ryzykować} берёт винительный — {ryzykować karierę} — рисковать карьерой.
## Переговоры: пять ходов
| Ход | Фразы |
| открыть | {Cieszę się, że udało nam się spotkać.}, {Przejdźmy do rzeczy.} — Перейдём к делу. |
| предложить | {Proponujemy, żeby…}, {Co państwo powiedzą na…?} + винительный |
| уточнить | {Czy dobrze rozumiem, że…?}, {Co dokładnie ma pan na myśli?} |
| возразить | {Obawiam się, że to niemożliwe.}, {Trudno mi się z tym zgodzić.} |
| уступить | {Jesteśmy gotowi obniżyć cenę, pod warunkiem że…} |
| закрепить | {A zatem ustaliliśmy, że…}, {Prześlę podsumowanie mailem.} |
## Мини-диалог
— {Zależy nam na dostawie do piątku.}
— {Obawiam się, że to nierealne. Czy zgodziliby się państwo na poniedziałek?}
— {Zgadzamy się na poniedziałek, pod warunkiem że udzielą nam państwo rabatu.}
— {Mogę zaproponować pięć procent. Czy to państwu odpowiada?}
— {Tak, na takich warunkach możemy podpisać umowę.}
`,ex:[
["Кому и чего","Впишите слово в нужной форме.",[
XA("Szef odmówił mi ___. (podwyżka)","odmówić komu czego.","podwyżki"),
XA("Udzieliliśmy ___ rabatu. (klient)","udzielić komu czego.","klientowi"),
XA("Pilnuję ___ projektu. (termin, мн. ч.)","pilnować + родительный.","terminów"),
XA("Dziękuję ___ za rozmowę. (pani dyrektor)","dziękować komu: pani dyrektor.","pani dyrektor"),
XA("Brakuje nam ___. (doświadczenie)","brakować + родительный.","doświadczenia")]],
["Один глагол, два предлога","Выберите продолжение.",[
XO("Мне важно время: Zależy mi ___.","zależeć komu na + предложный.","na czasie","od czasu","na czas"),
XO("Всё зависит от цены: To zależy ___.","zależeć od + родительный.","od ceny","na cenie","z ceny"),
XO("Согласен на поездку: Zgadzam się ___.","zgadzać się na + винительный.","na wyjazd","z wyjazdem","o wyjazd"),
XO("Отвечаю за продажи: Odpowiadam ___.","odpowiadać za + винительный.","za sprzedaż","na sprzedaż","o sprzedaży"),
XO("Отказываюсь от премии: Rezygnuję ___.","rezygnować z + родительный.","z premii","od premii","premię")]],
["Ход в переговорах","Выберите подходящую фразу.",[
XO("Вежливо отказать","Мягкий отказ: obawiam się.","Obawiam się, że to niemożliwe.","Nie, bo nie.","Przejdźmy do rzeczy."),
XO("Закрепить договорённость","Итог: ustaliliśmy.","A zatem ustaliliśmy, że dostawa będzie w poniedziałek.","Co dokładnie ma pan na myśli?","Trudno mi się z tym zgodzić."),
XO("Уточнить мысль партнёра","Что Вы имеете в виду.","Co dokładnie ma pan na myśli?","Podpiszmy umowę.","Zależy nam na czasie.")]]]},
{g:[11,2,25],add:`
## Как разобрать длинное слово
Снимайте части по одной: приставку, корень, суффикс, окончание.
| Слово | Части | Смысл |
| {przedłużacz} | prze + dłuż (długi) + acz | удлинитель |
| {niedostępność} | nie + dostęp + n + ość | недоступность |
| {odświeżyć} | od + śwież + yć | обновить (страницу) |
| {współdzielenie} | współ + dzielenie | совместное использование |
| {ładowarka} | ładowa(ć) + arka | зарядное устройство |
| {bezużyteczny} | bez + użyteczny | бесполезный |
| {uzależnienie} | u + zależny + enie | зависимость |
Корень часто прячется за чередованием: {ręka} — {ręcznik} — полотенце; {droga} — {podróż}; {świeca} — {oświecenie}. Таблица чередований — в теме [[11|чередования]].
## Приставки: полный рабочий набор
| Приставка | Смысл | Пример |
| {na-} | на поверхность, накопить | {nakleić} — наклеить, {nagrać} — записать звук |
| {nad-}, {nade-} | сверх | {nadużyć} — злоупотребить, {nadesłać} — прислать |
| {o-}, {ob-} | вокруг | {obejść}, {ocenić} — оценить |
| {przy-} | присоединить, приблизить | {przyłączyć} — подключить |
| {s-}, {z-}, {ś-} | вместе, вниз, результат | {złączyć}, {ściągnąć} — скачать |
| {u-} | удалить, сделать | {usunąć} — удалить, {udostępnić} — предоставить доступ |
| {wz-}, {ws-} | вверх | {wzrosnąć} — вырасти |
| {za-} | закрыть, начать, поверх | {zablokować}, {zainstalować} |
| {współ-} | со- | {współpracować} — сотрудничать |
| {pół-} | полу- | {półautomatyczny} |
## Суффиксы: место, действие, человек, качество
| Суффикс | Что создаёт | Примеры |
| {-acz} | устройство, деятель | {odkurzacz} — пылесос, {tłumacz} — переводчик |
| {-arka} | машина | {zmywarka} — посудомойка, {wyszukiwarka} — поисковик |
| {-nia}, {-alnia}, {-ownia} | место | {pralnia} — прачечная, {drukarnia}, {siłownia} |
| {-isko} | место, грубость, величина | {lotnisko}, {boisko}, {ptaszysko} — птичище |
| {-ec}, {-owiec} | человек | {sportowiec}, {naukowiec} |
| {-anin}, {-czyk} | житель | {warszawianin}, {Kanadyjczyk} |
| {-stwo}, {-ctwo} | область, качество | {bezpieczeństwo}, {rolnictwo} — сельское хозяйство |
| {-owy}, {-ny}, {-ski} | прилагательное | {komputerowy}, {sieciowy} — сетевой, {miejski} |
| {-alny}, {-owalny} | возможность | {odnawialny} — возобновляемый |
## Женские названия профессий
| Модель | Примеры |
| {-ka} | {lekarka}, {nauczycielka}, {programistka} |
| {-ini}, {-yni} | {sprzedawczyni}, {wychowawczyni} — классный руководитель |
| {-owa}, {-anka} | {krawcowa} — портниха, {koleżanka} |
| {pani} + мужская форма | {pani inżynier}, {pani dyrektor}, {pani minister} |
| новые формы | {ministra}, {profesorka}, {psycholożka} |
Новые формы встречаются всё чаще, но в официальном письме безопаснее {pani minister}. Не склоняется в этом сочетании: {z panią dyrektor}.
## Уменьшительные: исключения
{pies} — {piesek}, {kwiat} — {kwiatek}, {nóż} — {nożyk}, {ręka} — {rączka} — ручка, {noga} — {nóżka}, {okno} — {okienko}, {ptak} — {ptaszek}, {głowa} — {główka}, {ucho} — {uszko}, {oko} — {oczko}, {kawa} — {kawka}. Чередования: k → cz, g → ż, ch → sz, o → ó. {Kawka} в кафе — дружелюбно; в письме клиенту — странно.
## Слова интернета
| Слово | Перевод | Слово | Перевод |
| {zalogować się} | войти в аккаунт | {wylogować się} | выйти |
| {pobrać}, {ściągnąć} | скачать | {przesłać} | переслать |
| {zaktualizować} | обновить | {usunąć} | удалить |
| {kliknąć w link} | нажать на ссылку | {udostępnić} | поделиться |
| {wyszukiwarka} | поисковик | {przeglądarka} | браузер |
| {załącznik} | вложение | {powiadomienie} | уведомление |
| {pamięć} | память | {ekran dotykowy} | сенсорный экран |
| {oprogramowanie} | программное обеспечение | {skrzynka odbiorcza} | папка «Входящие» |
{Kliknąć} берёт {w} + винительный или {na} + винительный: {kliknij w ikonę}, {kliknij na ikonę}. {Wejść na stronę} — зайти на сайт: {na} + винительный.
`,ex:[
["Приставка: выберите глагол","Какой глагол подходит?",[
XO("Muszę ___ stary plik, zajmuje miejsce.","Удалить: usunąć.","usunąć","dopisać","wzrosnąć"),
XO("Czy możesz ___ mi ten dokument?","Поделиться, открыть доступ.","udostępnić","rozebrać","wyrosnąć"),
XO("Proszę ___ aplikację z oficjalnego sklepu.","Скачать: pobrać.","pobrać","przebrać","zabrać się"),
XO("Od lat ___ z tą firmą.","współ- — со-.","współpracuję","przepracowuję się","wypracowuję")]],
["Из какого слова?","Впишите производное слово.",[
XA("miejsce, gdzie się pierze → ___","prać → pralnia.","pralnia"),
XA("urządzenie do zmywania naczyń → ___","-arka: zmywarka.","zmywarka"),
XA("mały kwiat → ___","-ek: kwiatek.","kwiatek"),
XA("mała ręka → ___","k → cz: rączka.","rączka"),
XA("mieszkaniec Warszawy → ___","-anin: warszawianin.","warszawianin"),
XA("kobieta, która sprzedaje → ___","sprzedawczyni.","sprzedawczyni")]],
["Смысл по частям","Выберите перевод.",[
XO("{uzależnienie}","zależny — зависимый.","зависимость","независимость","подчинённый"),
XO("{bezużyteczny}","bez + użyteczny.","бесполезный","бесплатный","безопасный"),
XO("{nadużyć}","nad- — сверх.","злоупотребить","использовать","недооценить"),
XO("{powiadomienie}","wiadomość — новость.","уведомление","напоминание о себе","вопрос")]]]},
{g:[18,24,16],add:`
## Четыре шага пересказа интервью
Исходная фраза актёра: {«Wczoraj skończyłem zdjęcia i jutro wracam do domu».}
- Кто говорил: актёр, значит «он».
- Глаголы: {skończyłem} — {skończył}, {wracam} — {wraca}.
- Время слов: {wczoraj} — {poprzedniego dnia}, {jutro} — {następnego dnia}.
- Результат: {Aktor powiedział, że poprzedniego dnia skończył zdjęcia i następnego dnia wraca do domu.}
Если пересказываете в тот же день, слова {wczoraj} и {jutro} можно оставить.
## Что меняется кроме глагола: таблица
| Прямая речь | Косвенная |
| {ja}, {mój} | {on}, {ona}, {jego}, {jej} |
| {ty}, {twój} | {ja}, {mój} — если говорили мне |
| {tutaj} | {tam} |
| {teraz} | {wtedy}, {w tamtej chwili} |
| {ten tydzień} | {tamten tydzień} |
| {za rok} | {rok później} |
| {rok temu} | {rok wcześniej} |
## Вопросы: частица czy и вопросительные слова
| Прямой вопрос | Косвенный |
| {Czy jest pan zadowolony?} | {Zapytała, czy jestem zadowolony.} |
| {Kiedy pan wraca?} | {Zapytała, kiedy wracam.} |
| {Dlaczego pani milczy?} | {Dziennikarz zapytał, dlaczego milczę.} |
| {Z kim pani pracuje?} | {Zapytał, z kim pracuję.} |
| {Co mam zrobić?} | {Zapytał, co ma zrobić.} |
{Czy} не опускают, запятая обязательна. Точка, а не вопросительный знак, если главная часть — утверждение.
## Глаголы речи: чем точнее, тем лучше
| Намерение | Глагол | Управление |
| сообщить | {oznajmić}, {poinformować} | {komu, że}; {kogo, że} |
| объяснить | {wyjaśnić}, {wytłumaczyć} | {komu, że}, {dlaczego} |
| добавить | {dodać}, {uzupełnić} | {że} |
| напомнить | {przypomnieć} | {komu, że}, {o czym} |
| предупредить | {ostrzec}, {uprzedzić} | {kogo, że}, {przed czym} |
| пригрозить | {zagrozić} | {komu, że}, {czym} |
| пожаловаться | {poskarżyć się} | {komu, na co}, {że} |
| согласиться | {zgodzić się} | {że}, {na co} |
| возразить | {sprzeciwić się}, {zaoponować} | {czemu} |
| отвергнуть | {odrzucić}, {zdementować} | {co}: {zdementować plotki} |
| намекнуть | {zasugerować}, {dać do zrozumienia} | {że} |
| признаться | {przyznać się} | {do czego}, {że} |
| извиниться | {przeprosić} | {kogo za co} |
{Zaprzeczyć} особенное: чему — дательный, {zaprzeczył oskarżeniom} — опроверг обвинения. {Oskarżyć o}, {podejrzewać o} — с винительным.
## Отрицание желания и сомнение
| Фраза | Союз |
| {Nie sądzę, żeby to było możliwe.} | после отрицания мнения — {żeby} |
| {Wątpię, czy zdąży.} | сомнение — {czy} |
| {Boję się, że się spóźnię.} | опасение — {że} |
| {Nie ma pewności, że przyjdzie.} | уверенность — {że} |
| {Zależy mi, żebyście wiedzieli prawdę.} | важно, чтобы — {żeby} |
| {Nie wierzę, żeby to napisał.} или {że to napisał} | оба, с {żeby} сомнение сильнее |
= После {żeby} глагол стоит в форме на -ł, но смысл может быть будущим: {Chcę, żebyś jutro przyszedł.}
## Дистанция: пять способов сказать «якобы»
{Podobno} — нейтрально, «говорят»; {rzekomo} — с недоверием; {jakoby} — книжное, «будто бы»; {ma} + инфинитив — «по слухам»; {według słów ministra} — по словам министра. Сравните: {Pisarka ma wydać nową książkę} — говорят, выпустит книгу; {Muszę wydać książkę} — должна.
## Образец
{W rozmowie z naszą redakcją pisarka przyznała, że początkowo nie zamierzała publikować tej książki. Podkreśliła, że bohaterka nie jest nią samą, choć zdradziła, że część wydarzeń naprawdę miała miejsce. Zapytana, czy planuje dalszy ciąg, odpowiedziała, że już go pisze, i poprosiła czytelników, żeby byli cierpliwi.}
Найдите три разных глагола речи, один косвенный вопрос и одну просьбу.
`,ex:[
["Передайте вопрос и приказ","Впишите одно слово.",[
XA("«Czy pani tu mieszka?» → Zapytał, ___ tu mieszkam.","Вопрос да/нет.","czy"),
XA("«Dlaczego pan milczy?» → Zapytała, ___ milczę.","Остаётся вопросительное слово.","dlaczego"),
XA("«Usiądźcie!» → Poprosił, ___ usiedli. (мы)","żebyśmy.","żebyśmy"),
XA("«Nie martw się!» → Powiedziała, ___ się nie martwił. (ja)","żebym.","żebym")]],
["Глагол речи и управление","Выберите правильную форму.",[
XO("Zaprzeczył ___.","zaprzeczyć + дательный.","oskarżeniom","oskarżenia","oskarżeń"),
XO("Przeprosił ___ za spóźnienie.","przeprosić kogo.","słuchaczy","słuchaczom","słuchaczami"),
XO("Ostrzegła ___ burzą.","ostrzec przed + творительный.","nas przed","nam o","nami od"),
XO("Poskarżył się ___ hałas.","poskarżyć się na + винительный.","na","o","za"),
XO("Polityk ___ plotki.","Опровергнуть: zdementować + винительный.","zdementował","zaprzeczył się","sprzeciwił")]],
["Сомнение и желание","Выберите союз.",[
XO("Nie sądzę, ___ to było możliwe.","После отрицания мнения.","żeby","bo","jak"),
XO("Wątpię, ___ zdąży.","Сомневаюсь, успеет ли.","czy","ponieważ","bo"),
XO("Boję się, ___ się spóźnię.","Опасение о факте.","że","czy","aby"),
XO("Pisarka ma wydać nową książkę.","mieć + инфинитив: чужое сообщение.","Говорят, писательница выпустит книгу.","Писательница обязана выпустить книгу.","У писательницы есть книга.")]]]},
{g:[13,26,20],add:`
## Характер: как описать полно и вежливо
| Качество | Плюс | Минус |
| общение | {towarzyski} — общительный | {zamknięty w sobie} — замкнутый |
| работа | {pracowity}, {sumienny} — добросовестный | {leniwy} — ленивый |
| деньги | {hojny} — щедрый | {skąpy}, {rozrzutny} — расточительный |
| ум | {bystry}, {rozsądny} — рассудительный | {naiwny}, {lekkomyślny} — легкомысленный |
| отношение | {życzliwy}, {wyrozumiały} — снисходительный | {złośliwy} — язвительный, {zawistny} — завистливый |
| слово | {uczciwy}, {szczery} — искренний | {obłudny} — лицемерный, {kłamliwy} |
| настроение | {pogodny} — жизнерадостный | {ponury} — мрачный, {marudny} — ворчливый |
| смелость | {odważny} — смелый | {tchórzliwy} — трусливый |
О недостатке говорят мягче: {Nie jest zbyt towarzyski.}, {Bywa złośliwa.}, {Trochę za dużo mówi.} Чтобы описать характер без прилагательного: {To człowiek, na którym można polegać.} — на него можно положиться.
## Управление слов характера
| Слово | Падеж | Пример |
| {dumny z} | родительный | {dumny z syna} |
| {zadowolony z} | родительный | {zadowolona z pracy} |
| {wściekły na} | винительный | {wściekły na sąsiada} |
| {zły na} | винительный | {zła na siebie} |
| {zakochany w} | предложный | {zakochany w Ani} |
| {zazdrosny o} | винительный | {zazdrosna o męża} |
| {uprzejmy dla} | родительный | {uprzejmy dla klientów} |
| {obojętny na} | винительный | {obojętny na krytykę} — равнодушный к критике |
| {skłonny do} | родительный | {skłonny do ustępstw} — склонный к уступкам |
| {rozczarowany} | творительный | {rozczarowany filmem} |
| {zdziwiony} | творительный | {zdziwiona odpowiedzią} |
| {zdolny do} | родительный | {zdolny do wszystkiego} |
## Идиомы: ещё одна порция
| Идиома | Дословно | Смысл |
| {mieć dwie lewe ręce} | две левые руки | быть неумелым |
| {siedzieć jak na szpilkach} | как на булавках | сидеть как на иголках |
| {złapać kogoś za słówko} | за словечко | поймать на слове |
| {robić dobrą minę do złej gry} | хорошая мина при плохой игре | делать вид, что всё хорошо |
| {wpaść jak śliwka w kompot} | как слива в компот | попасть впросак |
| {mieć węża w kieszeni} | змея в кармане | быть скупым |
| {kupić kota w worku} | кота в мешке | купить не глядя |
| {spać na pieniądzach} | спать на деньгах | быть богачом |
| {nie mieć zielonego pojęcia} | зелёного понятия | не иметь ни малейшего представления |
| {stanąć na głowie} | встать на голову | сделать всё возможное |
| {mieć słomiany zapał} | соломенный пыл | загораться и быстро остывать |
| {rzucać słowa na wiatr} | бросать слова на ветер | обещать впустую |
| {szukać dziury w całym} | искать дыру в целом | придираться |
| {być w siódmym niebie} | на седьмом небе | быть счастливым |
## Поговорки, которые узнают все
| По-польски | По-русски |
| {Gdzie kucharek sześć, tam nie ma co jeść.} | У семи нянек дитя без глаза |
| {Bez pracy nie ma kołaczy.} | Без труда не вытащишь рыбку из пруда |
| {Lepszy wróbel w garści niż gołąb na dachu.} | Лучше синица в руках, чем журавль в небе |
| {Jak sobie pościelesz, tak się wyśpisz.} | Что посеешь, то и пожнёшь |
| {Prawdziwych przyjaciół poznaje się w biedzie.} | Друзья познаются в беде |
| {Nie chwal dnia przed zachodem słońca.} | Цыплят по осени считают |
| {Apetyt rośnie w miarę jedzenia.} | Аппетит приходит во время еды |
| {Co kraj, to obyczaj.} | Что ни страна, то обычай |
## Когда идиома уместна
Условие первое: Вы уверены в форме, менять слова нельзя — {mieć muchy w nosie}, а не «mieć muchę w nosie». Второе: она подходит к стилю. {Nie mój cyrk, nie moje małpy} — друзьям, но не начальнику. Третье: одна на абзац. На экзамене идиому можно ввести словами {jak mówi przysłowie…} — как говорит пословица — и {jak to się mówi…}.
## Чувства глаголами
{wściekać się na} + винительный — злиться; {wstydzić się} + родительный — стыдиться; {cieszyć się z} + родительный — радоваться; {martwić się o} + винительный — беспокоиться; {tęsknić za} + творительный — скучать; {zazdrościć} + дательный и родительный — завидовать; {współczuć} + дательный — сочувствовать; {podziwiać} + винительный — восхищаться.
`,ex:[
["Характер: выберите слово","Какой это человек?",[
XO("Nigdy nie spóźnia się i zawsze kończy pracę na czas.","sumienny — добросовестный.","sumienny","rozrzutny","ponury"),
XO("Wydaje pieniądze bez zastanowienia.","Расточительный.","rozrzutny","skąpy","szczery"),
XO("Chętnie wybacza błędy innym.","Снисходительный.","wyrozumiały","złośliwy","zawistny"),
XO("Boi się wszystkiego.","Трусливый.","tchórzliwy","odważny","pogodny")]],
["Падеж после прилагательного","Впишите слово в нужной форме.",[
XA("Jest zakochany w ___. (Kasia)","zakochany w + предложный: Kasi.","Kasi"),
XA("Rodzice są dumni z ___. (syn)","dumny z + родительный.","syna"),
XA("Nie bądź zły na ___! (brat)","zły na + винительный.","brata"),
XA("Była zdziwiona ___. (odpowiedź)","zdziwiony + творительный.","odpowiedzią"),
XA("Bardzo tęsknię za ___. (rodzina)","tęsknić za + творительный.","rodziną")]],
["Идиомы и пословицы","Выберите смысл.",[
XO("{siedzieć jak na szpilkach}","Ждать с нетерпением или тревогой.","сидеть как на иголках","сидеть удобно","носить туфли на шпильке"),
XO("{mieć węża w kieszeni}","О скупом человеке.","быть скупым","быть опасным","быть бедным"),
XO("{szukać dziury w całym}","О придирчивом.","придираться","искать клад","чинить вещи"),
XO("{mieć słomiany zapał}","Быстро загорается и остывает.","быстро терять интерес","быть очень сильным","любить деревню"),
XO("{Nie chwal dnia przed zachodem słońca.}","Не радуйся раньше времени.","Цыплят по осени считают.","Утро вечера мудренее.","Поздно не значит никогда.")]]]},
{g:[12,18,26],add:`
## Порядок слов: где новое, там ударение
Фраза строится от известного к новому. Проверьте вопросом: на что отвечает конец?
| Вопрос | Ответ |
| {Kto zadzwonił?} | {Zadzwoniła Marta.} |
| {Co zrobiła Marta?} | {Marta zadzwoniła.} |
| {Do kogo zadzwoniła Marta?} | {Marta zadzwoniła do szefa.} |
| {Kiedy Marta zadzwoniła?} | {Marta zadzwoniła wczoraj.} |
Если ударное слово нужно в начале, помогает {to}: {To Marta zadzwoniła.} — Это Марта позвонила. {To właśnie wczoraj…} — Именно вчера…
## Безударные слова: где им место
| Слово | Место | Пример |
| {się}, {mi}, {ci}, {mu}, {go} | после первого ударного слова | {Wczoraj go widziałem.} |
| два сразу: дательный, потом винительный | {mu go}, {ci je} | {Dałem mu go wczoraj.} |
| {się} и местоимение | {mi się}, {ci się} | {Podoba mi się.} |
| частица {by} | после союза или у глагола | {Gdybym…}, {Chętnie bym…} |
| {no}, {to}, {przecież} | в начале или после первого слова | {No przecież mówiłam!} |
В конце фразы безударные слова звучат неестественно: {Bardzo mi się podoba}, а не «Bardzo podoba się mi».
Не разрывайте {się} и глагол слишком большим числом слов: {Kiedy się wreszcie spotkamy?} — хорошо.
## Частицы и слова-настроения
| Частица | Оттенок | Пример |
| {właśnie} | именно, как раз | {Właśnie o to chodzi.} — Именно в этом дело. |
| {no} | ну, усиливает | {No chodź już!} |
| {przecież} | ведь | {Przecież to oczywiste.} |
| {chyba} | наверное | {Chyba nie przyjdzie.} |
| {akurat} | как раз; с иронией «как же» | {Akurat ci uwierzę!} — Так я тебе и поверил! |
| {dopiero} | лишь, только | {Dopiero wtedy zrozumiałem.} |
| {wręcz} | прямо-таки | {wręcz przeciwnie} — совсем наоборот |
| {jednak} | всё-таки | {Jednak przyszedł.} |
| {raczej} | скорее | {Raczej nie.} |
| {ledwo} | едва | {Ledwo zdążyłam.} |
| {byle} | первый попавшийся, лишь бы | {byle co} — ерунда |
| {niech} | пусть | {Niech tak będzie.} — Пусть так. |
| {oby} | лишь бы | {Oby jutro nie padało!} |
## Официальный, нейтральный, разговорный: расширенный словарь
| Разговорное | Нейтральное | Официальное |
| {dostać} | {otrzymać} | {uzyskać} |
| {dać} | {przekazać} | {udostępnić}, {przedłożyć} |
| {kupić} | {kupić} | {nabyć} |
| {wziąć udział} | {uczestniczyć} | {partycypować} |
| {za dużo} | {zbyt wiele} | {nadmiernie} |
| {wtedy} | {wówczas} | {w tym czasie} |
| {teraz} | {obecnie} | {aktualnie}, {na chwilę obecną} |
| {bo} | {ponieważ} | {albowiem}, {jako że} |
| {chciałbym} | {proszę o} | {zwracam się z prośbą o} |
| {spóźnić się} | {opóźnić} | {nie dotrzymać terminu} — нарушить срок |
| {zapłacić} | {opłacić} | {uregulować należność} — погасить задолженность |
| {skończyć} | {zakończyć} | {dokonać zamknięcia} |
Лишние длинные слова тексту не идут: официальное не значит запутанное. {W dniu wczorajszym} хуже, чем {wczoraj}.
## Официальное письмо: каркас целиком
{Szanowna Pani, w nawiązaniu do naszej rozmowy z dnia trzeciego marca przesyłam w załączeniu poprawioną ofertę. Uwzględniliśmy Państwa uwagi dotyczące terminu dostawy. Czy byłaby Pani uprzejma potwierdzić przyjęcie warunków do piątku? W razie pytań pozostaję do dyspozycji. Z poważaniem, Paweł Rogala}
| Элемент | Фраза |
| связь с предыдущим | {w nawiązaniu do}, {w odpowiedzi na} |
| цель | {zwracam się z prośbą o}, {informuję, że} |
| вложение | {w załączeniu}, {w załączniku} |
| вежливый вопрос | {Czy byłby Pan uprzejmy…?} |
| готовность помочь | {pozostaję do dyspozycji} |
| прощание | {z poważaniem}, {łączę wyrazy szacunku} |
## Ошибки смешения стилей
- «Hej, szanowny panie dyrektorze!» — обращение из двух разных стилей.
- «Proszę o pilną odpowiedź, dzięki!» — {dzięki} не подходит к {proszę o pilną odpowiedź}.
- «Dokonałem zjedzenia obiadu» — канцелярит в быту: {Zjadłem obiad.}
`,ex:[
["Порядок слов","Выберите фразу, где слова стоят естественно.",[
XO("Мне очень нравится эта квартира.","mi się стоит вместе и не в конце.","Bardzo mi się podoba to mieszkanie.","Mi się bardzo podoba to mieszkanie.","Bardzo podoba to mieszkanie mi się."),
XO("Вчера я его видел.","Безударное go — после первого слова.","Wczoraj go widziałem.","Go widziałem wczoraj.","Wczoraj widziałem jego się."),
XO("На вопрос «Кто звонил?»","Новое — в конце.","Zadzwoniła Marta.","Marta zadzwoniła wczoraj do szefa.","To zadzwoniła."),
XO("Я дал ему его вчера. (телефон)","Сначала дательный, потом винительный.","Dałem mu go wczoraj.","Go dałem mu wczoraj.","Mu dałem go wczoraj.")]],
["Частица по смыслу","Впишите частицу.",[
XA("___ o to chodzi! (именно)","właśnie.","Właśnie"),
XA("___ ci uwierzę! (с иронией: как же)","akurat.","Akurat"),
XA("Nie jest nudno, ___ przeciwnie. (совсем наоборот)","wręcz przeciwnie.","wręcz"),
XA("___ zdążyłam na pociąg. (едва)","ledwo.","Ledwo","Ledwie")]],
["Официальный вариант","Выберите замену.",[
XO("Dostałem Pana mail. → официально","dostać → otrzymać.","Otrzymałem Pana wiadomość.","Dostałem Pana maila.","Załatwiłem Pana mail."),
XO("Nie zapłaciliście faktury. → официально","uregulować należność.","Należność nie została uregulowana.","Nie ma kasy za fakturę.","Faktura śpi."),
XO("Mogę pomóc w razie czego. → официально","pozostaję do dyspozycji.","Pozostaję do dyspozycji.","Jestem na zawołanie.","Dzwońcie, jak coś.")]]]},
{g:[18,26,13],add:`
## Тезис: с чего начинается рассуждение
Тезис — одно предложение, с которым можно спорить. Проверка: можно ли сказать «Не согласен»?
| Слабо | Сильно |
| {Telefony są ważne.} | {Szkoła powinna zakazać telefonów na lekcjach.} |
| {Dużo się mówi o ekologii.} | {Opłaty za plastik skłaniają ludzi do zmiany nawyków.} |
| {Praca zdalna ma wady i zalety.} | {Praca zdalna sprawdza się tylko w niektórych zawodach.} |
Тему в вопросе разворачивайте в ответ: {Czy szkoła powinna uczyć gotowania?} — {Uważam, że nauka gotowania powinna znaleźć się w programie szkoły podstawowej.}
## Довод строится из четырёх частей
| Часть | Вопрос | Образец |
| утверждение | что? | {Po pierwsze, uczniowie lepiej się koncentrują.} |
| объяснение | почему? | {Telefon co chwilę odciąga ich uwagę.} |
| пример | когда? у кого? | {W szkole mojej córki po wprowadzeniu zakazu poprawiły się oceny.} |
| связь с тезисом | ну и что? | {Dlatego zakaz sprzyja nauce.} |
Без объяснения довод — это лозунг. Без примера он абстрактен. Без связки читатель не понимает, что доказано.
## Чужой довод: как признать и ответить
| Ход | Фраза |
| привести | {Przeciwnicy takiego rozwiązania twierdzą, że…} |
| признать часть | {Można się zgodzić, że…}, {Co prawda…} |
| ответить | {Nie zmienia to jednak faktu, że…}, {Argument ten pomija…} |
| вернуться к тезису | {Tym bardziej uważam, że…} |
## Словарь рассуждения
| Нужно | Фразы |
| мнение | {uważam}, {sądzę}, {jestem przekonany, że}, {w mojej opinii}, {stoję na stanowisku, że} |
| довод | {argument przemawia za} + творительный, {kolejny powód}, {warto podkreślić, że} |
| причина | {wynika to z} + родительный, {przyczyną jest} |
| следствие | {prowadzi to do} + родительный, {w rezultacie}, {skutkiem tego} |
| уступка | {mimo to}, {niemniej jednak}, {choć} |
| пример | {na przykład}, {za przykład może posłużyć} + именительный |
| обобщение | {jak widać}, {na podstawie powyższych argumentów}, {podsumowując} |
{Wynika z} — «следует из»: {Z badań wynika, że…} — из исследований следует, что… {Skłaniać do} — подталкивать к: {To skłania do refleksji.}
## Управление, которое проверяют в сочинении
{przeciwko} + дательный: {przeciwko zakazowi}; {sprzeciwiać się} + дательный: {sprzeciwiać się zmianom}; {popierać} + винительный: {popieram ten pomysł}; {opowiadać się za} + творительный: {opowiadam się za zmianą}; {zmusić do} + родительный; {zachęcić do} + родительный; {zakazać} + родительный: {zakazać używania}; {pozwolić na} + винительный: {pozwolić na wyjątki}; {uczyć} + родительный: {uczyć samodzielności}.
## Обезличить текст
Рассуждение строят не на «я», а на обобщении: {warto}, {należy}, {można zauważyć}, {trudno się nie zgodzić}. Одно-два личных слова допустимы в тезисе и выводе. Живой язык — {się} и безличное: {Coraz częściej mówi się o…}
## Образец абзаца целиком
{Kolejnym argumentem przemawiającym za nauką gotowania w szkole jest zdrowie. Dzieci, które potrafią przygotować prosty posiłek, rzadziej sięgają po gotowe produkty. Świadczy o tym przykład mojej siostrzenicy: po kilku zajęciach zaczęła sama robić śniadania i polubiła warzywa. Co prawda przygotowanie takich lekcji wymaga nakładów, jednak w dłuższej perspektywie są one tańsze niż leczenie skutków złej diety.}
Структура: довод, объяснение, пример, уступка, ответ.
## Частые ошибки в сочинении
| Ошибка | Верно |
| «uważam że» без запятой | {Uważam, że…} |
| «dlatego że» в значении «поэтому» | {dlatego} |
| «sprzeciwiam się zakaz» | {sprzeciwiam się zakazowi} |
| «większość ludzi uważają» | {większość ludzi uważa} |
| «jest dużo problemów, które muszą zostać rozwiązani» | {muszą zostać rozwiązane} |
| «ja uważam» каждые два слова | {moim zdaniem}, {warto}, {można} |
`,ex:[
["Части довода","Что это: утверждение, объяснение, пример или связь с тезисом?",[
XO("{Dlatego uważam, że zakaz jest potrzebny.}","Слово dlatego возвращает к тезису.","связь с тезисом","пример","объяснение"),
XO("{W szkole mojego syna po takiej zmianie poprawiły się oceny.}","Конкретный случай.","пример","утверждение","уступка"),
XO("{Telefon co chwilę odciąga uwagę ucznia.}","Отвечает на вопрос «почему?».","объяснение","связь с тезисом","пример"),
XO("{Po pierwsze, uczniowie lepiej się koncentrują.}","Первый довод в тексте.","утверждение","пример","уступка")]],
["Управление в сочинении","Выберите правильную форму.",[
XO("Jestem przeciwko ___.","przeciwko + дательный.","zakazowi","zakazu","zakaz"),
XO("Opowiadam się ___ zmianą.","opowiadać się za + творительный.","za","o","na"),
XO("Szkoła powinna uczyć ___.","uczyć + родительный.","samodzielności","samodzielność","samodzielnością"),
XO("Większość ludzi ___ ten pomysł.","większość + единственное число.","popiera","popierają","popieracie"),
XO("Z badań ___, że dzieci śpią za krótko.","Следует из: wynika.","wynika","wynikają","wynik")]],
["Найдите ошибку","Выберите правильный вариант.",[
XO("Dlatego że to drogie, nie kupię.","«Поэтому» и «потому что».","To drogie, dlatego nie kupię.","To drogie, dlatego że nie kupię.","Dlatego to drogie nie kupię."),
XO("Sprzeciwiam się zakaz.","sprzeciwiać się + дательный.","Sprzeciwiam się zakazowi.","Sprzeciwiam się zakazu.","Sprzeciwiam zakazowi."),
XO("Uważam że warto.","Перед że запятая.","Uważam, że warto.","Uważam że, warto.","Uważam warto."),
XO("To prowadzi zmiany.","prowadzić do + родительный.","To prowadzi do zmian.","To prowadzi na zmiany.","To prowadzi zmianom.")]]]},
{g:[26,9,4],add:`
## Как узнать жанр по первым словам задания
| Слова задания | Жанр |
| {napisz ogłoszenie}, {chcesz sprzedać} | объявление |
| {zaproś}, {organizujesz przyjęcie} | приглашение |
| {złóż życzenia} | поздравление |
| {nie jesteś zadowolony}, {towar jest wadliwy} | жалоба |
| {poproś o wsparcie}, {zwróć się do firmy} | просьба |
| {zachęć}, {zareklamuj} | реклама |
| {podziękuj}, {wyraź wdzięczność} | благодарность |
| {list do redakcji} — письмо в редакцию | мнение с обращением |
## Приглашение: официальное и дружеское
| Часть | Официально | Дружески |
| обращение | {Szanowni Państwo,} | {Cześć, Olu!} |
| кто зовёт | {Zarząd Fundacji ma zaszczyt zaprosić…} | {Robię imprezę…} |
| куда | {na uroczyste otwarcie wystawy} | {na urodziny} |
| когда и где | {które odbędzie się w dniu 5 maja o godz. 18.00} | {w sobotę o ósmej, u mnie} |
| просьба ответить | {Uprzejmie prosimy o potwierdzenie przybycia do…} | {Daj znać, czy będziesz!} |
| подпись | {Z wyrazami szacunku} | {Całuję}, {Pozdrawiam} |
{Zaprosić na} + винительный события: {na wystawę}, {na obiad}; {do} + родительный места: {do restauracji}, {do Krakowa}. Предлоги путать нельзя: {zapraszam na kolację do nas do domu}.
## Объявление и реклама: приёмы короткого текста
| Приём | Объявление | Реклама |
| начало | {Sprzedam}, {Oddam w dobre ręce} — отдам в хорошие руки, {Szukam}, {Zatrudnię} | вопрос: {Masz dość korków?} |
| сведения | цена, размер, состояние: {w stanie bardzo dobrym} | одна главная выгода |
| призыв | {Kontakt po szesnastej} | {Zadzwoń już dziś!}, {Nie czekaj!} |
| добавить | {Cena do uzgodnienia} — цена договорная | {Pierwsza wizyta gratis!} |
В объявлении глаголы опускают ради краткости: {Mieszkanie dwupokojowe do wynajęcia od czerwca, blisko metra.} Рекламу строят на повелительном наклонении: {spróbuj}, {odkryj}, {zaufaj}. Приказ смягчает обещание выгоды.
## Просьба о поддержке: по абзацам
- Кто мы: {Jesteśmy fundacją, która od pięciu lat…}
- О чём просим: {Zwracamy się z prośbą o dofinansowanie…}
- Почему: {Dzięki Państwa pomocy trzydzieścioro dzieci pojedzie…}
- Что взамен: {W zamian umieścimy logo firmy…}
- Надежда и контакт: {Liczymy na pozytywne rozpatrzenie prośby.}
Формула {zwracać się z prośbą o} требует винительного: {o dofinansowanie}, {o zgodę}, {o wsparcie}. {Rozpatrzyć} — рассмотреть, {rozpatrzenie} — рассмотрение.
## Жалоба: спокойно и по делу
| Часть | Фраза |
| что куплено | {Dnia dziesiątego marca zakupiłem w Państwa sklepie…} |
| недостаток | {Po tygodniu okazało się, że…}, {Towar jest niezgodny z umową.} |
| требование | {Domagam się wymiany towaru / zwrotu pieniędzy / obniżenia ceny.} |
| срок | {Oczekuję odpowiedzi w ciągu czternastu dni.} |
| приложение | {W załączeniu przesyłam kopię paragonu.} |
Не «Państwo mnie oszukali!», а {Czuję się wprowadzony w błąd.} — Я введён в заблуждение. Эмоции в жалобе снижают её силу и оценку на экзамене.
Исключение: {domagać się} и {żądać} берут родительный: {żądam zwrotu}, {domagam się wyjaśnień}.
## Поздравления: готовые пожелания
| Повод | Пожелания |
| день рождения | {Wszystkiego najlepszego!}, {dużo zdrowia, szczęścia i spełnienia marzeń} |
| свадьба | {wszystkiego dobrego na nowej drodze życia} |
| Рождество | {zdrowych i spokojnych Świąt} |
| Новый год | {pomyślności w Nowym Roku} — благополучия |
| экзамен | {powodzenia!}, {trzymam kciuki} |
| болезнь | {szybkiego powrotu do zdrowia} |
| соболезнование | {Proszę przyjąć wyrazy współczucia.} |
Всё, что желают, — в родительном: {życzę Ci udanego urlopu}. Прилагательные согласуются: {zdrowych i spokojnych Świąt} — {Świąt} множественное.
## Благодарность
{Dziękuję za} + винительный: {za pomoc}, {za gościnę} — за гостеприимство, {za zaproszenie}. Кому — дательный: {Dziękuję Pani}. Сильнее: {Serdecznie dziękuję}, {Jestem Państwu ogromnie wdzięczny za…}, {Trudno wyrazić słowami, jak bardzo…}. {Podziękowania} — «благодарности» в конце текста.
`,ex:[
["Формулы жанров","Впишите слово в нужной форме.",[
XA("Zapraszamy na ___ wystawy. (otwarcie)","zaprosić na + винительный.","otwarcie"),
XA("Zwracamy się z ___ o dofinansowanie. (prośba)","zwracać się z + творительный.","prośbą"),
XA("Domagam się ___ pieniędzy. (zwrot)","domagać się + родительный.","zwrotu"),
XA("Życzę Państwu ___ Świąt! (spokojny)","Родительный множественного: spokojnych.","spokojnych"),
XA("Liczymy na pozytywne ___ prośby. (rozpatrzyć)","Имя действия на -enie.","rozpatrzenie")]],
["Правильный стиль","Выберите фразу.",[
XO("Жалоба на испорченный товар","Спокойный тон, факт и требование.","Towar jest niezgodny z umową, dlatego domagam się wymiany.","Jesteście oszustami i wszystkim o tym powiem!","Trochę mi się nie podoba ten towar, może coś zrobicie?"),
XO("Объявление о сдаче квартиры","do wynajęcia — сдаётся.","Mieszkanie dwupokojowe do wynajęcia od czerwca.","Uprzejmie informuję, iż mieszkanie jest puste.","Masz dość małych mieszkań?"),
XO("Реклама кафе","Выгода и призыв.","Zapraszamy na poranną kawę! Drugi kubek gratis!","Zwracam się z prośbą o przyjście.","W kawiarni jest kawa."),
XO("Соболезнование","wyrazy współczucia.","Proszę przyjąć wyrazy współczucia.","Wszystkiego najlepszego!","Trzymam kciuki!")]],
["Предлог","Выберите правильный вариант.",[
XO("Zapraszam na kolację ___.","Место: do.","do restauracji","na restaurację","w restaurację"),
XO("Dziękuję ___ gościnę.","dziękować za + винительный.","za","o","na"),
XO("Z okazji ___ życzymy zdrowia.","z okazji + родительный.","ślubu","ślubem","ślub"),
XO("Oczekuję odpowiedzi ___ czternastu dni.","w ciągu — в течение.","w ciągu","za ciąg","w czas do")]]]},
{g:[18,17,16],add:`
## Слушание: что делать до записи
За секунды до звука прочитайте вопросы и спросите себя: кого, где, когда спрашивают? Подчеркните имена, числа и отрицания. Вы заранее знаете, что ловить.
| Шаг | Что делать |
| 1. до записи | прочесть вопросы, предположить тему |
| 2. первое звучание | понять тему и порядок, отметить уверенные ответы |
| 3. между звучаниями | решить, где слушать внимательно |
| 4. второе звучание | проверить цифры, имена, отрицания |
| 5. после | не оставлять пустых клеток |
Записывайте не фразы, а опоры: число, имя, стрелка. {Janek → Gdańsk, 3 lata}.
## Что в длинной передаче указывает структуру
| Фраза ведущего | Что будет дальше |
| {Naszym gościem jest…} | представление |
| {Zacznijmy od…} | первая тема |
| {Przejdźmy teraz do…} | новая тема |
| {Wróćmy na chwilę do…} | возврат |
| {A co z…?} | вопрос с противопоставлением |
| {Na koniec zapytam o…} | последний вопрос |
| {Dziękuję za rozmowę.} | конец |
Смена темы — смена вопроса в задании. Если потеряли нить, дождитесь следующего указателя и продолжайте оттуда.
## Чтение: маршрут по тексту с пропусками
- Прочитайте текст целиком, пропуская пробелы.
- Посмотрите на слово перед пробелом и после него: союз, род, предлог.
- Предложения-вставки начинаются с {ten}, {taki}, {dlatego}, {jednak}, {potem}: ищите в тексте, к чему они отсылают.
- Подставьте и перечитайте три предложения подряд. Логика не должна сломаться.
Пример: перед пробелом {Wielu mieszkańców protestowało.}, вставка {Ich sprzeciw nie pomógł.} — {ich} отсылает к {mieszkańców}.
## Перефразирование: таблица замен
| В тексте | В утверждении |
| {nie sposób} | {nie można} |
| {rzadko kto}, {mało kto} | {prawie nikt} |
| {nie brakuje} | {jest dużo} |
| {ledwie} | {zaledwie}, {tylko} |
| {lada dzień} — со дня на день | {już niedługo} |
| {po raz pierwszy} | {nigdy wcześniej} |
| {od czasu do czasu} | {czasami} |
| {na własną rękę} — самостоятельно | {bez pomocy} |
| {w zamian za} | {jako zapłatę} |
| {mieć na koncie} | {osiągnąć} — о достижениях |
| {przypaść do gustu} — прийтись по вкусу | {spodobać się} |
| {wziąć pod uwagę} | {uwzględnić} |
| {zrezygnować z} | {nie korzystać} |
| {wbrew temu, co się mówi} | {wcale nie} |
## Количество: слова, которые меняют ответ
| Слово | Значение |
| {co najmniej}, {minimum} | не меньше |
| {co najwyżej}, {najwyżej} | не больше |
| {blisko}, {niemal} | почти, меньше |
| {ponad}, {przeszło} | больше |
| {połowa z nich} | 50 % |
| {jedna trzecia} | около 33 % |
| {zdecydowana większość} | гораздо больше половины |
| {znikomy odsetek} | ничтожная доля |
| {dwukrotnie} | в два раза |
Пример: в тексте {blisko tysiąc osób}, в утверждении {ponad tysiąc osób}. Ответ NIE.
## NIE или BI: алгоритм
| Вопрос | Ответ |
| Текст утверждает это же другими словами? | TAK |
| Текст утверждает обратное? | NIE |
| Текст говорит на эту тему, но именно этого не сообщает? | BI |
Пример. Текст: {Panele słoneczne zamontowano na dachu szkoły w ubiegłym roku.}
- {Szkoła ma panele na dachu.} — TAK.
- {Panele działają od pięciu lat.} — NIE.
- {Panele kosztowały pół miliona złotych.} — BI: цену не назвали.
Главная ошибка — додумать BI до TAK или NIE. Не добавляйте то, что Вы знаете из жизни.
## Слово из четырёх: сочетаемость
| Сочетание | Перевод |
| {podjąć decyzję} | принять решение |
| {odnieść sukces} | добиться успеха |
| {ponieść stratę} | понести убыток |
| {wywołać dyskusję} | вызвать дискуссию |
| {zwrócić uwagę na} | обратить внимание на |
| {wziąć udział w} | принять участие в |
| {spełniać wymagania} | соответствовать требованиям |
| {zawrzeć umowę} | заключить договор |
| {stawiać pytania} | ставить вопросы |
| {robić wrażenie} | производить впечатление |
Русская привычка обманывает: успех не «достигают», а {odnoszą}. «Обратить внимание» — {zwrócić}, а не «obrócić».
`,ex:[
["NIE или BI?","Прочитайте предложение и ответьте.",[
XO("Текст: {Biblioteka działa od dwóch lat i jest otwarta siedem dni w tygodniu.} Утверждение: {W niedzielę biblioteka jest zamknięta.}","Семь дней, значит и в воскресенье.","NIE","TAK","BI"),
XO("Текст: {Koncert obejrzało blisko trzysta osób.} Утверждение: {Bilety na koncert były drogie.}","О цене ни слова.","BI","NIE","TAK"),
XO("Текст: {Mało kto pamięta ten zwyczaj.} Утверждение: {Prawie nikt nie pamięta tego zwyczaju.}","mało kto — почти никто.","TAK","NIE","BI"),
XO("Текст: {Z paneli korzysta ponad połowa mieszkańców.} Утверждение: {Panele ma mniej niż połowa mieszkańców.}","ponad — больше.","NIE","TAK","BI")]],
["Сочетаемость","Выберите глагол.",[
XO("Firma ___ duży sukces.","odnieść sukces.","odniosła","zrobiła","wzięła"),
XO("Musimy ___ decyzję do jutra.","podjąć decyzję.","podjąć","zrobić","wziąć"),
XO("Film ___ na mnie wielkie wrażenie.","zrobić wrażenie.","zrobił","podjął","odniósł"),
XO("Obie strony ___ umowę.","zawrzeć umowę.","zawarły","zrobiły","odniosły"),
XO("Autor ___ uwagę na problem.","zwrócić uwagę na.","zwraca","obraca","kładzie")]],
["Синонимы из текста","Выберите фразу с тем же смыслом.",[
XO("Ten pomysł przypadł mi do gustu.","Понравился.","Ten pomysł mi się spodobał.","Ten pomysł był niesmaczny.","Nie rozumiem tego pomysłu."),
XO("Zrobiła to na własną rękę.","Самостоятельно.","Zrobiła to bez niczyjej pomocy.","Zrobiła to ręcznie.","Zrobiła to dla siebie."),
XO("Sklep otworzą lada dzień.","Вот-вот.","Sklep otworzą już niedługo.","Sklep jest otwarty codziennie.","Sklep otworzą za rok.")]]]},
{g:[18,24,13],add:`
## Пять минут подготовки: как их распределить
| Минута | Дело |
| 1 | выбрать тему монолога и записать тезис |
| 2 | два довода и пример к каждому |
| 3 | фотографии: общая тема, сходства, различия |
| 4 | текст: мысль автора и своё мнение |
| 5 | слова-связки и трудная форма, которую хотите сказать |
Пишите ключевые слова, а не предложения. Читать с листа нельзя, да и звучит неестественно.
## Несколько фотографий: сравнение
| Шаг | Фразы |
| объединить | {Wszystkie zdjęcia łączy motyw…} + родительный, {Na każdym z tych zdjęć widać…} |
| сходство | {Podobnie jak na pierwszym…}, {Wspólną cechą jest…} |
| различие | {W odróżnieniu od…} + родительный, {Natomiast na trzecim…} |
| предположение | {Można przypuszczać, że…}, {Wydaje się, że…} |
| обобщить | {Te fotografie skłaniają do refleksji nad…} + творительный |
| личное | {Najbliższe jest mi zdjęcie, na którym…} |
Если снимки спорят друг с другом, скажите об этом: {Pierwsze zdjęcie pokazuje ideał, a trzecie rzeczywistość.} — Первое показывает идеал, а третье — реальность.
## Комментарий к тексту: формула на две минуты
| Ход | Пример |
| о чём текст | {Tekst dotyczy samotności osób starszych.} |
| мысль автора | {Autor twierdzi, że to nie wina rodzin, lecz organizacji miast.} |
| моё отношение | {Zgadzam się z nim tylko częściowo.} |
| довод | {Z jednej strony…, z drugiej jednak…} |
| опыт | {Moja babcia mieszka sama, ale…} |
| вывод | {Dlatego rozwiązaniem mogłyby być…} |
{Dotyczyć} + родительный; {poruszać problem} + родительный; {krytykować} + винительный; {zwracać uwagę na} + винительный; {odwoływać się do} + родительный — ссылаться на.
## Согласиться и возразить: градации
| Степень | Фраза |
| полное согласие | {W pełni się z tym zgadzam.}, {Nic dodać, nic ująć.} |
| частичное | {Zgadzam się, ale z jednym zastrzeżeniem.} — с одной оговоркой |
| сомнение | {Nie jestem do końca przekonany.} |
| мягкое несогласие | {Pozwolę sobie nie zgodzić się.} |
| решительное | {Stanowczo się temu sprzeciwiam.} |
{Zastrzeżenie} — оговорка. {Mieć zastrzeżenia do} + родительный — иметь замечания.
## Вопросы комиссии: как отвечать развёрнуто
Не «Tak» или «Nie», а ответ, причина, пример. {Czy lubi pani czytać?} — {Tak, chociaż mam na to coraz mniej czasu. Ostatnio słucham książek w tramwaju.}
| Ситуация | Фраза |
| не понял вопрос | {Czy mogłaby pani powtórzyć pytanie?} |
| уточнить слово | {Co pan rozumie przez «sukces»?} |
| выиграть время | {To ciekawe pytanie. Sądzę, że…} |
| нет мнения | {Nie mam na ten temat wyrobionego zdania, ale…} |
| переформулировать | {Inaczej mówiąc…}, {Innymi słowy…} |
| завершить | {To chyba wszystko, co chciałbym powiedzieć.} |
{Wyrobione zdanie} — сложившееся мнение. Не извиняйтесь за язык: {Przepraszam, mój polski jest słaby} отнимает у Вас баллы и внимание комиссии.
## Живая речь: паузы и связки
Говорите {no więc}, {to znaczy}, {właściwie}, {szczerze mówiąc}, но не после каждого слова. Слишком много {no} и {tak jakby} — та же слабость, что «ну» и «как бы» по-русски. Лучше короткая тишина.
## Три ошибки, которые слышны сразу
- Согласование: {te zdjęcia pokazują}, а не «te zdjęcia pokazuje».
- Управление: {opisać zdjęcie}, {mówić o zdjęciu}, {przyglądać się zdjęciu}.
- Ударение: на предпоследний слог. Исключения — слова на -yka, -ika вроде {muzyka}, {fabryka}, {polityka}: в тщательной речи ударение на третий от конца слог. То же с формами {zrobiliśmy}, {zrobilibyśmy}: ударный слог сохраняется там, где он в {zrobili}.
`,ex:[
["Сравнить и объединить","Впишите слово.",[
XA("Wszystkie zdjęcia ___ motyw podróży. (объединяет)","łączyć: motyw łączy.","łączy"),
XA("W odróżnieniu ___ pierwszego zdjęcia, drugie jest smutne.","w odróżnieniu od.","od"),
XA("Te fotografie skłaniają do refleksji nad ___. (czas)","nad + творительный.","czasem"),
XA("Tekst dotyczy ___ osób starszych. (samotność)","dotyczyć + родительный.","samotności")]],
["Степень согласия","Выберите фразу.",[
XO("Полностью согласны","w pełni.","W pełni się z tym zgadzam.","Mam pewne zastrzeżenia.","Pozwolę sobie nie zgodzić się."),
XO("Согласны частично","С одной оговоркой.","Zgadzam się, ale z jednym zastrzeżeniem.","Nic dodać, nic ująć.","Stanowczo się temu sprzeciwiam."),
XO("Вежливо не согласны","Мягкое возражение.","Pozwolę sobie nie zgodzić się.","To bzdura.","Zgadzam się w pełni.")]],
["Ответ комиссии","Выберите лучший вариант.",[
XO("Вы не поняли вопрос.","Попросить повторить — нормально.","Czy mogłaby pani powtórzyć pytanie?","Nie wiem.","Przepraszam, mój polski jest słaby."),
XO("Czy lubi pan podróżować? — выберите развёрнутый ответ.","Ответ, причина, пример.","Tak, bo lubię poznawać ludzi. Rok temu byłem w Gdańsku.","Tak.","Podróżować jest dobrze, ale nie wiem."),
XO("У Вас нет готового мнения.","wyrobione zdanie — сложившееся мнение.","Nie mam na ten temat wyrobionego zdania, ale przypuszczam, że…","Nie myślałem.","Nie powiem.")]]]},
null
);
