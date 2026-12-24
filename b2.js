/* Уроки 31–49, уровень B2. Формат описан в index.html перед массивом L. */
const B2=[
{t:"Новости: кто сделал и что сделано",g:"После урока Вы сможете читать новости и пересказывать их так, как это делают журналисты.",
th:`<section><h2>Страдательный залог: być или zostać</h2><p>{Być} описывает процесс или состояние, {zostać} — завершённое событие. С {zostać} сочетается только совершенный вид.</p>
<table><tr><th>Смысл</th><th>Форма</th><th>Пример</th></tr><tr><td>процесс</td><td>być + несов. вид</td><td>{Most był budowany trzy lata.}</td></tr><tr><td>результат, состояние</td><td>być + сов. вид</td><td>{Droga jest zamknięta.}</td></tr><tr><td>событие</td><td>zostać + сов. вид</td><td>{Droga została zamknięta w piątek.}</td></tr></table>
<p>Исполнителя вводит {przez} с винительным: {Ustawa została przyjęta przez Sejm.} — Закон принят Сеймом.</p></section>
<section><h2>Формы на -no и -to</h2><p>Прошедшее время без названного лица: делали неопределённые люди. Дополнение остаётся в винительном: {Otwarto nową szkołę.} — Открыли новую школу. {Zatrzymano dwóch kierowców.} — Задержали двух водителей.</p><p>Форма не меняется ни по роду, ни по числу: {podano, ogłoszono, wykryto, podjęto, znaleziono}. От {być} её обычно не образуют.</p></section>
<section><h2>Или się</h2><p>{Się} — для обычая и общего правила, чаще в настоящем: {W Polsce dużo się czyta w pociągach.} {Takie sprawy załatwia się w urzędzie.} Для разового события в прошлом журналист выберет {załatwiono}.</p></section>
<section><h2>Язык новостей</h2><p>{Jak podaje policja…} — как сообщает полиция; {według wstępnych ustaleń} — по предварительным данным; {rzecznik poinformował, że…} — пресс-секретарь сообщил, что…; {doszło do wypadku} — произошла авария.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>После -no и -to нельзя назвать исполнителя: «Otwarto szkołę przez burmistrza» — ошибка. Нужно {Szkoła została otwarta przez burmistrza.}</p><p>Русское «было построено» — чаще {został zbudowany} или {zbudowano}, а {był budowany} значит «строился».</p></div>`,
d:["В редакции",[["Redaktorka","Co mamy na pierwszą stronę?","Что у нас на первую полосу?"],["Dawid","W nocy doszło do pożaru w starej fabryce. Nikt nie został ranny.","Ночью произошёл пожар на старой фабрике. Никто не пострадал."],["Redaktorka","Znamy przyczynę?","Причина известна?"],["Dawid","Jeszcze nie. Rano powołano komisję, która ma to wyjaśnić.","Ещё нет. Утром создали комиссию, которая должна это выяснить."],["Redaktorka","Czy informacja została potwierdzona przez straż pożarną?","Подтвердили ли информацию пожарные?"],["Dawid","Tak, rozmawiałem z rzecznikiem.","Да, я говорил с пресс-секретарём."],["Redaktorka","Dobrze. Tylko nie pisz, że fabrykę podpalono. To na razie plotka.","Хорошо. Только не пиши, что фабрику подожгли. Это пока слух."],["Dawid","Jasne. Napiszę, że przyczyny są ustalane.","Ясно. Напишу, что причины выясняются."],["Redaktorka","I sprawdź, ilu mieszkańców ewakuowano.","И проверь, сколько жителей эвакуировали."],["Dawid","Czterdziestu. Wszyscy wrócili już do domów.","Сорок. Все уже вернулись домой."]]],
ex:[
["Być или zostać?","Выберите форму.",[
{q:"Muzeum ___ otwarte wczoraj o dziesiątej. (событие)",o:["zostało","było","jest"],e:"Разовое событие в прошлом — zostało otwarte."},
{q:"Ten zamek ___ budowany przez sto lat.",o:["był","został","zostanie"],e:"Процесс и несовершенный вид — был."},
{q:"Wyniki ___ ogłoszone w przyszłym tygodniu.",o:["zostaną","zostały","są"],e:"Будущее событие — zostaną."},
{q:"Nie wejdziesz, sklep ___ już zamknięty.",o:["jest","zostaje","zostanie"],e:"Состояние сейчас — jest zamknięty."},
{q:"Obraz ___ namalowany przez Matejkę.",o:["został","zostało","była"],e:"obraz — мужской род."}]],
["Образуйте форму на -no или -to","Впишите безличную форму прошедшего времени.",[
{q:"W centrum ___ nowy park. (otworzyć)",a:["otwarto"],e:"otwarty → otwarto."},
{q:"___ czterech świadków. (przesłuchać)",a:["przesłuchano"],e:"przesłuchany → przesłuchano."},
{q:"___ ważną decyzję. (podjąć)",a:["podjęto"],e:"podjęty → podjęto."},
{q:"W lesie ___ zaginionego turystę. (znaleźć)",a:["znaleziono"],e:"znaleziony → znaleziono."},
{q:"Mecz ___ z powodu deszczu. (odwołać)",a:["odwołano"],e:"odwołany → odwołano."}]],
["Перестройте заголовок","Напишите предложение с zostać. Начало дано.",[
{q:"Policja zatrzymała złodzieja. → Złodziej ___ przez policję.",a:["został zatrzymany"],e:"złodziej — мужской род."},
{q:"Rada przyjęła uchwałę. → Uchwała ___ przez radę.",a:["została przyjęta"],e:"uchwała — женский род."},
{q:"Studenci zorganizowali koncerty. → Koncerty ___ przez studentów.",a:["zostały zorganizowane"],e:"Нелично-мужская форма: zostały zorganizowane."},
{q:"Dyrektor zwolnił trzech pracowników. Ci pracownicy ___ przez dyrektora.",a:["zostali zwolnieni"],e:"Лично-мужская форма: zostali zwolnieni."}]],
["Прочитайте новость","Выберите ответ по тексту.",[
{q:"Dlaczego zamknięto most?",o:["znaleziono uszkodzenia","doszło do wypadku","trwały zawody"],e:"«Wykryto pęknięcia» — обнаружили трещины."},
{q:"Kto pokryje koszty remontu?",o:["miasto i państwo","tylko miasto","firma transportowa"],e:"Половину даёт городской бюджет, половину — министерство."},
{q:"Co zaproponowano mieszkańcom?",o:["darmowe autobusy","zwrot pieniędzy za bilety","nowy most dla pieszych"],e:"«Bezpłatna linia autobusowa»."},
{q:"Kiedy most będzie znów otwarty?",o:["nie podano dokładnej daty","w piątek","za miesiąc"],e:"«Termin nie został jeszcze ustalony»."}],
"W piątek wieczorem zamknięto most Północny. Podczas rutynowej kontroli wykryto pęknięcia w dwóch filarach. Jak poinformował rzecznik urzędu miasta, remont zostanie sfinansowany w połowie z budżetu miasta, a w połowie przez ministerstwo. Dla mieszkańców uruchomiono bezpłatną linię autobusową, która kursuje co dziesięć minut. Dokładny termin otwarcia mostu nie został jeszcze ustalony."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"По предварительным данным, никто не пострадал.",w:["Według wstępnych ustaleń nikt nie został ranny."],e:"Ustalenia — установленные сведения."},
{q:"Такие дела решают в суде.",w:["Takie sprawy rozstrzyga się w sądzie.","Takie sprawy w sądzie rozstrzyga się."],e:"Общее правило — się."},
{q:"На собрании обсудили новые предложения.",w:["Na zebraniu omówiono nowe propozycje."],e:"omówić → omówiono."}]]],
em:["Грамматика: безличные формы и страдательный залог","Так выглядит одно из восьми заданий модуля «Грамматика» на B2. Выберите верную форму для каждого пропуска.",[
{q:"W średniowieczu listy ___ przez posłańców.",o:["były przewożone","zostały przewożone","przewożono"],e:"Обычный процесс и исполнитель с przez: były przewożone."},
{q:"Pierwszą polską pocztę ___ w 1558 roku.",o:["założono","została założona","zakłada się"],e:"pocztę — винительный, поэтому założono."},
{q:"Dziś większość wiadomości ___ przez internet.",o:["wysyła się","wysłano","zostały wysłane"],e:"Обычай в настоящем: wysyła się."},
{q:"W zeszłym roku ___ nowy znaczek.",o:["wydano","wydaje się","był wydawany"],e:"Разовое событие без исполнителя."},
{q:"Stary budynek poczty ___ w zeszłym miesiącu.",o:["został sprzedany","sprzedano go był","jest sprzedawany"],e:"Подлежащее budynek и событие: został sprzedany."}]],
v:["wiadomość|новость, сообщение","rzecznik|пресс-секретарь","doszło do|произошло","pożar|пожар","ranny|раненый, пострадавший","świadek|свидетель","ogłosić|объявить","potwierdzić|подтвердить","zatrzymać|задержать","śledztwo|следствие","według|согласно, по","ustalenia|установленные сведения","ustawa|закон","uchwała|постановление","podjąć decyzję|принять решение","przyczyna|причина","skutek|следствие, результат","plotka|слух, сплетня","wiarygodny|достоверный","źródło|источник","powołać|назначить, создать","odwołać|отменить","mieszkaniec|житель","nagłówek|заголовок"]},

{t:"Вид глагола: оттенки",g:"После урока Вы сможете точно выбирать вид: просить, запрещать, предупреждать и рассказывать о привычках.",
th:`<section><h2>Повелительное наклонение и вид</h2><p>Просьба о результате — совершенный вид: {Proszę wziąć tabletkę.} Общий совет или приглашение продолжать — несовершенный: {Proszę brać tabletki dwa razy dziennie.}</p>
<p>Запрет — почти всегда несовершенный: {Nie otwieraj okna!} Предостережение от случайности — совершенный: {Nie zgub recepty!} — Смотри не потеряй рецепт!</p></section>
<section><h2>Когда вид задан соседним словом</h2><table><tr><th>После слова</th><th>Вид</th><th>Пример</th></tr><tr><td>zacząć, przestać, skończyć</td><td>несов.</td><td>{Przestałam pić kawę.}</td></tr><tr><td>zdążyć, udać się</td><td>сов.</td><td>{Nie zdążyłem zadzwonić.}</td></tr><tr><td>zanim, aż, dopóki nie</td><td>чаще сов.</td><td>{Poczekaj, aż lekarz przyjdzie.}</td></tr><tr><td>zwykle, co tydzień, ciągle</td><td>несов.</td><td>{Co tydzień chodzę na basen.}</td></tr></table></section>
<section><h2>Приставка меняет смысл</h2><p>{chorować} — болеть, {zachorować} — заболеть, {wyzdrowieć} — выздороветь, {przechorować} — проболеть, перенести на ногах. {leczyć} — лечить, {wyleczyć} — вылечить, {zaleczyć} — подлечить.</p><p>Оттенок «немного, для удовольствия»: {posiedzieć}, {poczytać}, {pospacerować}. «Вдоволь»: {najeść się}, {naczytać się}, {wyspać się}.</p></section>
<section><h2>Многократные глаголы</h2><p>{bywać} — бывать, {miewać} — иметь время от времени, {czytywać} — почитывать, {jadać} — обычно есть: {Miewam bóle głowy.} {Nie jadam mięsa.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Zapomnieć} и {zapominać} — пара, а {pamiętać} — «помнить»: {Zapomniałem recepty}, без предлога и с родительным.</p><p>«Успел сделать» — {zdążyłem zrobić}, а {udało mi się zrobić} значит «мне удалось». Второе — безличное: {udało mi się}, а не «udałem się».</p></div>`,
d:["На приёме",[["Lekarka","Proszę usiąść. Co panu dolega?","Садитесь. Что Вас беспокоит?"],["Pacjent","Od dwóch tygodni źle sypiam i miewam zawroty głowy.","Две недели плохо сплю, и бывает головокружение."],["Lekarka","Czy bierze pan jakieś leki na stałe?","Вы принимаете какие-то лекарства постоянно?"],["Pacjent","Brałem coś na ciśnienie, ale przestałem.","Принимал что-то от давления, но перестал."],["Lekarka","Dlaczego? Takich leków nie wolno odstawiać samemu.","Почему? Такие лекарства нельзя отменять самому."],["Pacjent","Poczułem się lepiej i uznałem, że wyzdrowiałem.","Почувствовал себя лучше и решил, что выздоровел."],["Lekarka","Proszę zrobić badania krwi i mierzyć ciśnienie codziennie rano.","Сделайте анализ крови и измеряйте давление каждое утро."],["Pacjent","A kiedy mam przyjść z wynikami?","А когда мне прийти с результатами?"],["Lekarka","Gdy tylko pan je odbierze. I niech pan nie zapomni o dzienniczku pomiarów.","Как только Вы их получите. И не забудьте дневник измерений."],["Pacjent","Postaram się niczego nie pomylić.","Постараюсь ничего не перепутать."]]],
ex:[
["Просьба, совет, запрет","Выберите вид.",[
{q:"Nie ___ tego leku na pusty żołądek!",o:["bierz","weź","wziąć"],e:"Запрет — несовершенный вид."},
{q:"Uważaj, nie ___ się na schodach!",o:["przewróć","przewracaj","przewrócić"],e:"Предостережение от случайности — совершенный."},
{q:"Proszę ___ oddech i nie oddychać.",o:["wziąć","brać","bierze"],e:"Одно действие с результатом."},
{q:"Proszę ___ dużo wody przez cały tydzień.",o:["pić","wypić","napić"],e:"Длительный совет — несовершенный."},
{q:"Nie ___ kluczy, jak ostatnio!",o:["zgub","gub","gubisz"],e:"Смотри не потеряй — zgub."}]],
["Соседнее слово решает","Поставьте глагол нужного вида.",[
{q:"Nie zdążyłam ___ recepty. (wykupywać / wykupić)",a:["wykupić"],e:"zdążyć + совершенный вид."},
{q:"Kiedy zacząłeś ___? (biegać / pobiegać)",a:["biegać"],e:"zacząć + несовершенный вид."},
{q:"Wreszcie udało mi się ___. (wysypiać się / wyspać się)",a:["wyspać się","się wyspać"],e:"udać się + совершенный вид."},
{q:"Mój brat przestał ___ papierosy. (palić / zapalić)",a:["palić"],e:"przestać + несовершенный вид."},
{q:"Zadzwonię, zanim ___ z domu. (ja: wychodzić / wyjść)",a:["wyjdę"],e:"zanim + совершенный вид, 1-е лицо: wyjdę."}]],
["Приставка и смысл","Подберите глагол.",[
{q:"Marek ___ na grypę i leży w domu.",o:["zachorował","chorował się","wyzdrowiał"],e:"заболел гриппом — zachorował na + винительный."},
{q:"W weekend w końcu się ___, spałam dziesięć godzin.",o:["wyspałam","zaspałam","przespałam"],e:"wyspać się — выспаться, zaspać — проспать."},
{q:"Chcę tylko chwilę ___ w ciszy.",o:["posiedzieć","przesiedzieć","usiąść się"],e:"po- : недолго посидеть."},
{q:"Dziadek rzadko ___ w mieście.",o:["bywa","jest bywał","pobędzie"],e:"bywać — бывать."}]],
["Прошедшее в рассказе","Выберите вид для текста.",[
{q:"Kiedy lekarz mnie ___, zadzwonił telefon.",o:["badał","zbadał","zbada"],e:"Фон, процесс — badał."},
{q:"Lekarz mnie ___ i wypisał receptę.",o:["zbadał","badał","bada"],e:"Цепочка завершённых действий."},
{q:"Przez całą zimę ___ witaminy i ani razu nie zachorowałem.",o:["brałem","wziąłem","wezmę"],e:"Длительность — przez całą zimę."},
{q:"W końcu ___, co mi jest.",o:["zrozumiałem","rozumiałem","rozumiem"],e:"Момент понимания — zrozumiałem."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Смотри не забудь о визите!",w:["Nie zapomnij o wizycie!"],e:"Предостережение: совершенный вид."},
{q:"Я не успел записаться к врачу. (мужчина)",w:["Nie zdążyłem zapisać się do lekarza.","Nie zdążyłem się zapisać do lekarza."],e:"zdążyć + совершенный."},
{q:"У меня иногда бывают боли в спине.",w:["Miewam czasem bóle pleców.","Czasem miewam bóle pleców."],e:"miewać — иметь время от времени."}]]],
em:["Грамматика: вид и время","Впишите глагол нужного вида в прошедшем или будущем времени. На экзамене такой текст из десяти пропусков оценивается в 5 баллов.",[
{q:"W zeszłym roku Joanna przez trzy miesiące ___ do maratonu. (przygotowywać się / przygotować się)",a:["przygotowywała się","się przygotowywała"],e:"przez trzy miesiące — процесс."},
{q:"Tydzień przed startem nagle ___ nogę. (skręcać / skręcić)",a:["skręciła"],e:"Внезапное событие."},
{q:"Lekarz ___ jej biegać przez miesiąc. (zabraniać / zabronić)",a:["zabronił"],e:"Одно решение — zabronił."},
{q:"Mimo to codziennie ___ ćwiczenia w domu. (robić / zrobić)",a:["robiła"],e:"codziennie — повторение."},
{q:"Mówi, że za rok na pewno ___ do mety. (dobiegać / dobiec)",a:["dobiegnie"],e:"Будущий результат: dobiec → dobiegnie."}]],
v:["dolegać|беспокоить (о боли)","zawroty głowy|головокружение","ciśnienie|давление","badanie krwi|анализ крови","wynik|результат","recepta|рецепт","odstawić lek|отменить лекарство","skutki uboczne|побочные действия","wyzdrowieć|выздороветь","zachorować na|заболеть чем","leczyć się|лечиться","skierowanie|направление к врачу","zabieg|процедура, операция","zdążyć|успеть","udało mi się|мне удалось","przestać|перестать","oddychać|дышать","wyspać się|выспаться","bywać|бывать","miewać|иметь время от времени","zalecenie|рекомендация","odporność|иммунитет","uzależnienie|зависимость","zdrowy tryb życia|здоровый образ жизни"]},

{t:"Причастия: który в одном слове",g:"После урока Вы сможете понимать и строить плотные книжные фразы, рассуждать об экологии.",
th:`<section><h2>Действительное причастие: -ący, -ąca, -ące</h2><p>Берём форму «они» настоящего времени и добавляем -cy: {piszą} → {piszący}, {chronią} → {chroniący}. Только от несовершенного вида. Причастие согласуется с существительным: {ludzie segregujący śmieci} — люди, которые сортируют мусор.</p></section>
<section><h2>Страдательное: -ny, -ony, -ty</h2><table><tr><th>Глагол на</th><th>Суффикс</th><th>Пример</th></tr><tr><td>-ać, -eć</td><td>-any</td><td>{segregowany, widziany}</td></tr><tr><td>-ić, -yć, -ść, -źć</td><td>-ony</td><td>{zniszczony, przyniesiony}</td></tr><tr><td>-ąć, -nąć и короткие</td><td>-ty</td><td>{zamknięty, umyty, zużyty}</td></tr></table>
<p>В лично-мужской форме: {zaproszony} → {zaproszeni}, {wybrany} → {wybrani}, {zajęty} → {zajęci}.</p></section>
<section><h2>Замена придаточного</h2><p>{firma, która produkuje opakowania} = {firma produkująca opakowania}; {rzeka, którą zanieczyszczono} = {zanieczyszczona rzeka}.</p><p>Если который-глагол совершенного вида и действителен, причастия нет: «człowiek, który zrobił» так и остаётся с {który}.</p></section>
<section><h2>Экология</h2><p>{zanieczyszczenie powietrza} — загрязнение воздуха, {odnawialne źródła energii} — возобновляемые источники энергии, {zagrożony gatunek} — вид под угрозой, {ocieplenie klimatu} — потепление климата.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Причастия «сделавший», «написавший» в польском нет. Говорите {człowiek, który to zrobił}.</p><p>Короткое причастие обычно стоит перед существительным, а с зависимыми словами — после: {zużyte baterie}, но {baterie zużyte w zeszłym roku}.</p></div>`,
d:["Соседи и мусор",[["Beata","Dzień dobry, panie Romanie. Widział pan te worki porzucone przy wejściu?","Добрый день, пан Роман. Вы видели эти мешки, брошенные у входа?"],["Roman","Widziałem. Ktoś, kto to zrobił, chyba nie zna przepisów.","Видел. Тот, кто это сделал, наверное, не знает правил."],["Beata","Powinna tu wisieć tablica informująca o segregacji.","Здесь должно висеть объявление о сортировке."],["Roman","Wisiała, ale została zerwana.","Висело, но его сорвали."],["Beata","A może poprosimy administrację o zamykany kontener?","А может, попросим управление о закрывающемся контейнере?"],["Roman","Dobry pomysł. Osoby mieszkające na parterze ciągle narzekają na zapach.","Хорошая идея. Жильцы первого этажа всё время жалуются на запах."],["Beata","Napiszę pismo podpisane przez wszystkich sąsiadów.","Я напишу письмо, подписанное всеми соседями."],["Roman","Proszę dodać coś o zużytych bateriach. Nikt nie wie, gdzie je wyrzucać.","Добавьте что-нибудь об использованных батарейках. Никто не знает, куда их выбрасывать."],["Beata","Racja. W sklepie obok stoi pojemnik przeznaczony właśnie na baterie.","Верно. В соседнем магазине стоит контейнер как раз для батареек."],["Roman","No proszę, a ja je od roku trzymam w szufladzie.","Надо же, а я их год держу в ящике."]]],
ex:[
["Действительное причастие","Замените придаточное одним словом.",[
{q:"turyści, którzy zwiedzają park → turyści ___ park",a:["zwiedzający"],e:"zwiedzają + cy."},
{q:"kobieta, która sprzedaje warzywa → kobieta ___ warzywa",a:["sprzedająca"],e:"Женский род: -ca."},
{q:"dziecko, które śpi → ___ dziecko",a:["śpiące"],e:"śpią → śpiące."},
{q:"z osobami, które dbają o środowisko → z osobami ___ o środowisko",a:["dbającymi"],e:"Творительный множественного."},
{q:"dla firmy, która oszczędza energię → dla firmy ___ energię",a:["oszczędzającej"],e:"Родительный женского рода."}]],
["Страдательное причастие","Образуйте форму от глагола в скобках.",[
{q:"___ butelki można oddać w sklepie. (zużyć)",a:["zużyte"],e:"zużyć → zużyty."},
{q:"Rzeka jest bardzo ___. (zanieczyścić)",a:["zanieczyszczona"],e:"ść → szcz: zanieczyszczona."},
{q:"Kupiłem ___ rower. (używać)",a:["używany"],e:"używany — подержанный."},
{q:"Goście ___ na spotkanie już przyszli. (zaprosić)",a:["zaproszeni"],e:"Лично-мужская форма."},
{q:"To las ___ prawem. (chronić)",a:["chroniony"],e:"chronić → chroniony."}]],
["Активное или пассивное?","Выберите причастие по смыслу.",[
{q:"Fabryka ___ rzekę zapłaci karę.",o:["zanieczyszczająca","zanieczyszczana","zanieczyszczona"],e:"Фабрика сама загрязняет."},
{q:"Woda ___ w plastiku jest droższa.",o:["sprzedawana","sprzedająca","sprzedając"],e:"Воду продают."},
{q:"Szukamy wolontariuszy ___ czas w soboty.",o:["mających","mianych","mając"],e:"Которые имеют время — mających."},
{q:"Oto lista gatunków ___ wyginięciem.",o:["zagrożonych","zagrażających","zagrażając"],e:"Виды под угрозой."},
{q:"Projekt ___ przez uczniów zdobył nagrodę.",o:["przygotowany","przygotowujący","przygotowawszy"],e:"Подготовленный учениками."}]],
["Прочитайте текст об одной деревне","Верно (TAK), неверно (NIE) или в тексте нет информации (BI)?",[
{q:"Mieszkańcy sami wpadli na pomysł budowy paneli.",f:["TAK","NIE","BI"],c:0,e:"«Z inicjatywy mieszkańców»."},
{q:"Cała energia zużywana we wsi pochodzi ze słońca.",f:["TAK","NIE","BI"],c:1,e:"Только две трети — dwie trzecie."},
{q:"Panele wyprodukowano za granicą.",f:["TAK","NIE","BI"],c:2,e:"О производителе ничего не сказано."},
{q:"Oszczędności przeznaczono na potrzeby dzieci.",f:["TAK","NIE","BI"],c:0,e:"На площадку и автобус для школьников."},
{q:"Wszyscy od początku popierali projekt.",f:["TAK","NIE","BI"],c:1,e:"«Początkowo nieufni» — сначала не доверяли."}],
"Wieś licząca zaledwie trzystu mieszkańców stała się wzorem dla całego regionu. Z inicjatywy mieszkańców na dachach szkoły, remizy i świetlicy zamontowano panele słoneczne. Dwie trzecie energii zużywanej we wsi pochodzi teraz ze słońca. Osoby starsze, początkowo nieufne, dziś same namawiają sąsiadów do podobnych inwestycji. Zaoszczędzone pieniądze wydano na plac zabaw i autobus dowożący dzieci do szkoły."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Люди, живущие в городе, дышат загрязнённым воздухом.",w:["Ludzie mieszkający w mieście oddychają zanieczyszczonym powietrzem."],e:"oddychać + творительный."},
{q:"Использованные батарейки нельзя выбрасывать в мусор.",w:["Zużytych baterii nie wolno wyrzucać do śmieci.","Nie wolno wyrzucać zużytych baterii do śmieci."],e:"После отрицания — родительный."}]]],
em:["Письмо: объявление об акции","Вы организуете в своём районе уборку леса. Напишите объявление, которое появится на странице района. Объём — около 60 слов. Используйте не меньше трёх причастий.",null,null,
"Uwaga, mieszkańcy osiedla! W sobotę 17 kwietnia o godzinie 10.00 sprzątamy las położony za szkołą. Zapraszamy wszystkich lubiących świeże powietrze i dbających o okolicę. Rękawice i worki zapewniają organizatorzy. Osoby posiadające przyczepę prosimy o pomoc w wywożeniu zebranych śmieci. Po pracy czeka na Państwa ognisko z kiełbaskami, a dla dzieci przygotowano konkurs z nagrodami. Zapisy pod numerem podanym na plakacie. Zróbmy razem coś dobrego!",
["Указаны место, дата и время","Понятно, что взять с собой и что дадут организаторы","Есть не меньше трёх причастий, и они согласованы","Объявление заканчивается призывом","Объём от 54 до 66 слов"]],
v:["środowisko|окружающая среда","zanieczyszczenie|загрязнение","śmieci|мусор","segregować|сортировать","pojemnik|контейнер","opakowanie|упаковка","zużyty|использованный","oszczędzać|экономить","odnawialny|возобновляемый","źródło energii|источник энергии","zagrożony|находящийся под угрозой","gatunek|вид (животных)","wyginąć|вымереть","ocieplenie|потепление","susza|засуха","powódź|наводнение","chronić|охранять, защищать","dbać o|заботиться о","kara|штраф, наказание","zakaz|запрет","wprowadzić|ввести","świadomy|сознательный, осознанный","przyszłe pokolenia|будущие поколения","marnować|тратить впустую"]},

{t:"Деепричастия: делая и сделав",g:"После урока Вы сможете связать два действия одного человека и живо рассказать о приключении.",
th:`<section><h2>Одновременность: -ąc</h2><p>От формы «они» настоящего времени: {idą} → {idąc}, {czytają} → {czytając}, {są} → {będąc} (исключение). Только несовершенный вид. {Wracając do domu, spotkałem sąsiada.} — Возвращаясь домой, я встретил соседа.</p></section>
<section><h2>Предшествование: -wszy, -łszy</h2><p>От прошедшего времени совершенного вида. После гласной -wszy: {zrobił} → {zrobiwszy}, {przeczytał} → {przeczytawszy}. После согласной -łszy: {wyszedł} → {wyszedłszy}, {znalazł} → {znalazłszy}.</p><p>Это книжная форма. В речи говорят {Kiedy przeczytał list, wyszedł} или {Po przeczytaniu listu wyszedł.}</p></section>
<section><h2>Главное правило</h2><p>У обоих действий один исполнитель. Запятая обязательна. С отрицанием {nie} пишется отдельно: {nie czekając}, {nie wiedząc}.</p>
<table><tr><th>Смысл</th><th>Пример</th></tr><tr><td>время</td><td>{Czekając na pociąg, czytałem gazetę.}</td></tr><tr><td>причина</td><td>{Nie znając miasta, zgubiliśmy się.}</td></tr><tr><td>условие</td><td>{Rezerwując wcześniej, zapłacisz mniej.}</td></tr><tr><td>способ</td><td>{Uczę się, słuchając podcastów.}</td></tr></table></section>
<section><h2>Застывшие выражения</h2><p>{prawdę mówiąc} — по правде говоря, {krótko mówiąc} — короче говоря, {biorąc pod uwagę} — принимая во внимание, {nie licząc} — не считая, {ogólnie rzecz biorąc} — в целом.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Wracając do domu, zaczął padać deszcz» — та же ошибка, что «Подъезжая к станции, слетела шляпа»: дождь не возвращался домой. Нужно {Kiedy wracałem do domu, zaczął padać deszcz.}</p><p>Не путайте {czytając} (читая, не изменяется) и {czytający} (читающий, изменяется).</p></div>`,
d:["Как мы заблудились",[["Kuba","No i jak było w górach?","Ну и как было в горах?"],["Lena","Prawdę mówiąc, mało brakowało, a spędzilibyśmy noc w lesie.","По правде говоря, ещё немного, и мы бы ночевали в лесу."],["Kuba","Jak to? Przecież mieliście mapę.","Как так? У вас же была карта."],["Lena","Mieliśmy. Ale Tomek, robiąc zdjęcia, zostawił ją na kamieniu.","Была. Но Томек, фотографируя, оставил её на камне."],["Kuba","A telefon?","А телефон?"],["Lena","Bez zasięgu. Nie znając drogi, poszliśmy wzdłuż strumienia.","Без связи. Не зная дороги, мы пошли вдоль ручья."],["Kuba","Mądrze. I co dalej?","Разумно. И что дальше?"],["Lena","Po trzech godzinach zobaczyliśmy światło. To było schronisko!","Через три часа увидели свет. Это был приют!"],["Kuba","Pewnie byliście wykończeni.","Наверное, вы были без сил."],["Lena","Tak, ale siedząc przy kominku, śmialiśmy się już z całej historii.","Да, но, сидя у камина, мы уже смеялись над всей историей."]]],
ex:[
["Образуйте форму на -ąc","Впишите деепричастие.",[
{q:"___ ulicą, zobaczyłem wypadek. (iść)",a:["idąc"],e:"idą → idąc."},
{q:"Nie ___ biletu, nie wsiadłem. (mieć)",a:["mając"],e:"mają → mając."},
{q:"___ w Krakowie, zawsze odwiedzam Wawel. (być)",a:["będąc"],e:"Исключение: będąc."},
{q:"___ kawę, przeglądała wiadomości. (pić)",a:["pijąc"],e:"piją → pijąc."},
{q:"Nie ___ zmarznąć, założył czapkę. (chcieć)",a:["chcąc"],e:"chcą → chcąc."}]],
["-wszy или -łszy?","Образуйте книжную форму.",[
{q:"___ list, zapłakała. (przeczytać)",a:["przeczytawszy"],e:"После гласной -wszy."},
{q:"___ z domu, zamknął drzwi. (wyjść)",a:["wyszedłszy"],e:"wyszedł → wyszedłszy."},
{q:"___ klucz, otworzyli skrzynię. (znaleźć)",a:["znalazłszy"],e:"znalazł → znalazłszy."},
{q:"___ obiad, wróciła do pracy. (zjeść)",a:["zjadłszy"],e:"zjadł → zjadłszy."}]],
["Кто исполнитель?","Какое предложение построено правильно?",[
{q:"Время",o:["Jadąc pociągiem, czytałam książkę.","Jadąc pociągiem, zadzwonił telefon.","Jadąc pociągiem, było mi zimno."],e:"Только здесь один исполнитель — я."},
{q:"Причина",o:["Nie znając języka, nie zrozumiał pytania.","Nie znając języka, pytanie było trudne.","Nie znając języka, brakowało mu słów."],e:"Он не знал, он не понял."},
{q:"Способ",o:["Ucząc się codziennie, zrobisz postępy.","Ucząc się codziennie, postępy będą szybkie.","Ucząc się codziennie, egzamin jest łatwy."],e:"Ты учишься, ты добьёшься успехов."}]],
["Причастие или деепричастие?","Выберите форму.",[
{q:"Kobieta ___ na ławce to moja ciocia.",o:["siedząca","siedząc","siedziawszy"],e:"Какая женщина? — siedząca."},
{q:"___ na ławce, karmiła gołębie.",o:["Siedząc","Siedząca","Siedzący"],e:"Что делая? — siedząc."},
{q:"Turyści, ___ schronisko, odetchnęli z ulgą.",o:["zobaczywszy","zobaczeni","zobaczony"],e:"Увидев — zobaczywszy."},
{q:"Nie ___ na mnie, zaczęli jeść.",o:["czekając","czekający","czekani"],e:"Не дожидаясь."}]],
["Прослушайте историю","Прослушайте рассказ и выберите ответ.",[
{q:"Dlaczego mężczyzna wysiadł z pociągu?",o:["chciał kupić wodę","pomylił stację","spotkał kolegę"],e:"«Wyszedłem po wodę»."},
{q:"Co zostało w wagonie?",o:["plecak z dokumentami","telefon","bilet i pieniądze"],e:"«Został plecak z dokumentami», а телефон был в кармане."},
{q:"Kto pomógł mężczyźnie?",o:["kierowca taksówki","konduktorka","policjant"],e:"Таксист догнал поезд."},
{q:"Jak skończyła się historia?",o:["odzyskał plecak na następnej stacji","plecak znaleziono po tygodniu","musiał wyrobić nowe dokumenty"],e:"Рюкзак ждал его на следующей станции."}],
{hear:"To było latem, jechałem pociągiem nad morze. Na małej stacji pociąg stał dłużej niż zwykle, więc wyszedłem po wodę. Płacąc, usłyszałem gwizdek. Wybiegłem na peron, ale zobaczyłem tylko ostatni wagon. W środku został mój plecak z dokumentami. Na szczęście telefon miałem w kieszeni. Przed dworcem stała taksówka. Kierowca, wysłuchawszy mojej historii, powiedział tylko: proszę wsiadać. Jechaliśmy jak w filmie i na następnej stacji byliśmy trzy minuty przed pociągiem. Plecak leżał tam, gdzie go zostawiłem."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"По правде говоря, я не люблю сюрпризов.",w:["Prawdę mówiąc, nie lubię niespodzianek."],e:"Застывшее выражение."},
{q:"Возвращаясь с работы, она сделала покупки.",w:["Wracając z pracy, zrobiła zakupy."],e:"Один исполнитель — она."}]]],
em:["Письмо: рассказ","Напишите рассказ «Przygoda, której nigdy nie zapomnę». На экзамене B2 требуется 240 слов, здесь начните со 150. Используйте не меньше трёх деепричастий и смену видов: фон — несовершенный, события — совершенный.",null,null,
"Przygoda, której nigdy nie zapomnę. Miałem wtedy dwanaście lat i spędzałem wakacje u dziadków na wsi. Pewnego ranka, nie mówiąc nikomu ani słowa, wybrałem się z psem do lasu. Świeciło słońce, śpiewały ptaki, a ja szedłem coraz dalej, zbierając jagody. Nagle zrobiło się ciemno i zaczęła się burza. Próbując wrócić, zrozumiałem, że nie znam drogi. Przestraszyłem się, bo wszystkie drzewa wyglądały tak samo. Usiadłem pod starym dębem i, trzymając psa za obrożę, czekałem, aż przestanie padać. Wtedy przypomniałem sobie słowa dziadka: pies zawsze trafi do domu. Puściłem Reksia i powiedziałem: do domu! Pies ruszył pewnie przed siebie, a ja biegłem za nim, potykając się o korzenie. Po godzinie zobaczyłem dach naszego domu. Na progu stała babcia z ręcznikiem. Nie krzyczała na mnie. Przytuliła mnie mocno i dała mi gorącej herbaty. Dziadek uśmiechnął się tylko i dał Reksiowi największą kość. Od tamtej pory, wychodząc z domu, zawsze mówię, dokąd idę.",
["Есть завязка, событие и развязка","Фон описан несовершенным видом, события — совершенным","Есть не меньше трёх деепричастий, у каждого тот же исполнитель, что у главного глагола","Перед деепричастным оборотом и после него стоят запятые","Объём не меньше 140 слов"]],
v:["przygoda|приключение","zgubić się|заблудиться, потеряться","zasięg|зона приёма сети","schronisko|горный приют","szlak|туристическая тропа","strumień|ручей","burza|гроза","przestraszyć się|испугаться","odetchnąć z ulgą|вздохнуть с облегчением","mało brakowało|чуть было не","na szczęście|к счастью","nagle|вдруг","ruszyć|двинуться","potknąć się|споткнуться","prawdę mówiąc|по правде говоря","krótko mówiąc|короче говоря","biorąc pod uwagę|принимая во внимание","nie licząc|не считая","wzdłuż|вдоль","niespodzianka|сюрприз","odzyskać|вернуть себе","wykończony|вымотанный","kominek|камин","wspomnienie|воспоминание"]},
{t:"Числа во всех падежах",g:"После урока Вы сможете называть количество в любом падеже и пересказывать статистику.",
th:`<section><h2>Два, три, четыре</h2><table><tr><th>Падеж</th><th>2 (муж. и сред. / жен.)</th><th>3</th><th>4</th></tr><tr><td>Именительный</td><td>{dwa} / {dwie}; лично-муж. {dwaj}</td><td>{trzy}, {trzej}</td><td>{cztery}, {czterej}</td></tr><tr><td>Родительный</td><td>{dwóch}</td><td>{trzech}</td><td>{czterech}</td></tr><tr><td>Дательный</td><td>{dwóm}</td><td>{trzem}</td><td>{czterem}</td></tr><tr><td>Творительный</td><td>{dwoma} / {dwiema}</td><td>{trzema}</td><td>{czterema}</td></tr><tr><td>Предложный</td><td>{dwóch}</td><td>{trzech}</td><td>{czterech}</td></tr></table></section>
<section><h2>От пяти и дальше</h2><p>Во всех косвенных падежах {pięciu}, в творительном также {pięcioma}: {z pięcioma osobami} или {z pięciu osobami}. Существительное в именительном и винительном стоит в родительном, а в остальных падежах — в том же, что и число: {pięć miast}, но {w pięciu miastach}.</p>
<p>{sto} → {stu}, {dwieście} → {dwustu}, {pięćset} → {pięciuset}. В составных склоняются десятки и единицы: {z dwudziestoma pięcioma uczniami}.</p></section>
<section><h2>Сказуемое</h2><p>{Dwaj studenci przyszli}, но {Dwóch studentów przyszło}. От пяти — всегда единственное число, средний род: {Pięć osób czekało. Stu widzów wyszło.}</p></section>
<section><h2>Доли и статистика</h2><p>{połowa} — половина, {jedna trzecia} — треть, {dwie trzecie} — две трети, {co piąty} — каждый пятый, {półtora roku}, {półtorej godziny}, {ponad połowa ankietowanych} — более половины опрошенных.</p><p>{wzrosnąć o 5 procent} — вырасти на 5 %, {wzrosnąć do 5 procent} — вырасти до 5 %, {spaść} — упасть. После дробей — родительный единственного: {dwa i pół procent}, {2,5 procent}: слово {procent} после чисел не меняется.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Obaj} — оба мужчины, {obie} — обе женщины, {oba} — предметы мужского и среднего рода, {oboje} — мужчина и женщина.</p><p>С {dzieci}, {drzwi} и смешанными группами берут собирательные: {dwoje dzieci}, {troje drzwi}, {pięcioro ludzi}. «Dwa dzieci» — ошибка.</p></div>`,
d:["Итоги опроса",[["Szefowa","Pani Olgo, ile osób wzięło udział w ankiecie?","Пани Ольга, сколько человек участвовало в опросе?"],["Olga","Tysiąc dwieście, czyli o dwieście więcej niż rok temu.","Тысяча двести, то есть на двести больше, чем год назад."],["Szefowa","I co z tego wynika?","И что из этого следует?"],["Olga","Ponad połowa klientów kupuje przez telefon. Dwa lata temu robił to co czwarty.","Больше половины клиентов покупает через телефон. Два года назад — каждый четвёртый."],["Szefowa","A sprzedaż w sklepach?","А продажи в магазинах?"],["Olga","Spadła o jedną trzecią, głównie w dwóch największych miastach.","Упали на треть, в основном в двух крупнейших городах."],["Szefowa","Z iloma sklepami mamy problem?","Со сколькими магазинами у нас проблема?"],["Olga","Z pięcioma. W trzech z nich kończy się umowa najmu.","С пятью. В трёх из них заканчивается договор аренды."],["Szefowa","Proszę przygotować wykres i półtorej strony komentarza.","Подготовьте график и полторы страницы комментария."],["Olga","Zdążę do czwartku.","Успею к четвергу."]]],
ex:[
["Поставьте число в нужный падеж","Впишите число словом.",[
{q:"Rozmawiałam z ___ kolegami. (2)",a:["dwoma"],e:"Творительный, мужской род: dwoma."},
{q:"Rozmawiałam z ___ koleżankami. (2)",a:["dwiema","dwoma"],e:"Женский род: dwiema, допустимо и dwoma."},
{q:"Mieszkałem w ___ krajach. (3)",a:["trzech"],e:"Предложный: trzech."},
{q:"Nie ma ___ osób. (5)",a:["pięciu"],e:"Родительный: pięciu."},
{q:"Pomogliśmy ___ rodzinom. (4)",a:["czterem"],e:"Дательный: czterem."},
{q:"W ___ miastach otwarto kina. (100)",a:["stu"],e:"sto → stu."}]],
["Сказуемое при числе","Выберите форму.",[
{q:"Pięciu kandydatów ___ egzamin.",o:["zdało","zdali","zdały"],e:"От пяти — средний род."},
{q:"Dwaj bracia ___ razem.",o:["mieszkają","mieszka","mieszkało"],e:"dwaj + множественное число."},
{q:"Dwadzieścia dwa koty ___ w schronisku.",o:["czekają","czeka","czekał"],e:"Составное на 2, не лично-мужское: множественное число."},
{q:"Dwudziestu dwóch zawodników ___ na boisko.",o:["wyszło","wyszli","wyszły"],e:"Форма dwudziestu dwóch требует среднего рода."},
{q:"Troje dzieci ___ w parku.",o:["bawi się","bawią się","bawiły się"],e:"Собирательное: единственное число."}]],
["Оба, двое, полтора","Выберите слово.",[
{q:"Ania i Piotr? ___ są lekarzami.",o:["Oboje","Obaj","Obie"],e:"Мужчина и женщина — oboje."},
{q:"Mam ___ dzieci.",o:["dwoje","dwa","dwóch"],e:"dzieci — собирательное."},
{q:"Czekałem ___ godziny.",o:["półtorej","półtora","półtorą"],e:"Женский род: półtorej godziny."},
{q:"Kurs trwał ___ roku.",o:["półtora","półtorej","półtorym"],e:"Мужской род: półtora roku."},
{q:"Moje siostry? ___ mieszkają w Gdyni.",o:["Obie","Oboje","Obaj"],e:"Две женщины — obie."}]],
["Прочитайте отчёт","Выберите ответ по тексту.",[
{q:"Ilu ankietowanych pracuje tylko zdalnie?",o:["co dziesiąty","połowa","co piąty"],e:"10 % — каждый десятый."},
{q:"Jak zmienił się czas dojazdu?",o:["skrócił się o jedną czwartą","skrócił się do jednej czwartej","wydłużył się o kwadrans"],e:"С 40 до 30 минут — на четверть."},
{q:"Co jest głównym minusem pracy z domu?",o:["brak kontaktu z ludźmi","niższa pensja","hałas"],e:"Так ответили две трети опрошенных."},
{q:"Ile osób chciałoby wrócić na stałe do biura?",o:["mniej niż jedna dziesiąta","ponad jedna trzecia","większość"],e:"8 % — меньше одной десятой."}],
"W badaniu wzięło udział dwa tysiące pracowników biurowych. Dziesięć procent z nich pracuje wyłącznie zdalnie, a ponad połowa łączy pracę w domu z pracą w biurze. Średni czas dojazdu skrócił się z czterdziestu do trzydziestu minut dziennie. Dwie trzecie ankietowanych za największą wadę pracy z domu uznało brak kontaktu z ludźmi. Mimo to na stałe do biura chciałoby wrócić zaledwie osiem procent badanych."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Цены выросли на три процента.",w:["Ceny wzrosły o trzy procent."],e:"wzrosnąć o + винительный."},
{q:"Каждый пятый житель учит иностранный язык.",w:["Co piąty mieszkaniec uczy się języka obcego."],e:"co piąty + единственное число."},
{q:"Мы поговорили с четырьмя экспертами.",w:["Porozmawialiśmy z czterema ekspertami."],e:"Творительный: czterema."}]]],
em:["Грамматика: числительные и существительные","Выберите верную форму. На экзамене в таком задании десять пропусков.",[
{q:"W finale spotkały się drużyny z ___ krajów.",o:["dwóch","dwa","dwoma"],e:"z + родительный."},
{q:"Na boisku jest dwudziestu dwóch ___.",o:["piłkarzy","piłkarze","piłkarzom"],e:"Родительный множественного."},
{q:"Bilety kupiło ponad pięćdziesiąt tysięcy ___.",o:["kibiców","kibice","kibicami"],e:"После тысяч — родительный."},
{q:"Trener rozmawiał z ___ zawodnikami.",o:["pięcioma","pięć","pięcią"],e:"Творительный: pięcioma."},
{q:"To już ___ tytuł tej drużyny.",o:["trzeci","trzecim","trzy"],e:"Порядковое в именительном."}]],
v:["ankieta|опрос, анкета","badanie|исследование","ankietowany|опрошенный","odsetek|доля, процент","połowa|половина","jedna trzecia|одна треть","ćwierć|четверть","większość|большинство","mniejszość|меньшинство","średnio|в среднем","wzrosnąć|вырасти","spaść|упасть, снизиться","zmniejszyć się|уменьшиться","zwiększyć się|увеличиться","wykres|график","wynikać z|следовать из","porównać|сравнить","zaledwie|всего лишь","ponad|более, свыше","liczba|число","ilość|количество","sprzedaż|продажи","umowa najmu|договор аренды","półtorej godziny|полтора часа"]},

{t:"Союзы: связный текст",g:"После урока Вы сможете строить длинные предложения и спорить об образовании с аргументами.",
th:`<section><h2>Уступка: хотя</h2><p>{chociaż, choć, mimo że, pomimo że} — хотя: {Chociaż się uczył, nie zdał.} Во второй части часто {jednak} или {to}: {Choć jest młody, to ma duże doświadczenie.}</p></section>
<section><h2>Причина и следствие</h2><table><tr><th>Союз</th><th>Оттенок</th></tr><tr><td>{ponieważ, bo}</td><td>нейтрально; bo не ставят в начало</td></tr><tr><td>{gdyż}</td><td>книжное, только в середине</td></tr><tr><td>{skoro}</td><td>раз уж: {Skoro już tu jesteś, pomóż mi.}</td></tr><tr><td>{więc, dlatego, toteż, zatem}</td><td>поэтому, следовательно</td></tr></table></section>
<section><h2>Противопоставление и условие</h2><p>{natomiast} — же, а вот; {podczas gdy} — в то время как; {zamiast} — вместо того чтобы; {o ile} — если, насколько; {pod warunkiem że} — при условии что; {chyba że} — разве что: {Pójdziemy pieszo, chyba że będzie padać.}</p></section>
<section><h2>Парные союзы</h2><p>{zarówno… jak i…} — как… так и…; {nie tylko… ale też…} — не только… но и…; {albo… albo…} — либо… либо…; {ani… ani…} — ни… ни…; {im… tym…} — чем… тем…</p><p>{Kursy wybierają zarówno studenci, jak i emeryci.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Zarówno} требует {jak i}, а не «tak i». {A} и {ale} не взаимозаменяемы: {ale} — возражение, {a} — сопоставление.</p><p>Перед {że, który, żeby, bo, ponieważ, chociaż} ставят запятую, но сочетания {mimo że, chyba że, podczas gdy} внутри запятой не разбивают.</p></div>`,
d:["Спор об учёбе",[["Ojciec","Skoro skończyłeś liceum, powinieneś iść na studia.","Раз ты окончил лицей, тебе следует идти в вуз."],["Syn","Wolałbym najpierw popracować, chyba że znajdę ciekawy kierunek.","Я бы сначала поработал, разве что найду интересную специальность."],["Ojciec","Bez dyplomu będzie ci trudniej, mimo że masz talent.","Без диплома тебе будет труднее, хотя у тебя есть талант."],["Syn","Tato, wielu programistów nie ma ani dyplomu, ani kompleksów.","Пап, у многих программистов нет ни диплома, ни комплексов."],["Ojciec","Studia to nie tylko dyplom, ale też ludzie i dyscyplina.","Учёба — это не только диплом, но и люди, и дисциплина."],["Syn","Zgoda, natomiast pięć lat to dużo czasu.","Согласен, но пять лет — это много времени."],["Ojciec","Możesz studiować zaocznie, pod warunkiem że naprawdę będziesz pracować.","Можешь учиться заочно, при условии что будешь действительно работать."],["Syn","To brzmi rozsądnie. Dam sobie rok na decyzję.","Звучит разумно. Дам себе год на решение."],["Ojciec","Im szybciej zdecydujesz, tym lepiej.","Чем быстрее решишь, тем лучше."],["Syn","Wiem, dlatego już przeglądam oferty uczelni.","Знаю, поэтому уже смотрю предложения вузов."]]],
ex:[
["Хотя, раз уж, разве что","Выберите союз.",[
{q:"___ było późno, nikt nie chciał wychodzić.",o:["Chociaż","Skoro","Chyba że"],e:"Уступка — chociaż."},
{q:"___ nie masz pytań, kończymy lekcję.",o:["Skoro","Mimo że","Zanim"],e:"Раз уж — skoro."},
{q:"Przyjdę, ___ będę chory.",o:["chyba że","skoro","dlatego"],e:"Разве что заболею."},
{q:"Możesz wziąć samochód, ___ wrócisz przed nocą.",o:["pod warunkiem że","chociaż","podczas gdy"],e:"При условии что."},
{q:"Brat lubi matematykę, ___ ja wolę historię.",o:["podczas gdy","pod warunkiem że","ponieważ"],e:"Сопоставление — в то время как."}]],
["Парные союзы","Впишите пропущенную часть.",[
{q:"Zarówno nauczyciele, ___ uczniowie byli zadowoleni. (два слова)",a:["jak i"],e:"zarówno… jak i."},
{q:"Nie ma ani czasu, ___ pieniędzy.",a:["ani"],e:"ani… ani."},
{q:"Zna nie tylko angielski, ___ też niemiecki.",a:["ale","lecz"],e:"nie tylko… ale też."},
{q:"___ więcej czytasz, tym lepiej piszesz.",a:["Im"],e:"im… tym."},
{q:"Pojedziemy albo w piątek, ___ w sobotę.",a:["albo"],e:"albo… albo."}]],
["Соедините предложения","Выберите вариант с тем же смыслом.",[
{q:"Był zmęczony. Mimo to pracował.",o:["Chociaż był zmęczony, pracował.","Pracował, dlatego był zmęczony.","Skoro był zmęczony, pracował."],e:"mimo to → chociaż."},
{q:"Nie znał języka. Dlatego nie dostał pracy.",o:["Nie dostał pracy, gdyż nie znał języka.","Nie dostał pracy, choć nie znał języka.","Nie znał języka, bo nie dostał pracy."],e:"gdyż — причина."},
{q:"Uczę się w domu. Nie chodzę na kurs.",o:["Zamiast chodzić na kurs, uczę się w domu.","Zamiast uczyć się w domu, chodzę na kurs.","Chodzę na kurs, żeby uczyć się w domu."],e:"zamiast + инфинитив."}]],
["Дополните текст","Слова из текста об обучении взрослых. Выберите подходящее.",[
{q:"Coraz więcej dorosłych wraca do nauki, ___ rynek pracy szybko się zmienia.",o:["ponieważ","chociaż","chyba że"],e:"Причина."},
{q:"Kursy wieczorowe są wygodne, ___ wymagają dobrej organizacji.",o:["ale","więc","gdyż"],e:"Возражение."},
{q:"Uczestnicy narzekają na brak czasu, ___ większość kończy kurs.",o:["mimo to","dlatego","ponieważ"],e:"Несмотря на это."},
{q:"Nauka daje nie tylko wiedzę, ___ nowe znajomości.",o:["ale także","jak i","ani"],e:"nie tylko… ale także."},
{q:"Warto ___ zacząć, zanim znajdziemy kolejną wymówkę.",o:["zatem","natomiast","choć"],e:"zatem — итак, следовательно."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Хотя он молод, у него большой опыт.",w:["Choć jest młody, ma duże doświadczenie."],e:"choć — уступка."},
{q:"Чем больше я работаю, тем меньше сплю.",w:["Im więcej pracuję, tym mniej śpię."],e:"im… tym."},
{q:"Мы пойдём пешком, разве что будет дождь.",w:["Pójdziemy pieszo, chyba że będzie padać."],e:"chyba że."}]]],
em:["Грамматика: союзы в тексте","Вставьте слово из списка: ale, chociaż, dlatego, jak i, jeśli, który, że. Каждое слово можно использовать один раз, одно лишнее.",[
{q:"Eksperci podkreślają, ___ dzieci powinny mniej czasu spędzać przed ekranem.",a:["że"],e:"podkreślać, że…"},
{q:"___ telefon może być pomocny w nauce, często rozprasza uczniów.",a:["Chociaż"],e:"Уступка в начале предложения."},
{q:"Zakaz używania telefonów popierają zarówno rodzice, ___ nauczyciele.",a:["jak i"],e:"zarówno… jak i."},
{q:"Uczniowie początkowo protestowali, ___ szybko się przyzwyczaili.",a:["ale"],e:"Возражение."},
{q:"Na przerwach znów jest głośno, ___ szkoła kupiła stoły do ping-ponga.",a:["dlatego"],e:"Следствие."},
{q:"___ pomysł się sprawdzi, przejmą go inne szkoły.",a:["Jeśli"],e:"Условие. Лишнее слово — który."}]],
v:["chociaż|хотя","mimo że|несмотря на то что","skoro|раз уж","chyba że|разве что","natomiast|же, а вот","podczas gdy|в то время как","pod warunkiem że|при условии что","zatem|следовательно, итак","gdyż|так как","zamiast|вместо","zarówno… jak i|как… так и","kierunek studiów|специальность в вузе","uczelnia|вуз","studia zaoczne|заочное обучение","dyplom|диплом","wykształcenie|образование","umiejętność|умение, навык","wiedza|знания","rozsądny|разумный","wymówka|отговорка","rozpraszać|отвлекать","osiągnięcie|достижение","ocena|оценка","zaliczyć|сдать зачёт"]},

{t:"Одно предложение вместо двух",g:"После урока Вы сможете превращать придаточные в краткие обороты — это отдельное задание экзамена B2.",
th:`<section><h2>Существительное от глагола</h2><p>Почти от любого глагола можно образовать существительное среднего рода на -anie, -enie, -cie: {czytać} → {czytanie}, {ukończyć} → {ukończenie}, {przyjąć} → {przyjęcie}. Есть и короткие: {wyjechać} → {wyjazd}, {powrócić} → {powrót}, {zmienić} → {zmiana}.</p><p>Бывшее дополнение переходит в родительный: {przeczytać książkę} → {przeczytanie książki}.</p></section>
<section><h2>Предлог вместо союза</h2><table><tr><th>Придаточное</th><th>Оборот</th><th>Падеж</th></tr><tr><td>ponieważ (плохо)</td><td>{z powodu choroby}, {przez błąd}</td><td>родит.; przez + винит.</td></tr><tr><td>ponieważ (хорошо)</td><td>{dzięki pomocy}</td><td>дательный</td></tr><tr><td>chociaż</td><td>{mimo deszczu, pomimo zmęczenia}</td><td>родительный</td></tr><tr><td>żeby</td><td>{w celu wyjaśnienia}, {dla poprawy}</td><td>родительный</td></tr><tr><td>kiedy, gdy</td><td>{podczas rozmowy}, {w czasie podróży}</td><td>родительный</td></tr><tr><td>po tym, jak</td><td>{po powrocie}</td><td>предложный</td></tr><tr><td>zanim</td><td>{przed wyjazdem}</td><td>творительный</td></tr><tr><td>jeśli</td><td>{w razie awarii}, {w przypadku choroby}</td><td>родительный</td></tr></table></section>
<section><h2>Глагол требует предлога</h2><p>{czekać na przyjazd} — ждать приезда, {prosić o wyjaśnienie} — просить объяснить, {ostrzegać przed burzą} — предупреждать о буре, {cieszyć się z sukcesu} — радоваться успеху, {namawiać do wyjazdu} — уговаривать поехать, {marzyć o podróży} — мечтать о путешествии.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Dzięki} — только для хорошей причины и с дательным: {dzięki lekarzom}. Для плохой — {z powodu} или {przez}.</p><p>{Mimo} и {pomimo} — без предлога и с родительным: {mimo deszczu}, а не «mimo na deszcz».</p></div>`,
d:["Авария в доме",[["Lokatorka","Dzień dobry, dzwonię w sprawie braku ciepłej wody.","Добрый день, звоню по поводу отсутствия горячей воды."],["Administrator","Tak, z powodu awarii wyłączyliśmy ją w całym budynku.","Да, из-за аварии мы отключили её во всём здании."],["Lokatorka","Dlaczego nikt nas nie uprzedził przed wyłączeniem?","Почему никто не предупредил нас до отключения?"],["Administrator","Do pęknięcia rury doszło w nocy. Przepraszam za utrudnienia.","Трубу прорвало ночью. Извините за неудобства."],["Lokatorka","Jak długo potrwa naprawa?","Сколько продлится ремонт?"],["Administrator","Dzięki szybkiej reakcji hydraulików skończymy przed wieczorem.","Благодаря быстрой реакции сантехников закончим до вечера."],["Lokatorka","A co w razie przedłużenia prac?","А если работы затянутся?"],["Administrator","Po każdej zmianie terminu wyślemy SMS do mieszkańców.","После каждого изменения срока отправим жильцам SMS."],["Lokatorka","Proszę też o obniżenie rachunku za ten miesiąc.","Прошу также снизить счёт за этот месяц."],["Administrator","Oczywiście, po złożeniu wniosku. Formularz jest na stronie.","Конечно, после подачи заявления. Форма есть на сайте."]]],
ex:[
["От глагола к существительному","Образуйте отглагольное существительное.",[
{q:"przygotować obiad → ___ obiadu",a:["przygotowanie"],e:"-ać → -anie."},
{q:"ukończyć studia → ___ studiów",a:["ukończenie"],e:"-yć → -enie."},
{q:"otworzyć sklep → ___ sklepu",a:["otwarcie"],e:"otwarty → otwarcie."},
{q:"zmienić pracę → ___ pracy",a:["zmiana","zmienienie"],e:"Обычно zmiana."},
{q:"podjąć decyzję → ___ decyzji",a:["podjęcie"],e:"podjęty → podjęcie."},
{q:"wyjechać za granicę → ___ za granicę",a:["wyjazd"],e:"Короткая форма: wyjazd."}]],
["Какой предлог?","Выберите предлог по смыслу и падежу.",[
{q:"___ pomocy sąsiadów szybko posprzątaliśmy.",o:["Dzięki","Z powodu","Mimo"],e:"Хорошая причина."},
{q:"Lot odwołano ___ mgły.",o:["z powodu","dzięki","w celu"],e:"Плохая причина + родительный."},
{q:"___ zmęczenia pracowała do nocy.",o:["Mimo","Dzięki","W razie"],e:"Уступка."},
{q:"___ pożaru nie wolno korzystać z windy.",o:["W razie","W celu","Dzięki"],e:"В случае — w razie."},
{q:"Zebraliśmy się ___ omówienia projektu.",o:["w celu","podczas","mimo"],e:"Цель — w celu."}]],
["Замените придаточное","Впишите оборот. Предлог дан.",[
{q:"Kiedy wrócił do domu, zadzwonił. → Po ___ do domu zadzwonił.",a:["powrocie"],e:"powrót → po powrocie."},
{q:"Zanim wyjechali, sprawdzili bilety. → Przed ___ sprawdzili bilety.",a:["wyjazdem"],e:"przed + творительный."},
{q:"Chociaż padał śnieg, poszli w góry. → Mimo ___ poszli w góry.",a:["śniegu","padającego śniegu","opadów śniegu"],e:"mimo + родительный."},
{q:"Gdy rozmawiali, robił notatki. → Podczas ___ robił notatki.",a:["rozmowy"],e:"podczas + родительный."},
{q:"Nie przyszła, bo jest chora. → Nie przyszła z powodu ___.",a:["choroby"],e:"z powodu + родительный."}]],
["Глагол и его предлог","Выберите продолжение.",[
{q:"Wszyscy czekają ___.",o:["na poprawę pogody","poprawy pogody","o poprawę pogody"],e:"czekać na + винительный."},
{q:"Meteorolodzy ostrzegają ___.",o:["przed silnym wiatrem","o silny wiatr","na silny wiatr"],e:"ostrzegać przed + творительный."},
{q:"Koleżanka namówiła mnie ___.",o:["do udziału w kursie","na udziałem w kursie","o udział w kursie"],e:"namówić do + родительный."},
{q:"Rodzice cieszą się ___.",o:["z sukcesu córki","na sukces córki","o sukces córki"],e:"cieszyć się z + родительный."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Несмотря на дождь, концерт состоялся.",w:["Mimo deszczu koncert się odbył.","Koncert się odbył mimo deszczu."],e:"Предложение простое, запятой нет."},
{q:"Из-за аварии закрыли две улицы.",w:["Z powodu awarii zamknięto dwie ulice."],e:"z powodu + родительный."},
{q:"Прошу объяснить эту ситуацию.",w:["Proszę o wyjaśnienie tej sytuacji."],e:"prosić o + винительный."}]]],
em:["Грамматика: преобразование предложений","Перепишите предложение, использовав слово в скобках. Смысл не меняется. Это восьмое задание модуля, 5 баллов за пять предложений. Впишите только недостающую часть.",[
{q:"Zrezygnowaliśmy ze spaceru, ponieważ nadciągała burza. (z powodu) → Zrezygnowaliśmy ze spaceru ___.",a:["z powodu nadciągającej burzy","z powodu burzy"],e:"Причастие сохраняет смысл: nadciągającej burzy."},
{q:"Olek zapomniał, żeby kupić chleb. (o) → Olek zapomniał ___.",a:["o kupieniu chleba","o kupnie chleba"],e:"zapomnieć o + предложный."},
{q:"Rodzice ucieszyli się, że syn zdał egzamin. (z) → Rodzice ucieszyli się ___.",a:["ze zdania egzaminu przez syna","ze zdanego egzaminu syna","ze zdanego przez syna egzaminu","z egzaminu zdanego przez syna"],e:"Перед zd- предлог звучит ze."},
{q:"Kiedy skończył studia, wyjechał. (po) → ___ wyjechał.",a:["Po skończeniu studiów","Po ukończeniu studiów","Po studiach"],e:"po + предложный."},
{q:"Znalazła pracę, ponieważ dobrze zna języki. (dzięki) → Znalazła pracę ___.",a:["dzięki dobrej znajomości języków","dzięki znajomości języków"],e:"znać → znajomość, дательный: znajomości."}]],
v:["z powodu|из-за","dzięki|благодаря","mimo, pomimo|несмотря на","w celu|с целью","w razie|в случае","podczas|во время","wskutek|вследствие","ze względu na|ввиду, учитывая","awaria|авария, поломка","naprawa|ремонт, починка","hydraulik|сантехник","rura|труба","utrudnienie|неудобство, помеха","wniosek|заявление","rachunek|счёт","obniżenie|снижение","ukończenie|окончание","powrót|возвращение","zmiana|перемена, смена","rozwiązanie|решение","ostrzegać przed|предупреждать о","namawiać do|уговаривать","znajomość|знание, знакомство","brak|отсутствие, нехватка"]},

{t:"Трудное склонение: легенды и история",g:"После урока Вы сможете склонять «неправильные» слова и пересказать польскую легенду.",
th:`<section><h2>Особые существительные</h2><table><tr><th>Слово</th><th>Родительный</th><th>Творительный</th><th>Множественное</th></tr><tr><td>{książę} — князь</td><td>{księcia}</td><td>{księciem}</td><td>{książęta}</td></tr><tr><td>{ksiądz} — ксёндз</td><td>{księdza}</td><td>{księdzem}</td><td>{księża}</td></tr><tr><td>{ręka} — рука</td><td>{ręki}</td><td>{ręką}</td><td>{ręce}, род. {rąk}</td></tr><tr><td>{oko} — глаз</td><td>{oka}</td><td>{okiem}</td><td>{oczy}, род. {oczu}</td></tr><tr><td>{tydzień} — неделя</td><td>{tygodnia}</td><td>{tygodniem}</td><td>{tygodnie}</td></tr><tr><td>{imię} — имя</td><td>{imienia}</td><td>{imieniem}</td><td>{imiona}</td></tr><tr><td>{zwierzę} — животное</td><td>{zwierzęcia}</td><td>{zwierzęciem}</td><td>{zwierzęta}</td></tr></table></section>
<section><h2>Мужские на -a и средние на -um</h2><p>{poeta, artysta, mężczyzna} в единственном склоняются как женские: {poety, poetę, poetą}; во множественном — {poeci, artyści, mężczyźni}.</p><p>{muzeum, liceum, centrum} в единственном не меняются, во множественном: {muzea, muzeów, muzeach}.</p></section>
<section><h2>Местоимения после предлога</h2><p>{jego} → {do niego}, {jemu, mu} → {dzięki niemu}, {jej} → {od niej}, {je} → {na nie}, {ich} → {bez nich}. Ударную форму ставят в начало: {Jemu nie wierzę}, но {Nie wierzę mu}.</p></section>
<section><h2>Фамилии</h2><p>{Kowalski} склоняется как прилагательное: {Kowalskiego, Kowalskim}. {Nowak}: {pana Nowaka}, но {pani Nowak} не меняется. Семья: {państwo Nowakowie}, {u państwa Nowaków}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Siebie} нет в именительном, а {sobie} часто не переводится: {Idź sobie!} — Уходи! {Wyobraź sobie…} — Представь…</p><p>{Swój} относится к подлежащему: {Kocha swoją żonę} — свою, {Kocha jego żonę} — чужую.</p></div>`,
d:["На экскурсии",[["Przewodniczka","Stoimy przed pomnikiem księcia Kraka, legendarnego założyciela miasta.","Мы стоим перед памятником князю Краку, легендарному основателю города."],["Turysta","To ten, który zabił smoka?","Это тот, который убил дракона?"],["Przewodniczka","Według legendy zrobił to szewczyk o imieniu Skuba.","По легенде, это сделал сапожник по имени Скуба."],["Turysta","W jaki sposób?","Каким образом?"],["Przewodniczka","Podrzucił mu owcę wypełnioną siarką. Smok ją zjadł i pił wodę z Wisły, aż pękł.","Подбросил ему овцу, набитую серой. Дракон её съел и пил воду из Вислы, пока не лопнул."],["Turysta","Biedne zwierzę! A co dostał szewczyk?","Бедное животное! А что получил сапожник?"],["Przewodniczka","Rękę księżniczki i pół królestwa, jak to w bajkach.","Руку принцессы и полцарства, как водится в сказках."],["Turysta","Czy w którymś z muzeów można zobaczyć kości smoka?","Можно ли в каком-нибудь из музеев увидеть кости дракона?"],["Przewodniczka","Wiszą przy wejściu do katedry. Naukowcy sądzą jednak, że to kości mamuta.","Они висят у входа в собор. Учёные, однако, считают, что это кости мамонта."],["Turysta","Nie mówmy o tym dzieciom, one wierzą w smoka.","Не будем говорить об этом детям, они верят в дракона."]]],
ex:[
["Особые существительные","Поставьте слово в нужную форму.",[
{q:"Legenda opowiada o dzielnym ___. (książę)",a:["księciu"],e:"Предложный: o księciu."},
{q:"Trzymała w ___ list. (ręka, ед. ч.)",a:["ręce","ręku"],e:"Предложный: w ręce, также w ręku."},
{q:"Miał niebieskie ___. (oko)",a:["oczy"],e:"oko → oczy."},
{q:"Wrócę za dwa ___. (tydzień)",a:["tygodnie"],e:"dwa tygodnie."},
{q:"Rycerz o ___ Zawisza. (imię)",a:["imieniu"],e:"o imieniu — по имени."},
{q:"Boję się dzikich ___. (zwierzę)",a:["zwierząt"],e:"Родительный множественного: zwierząt."}]],
["Мужчины на -a и музеи","Выберите форму.",[
{q:"Czytałem wiersze tego ___.",o:["poety","poeta","poecie"],e:"Родительный: poety."},
{q:"Znam tych ___.",o:["artystów","artyści","artysty"],e:"Винительный лично-мужской = родительный."},
{q:"W Krakowie jest wiele ___.",o:["muzeów","muzeum","muzeumów"],e:"Родительный множественного: muzeów."},
{q:"Rozmawiałam z tym ___.",o:["mężczyzną","mężczyznem","mężczyzna"],e:"Творительный: mężczyzną."}]],
["Местоимения","Впишите форму местоимения в скобках.",[
{q:"Nie pójdę tam bez ___. (oni)",a:["nich"],e:"После предлога: nich."},
{q:"Dzięki ___ zrozumiałem historię. (on)",a:["niemu"],e:"dzięki + дательный: niemu."},
{q:"Przyjrzał ___ się uważnie. (ona)",a:["jej"],e:"przyjrzeć się + дательный: jej."},
{q:"Kup ___ coś ładnego. (ты сам)",a:["sobie"],e:"Возвратное: sobie."},
{q:"Patrzę na ___ z podziwem. (one: obrazy)",a:["nie"],e:"na nie — винительный, не-личные."}]],
["Прослушайте легенду","Прослушайте легенду о Варшаве и выберите ответ.",[
{q:"Kim był Wars?",o:["ubogim rybakiem","księciem","kupcem"],e:"«Ubogi rybak»."},
{q:"Kto poprosił Warsa i jego żonę o nocleg?",o:["książę, który zgubił drogę","syrena","kapłan"],e:"Князь заблудился на охоте."},
{q:"Jak gospodarze przyjęli gościa?",o:["podzielili się tym, co mieli","odmówili","poprosili o zapłatę"],e:"Накормили рыбой и дали лучшую постель."},
{q:"Skąd wzięła się nazwa miasta?",o:["od imion małżonków","od nazwy rzeki","od imienia księcia"],e:"Wars и Sawa → Warszawa."}],
{hear:"Dawno temu nad Wisłą mieszkał ubogi rybak Wars ze swoją żoną Sawą. Pewnego wieczoru do ich chaty zapukał nieznajomy. Był to książę, który podczas polowania zgubił drogę. Małżonkowie nie wiedzieli, kim jest ich gość, ale poczęstowali go rybą i oddali mu najlepsze łóżko. Rano książę powiedział: przyjęliście mnie jak swego, dlatego ta ziemia od dziś należy do was. Z czasem wokół chaty powstała osada, a potem miasto, które od imion Warsa i Sawy nazwano Warszawą."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Представь себе князя без королевства.",w:["Wyobraź sobie księcia bez królestwa."],e:"wyobrazić sobie + винительный."},
{q:"Мы были в гостях у семьи Новак.",w:["Byliśmy w gościach u państwa Nowaków."],e:"u państwa Nowaków."},
{q:"Он говорил о своих детях.",w:["Mówił o swoich dzieciach."],e:"swoich — его собственных."}]]],
em:["Грамматика: существительные, прилагательные, местоимения","Поставьте слова в скобках в нужную форму. Это пятое задание модуля «Грамматика».",[
{q:"Twardowski był szlachcicem i ___. (czarnoksiężnik)",a:["czarnoksiężnikiem"],e:"być + творительный."},
{q:"Interesował się ___. (magia)",a:["magią"],e:"interesować się + творительный."},
{q:"Podpisał umowę z ___. (diabeł)",a:["diabłem"],e:"diabeł → diabłem."},
{q:"Diabeł miał spełniać wszystkie ___ życzenia. (on)",a:["jego"],e:"Притяжательное: jego."},
{q:"Po ___ czasie diabeł przyszedł po zapłatę. (pewien)",a:["pewnym"],e:"po + предложный: pewnym."},
{q:"Legendę zna wielu ___. (Polak)",a:["Polaków"],e:"wielu + родительный."}]],
v:["legenda|легенда","książę|князь","księżniczka|принцесса","król|король","królestwo|королевство","rycerz|рыцарь","smok|дракон","założyciel|основатель","szewc|сапожник","rybak|рыбак","chata|хижина, изба","polowanie|охота","dawno temu|давным-давно","pewnego dnia|однажды","skarb|сокровище","dusza|душа","diabeł|чёрт, дьявол","czarownica|ведьма","pomnik|памятник","wiek|век, возраст","powstanie|восстание, возникновение","wojna|война","pokój|мир, комната","należeć do|принадлежать"]},
{t:"Сравнения: тоньше и точнее",g:"После урока Вы сможете сравнивать образ жизни, товары и города так, чтобы Вас не поправляли.",
th:`<section><h2>Степени сравнения: повторение</h2><table><tr><th>Слово</th><th>Сравнительная</th><th>Превосходная</th></tr><tr><td>{dobry} / {dobrze}</td><td>{lepszy} / {lepiej}</td><td>{najlepszy} / {najlepiej}</td></tr><tr><td>{zły} / {źle}</td><td>{gorszy} / {gorzej}</td><td>{najgorszy} / {najgorzej}</td></tr><tr><td>{duży} / {dużo}</td><td>{większy} / {więcej}</td><td>{największy} / {najwięcej}</td></tr><tr><td>{mały} / {mało}</td><td>{mniejszy} / {mniej}</td><td>{najmniejszy} / {najmniej}</td></tr><tr><td>{lekki} / {lekko}</td><td>{lżejszy} / {lżej}</td><td>{najlżejszy} / {najlżej}</td></tr><tr><td>{wysoki} / {wysoko}</td><td>{wyższy} / {wyżej}</td><td>{najwyższy} / {najwyżej}</td></tr></table></section>
<section><h2>Когда берут bardziej</h2><p>С причастиями, многими длинными и относительными прилагательными: {bardziej zmęczony}, {bardziej interesujący}, {bardziej chory}. С {bardziej} прилагательное остаётся в исходной форме.</p></section>
<section><h2>Усиление и ослабление</h2><p>{o wiele lepszy, znacznie lepszy, dużo lepszy} — гораздо лучше; {nieco droższy, trochę droższy} — чуть дороже; {coraz trudniejszy} — всё труднее; {jak najszybciej} — как можно быстрее; {zdecydowanie najlepszy} — безусловно лучший; {dwa razy większy} — в два раза больше.</p></section>
<section><h2>Два способа сравнить</h2><p>{niż} + именительный: {Warszawa jest większa niż Kraków.} {od} + родительный: {Warszawa jest większa od Krakowa.} Перед целым предложением — только {niż}: {Zarabia więcej, niż myślisz.}</p><p>Одинаковость: {tak samo drogi jak}, {równie dobry jak}. Из группы: {najstarszy z nas}, {jedno z najpiękniejszych miast}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Bardziej lepszy» — ошибка, как «более лучший». «Более интересный» — {ciekawszy} или {bardziej interesujący}.</p><p>{Starszy brat} — старший брат, {starszy pan} — пожилой мужчина, а {stary} о человеке звучит резко.</p></div>`,
d:["Город или деревня",[["Edyta","I co, nie żałujesz, że wyprowadziłeś się z Warszawy?","Ну что, не жалеешь, что уехал из Варшавы?"],["Norbert","Ani trochę. Śpię lepiej i wydaję o wiele mniej.","Ни капли. Сплю лучше и трачу гораздо меньше."],["Edyta","Ale do pracy masz chyba dwa razy dalej?","Но до работы тебе, наверное, вдвое дальше?"],["Norbert","Owszem, za to pociąg jest wygodniejszy niż metro w godzinach szczytu.","Да, зато поезд удобнее, чем метро в час пик."],["Edyta","A życie kulturalne? Dla mnie to jedna z najważniejszych rzeczy.","А культурная жизнь? Для меня это одна из важнейших вещей."],["Norbert","Jest uboższe, nie będę ukrywał. Ale im rzadziej chodzę do teatru, tym bardziej się cieszę.","Она беднее, скрывать не буду. Но чем реже хожу в театр, тем больше радуюсь."],["Edyta","Mnie byłoby coraz trudniej bez znajomych.","Мне было бы всё труднее без друзей."],["Norbert","Sąsiedzi są bardziej otwarci, niż się spodziewałem.","Соседи более открытые, чем я ожидал."],["Edyta","Brzmi to coraz lepiej. Kiedy mogę przyjechać?","Звучит всё лучше. Когда можно приехать?"],["Norbert","Jak najszybciej! Najlepiej w najbliższy weekend.","Как можно скорее! Лучше всего в ближайшие выходные."]]],
ex:[
["Сравнительная степень","Поставьте слово в скобках в сравнительную степень.",[
{q:"Ta walizka jest ___ od tamtej. (lekki)",a:["lżejsza"],e:"lekki → lżejszy, женский род."},
{q:"Dziś czuję się ___ niż wczoraj. (źle)",a:["gorzej"],e:"źle → gorzej."},
{q:"Szukamy ___ mieszkania. (tani)",a:["tańszego"],e:"tani → tańszy, родительный."},
{q:"Mów ___, nie słyszę. (głośno)",a:["głośniej"],e:"głośno → głośniej."},
{q:"Kupili ___ dom niż my. (mały)",a:["mniejszy"],e:"mały → mniejszy."},
{q:"Wstaję ___ niż mąż. (wcześnie)",a:["wcześniej"],e:"wcześnie → wcześniej."}]],
["Превосходная степень","Впишите форму с naj-.",[
{q:"To jedna z ___ firm w kraju. (znany)",a:["najbardziej znanych"],e:"znany — причастие, поэтому najbardziej."},
{q:"Był to ___ dzień w moim życiu. (szczęśliwy)",a:["najszczęśliwszy","najbardziej szczęśliwy"],e:"szczęśliwy → najszczęśliwszy."},
{q:"Mieszka ___ z nas wszystkich. (daleko)",a:["najdalej"],e:"daleko → dalej → najdalej."},
{q:"Rysy to ___ szczyt Polski. (wysoki)",a:["najwyższy"],e:"wysoki → najwyższy."}]],
["Усилить или ослабить","Выберите слово.",[
{q:"Proszę odpisać ___ najszybciej.",o:["jak","coraz","bardziej"],e:"jak najszybciej — как можно быстрее."},
{q:"Ceny są ___ wyższe, trudno to wytrzymać.",o:["coraz","jak","najbardziej"],e:"Всё выше — coraz wyższe."},
{q:"Ten model jest ___ lepszy, nie ma co porównywać.",o:["o wiele","bardzo","bardziej"],e:"Гораздо лучше — o wiele lepszy."},
{q:"Im ___ praca, tym większa satysfakcja.",o:["trudniejsza","trudna","najtrudniejsza"],e:"im + сравнительная, tym + сравнительная."},
{q:"Jestem ___ zmęczona niż wczoraj.",o:["bardziej","więcej","większa"],e:"С причастием — bardziej."}]],
["Niż или od?","Выберите правильное продолжение.",[
{q:"Kraków jest starszy ___.",o:["od Warszawy","niż Warszawy","od Warszawa"],e:"od + родительный."},
{q:"Film był lepszy, ___.",o:["niż myślałam","od myślałam","jak myślałam"],e:"Перед предложением — niż."},
{q:"Ona gotuje równie dobrze ___.",o:["jak jej mama","niż jej mama","od mamy"],e:"równie… jak."},
{q:"To najciekawsza ___.",o:["z tych książek","niż te książki","od tych książek"],e:"Из группы: z + родительный."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Это одно из красивейших мест в Польше.",w:["To jedno z najpiękniejszych miejsc w Polsce."],e:"jedno z + родительный множественного."},
{q:"Жизнь в деревне дешевле, чем в городе.",w:["Życie na wsi jest tańsze niż w mieście."],e:"na wsi, w mieście."}]]],
em:["Грамматика: степени сравнения в тексте","Впишите нужную форму слова в скобках. Это седьмое задание модуля «Грамматика».",[
{q:"Badania pokazują, że krótszy tydzień pracy nie oznacza ___ wyników. (zły)",a:["gorszych"],e:"Родительный множественного: gorszych."},
{q:"Wypoczęci ludzie popełniają ___ błędów. (mało)",a:["mniej"],e:"mało → mniej."},
{q:"Pracownicy są też ___ nastawieni do nowych zadań. (pozytywnie)",a:["bardziej pozytywnie","pozytywniej"],e:"Обе формы верны, первая чаще."},
{q:"Im ___ jest przerwa, tym lepiej wracamy do pracy. (długi)",a:["dłuższa"],e:"długi → dłuższy, женский род."},
{q:"___ skorzystały na zmianie małe firmy. (dużo)",a:["Najwięcej"],e:"dużo → najwięcej."}]],
v:["porównanie|сравнение","w porównaniu z|по сравнению с","o wiele|гораздо","nieco|немного, несколько","coraz|всё (больше, лучше)","jak najszybciej|как можно быстрее","zaleta|достоинство","wada|недостаток","wygoda|удобство","koszty życia|стоимость жизни","godziny szczytu|час пик","dojazd|дорога, подъезд","wyprowadzić się|съехать, переехать","żałować|жалеть","spodziewać się|ожидать","przyzwyczaić się|привыкнуть","ubogi|бедный","otwarty|открытый","spokojny|спокойный","tłok|давка, толкотня","okolica|окрестности","jakość|качество","równie|столь же","owszem|да, действительно"]},

{t:"Общество и право: контрольная",g:"Урок собирает грамматику уроков 31–39 и даёт слова, без которых не понять новости о стране.",
th:`<section><h2>Государство: минимум слов</h2><p>{Sejm} и {Senat} — палаты парламента, {ustawa} — закон, {rząd} — правительство, {województwo} — воеводство, {gmina} — община, {wybory} — выборы, {głosować na} — голосовать за (+ винительный), {obywatelstwo} — гражданство.</p></section>
<section><h2>Права и обязанности</h2><table><tr><th>Конструкция</th><th>Пример</th></tr><tr><td>{mieć prawo do} + родит.</td><td>{Mam prawo do odwołania.}</td></tr><tr><td>{być zobowiązanym do} + родит.</td><td>{Jest pan zobowiązany do zapłaty.}</td></tr><tr><td>{ubiegać się o} + винит.</td><td>{Ubiegam się o obywatelstwo.}</td></tr><tr><td>{podlegać} + дат.</td><td>{Dochody podlegają opodatkowaniu.}</td></tr><tr><td>{zgodnie z} + твор.</td><td>{Zgodnie z ustawą mamy 14 dni.}</td></tr></table></section>
<section><h2>Что проверяет контрольная</h2><p>Залог и -no/-to (урок 31), вид (32), причастия и деепричастия (33, 34), числа (35), союзы (36), обороты вместо придаточных (37), трудное склонение (38), степени сравнения (39).</p><p>Если ошибок больше трёх в одном блоке, вернитесь к уроку, указанному в пояснении.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Prawo} — и право, и закон в целом, а конкретный закон — {ustawa}. {Zakon} — это монашеский орден!</p><p>{Odwołać się od decyzji} — обжаловать решение, а {odwołać wizytę} — отменить визит.</p></div>`,
d:["Обжалование решения",[["Klientka","Dostałam decyzję odmowną i nie wiem, co robić.","Я получила отказ и не знаю, что делать."],["Doradca","Kiedy została pani doręczona?","Когда Вам его вручили?"],["Klientka","Pięć dni temu. Listonosz przyniósł ją w poniedziałek.","Пять дней назад. Почтальон принёс его в понедельник."],["Doradca","Zgodnie z przepisami ma pani czternaście dni na odwołanie.","По закону у Вас четырнадцать дней на обжалование."],["Klientka","Do kogo mam je skierować?","Кому его адресовать?"],["Doradca","Do organu wyższej instancji, ale za pośrednictwem urzędu, który wydał decyzję.","В вышестоящий орган, но через учреждение, которое вынесло решение."],["Klientka","Czy muszę podać powody?","Нужно ли указать причины?"],["Doradca","Wystarczy napisać, że nie zgadza się pani z decyzją, ale lepiej ją uzasadnić.","Достаточно написать, что Вы не согласны с решением, но лучше обосновать."],["Klientka","Brakowało tylko jednego zaświadczenia. Mam je już przy sobie.","Не хватало только одной справки. Она уже при мне."],["Doradca","Świetnie, proszę dołączyć kopię i zachować potwierdzenie nadania.","Отлично, приложите копию и сохраните квитанцию об отправке."]]],
ex:[
["Залог, безличные формы, вид","Выберите форму.",[
{q:"Nową ustawę ___ w zeszłym tygodniu.",o:["przyjęto","została przyjęta","przyjmuje się"],e:"Ustawę — винительный, событие в прошлом. Урок 31."},
{q:"Wniosek ___ przez urzędnika wczoraj.",o:["został odrzucony","był odrzucany","odrzucono"],e:"Событие с исполнителем. Урок 31."},
{q:"Nie zdążyliśmy ___ odwołania w terminie.",o:["złożyć","składać","złożymy"],e:"zdążyć + совершенный. Урок 32."},
{q:"Proszę nie ___ oryginałów, wystarczą kopie.",o:["wysyłać","wysłać","wyślij"],e:"Запрет — несовершенный. Урок 32."}]],
["Причастия и деепричастия","Впишите форму глагола в скобках.",[
{q:"Osoby ___ się o obywatelstwo muszą znać język. (ubiegać)",a:["ubiegające"],e:"ubiegają → ubiegające. Урок 33."},
{q:"Dokumenty ___ po terminie nie będą rozpatrzone. (złożyć)",a:["złożone"],e:"złożyć → złożony. Урок 33."},
{q:"___ umowę, zwróć uwagę na daty. (podpisywać)",a:["podpisując"],e:"Одновременность. Урок 34."},
{q:"Nie ___ przepisów, popełnił błąd. (znać)",a:["znając"],e:"Причина. Урок 34."}]],
["Числа, склонение, сравнение","Впишите нужную форму.",[
{q:"W wyborach startowało siedmiu ___. (kandydat)",a:["kandydatów"],e:"siedmiu + родительный. Урок 35."},
{q:"Spotkanie z ___ ministrami trwało godzinę. (2, словом)",a:["dwoma"],e:"Творительный. Урок 35."},
{q:"W formularzu brakuje pani ___. (imię)",a:["imienia"],e:"brakować + родительный: imienia. Урок 38."},
{q:"Potrzebujemy ___ przepisów. (dobry, сравнительная)",a:["lepszych"],e:"dobry → lepszy, родительный. Урок 39."},
{q:"Rozmawiałem o tym z panią ___ (Kowalska).",a:["Kowalską"],e:"Склоняется как прилагательное. Урок 38."}]],
["Союзы и обороты","Выберите вариант.",[
{q:"___ zmian w prawie musimy złożyć nowy wniosek.",o:["Z powodu","Mimo że","Skoro"],e:"Предлог + родительный. Урок 37."},
{q:"Decyzja jest ważna, ___ ktoś się od niej odwoła.",o:["chyba że","dzięki","zarówno"],e:"Разве что. Урок 36."},
{q:"___ złożeniu wniosku dostanie pan numer sprawy.",o:["Po","Przed","Podczas"],e:"po + предложный. Урок 37."},
{q:"Prawo dotyczy zarówno obywateli, ___ cudzoziemców.",o:["jak i","tak i","ale też"],e:"zarówno… jak i. Урок 36."}]],
["Прочитайте объявление общины","Верно (TAK), неверно (NIE) или нет информации (BI)?",[
{q:"Pieniądze można przeznaczyć tylko na drogi.",f:["TAK","NIE","BI"],c:1,e:"На любой проект для жителей."},
{q:"Pomysł może zgłosić osoba, która nie ma polskiego obywatelstwa.",f:["TAK","NIE","BI"],c:0,e:"«Bez względu na obywatelstwo»."},
{q:"Głosować można również przez internet.",f:["TAK","NIE","BI"],c:0,e:"«W urzędzie lub elektronicznie»."},
{q:"W zeszłym roku wybudowano siłownię.",f:["TAK","NIE","BI"],c:2,e:"О прошлом годе в тексте нет ни слова."},
{q:"Projekt musi podpisać co najmniej trzydzieści osób.",f:["TAK","NIE","BI"],c:0,e:"«Poparty przez minimum trzydziestu mieszkańców»."}],
"Rusza kolejna edycja budżetu obywatelskiego. Mieszkańcy gminy, bez względu na obywatelstwo, mogą zgłaszać własne pomysły na wydanie dwustu tysięcy złotych. Może to być remont chodnika, plac zabaw albo cykl koncertów. Projekt musi być poparty przez minimum trzydziestu mieszkańców. Po sprawdzeniu przez urzędników lista zostanie opublikowana na stronie gminy. Głosować będzie można w urzędzie lub elektronicznie od pierwszego do piętnastego czerwca."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Вы имеете право обжаловать решение. (к женщине)",w:["Ma pani prawo odwołać się od decyzji."],e:"odwołać się od + родительный."},
{q:"По закону срок составляет четырнадцать дней.",w:["Zgodnie z ustawą termin wynosi czternaście dni."],e:"zgodnie z + творительный."}]]],
em:["Письмо: официальное обращение","Вам отказали в разрешении на парковку для жителей из-за отсутствия справки. Напишите обращение в управление: сообщите о решении, объясните ситуацию, приложите документ и попросите пересмотреть дело. Объём — около 120 слов.",null,null,
"Szanowni Państwo, zwracam się z prośbą o ponowne rozpatrzenie mojego wniosku o wydanie abonamentu parkingowego dla mieszkańców. Decyzją z dnia 4 maja mój wniosek został odrzucony z powodu braku zaświadczenia o zameldowaniu. Pragnę wyjaśnić, że w dniu składania dokumentów nie otrzymałam jeszcze tego zaświadczenia, mimo że wystąpiłam o nie dwa tygodnie wcześniej. Obecnie dysponuję już wymaganym dokumentem i załączam jego kopię. Mieszkam przy ulicy Lipowej od trzech lat i codziennie dojeżdżam samochodem do pracy w sąsiedniej miejscowości, gdzie nie kursuje komunikacja miejska. Brak abonamentu oznacza dla mnie bardzo wysokie koszty parkowania. W związku z powyższym proszę o ponowną analizę sprawy i wydanie pozytywnej decyzji. W razie pytań proszę o kontakt telefoniczny lub mailowy. Będę wdzięczna za szybką odpowiedź. Z poważaniem, Irena Morska. Załącznik: kopia zaświadczenia o zameldowaniu",
["Есть обращение Szanowni Państwo и подпись Z poważaniem","Названы решение, его дата и причина отказа","Просьба сформулирована прямо: proszę o…","Есть обороты официального стиля: w związku z, zwracam się z prośbą, załączam","Объём от 108 до 132 слов"]],
v:["rząd|правительство","wybory|выборы","głosować na|голосовать за","gmina|община, муниципалитет","obywatel|гражданин","cudzoziemiec|иностранец","obywatelstwo|гражданство","prawo do|право на","obowiązek|обязанность","przepis|правило, норма","odwołanie|обжалование","odwołać się od|обжаловать что","decyzja odmowna|отказ","rozpatrzyć|рассмотреть","termin|срок","zaświadczenie|справка","załącznik|приложение","uzasadnić|обосновать","ubiegać się o|добиваться, подавать на","zgodnie z|в соответствии с","podatek|налог","dochód|доход","zgłosić|заявить, подать","poprzeć|поддержать"]},

{t:"Управление глаголов: переговоры на работе",g:"После урока Вы сможете вести рабочий разговор: договариваться, возражать и соглашаться на условиях.",
th:`<section><h2>Глаголы, которые расходятся с русским</h2><table><tr><th>Глагол</th><th>Падеж</th><th>Пример</th></tr><tr><td>{zazdrościć} — завидовать</td><td>дат. + родит.</td><td>{Zazdroszczę ci pracy.}</td></tr><tr><td>{gratulować} — поздравлять</td><td>дат. + родит.</td><td>{Gratuluję pani awansu.}</td></tr><tr><td>{używać, potrzebować}</td><td>родит.</td><td>{Potrzebuję urlopu.}</td></tr><tr><td>{dotyczyć} — касаться</td><td>родит.</td><td>{Umowa dotyczy sprzedaży.}</td></tr><tr><td>{kierować, zarządzać}</td><td>твор.</td><td>{Kieruję zespołem.}</td></tr><tr><td>{przeszkadzać, pomagać}</td><td>дат.</td><td>{Hałas mi przeszkadza.}</td></tr></table></section>
<section><h2>Глаголы с предлогом</h2><p>{zależeć od} — зависеть от; {polegać na} — заключаться в, полагаться на (+ предложный); {zgadzać się na} + винит. — соглашаться на; {zgadzać się z} + твор. — соглашаться с; {starać się o} — добиваться; {odpowiadać za} — отвечать за; {zwracać uwagę na} — обращать внимание на; {składać się z} — состоять из.</p></section>
<section><h2>Язык переговоров</h2><p>{Rozumiem pańskie stanowisko, jednak…} — Понимаю Вашу позицию, однако… {Czy byliby państwo skłonni…?} — Были бы Вы готовы…? {Proponuję kompromis.} {Nie mogę się na to zgodzić.} {Wróćmy do tego punktu później.}</p></section>
<section><h2>Зарплата и условия</h2><p>{podwyżka} — повышение зарплаты, {awans} — повышение в должности, {brutto} и {netto} — до и после вычетов, {okres wypowiedzenia} — срок предупреждения об увольнении, {nadgodziny} — сверхурочные.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Поздравлять с повышением» — {gratulować awansu}, без «z». «Ждать ответа» — {czekać na odpowiedź}. «Спросить у начальника» — {zapytać szefa}, без «u».</p><p>{Pytać o} — спрашивать о, {prosić o} — просить: {Proszę o podwyżkę, a pytam o urlop.}</p></div>`,
d:["Разговор о повышении",[["Kierownik","Chciała pani ze mną porozmawiać. Słucham.","Вы хотели со мной поговорить. Слушаю."],["Magda","Od roku kieruję dodatkowo drugim zespołem i chciałabym prosić o podwyżkę.","Я уже год дополнительно руковожу вторым отделом и хотела бы попросить о повышении зарплаты."],["Kierownik","Doceniam pani pracę, jednak budżet jest już zamknięty.","Ценю Вашу работу, но бюджет уже закрыт."],["Magda","Rozumiem, ale moje obowiązki wzrosły o połowę, a pensja się nie zmieniła.","Понимаю, но обязанностей стало в полтора раза больше, а зарплата не изменилась."],["Kierownik","O jakiej kwocie pani myśli?","О какой сумме Вы думаете?"],["Magda","O tysiącu złotych brutto. Zależy mi też na jednym dniu pracy zdalnej.","О тысяче злотых до вычетов. Мне также важен один день удалённой работы."],["Kierownik","Na pracę zdalną mogę zgodzić się od zaraz.","На удалённую работу могу согласиться хоть сейчас."],["Magda","A co z podwyżką?","А что с повышением?"],["Kierownik","Proponuję kompromis: pięćset od lipca i kolejne pięćset od stycznia.","Предлагаю компромисс: пятьсот с июля и ещё пятьсот с января."],["Magda","Zgoda, pod warunkiem że wpiszemy to do umowy.","Согласна, при условии что мы внесём это в договор."]]],
ex:[
["Падеж после глагола","Поставьте слово в скобках в нужную форму.",[
{q:"Gratuluję panu ___! (sukces)",a:["sukcesu"],e:"gratulować czego — родительный."},
{q:"Zazdroszczę ___ spokoju. (siostra)",a:["siostrze"],e:"zazdrościć komu — дательный."},
{q:"Pan Jacek zarządza ___. (hotel)",a:["hotelem"],e:"zarządzać czym — творительный."},
{q:"To pytanie nie dotyczy ___. (praca)",a:["pracy"],e:"dotyczyć czego — родительный."},
{q:"Używam tego ___ codziennie. (program)",a:["programu"],e:"używać czego — родительный."}]],
["Предлог после глагола","Выберите предлог.",[
{q:"Wszystko zależy ___ szefa.",o:["od","z","na"],e:"zależeć od + родительный."},
{q:"Kto odpowiada ___ ten projekt?",o:["za","na","o"],e:"odpowiadać za + винительный."},
{q:"Zależy mi ___ dobrych warunkach.",o:["na","od","o"],e:"zależy mi na + предложный — мне важно."},
{q:"Nie zgadzam się ___ panem.",o:["z","na","do"],e:"С человеком — z + творительный."},
{q:"Nie zgadzam się ___ te warunki.",o:["na","z","o"],e:"На условия — na + винительный."},
{q:"Zespół składa się ___ ośmiu osób.",o:["z","od","na"],e:"składać się z + родительный."}]],
["Дипломатичный ответ","Выберите реплику, уместную на переговорах.",[
{q:"Партнёр просит скидку 30 %, Вы можете дать 10 %.",o:["Rozumiem państwa potrzeby, możemy zaproponować dziesięć procent.","Trzydzieści? Chyba pan żartuje.","Nie."],e:"Признать позицию и предложить своё."},
{q:"Вопрос сложный, Вы хотите отложить его.",o:["Wróćmy do tego punktu pod koniec spotkania.","To nudny temat.","Nie wiem i nie chcę wiedzieć."],e:"Wróćmy — давайте вернёмся."},
{q:"Вы готовы согласиться, но с условием.",o:["Zgadzam się, o ile dostawa będzie w maju.","Zgadzam się z maja.","Muszę się zgodzić, trudno."],e:"o ile — если только."}]],
["Прослушайте разговор","Прослушайте беседу и выберите ответ.",[
{q:"Czego dotyczy rozmowa?",o:["terminu dostawy","ceny towaru","jakości towaru"],e:"Клиент недоволен задержкой."},
{q:"Dlaczego dostawa się opóźniła?",o:["zepsuła się maszyna","kierowca zachorował","zgubiono zamówienie"],e:"«Awaria maszyny»."},
{q:"Co proponuje firma?",o:["zniżkę i część towaru od razu","pełny zwrot pieniędzy","darmowy transport"],e:"Половину завтра и скидку пять процентов."},
{q:"Jak kończy się rozmowa?",o:["klientka przyjmuje propozycję","klientka zrywa umowę","ustalają nowe spotkanie"],e:"«W takim razie zgoda»."}],
{hear:"Dzień dobry, meble miały być w poniedziałek, a mamy czwartek.|Bardzo przepraszam. Mieliśmy awarię maszyny i produkcja stanęła na trzy dni.|Rozumiem, ale za tydzień otwieramy hotel. Nie mogę dłużej czekać.|Proponuję takie rozwiązanie: jutro dostarczymy połowę zamówienia, resztę we wtorek. Dodatkowo obniżymy cenę o pięć procent.|Wolałabym w poniedziałek.|Dobrze, poniedziałek rano, gwarantuję.|W takim razie zgoda. Proszę potwierdzić to mailem."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Мне важно хорошее образование детей.",w:["Zależy mi na dobrym wykształceniu dzieci."],e:"zależeć na + предложный."},
{q:"Поздравляем Вас с повышением! (к мужчине)",w:["Gratulujemy panu awansu!"],e:"Без предлога, родительный."}]]],
em:["Говорение: монолог","Подготовьтесь пять минут и говорите две-три минуты на тему «Pieniądze czy satysfakcja: co jest ważniejsze w pracy?». Нужны вступление, развитие и вывод. В поле запишите только план.",null,null,
"Zastanawiam się, czy w pracy ważniejsze są pieniądze, czy satysfakcja. Moim zdaniem odpowiedź zależy od etapu życia. Z jednej strony pensja jest konieczna. Trudno myśleć o satysfakcji, kiedy brakuje na czynsz. Młoda rodzina zwykle zwraca uwagę przede wszystkim na zarobki i nie widzę w tym nic złego. Z drugiej strony same pieniądze nie wystarczą na długo. Znam osobę, która zarabiała bardzo dobrze, ale codziennie wracała do domu zmęczona i zła. Po dwóch latach zmieniła pracę na gorzej płatną i dziś mówi, że to była najlepsza decyzja w jej życiu. Warto też pamiętać o atmosferze: dobry zespół potrafi wynagrodzić niższą pensję. Podsumowując, uważam, że pieniądze przyciągają nas do pracy, ale to satysfakcja sprawia, że w niej zostajemy.",
["Есть вступление, развитие и вывод","Показаны обе стороны вопроса: z jednej strony, z drugiej strony","Есть пример из жизни","После глаголов стоит верный падеж: zwracać uwagę na, zależeć od","Вы говорили не меньше двух минут"],{speak:180}],
v:["negocjacje|переговоры","warunki|условия","podwyżka|повышение зарплаты","awans|повышение в должности","pensja|зарплата","umowa|договор","okres wypowiedzenia|срок предупреждения об увольнении","nadgodziny|сверхурочные","zespół|команда, отдел","kierować|руководить (+ твор.)","zarządzać|управлять (+ твор.)","zależeć od|зависеть от","zależy mi na|мне важно","odpowiadać za|отвечать за","zgadzać się na|соглашаться на","zgadzać się z|быть согласным с","gratulować|поздравлять","zazdrościć|завидовать","dotyczyć|касаться","doceniać|ценить","dostawa|поставка","opóźnienie|задержка","zniżka|скидка","stanowisko|должность, позиция"]},
{t:"Словообразование: технологии",g:"После урока Вы сможете догадываться о смысле незнакомых слов и говорить о технике и безопасности в сети.",
th:`<section><h2>Приставки меняют глагол</h2><table><tr><th>Приставка</th><th>Смысл</th><th>Пример</th></tr><tr><td>w-, we-</td><td>внутрь</td><td>{wpisać hasło} — ввести пароль</td></tr><tr><td>wy-</td><td>наружу, до конца</td><td>{wypisać się z kursu}</td></tr><tr><td>prze-</td><td>заново, сквозь, чрезмерно</td><td>{przepisać tekst}</td></tr><tr><td>pod-</td><td>снизу, тайком</td><td>{podpisać umowę}</td></tr><tr><td>do-</td><td>добавить</td><td>{dopisać zdanie}</td></tr><tr><td>roz-</td><td>в стороны, начать</td><td>{rozpisać plan na dni}</td></tr><tr><td>od-, ode-</td><td>в ответ, прочь</td><td>{odpisać na mail}</td></tr></table></section>
<section><h2>Суффиксы людей и предметов</h2><p>Люди: <b>-nik</b> {użytkownik}, <b>-arz</b> {dziennikarz}, <b>-ca</b> {sprzedawca}, <b>-ista</b> {specjalista}. Женские формы: {użytkowniczka}, {dziennikarka}, {sprzedawczyni}, {specjalistka}.</p><p>Предметы и места: <b>-arka</b> {drukarka} — принтер, <b>-ownik</b> {słownik} — словарь, <b>-alnia</b> {czytelnia} — читальный зал.</p></section>
<section><h2>Свойства и качества</h2><p><b>-ość</b>: {bezpieczny} → {bezpieczeństwo} (исключение), {szybki} → {szybkość}, {prywatny} → {prywatność}. Возможность: <b>-alny</b>, <b>-liwy</b>: {odwracalny} — обратимый, {możliwy} — возможный. Отрицание: <b>nie-</b> и <b>bez-</b>: {nieznany}, {bezprzewodowy} — беспроводной.</p></section>
<section><h2>Уменьшительные</h2><p>{-ek, -ik, -ka, -ko}: {dom} → {domek}, {kot} → {kotek}, {książka} → {książeczka}. В быту смягчают просьбу: {Chwileczkę!} — минуточку!</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Zapisać} — и записать, и сохранить файл. {Zachować} — сохранить что-то ценное, соблюсти. {Kopia zapasowa} — резервная копия.</p><p>{Konto} — счёт и учётная запись, {rachunek} — счёт к оплате. {Hasło} — и пароль, и лозунг.</p></div>`,
d:["Подозрительное сообщение",[["Babcia","Kamilu, dostałam wiadomość, że muszę dopłacić złotówkę do paczki.","Камиль, я получила сообщение, что надо доплатить злотый за посылку."],["Kamil","Niczego nie klikaj! To pewnie oszustwo.","Ничего не нажимай! Это, наверное, мошенничество."],["Babcia","Ale jest logo poczty i link.","Но там логотип почты и ссылка."],["Kamil","Logo łatwo podrobić. Spójrz na adres nadawcy.","Логотип легко подделать. Посмотри на адрес отправителя."],["Babcia","Jakieś dziwne litery i cyfry. Skąd oni mają mój numer?","Какие-то странные буквы и цифры. Откуда у них мой номер?"],["Kamil","Pewnie z jakiegoś wycieku danych. Zablokuj nadawcę i usuń wiadomość.","Наверное, из какой-то утечки данных. Заблокируй отправителя и удали сообщение."],["Babcia","A jeśli paczka naprawdę czeka?","А если посылка правда ждёт?"],["Kamil","Wtedy wpiszesz numer przesyłki na oficjalnej stronie.","Тогда введёшь номер отправления на официальном сайте."],["Babcia","Dobrze, że zapytałam. Zmienić też hasło do banku?","Хорошо, что спросила. Сменить и пароль от банка?"],["Kamil","Nie zaszkodzi. I włącz potwierdzanie kodem.","Не помешает. И включи подтверждение кодом."]]],
ex:[
["Приставка решает","Выберите глагол.",[
{q:"Proszę ___ hasło i nacisnąć «Zaloguj».",o:["wpisać","wypisać","opisać"],e:"Ввести — wpisać."},
{q:"Zapomniałem ___ na twój mail, przepraszam.",o:["odpisać","podpisać","przepisać"],e:"Ответить — odpisać na."},
{q:"Nie ___ umowy, zanim jej nie przeczytasz!",o:["podpisuj","wpisuj","dopisuj"],e:"Подписать — podpisać."},
{q:"Chcę ___ się z newslettera.",o:["wypisać","wpisać","zapisać"],e:"Отписаться — wypisać się z."},
{q:"Muszę ___ wypracowanie na czysto.",o:["przepisać","odpisać","rozpisać"],e:"Переписать начисто — przepisać."}]],
["Семья слов","Образуйте слово по смыслу.",[
{q:"Osoba, która używa programu, to ___.",a:["użytkownik","użytkowniczka"],e:"używać → użytkownik."},
{q:"Maszyna, która drukuje, to ___.",a:["drukarka"],e:"drukować → drukarka."},
{q:"Internet bez przewodów jest ___.",a:["bezprzewodowy"],e:"bez + przewód."},
{q:"Cecha: prywatny → ___.",a:["prywatność"],e:"-ny → -ność."},
{q:"Program chroni nasze ___. (bezpieczny)",a:["bezpieczeństwo"],e:"Исключение: bezpieczeństwo."}]],
["Догадайтесь о смысле","Что значит слово?",[
{q:"{niewidzialny}",o:["невидимый","слепой","неувиденный вовремя"],e:"nie + widzieć + -alny."},
{q:"{przepłacić}",o:["переплатить","оплатить заранее","отказаться платить"],e:"prze- : чрезмерно."},
{q:"{niezastąpiony}",o:["незаменимый","неуступчивый","незаконный"],e:"zastąpić — заменить."},
{q:"{współpracownik}",o:["коллега по работе","начальник","безработный"],e:"współ- : со-."},
{q:"{rozładowany telefon}",o:["разряженный телефон","разобранный телефон","украденный телефон"],e:"ładować — заряжать."}]],
["Прочитайте совет специалиста","Выберите ответ по тексту.",[
{q:"Jakie hasło jest najlepsze według autora?",o:["długie zdanie","data urodzenia ze znakiem","jedno trudne słowo"],e:"«Kilka przypadkowych słów» — длинная фраза."},
{q:"Czego autor zdecydowanie odradza?",o:["używania jednego hasła wszędzie","korzystania z menedżera haseł","aktualizowania systemu"],e:"Один ключ от всех дверей."},
{q:"Po co robić kopię zapasową?",o:["żeby nie stracić danych","żeby przyspieszyć komputer","żeby ukryć pliki"],e:"При поломке или атаке данные останутся."},
{q:"Jaki ton ma tekst?",o:["praktyczny","ironiczny","oburzony"],e:"Автор даёт практические советы."}],
"Większość włamań nie wynika z geniuszu hakerów, lecz z naszego lenistwa. Używanie jednego hasła do wszystkich kont to tak, jakby jeden klucz otwierał mieszkanie, samochód i biuro. Zamiast skomplikowanego słowa lepiej wymyślić kilka przypadkowych słów, które łatwo zapamiętać, a trudno odgadnąć. Resztę może przechowywać menedżer haseł. Warto także regularnie aktualizować system i raz w miesiącu tworzyć kopię zapasową najważniejszych plików. Dzięki temu awaria dysku będzie kłopotem, a nie katastrofą."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Не нажимайте на ссылки от незнакомых отправителей.",w:["Nie klikaj w linki od nieznanych nadawców."],e:"klikać w + винительный."},
{q:"Я забыл сохранить файл. (мужчина)",w:["Zapomniałem zapisać plik."],e:"zapisać plik — сохранить файл."}]]],
em:["Чтение: выберите лучшее слово","Пятое задание модуля «Чтение»: из близких по смыслу слов подходит только одно.",[
{q:"Smartfon stał się nieodłącznym ___ naszego życia.",o:["elementem","kawałkiem","fragmentem"],e:"nieodłączny element — неотъемлемая часть."},
{q:"Aplikacja pozwala ___ kontakt z rodziną za granicą.",o:["utrzymywać","trzymać","zatrzymywać"],e:"utrzymywać kontakt — поддерживать связь."},
{q:"Zbyt częste korzystanie z telefonu może ___ do problemów ze snem.",o:["prowadzić","kierować","jechać"],e:"prowadzić do — приводить к."},
{q:"Specjaliści ___ uwagę na skutki siedzenia przed ekranem.",o:["zwracają","dają","kładą"],e:"zwracać uwagę na."},
{q:"Warto ___ sobie jeden dzień w tygodniu bez internetu.",o:["wyznaczyć","oznaczyć","zaznaczyć"],e:"wyznaczyć — назначить, выделить."}]],
v:["hasło|пароль","konto|учётная запись, счёт","użytkownik|пользователь","plik|файл","kopia zapasowa|резервная копия","zapisać|сохранить, записать","usunąć|удалить","kliknąć|нажать, щёлкнуть","nadawca|отправитель","odbiorca|получатель","oszustwo|мошенничество","włamanie|взлом","wyciek danych|утечка данных","podrobić|подделать","zabezpieczyć|защитить, обезопасить","urządzenie|устройство","ładowarka|зарядное устройство","ekran|экран","aktualizacja|обновление","bezprzewodowy|беспроводной","sztuczna inteligencja|искусственный интеллект","narzędzie|инструмент","wynalazek|изобретение","przydatny|полезный"]},

{t:"Чужие слова: косвенная речь",g:"После урока Вы сможете точно передавать чужие слова, просьбы и сомнения, пересказывать интервью.",
th:`<section><h2>Время не сдвигается</h2><p>В польском, как и в русском, сохраняется время исходной фразы: «Jestem chory» → {Powiedział, że jest chory.} Меняются лица и слова времени: {jutro} → {następnego dnia}, {wczoraj} → {poprzedniego dnia}, {tutaj} → {tam}.</p></section>
<section><h2>Просьба и приказ: żeby</h2><p>После {prosić, radzić, chcieć} идёт {żeby} с формой прошедшего времени: {Poprosiła, żebym zadzwonił.} После {kazać} обычно стоит инфинитив: {Kazał nam czekać.}</p></section>
<section><h2>Вопрос: czy и вопросительные слова</h2><p>{Zapytał, czy mam czas.} {Zastanawiam się, dlaczego nie przyszła.} Союза {że} в вопросах нет.</p></section>
<section><h2>Глаголы вместо «сказал»</h2><table><tr><th>Глагол</th><th>Значение</th></tr><tr><td>{twierdzić, że}</td><td>утверждать</td></tr><tr><td>{przyznać, że}</td><td>признать</td></tr><tr><td>{zaprzeczyć, że / czemuś}</td><td>отрицать</td></tr><tr><td>{podkreślić, że}</td><td>подчеркнуть</td></tr><tr><td>{obiecać, że}</td><td>пообещать</td></tr><tr><td>{zarzucać komuś, że}</td><td>упрекать кого-то в том, что</td></tr></table>
<p>Дистанция от чужих слов: {rzekomo} — якобы, {podobno} — говорят, что; {jakoby} — будто бы: {Podobno wyjechał za granicę.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Попросил, чтобы я пришёл» — {żebym przyszedł}: окончание лица переходит к {żeby}. «Żeby ja przyszedł» — ошибка.</p><p>{Mieć} + инфинитив передаёт чужое утверждение: {Ma być bogaty} — говорят, он богат; {Mam zadzwonić} — мне велено позвонить.</p></div>`,
d:["Что сказал директор?",[["Paweł","Byłaś na zebraniu? Co powiedział dyrektor?","Ты была на собрании? Что сказал директор?"],["Sylwia","Przyznał, że firma ma kłopoty, ale zaprzeczył, że będą zwolnienia.","Признал, что у фирмы трудности, но отрицал, что будут увольнения."],["Paweł","Podobno mamy się przeprowadzić do mniejszego biura.","Говорят, мы должны переехать в офис поменьше."],["Sylwia","Zapytałam o to. Odpowiedział, że decyzja jeszcze nie zapadła.","Я об этом спросила. Он ответил, что решение ещё не принято."],["Paweł","A co z premiami?","А что с премиями?"],["Sylwia","Obiecał, że wypłacą je w grudniu, i poprosił, żebyśmy byli cierpliwi.","Обещал, что выплатят в декабре, и попросил нас набраться терпения."],["Paweł","To samo mówił rok temu.","То же самое он говорил год назад."],["Sylwia","Ktoś mu to nawet zarzucił. Zrobiło się nieprzyjemnie.","Кто-то его в этом даже упрекнул. Стало неприятно."],["Paweł","I co on na to?","И что он на это?"],["Sylwia","Stwierdził, że rozumie emocje, i zaproponował kolejne spotkanie za tydzień.","Сказал, что понимает эмоции, и предложил новую встречу через неделю."]]],
ex:[
["Передайте слова","Впишите глагол в нужной форме.",[
{q:"«Jestem zajęta». → Powiedziała, że ___ zajęta.",a:["jest"],e:"Время сохраняется, меняется лицо."},
{q:"«Zadzwonię jutro». → Obiecał, że ___ następnego dnia.",a:["zadzwoni"],e:"ja → on."},
{q:"«Zgubiłem klucze». → Przyznał, że ___ klucze.",a:["zgubił"],e:"Прошедшее сохраняется."},
{q:"«Czy masz samochód?» → Zapytał mnie, czy ___ samochód.",a:["mam"],e:"ty → ja."},
{q:"«Nie znamy tego pana». → Twierdzili, że nie ___ tego pana.",a:["znają"],e:"my → oni."}]],
["Просьбы с żeby","Впишите союз в нужной форме и глагол.",[
{q:"«Poczekaj!» → Prosił, ___. (я, мужчина)",a:["żebym poczekał"],e:"żeby + m, прошедшее время."},
{q:"«Kup chleb!» → Prosiła, ___ chleb. (ты, женщина)",a:["żebyś kupiła"],e:"żebyś + kupiła."},
{q:"«Nie krzyczcie!» → Nauczyciel powiedział dzieciom, ___.",a:["żeby nie krzyczały"],e:"dzieci: krzyczały."},
{q:"«Przyjdźcie wcześniej!» → Chciał, ___ wcześniej. (мы, смешанная группа)",a:["żebyśmy przyszli"],e:"żebyśmy + przyszli."}]],
["Какой глагол речи?","Выберите глагол по смыслу.",[
{q:"«To nieprawda, nigdy tam nie byłem». Minister ___, że tam był.",o:["zaprzeczył","przyznał","obiecał"],e:"Отрицал — zaprzeczył."},
{q:"«Tak, to moja wina». Kierowca ___, że to jego wina.",o:["przyznał","zaprzeczył","zapytał"],e:"Признал."},
{q:"«To najważniejsza sprawa!» Lekarz ___, że to najważniejsza sprawa.",o:["podkreślił","poprosił","zaprzeczył"],e:"Подчеркнул."},
{q:"«Na pewno oddam pieniądze». Kolega ___, że odda pieniądze.",o:["obiecał","zarzucił","zapytał"],e:"Пообещал."},
{q:"«Zawsze się spóźniasz!» Żona ___ mu, że zawsze się spóźnia.",o:["zarzuciła","obiecała","doradziła"],e:"Упрекнула."}]],
["Факт или слух?","Что имеет в виду говорящий?",[
{q:"{Podobno zamkną ten sklep.}",o:["слышал, но не уверен","знает точно","сам это решил"],e:"podobno — говорят."},
{q:"{Rzekomy świadek zniknął.}",o:["сомневается, что это был свидетель","жалеет свидетеля","знает свидетеля лично"],e:"rzekomy — мнимый, якобы."},
{q:"{Mam zadzwonić po piątej.}",o:["его попросили позвонить","он любит звонить","он уже звонил"],e:"mieć + инфинитив — велено."}]],
["Прослушайте интервью","Прослушайте беседу с писательницей и выберите ответ.",[
{q:"Co pisarka mówi o krytykach?",o:["czyta ich, ale się nie przejmuje","nigdy ich nie czyta","zawsze się z nimi zgadza"],e:"«Czytam, ale śpię spokojnie»."},
{q:"Czy bohaterka książki to autorka?",o:["zaprzecza temu","przyznaje to","nie chce odpowiedzieć"],e:"«To nie ja»."},
{q:"Co jest prawdziwe w książce?",o:["dom babci","ślub","podróż do Ameryki"],e:"«Dom mojej babci»."},
{q:"Co obiecała czytelnikom?",o:["że napisze dalszy ciąg","że przestanie pisać","że przyjedzie na targi"],e:"«Będzie druga część»."}],
{hear:"Pani najnowsza powieść wywołała burzę. Czyta pani recenzje?|Czytam, ale śpię spokojnie. Nie każdemu muszę się podobać.|Czytelnicy pytają, czy Helena to pani.|To nie ja, choć wszyscy mi to wmawiają. Ona jest odważniejsza i nie umie gotować.|A coś jest prawdziwe?|Dom. To dom mojej babci, z tym samym skrzypiącym progiem.|Zakończenie jest otwarte. Dowiemy się, co było dalej?|Tak, będzie druga część. Obiecałam to już tylu osobom, że nie mam wyjścia."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Он спросил, не хочу ли я кофе.",w:["Zapytał, czy nie chcę kawy."],e:"Косвенный вопрос — czy."},
{q:"Врач посоветовал мне больше гулять. (мне — мужчине)",w:["Lekarz poradził mi, żebym więcej spacerował."],e:"radzić, żeby."}]]],
em:["Письмо: отчёт о встрече","Вы сотрудничаете с городской газетой. Напишите отчёт (sprawozdanie) о встрече жителей с мэром: где и когда прошла, кто выступал, о чём спрашивали, чем закончилась. Объём — около 150 слов. Передайте слова участников косвенной речью.",null,null,
"Spotkanie mieszkańców z burmistrzem. W czwartek 12 maja w Domu Kultury odbyło się otwarte spotkanie mieszkańców z burmistrzem Janem Wroną. Przyszło ponad sto osób, przede wszystkim rodzice małych dzieci i seniorzy. Na początku burmistrz przedstawił plany na najbliższy rok. Podkreślił, że najważniejszą inwestycją będzie budowa nowego przedszkola. Następnie głos zabrali mieszkańcy. Pani Halina z ulicy Polnej zapytała, kiedy zostanie naprawiony chodnik przed przychodnią. Burmistrz przyznał, że remont się opóźnia, i obiecał, że prace zakończą się do września. Jeden z mieszkańców zarzucił władzom, że nie informują o zamykanych ulicach. W odpowiedzi rzeczniczka urzędu zapowiedziała uruchomienie bezpłatnych powiadomień SMS. Najwięcej emocji wywołała sprawa parkingu przy rynku. Kupcy twierdzili, że bez niego stracą klientów, natomiast młodzi mieszkańcy woleliby w tym miejscu drzewa i ławki. Ostatecznie ustalono, że decyzja zapadnie po konsultacjach. Spotkanie trwało dwie godziny i przebiegło w dobrej atmosferze. Kolejne zaplanowano na październik.",
["Указаны место, дата, участники и тема","События идут по порядку: na początku, następnie, ostatecznie","Есть не меньше четырёх разных глаголов речи","Стиль нейтральный, без личных оценок автора","Объём от 135 до 165 слов"]],
v:["twierdzić|утверждать","przyznać|признать","zaprzeczyć|отрицать, опровергнуть","podkreślić|подчеркнуть","obiecać|пообещать","zarzucać|упрекать, ставить в вину","zapowiedzieć|анонсировать","kazać|велеть","radzić|советовать","zastanawiać się|размышлять, задумываться","podobno|говорят, что","rzekomo|якобы","wypowiedź|высказывание","zebranie|собрание","głos zabrał|слово взял","zapaść (o decyzji)|быть принятым (о решении)","zwolnienie|увольнение","premia|премия","cierpliwy|терпеливый","powieść|роман","recenzja|рецензия","sprawozdanie|отчёт","burmistrz|мэр, бургомистр","następnego dnia|на следующий день"]},

{t:"Люди и идиомы",g:"После урока Вы сможете описать характер человека и понять, почему у поляка «мухи в носу».",
th:`<section><h2>Характер</h2><p>{uczciwy} — честный, {życzliwy} — доброжелательный, {uparty} — упрямый, {skąpy} — скупой, {pracowity} — трудолюбивый, {wrażliwy} — чувствительный, {pewny siebie} — уверенный в себе, {godny zaufania} — достойный доверия.</p></section>
<section><h2>Идиомы с частями тела</h2><table><tr><th>Выражение</th><th>Смысл</th></tr><tr><td>{mieć głowę na karku}</td><td>иметь голову на плечах</td></tr><tr><td>{trzymać język za zębami}</td><td>держать язык за зубами</td></tr><tr><td>{mieć dwie lewe ręce}</td><td>быть неумехой</td></tr><tr><td>{wziąć nogi za pas}</td><td>дать дёру</td></tr><tr><td>{mieć muchy w nosie}</td><td>быть не в духе</td></tr><tr><td>{trzymać kciuki}</td><td>болеть за кого-то, желать удачи</td></tr><tr><td>{mieć czegoś po dziurki w nosie}</td><td>быть сытым по горло</td></tr></table></section>
<section><h2>Другие частые выражения</h2><p>{bułka z masłem} — проще простого, {nie mój cyrk, nie moje małpy} — не моё дело, {owijać w bawełnę} — ходить вокруг да около, {spaść z nieba} — свалиться как подарок, {raz na ruski rok} — раз в сто лет, {robić z igły widły} — делать из мухи слона.</p></section>
<section><h2>Чувства</h2><p>{być wzruszonym} — быть растроганным, {wściekły} — взбешённый, {rozczarowany} — разочарованный, {dumny z} + род. — гордый чем-то, {zazdrosny o} + вин. — ревнующий к, {wstydzić się} + род. — стыдиться.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Ложные друзья: {dumny} — гордый, а не думающий; {zapamiętały} — ярый; {uroda} — красота; {dywan} — ковёр; {puszka} — банка; {pensja} — зарплата; {zapomnieć} — забыть.</p><p>Идиомы не переводят дословно. На экзамене одна-две уместные украсят текст, пять — испортят.</p></div>`,
d:["Новый сосед",[["Danuta","Poznałaś już tego nowego z trzeciego piętra?","Ты уже познакомилась с этим новеньким с третьего этажа?"],["Renata","Tak. Na początku myślałam, że ma muchy w nosie, bo nie powiedział dzień dobry.","Да. Сначала я думала, что он не в духе, потому что он не поздоровался."],["Danuta","A teraz?","А теперь?"],["Renata","Okazało się, że jest po prostu nieśmiały. Wczoraj naprawił mi kran.","Оказалось, он просто застенчивый. Вчера он починил мне кран."],["Danuta","No proszę! Mój mąż ma dwie lewe ręce, wszystko muszę robić sama.","Надо же! А у моего мужа руки не из того места, всё приходится делать самой."],["Renata","Dla niego to była bułka z masłem. Nawet nie chciał pieniędzy.","Для него это было проще простого. Даже денег не захотел."],["Danuta","Spadł nam z nieba! Zaprośmy go na ciasto.","Прямо подарок судьбы! Давай пригласим его на пирог."],["Renata","Dobrze, tylko nie wypytuj go o rodzinę. Chyba się niedawno rozwiódł.","Хорошо, только не расспрашивай его о семье. Кажется, он недавно развёлся."],["Danuta","Umiem trzymać język za zębami.","Я умею держать язык за зубами."],["Renata","Danka, znam cię dwadzieścia lat…","Данка, я знаю тебя двадцать лет…"]]],
ex:[
["Какой это человек?","Подберите прилагательное.",[
{q:"Nigdy nie kłamie i zawsze oddaje długi. Jest ___.",o:["uczciwy","skąpy","uparty"],e:"Честный."},
{q:"Nie zmienia zdania, nawet gdy nie ma racji. Jest ___.",o:["uparty","życzliwy","nieśmiały"],e:"Упрямый."},
{q:"Szkoda mu każdej złotówki. Jest ___.",o:["skąpy","hojny","wrażliwy"],e:"Скупой. hojny — щедрый."},
{q:"Chętnie pomaga i uśmiecha się do ludzi. Jest ___.",o:["życzliwy","zarozumiały","leniwy"],e:"Доброжелательный."},
{q:"Uważa, że jest lepszy od wszystkich. Jest ___.",o:["zarozumiały","skromny","pracowity"],e:"Заносчивый."}]],
["Что это значит?","Выберите смысл идиомы.",[
{q:"{Jutro mam egzamin, trzymaj kciuki!}",o:["пожелай мне удачи","помоги мне сделать шпаргалку","держи меня за руку"],e:"trzymać kciuki — держать большие пальцы на удачу."},
{q:"{Nie owijaj w bawełnę.}",o:["говори прямо","не кутайся","не спеши"],e:"Не ходи вокруг да около."},
{q:"{Widujemy się raz na ruski rok.}",o:["очень редко","каждый Новый год","раз в год по расписанию"],e:"Раз в сто лет."},
{q:"{Robisz z igły widły.}",o:["преувеличиваешь","хорошо мастеришь","шьёшь"],e:"Делаешь из мухи слона."},
{q:"{Mam tego po dziurki w nosie.}",o:["мне это надоело","у меня насморк","мне этого хватит на всех"],e:"Сыт по горло."}]],
["Дополните идиому","Впишите пропущенное слово.",[
{q:"Dla niej ten test to bułka z ___.",a:["masłem"],e:"Булка с маслом — проще простого."},
{q:"Nie mój cyrk, nie moje ___.",a:["małpy"],e:"Не мой цирк, не мои обезьяны."},
{q:"Złodziej wziął nogi za ___.",a:["pas"],e:"Дал дёру."},
{q:"Ma głowę na ___, poradzi sobie.",a:["karku"],e:"Есть голова на плечах."}]],
["Чувства и падежи","Поставьте слово в скобках в нужную форму.",[
{q:"Jestem dumny z ___. (córka)",a:["córki"],e:"dumny z + родительный."},
{q:"Wstydzę się swojego ___. (błąd)",a:["błędu"],e:"wstydzić się + родительный."},
{q:"On jest zazdrosny o ___. (żona)",a:["żonę"],e:"zazdrosny o + винительный."},
{q:"Jesteśmy rozczarowani ___. (wynik)",a:["wynikiem"],e:"rozczarowany + творительный."}]],
["Ложные друзья","Что значит слово?",[
{q:"{dywan}",o:["ковёр","диван","дверь"],e:"Диван — kanapa или sofa."},
{q:"{uroda}",o:["красота","уродство","урожай"],e:"Урожай — plony, urodzaj."},
{q:"{puszka}",o:["консервная банка","пушка","пушок"],e:"Пушка — armata."},
{q:"{zawód}",o:["профессия или разочарование","завод","заводь"],e:"Завод — fabryka, zakład."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Он выглядит уверенным в себе, но на самом деле застенчив.",w:["Wydaje się pewny siebie, ale naprawdę jest nieśmiały.","Wydaje się pewny siebie, ale jest naprawdę nieśmiały."],e:"wydaje się — кажется."},
{q:"Она умеет держать язык за зубами.",w:["Umie trzymać język za zębami."],e:"za zębami — творительный."}]]],
em:["Письмо: характеристика","«Dzięki takim ludziom świat jest piękny». Опишите человека, которым Вы восхищаетесь: кто это, внешность, характер с примерами, почему он важен для Вас. Объём — около 150 слов. Такое задание было на экзамене B2 в июне 2023 года.",null,null,
"Osobą, którą szczerze podziwiam, jest moja sąsiadka, pani Zofia. Ma siedemdziesiąt osiem lat, jest niska i szczupła, a jej siwe włosy zawsze są starannie uczesane. Najbardziej charakterystyczne są jednak jej oczy: jasne, uważne i pełne ciepła. Pani Zofia przez czterdzieści lat pracowała jako pielęgniarka i do dziś nie potrafi przejść obojętnie obok kogoś, kto potrzebuje pomocy. Jest osobą życzliwą i niezwykle pracowitą. Dwa razy w tygodniu czyta książki dzieciom w szpitalu, a zimą gotuje zupę dla bezdomnych. Potrafi też być uparta. Kiedy miasto chciało wyciąć stare lipy przy naszej ulicy, zebrała pięćset podpisów i wygrała. Nigdy nie mówi o swoich zasługach, przeciwnie, wstydzi się pochwał. Cenię ją za skromność i poczucie humoru. Kiedy przeprowadziłam się do Polski i nikogo tu nie znałam, właśnie ona zapukała do moich drzwi z ciepłym ciastem. Dzięki niej zrozumiałam, że dobro nie musi być głośne. Chciałabym w jej wieku mieć tyle samo energii i serca dla ludzi.",
["Понятно, кто этот человек и кем он Вам приходится","Есть внешность, но не больше четверти текста","Каждая черта характера подтверждена примером","Объяснено, за что Вы цените человека: cenię ją za + винительный","Объём от 135 до 165 слов"]],
v:["uczciwy|честный","życzliwy|доброжелательный","uparty|упрямый","skąpy|скупой","hojny|щедрый","pracowity|трудолюбивый","wrażliwy|чувствительный","nieśmiały|застенчивый","zarozumiały|заносчивый","skromny|скромный","pewny siebie|уверенный в себе","godny zaufania|достойный доверия","podziwiać|восхищаться","szanować|уважать","dumny z|гордый чем","wzruszony|растроганный","rozczarowany|разочарованный","wściekły|взбешённый","wstydzić się|стыдиться","trzymać kciuki|желать удачи","bułka z masłem|проще простого","mieć muchy w nosie|быть не в духе","poczucie humoru|чувство юмора","cecha|черта, свойство"]},
{t:"Стиль: разговор и документ",g:"После урока Вы сможете переключаться между разговорной и официальной речью и управлять порядком слов.",
th:`<section><h2>Порядок слов</h2><p>Новое и важное — в конце: {Książkę kupiła Anna.} — книгу купила именно Анна. {Anna kupiła książkę.} — Анна купила именно книгу. Безударные {się, mi, go, mu} не ставят в начало и избегают ставить в самый конец: {Bardzo mi się podoba.}</p></section>
<section><h2>Частицы, которые делают речь живой</h2><table><tr><th>Частица</th><th>Оттенок</th><th>Пример</th></tr><tr><td>{przecież}</td><td>ведь, же</td><td>{Przecież ci mówiłem!}</td></tr><tr><td>{chyba}</td><td>наверное</td><td>{Chyba masz rację.}</td></tr><tr><td>{akurat}</td><td>как раз; «как же!»</td><td>{Akurat wychodziłam.}</td></tr><tr><td>{wręcz}</td><td>прямо-таки</td><td>{To wręcz niemożliwe.}</td></tr><tr><td>{wcale nie}</td><td>вовсе не</td><td>{Wcale nie jest drogo.}</td></tr><tr><td>{niech}</td><td>пусть</td><td>{Niech pani usiądzie.}</td></tr></table></section>
<section><h2>Три уровня речи</h2><table><tr><th>Разговорное</th><th>Нейтральное</th><th>Официальное</th></tr><tr><td>{fajny}</td><td>{dobry, ciekawy}</td><td>{interesujący, wartościowy}</td></tr><tr><td>{załatwić}</td><td>{zorganizować}</td><td>{dokonać formalności}</td></tr><tr><td>{kasa}</td><td>{pieniądze}</td><td>{środki finansowe}</td></tr><tr><td>{facet}</td><td>{mężczyzna}</td><td>{osoba płci męskiej}</td></tr><tr><td>{dać znać}</td><td>{powiedzieć}</td><td>{poinformować, powiadomić}</td></tr></table></section>
<section><h2>Письмо в организацию</h2><p>{Szanowni Państwo, w nawiązaniu do rozmowy…} — в продолжение разговора; {uprzejmie proszę o…} — убедительно прошу; {w załączeniu przesyłam…} — во вложении направляю; {z góry dziękuję} — заранее благодарю; {z poważaniem} — с уважением.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Witam} в начале письма к незнакомому человеку многие поляки считают невежливым. Надёжнее {Szanowna Pani} или {Szanowny Panie}.</p><p>После обращения ставят запятую и продолжают со строчной буквы либо ставят восклицательный знак и начинают с прописной.</p></div>`,
d:["Как написать хозяйке квартиры",[["Oleg","Zobacz, napisałem do właścicielki: «Cześć, kaloryfer nie działa, zróbcie coś».","Посмотри, я написал хозяйке: «Привет, батарея не работает, сделайте что-нибудь»."],["Hania","Chyba żartujesz! Przecież to starsza pani.","Ты, наверное, шутишь! Она ведь пожилая дама."],["Oleg","Wcale nie żartuję. W domu mamy dwanaście stopni.","Вовсе не шучу. Дома двенадцать градусов."],["Hania","Rozumiem, ale zacznij od «Szanowna Pani».","Понимаю, но начни с «Szanowna Pani»."],["Oleg","To wręcz urzędowo brzmi.","Это звучит прямо как в учреждении."],["Hania","Tak ma brzmieć. Potem napisz, od kiedy nie działa ogrzewanie.","Так и должно звучать. Потом напиши, с какого времени не работает отопление."],["Oleg","Od wtorku. I «uprzejmie proszę o pilną naprawę»?","Со вторника. И «убедительно прошу о срочном ремонте»?"],["Hania","Właśnie. Dodaj, kiedy jesteś w domu.","Именно. Добавь, когда ты бываешь дома."],["Oleg","A na koniec «pozdro»?","А в конце «пока»?"],["Hania","Akurat! «Z poważaniem» i pełne nazwisko.","Как же! «Z poważaniem» и полная фамилия."]]],
ex:[
["Частицы","Выберите слово по смыслу.",[
{q:"___ wiesz, że nie jem mięsa! (ведь)",o:["Przecież","Chyba","Niech"],e:"przecież — ведь."},
{q:"Nie widziałem go dzisiaj, ___ jest chory. (наверное)",o:["chyba","przecież","wręcz"],e:"chyba — наверное."},
{q:"Ten film ___ nie był nudny. (вовсе)",o:["wcale","akurat","chyba"],e:"wcale nie."},
{q:"___ pan wejdzie i się rozgości. (пусть)",o:["Niech","Akurat","Wcale"],e:"Вежливое приглашение: niech pan wejdzie."},
{q:"Zadzwoniłeś ___, kiedy brałam prysznic. (как раз)",o:["akurat","wręcz","wcale"],e:"akurat — как раз."}]],
["Порядок слов","Какой вариант отвечает на вопрос естественнее?",[
{q:"Kto upiekł ten tort?",o:["Tort upiekła mama.","Mama upiekła tort.","Mama tort upiekła."],e:"Новое — мама — стоит в конце."},
{q:"Co zgubił Piotr?",o:["Piotr zgubił paszport.","Paszport zgubił Piotr.","Zgubił paszport Piotr."],e:"Новое — паспорт."},
{q:"Как сказать «Мне очень нравится этот город»?",o:["Bardzo mi się podoba to miasto.","Mi się bardzo podoba to miasto.","Podoba bardzo to miasto mi się."],e:"mi не ставят в начало."}]],
["Замените на официальное","Подберите слово для делового письма.",[
{q:"Chcę wam powiedzieć, że…",o:["Pragnę poinformować, że…","Dam wam znać, że…","Mówię wam, że…"],e:"pragnę poinformować."},
{q:"Dajcie mi kasę z powrotem.",o:["Proszę o zwrot środków.","Oddajcie pieniądze!","Chcę kasę."],e:"zwrot środków — возврат средств."},
{q:"Nie działa mi pralka.",o:["Pralka uległa awarii.","Pralka padła.","Pralka się popsuła i koniec."],e:"ulec awarii — выйти из строя."},
{q:"Dzięki z góry!",o:["Z góry dziękuję.","Wielkie dzięki!","Dziękówka."],e:"Нейтрально-официальная формула."}]],
["Официальное письмо: пропуски","Впишите недостающее слово.",[
{q:"___ Państwo, piszę w sprawie reklamacji.",a:["Szanowni"],e:"Szanowni Państwo."},
{q:"W ___ przesyłam kopię paragonu. (во вложении)",a:["załączeniu","załączniku"],e:"w załączeniu, также w załączniku."},
{q:"W ___ do rozmowy telefonicznej potwierdzam termin.",a:["nawiązaniu"],e:"w nawiązaniu do + родительный."},
{q:"Z ___, Jan Lis",a:["poważaniem","wyrazami szacunku"],e:"z poważaniem — с уважением."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Убедительно прошу срочно ответить.",w:["Uprzejmie proszę o pilną odpowiedź."],e:"prosić o + винительный."},
{q:"Это вовсе не так трудно, как ты думаешь.",w:["To wcale nie jest takie trudne, jak myślisz."],e:"takie… jak."}]]],
em:["Чтение: восстановите текст","Второе задание модуля «Чтение»: из текста вынули фрагменты. Выберите подходящий для каждого пропуска. Смотрите на союз, запятую и падеж.",[
{q:"Пропуск 1",o:["że forma jest równie ważna jak treść","więc nikt nie odpowiada","której nie wysłano"],e:"«Zapominamy, że…» — нужен союз że."},
{q:"Пропуск 2",o:["który nie zna nas osobiście","której napisaliśmy","które jest krótkie"],e:"adresat — мужской род: który."},
{q:"Пропуск 3",o:["zanim klikniemy «wyślij»","chociaż mail już dotarł","dlatego że lubimy kawę"],e:"Совет прочитать письмо до отправки."},
{q:"Пропуск 4",o:["dzięki czemu szybciej dostaniemy odpowiedź","mimo że nikt go nie czyta","aby temat był dłuższy"],e:"Польза от ясной темы письма."}],
"Piszemy coraz więcej maili i coraz częściej zapominamy, (1). Zbyt swobodny ton może urazić adresata, (2), a zbyt sztywny zniechęcić dobrego znajomego. Warto poświęcić minutę na przeczytanie wiadomości, (3). Dobry mail ma konkretny temat, (4). Na końcu nie zapomnijmy o podpisie: imię, nazwisko i numer telefonu oszczędzą wszystkim kłopotu."],
v:["przecież|ведь","chyba|наверное","akurat|как раз","wręcz|прямо-таки","wcale nie|вовсе не","właśnie|именно","dać znać|дать знать","poinformować|сообщить","uprzejmie proszę|убедительно прошу","w nawiązaniu do|в продолжение, в связи с","w załączeniu|во вложении","z góry dziękuję|заранее благодарю","z poważaniem|с уважением","w sprawie|по поводу","zwrot|возврат","reklamacja|жалоба, претензия","ulec awarii|выйти из строя","ogrzewanie|отопление","kaloryfer|батарея","pilny|срочный","adresat|адресат","treść|содержание","urazić|задеть, обидеть","swobodny|непринуждённый"]},

{t:"Письмо: рассуждение (rozprawka)",g:"После урока Вы сможете написать аргументированный текст на 260 слов по ясной схеме.",
th:`<section><h2>Что требуют на экзамене</h2><p>Модуль «Письмо» на B2 длится 90 минут. Из трёх наборов выбирают один и пишут оба текста: обычно короткий на 40–60 слов и длинный на 240–260 либо два текста примерно по 150. Баллы: задание — 10, языковые средства — 16, правильность — 14.</p></section>
<section><h2>Схема на пять абзацев</h2><table><tr><th>Абзац</th><th>Задача</th><th>Слова</th></tr><tr><td>1</td><td>тема и тезис</td><td>{Coraz częściej mówi się o…, Uważam, że…}</td></tr><tr><td>2</td><td>первый довод и пример</td><td>{Po pierwsze…, Świadczy o tym…}</td></tr><tr><td>3</td><td>второй довод и пример</td><td>{Kolejnym argumentem jest…, Ponadto…}</td></tr><tr><td>4</td><td>возражение и ответ на него</td><td>{Przeciwnicy twierdzą, że…, Trudno się z tym zgodzić.}</td></tr><tr><td>5</td><td>вывод</td><td>{Podsumowując…, Biorąc pod uwagę powyższe argumenty…}</td></tr></table></section>
<section><h2>Как набрать баллы за язык</h2><p>Вместо {ja myślę} — {uważam, sądzę, jestem zdania, że…, moim zdaniem}. Вместо {jest} — {stanowi, wynika z, polega na}. Чередуйте длинные и короткие предложения, используйте одно причастие, одно деепричастие и один страдательный оборот.</p></section>
<section><h2>Время</h2><p>10 минут на план, 15 на короткий текст, 45 на длинный, 20 на проверку. При проверке идите по списку: падеж после предлога, вид, запятые перед {że} и {który}, буквы ó/u, rz/ż, ch/h.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Argument przemawia za} — довод говорит в пользу: {za} + творительный. {Argument przeciwko} + дательный: {przeciwko zakazowi}.</p><p>Не пишите «na mój wzgląd». Правильно: {moim zdaniem, według mnie}.</p></div>`,
d:["Спор: телефоны в школе",[["Nauczycielka","Uważam, że w szkole nie powinno być telefonów.","Я считаю, что в школе не должно быть телефонов."],["Ojciec","Nie zgodzę się. Dziecko musi mieć kontakt z rodzicami.","Не соглашусь. У ребёнка должна быть связь с родителями."],["Nauczycielka","W nagłych sytuacjach może zadzwonić z sekretariatu.","В экстренных случаях он может позвонить из секретариата."],["Ojciec","Poza tym telefon pomaga w nauce: są słowniki, mapy, filmy.","Кроме того, телефон помогает в учёбе: есть словари, карты, фильмы."],["Nauczycielka","Teoretycznie tak. W praktyce uczniowie na przerwach w ogóle ze sobą nie rozmawiają.","Теоретически да. На практике ученики на переменах вообще не разговаривают друг с другом."],["Ojciec","To akurat trudno podważyć.","С этим как раз трудно поспорить."],["Nauczycielka","Badania pokazują też, że sama obecność telefonu rozprasza.","Исследования также показывают, что отвлекает само присутствие телефона."],["Ojciec","Może więc rozwiązaniem byłyby szafki, a nie całkowity zakaz?","Может, тогда решением были бы шкафчики, а не полный запрет?"],["Nauczycielka","To rozsądny kompromis. Zaproponuję go dyrekcji.","Это разумный компромисс. Предложу его дирекции."]]],
ex:[
["Место фразы в тексте","В какой части рассуждения стоит эта фраза?",[
{q:"{Biorąc pod uwagę powyższe argumenty, uważam…}",f:["вступление","доводы","возражение","вывод"],c:3,e:"«Принимая во внимание сказанное» — вывод."},
{q:"{Coraz częściej słyszymy, że…}",f:["вступление","доводы","возражение","вывод"],c:0,e:"Ввод темы."},
{q:"{Przeciwnicy tego rozwiązania twierdzą, że…}",f:["вступление","доводы","возражение","вывод"],c:2,e:"Мнение противников."},
{q:"{Kolejnym argumentem jest…}",f:["вступление","доводы","возражение","вывод"],c:1,e:"Следующий довод."}]],
["Богаче, чем «я думаю»","Впишите пропущенное слово.",[
{q:"Jestem ___, że warto próbować. (я того мнения)",a:["zdania"],e:"jestem zdania, że…"},
{q:"___ mnie to zły pomysł. (по-моему)",a:["Według"],e:"według + родительный."},
{q:"Z jednej ___ to wygodne, z drugiej drogie.",a:["strony"],e:"z jednej strony… z drugiej strony."},
{q:"Świadczy o ___ rosnąca liczba klientów. (об этом)",a:["tym"],e:"świadczyć o + предложный."},
{q:"Wszystko przemawia ___ tym rozwiązaniem. (в пользу)",a:["za"],e:"przemawiać za + творительный."}]],
["Довод или пустая фраза?","Какой вариант сильнее поддерживает тезис «Стоит учить языки»?",[
{q:"Praca",o:["Osoby znające języki szybciej znajdują pracę za granicą.","Języki są bardzo ważne i potrzebne.","Każdy wie, że trzeba się uczyć."],e:"Конкретное следствие, а не повтор тезиса."},
{q:"Podróże",o:["Dzięki znajomości języka można poznać mieszkańców, a nie tylko zabytki.","Podróże są fajne.","Lubię podróżować z rodziną."],e:"Связь с темой и противопоставление."},
{q:"Kontrargument",o:["Choć tłumacze internetowi są coraz lepsi, nie zastąpią rozmowy.","Niektórzy nie lubią się uczyć.","Tłumacze są niedobrzy."],e:"Возражение признано и опровергнуто."}]],
["Исправьте ошибку","В предложении одна ошибка. Выберите правильный вариант.",[
{q:"Uważam że, to dobry pomysł.",o:["Uważam, że to dobry pomysł.","Uważam że to dobry pomysł.","Uważam, że, to dobry pomysł."],e:"Запятая — перед że."},
{q:"Dzięki hałasowi nie mogę spać.",o:["Z powodu hałasu nie mogę spać.","Dzięki hałasu nie mogę spać.","Z powodu hałasem nie mogę spać."],e:"Плохая причина — z powodu + родительный."},
{q:"Ludzie, które mieszkają w mieście, spieszą się.",o:["Ludzie, którzy mieszkają w mieście, spieszą się.","Ludzie, który mieszkają w mieście, spieszą się.","Ludzie którzy mieszkają w mieście spieszą się."],e:"Лично-мужская форма: którzy."},
{q:"Szkoła powinna uczyć samodzielność.",o:["Szkoła powinna uczyć samodzielności.","Szkoła powinna uczyć samodzielnością.","Szkoła powinna uczyć na samodzielność."],e:"uczyć czego — родительный."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"С этим мнением трудно согласиться.",w:["Trudno zgodzić się z tą opinią.","Trudno się zgodzić z tą opinią.","Z tą opinią trudno się zgodzić."],e:"zgodzić się z + творительный."},
{q:"Подводя итог, считаю этот запрет ненужным.",w:["Podsumowując, uważam ten zakaz za niepotrzebny."],e:"uważać coś za + винительный."}]]],
em:["Письмо: rozprawka","«Czy pieniądze są najważniejszym czynnikiem motywującym w pracy?» Напишите рассуждение на 260 слов. Это тема экзамена B2 июня 2023 года. Поставьте таймер на 55 минут вместе с планом.",null,null,
"Każdy z nas chodzi do pracy między innymi po to, żeby zarabiać. Nic dziwnego, że podwyżka uchodzi za najlepszy sposób na zmotywowanie pracownika. Uważam jednak, że pieniądze, choć niezbędne, nie są czynnikiem najważniejszym.\n\nPo pierwsze, wpływ podwyżki jest krótkotrwały. Kiedy pensja rośnie, cieszymy się przez kilka miesięcy, a potem przyzwyczajamy się do nowej kwoty. Mój brat po awansie zarabiał prawie dwa razy więcej, ale już po pół roku narzekał na te same problemy co wcześniej.\n\nPo drugie, człowiek potrzebuje poczucia, że jego praca ma sens. Świadczy o tym przykład wolontariuszy, którzy nie dostają ani złotówki, a mimo to poświęcają innym każdą wolną sobotę. Podobnie pielęgniarki czy nauczyciele często zostają w zawodzie nie dla zarobków, lecz dla ludzi.\n\nKolejnym argumentem jest znaczenie atmosfery. Pracownik szanowany przez szefa i lubiany przez kolegów rzadziej szuka nowej posady. Pochwała nic nie kosztuje, a potrafi zdziałać więcej niż premia.\n\nPrzeciwnicy tego poglądu twierdzą, że bez pieniędzy nie da się żyć. Trudno temu zaprzeczyć. Osoba, której nie stać na mieszkanie, rzeczywiście myśli przede wszystkim o pensji. Dotyczy to jednak sytuacji, w której podstawowe potrzeby nie zostały zaspokojone. Kiedy ten próg zostaje przekroczony, na pierwszy plan wysuwają się inne wartości.\n\nBiorąc pod uwagę powyższe argumenty, jestem zdania, że uczciwa pensja jest warunkiem dobrej pracy, ale nie jej motorem. Pieniądze sprawiają, że przychodzimy do firmy, natomiast szacunek, rozwój i poczucie sensu decydują o tym, czy chcemy w niej zostać. Mądry pracodawca powinien więc dbać o jedno i drugie.",
["Тезис сформулирован в первом абзаце","Есть не меньше двух доводов с примерами","Есть возражение и ответ на него","Вывод не повторяет вступление слово в слово","Абзацы разделены, каждый начинается со связки","Объём от 234 до 286 слов"]],
v:["rozprawka|рассуждение, эссе","teza|тезис","argument za|довод за","argument przeciw|довод против","przeciwnik|противник","zwolennik|сторонник","podważyć|оспорить, опровергнуть","uzasadnienie|обоснование","świadczyć o|свидетельствовать о","przemawiać za|говорить в пользу","moim zdaniem|по-моему","jestem zdania, że|я считаю, что","z jednej strony|с одной стороны","z drugiej strony|с другой стороны","ponadto|кроме того","niezbędny|необходимый","czynnik|фактор","wpływ na|влияние на","stanowić|являться, составлять","polegać na|заключаться в","wniosek|вывод; заявление","potrzeba|потребность","szacunek|уважение","rozwój|развитие"]},

{t:"Письмо: другие жанры",g:"После урока Вы сможете быстро написать приглашение, объявление, рекламу, просьбу о поддержке и письмо с жалобой.",
th:`<section><h2>Короткий текст: 40–60 слов</h2><table><tr><th>Жанр</th><th>Что обязательно</th></tr><tr><td>{zaproszenie} — приглашение</td><td>кто, кого, куда, когда, просьба подтвердить</td></tr><tr><td>{ogłoszenie} — объявление</td><td>что предлагают или ищут, условия, контакт</td></tr><tr><td>{życzenia} — поздравление</td><td>обращение, повод ({z okazji} + род.), пожелания в родительном</td></tr><tr><td>{reklama} — реклама</td><td>выгода, повелительное наклонение, контакт</td></tr><tr><td>{podziękowanie} — благодарность</td><td>за что ({za} + вин.), почему это важно</td></tr></table></section>
<section><h2>Приглашение и поздравление</h2><p>{Serdecznie zapraszam na…} + винительный. {Proszę o potwierdzenie przybycia do piątku.} {Z okazji imienin życzę Panu zdrowia, spokoju i kolejnych sukcesów.}</p></section>
<section><h2>Письмо с просьбой: podanie, list motywacyjny</h2><p>Кто я → о чём прошу → почему это нужно → какая польза адресату → благодарность. {Zwracam się z prośbą o wsparcie finansowe…}, {W zamian proponujemy…}, {Liczymy na Państwa przychylność.}</p></section>
<section><h2>Жалоба: reklamacja</h2><p>Что куплено и когда → в чём недостаток → чего Вы требуете → срок. {Domagam się zwrotu pieniędzy} — требую возврата денег. {Oczekuję odpowiedzi w terminie 14 dni.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Życzyć} + дательный + родительный: {życzę Ci szczęścia}, без предлога. {Zaprosić na urodziny}, но {zaprosić do restauracji}.</p><p>В письмах {Pan, Pani, Państwo, Ty, Ci, Twój} пишут с прописной буквы.</p></div>`,
d:["Испорченный диван",[["Klientka","Dzień dobry, chciałabym złożyć reklamację kanapy.","Добрый день, я хотела бы подать претензию на диван."],["Sprzedawca","Kiedy została kupiona?","Когда он был куплен?"],["Klientka","Miesiąc temu. Po tygodniu pękła jedna z nóg.","Месяц назад. Через неделю треснула одна из ножек."],["Sprzedawca","Może była nieprawidłowo użytkowana?","Может, им неправильно пользовались?"],["Klientka","Siedziały na niej dwie osoby. Do tego chyba służy kanapa.","На нём сидели два человека. Для этого вроде и нужен диван."],["Sprzedawca","Rozumiem. Czego pani oczekuje: naprawy, wymiany czy zwrotu?","Понимаю. Чего Вы ждёте: ремонта, замены или возврата?"],["Klientka","Wymiany na nową. Mam paragon i zdjęcia.","Замены на новый. У меня есть чек и фотографии."],["Sprzedawca","Proszę opisać wadę w formularzu. Odpowiemy w ciągu czternastu dni.","Опишите дефект в бланке. Ответим в течение четырнадцати дней."],["Klientka","A kto zabierze starą kanapę?","А кто заберёт старый диван?"],["Sprzedawca","Nasz transport, na koszt sklepu.","Наш транспорт, за счёт магазина."]]],
ex:[
["Узнайте жанр","Из какого текста эта фраза?",[
{q:"{Zatrudnię kucharza z doświadczeniem. Oferuję umowę o pracę.}",o:["объявление","приглашение","поздравление"],e:"zatrudnię — приму на работу."},
{q:"{Będzie nam miło, jeśli zechcą Państwo towarzyszyć nam w tym dniu.}",o:["приглашение","жалоба","реклама"],e:"Официальное приглашение."},
{q:"{Domagam się wymiany towaru na wolny od wad.}",o:["жалоба","благодарность","объявление"],e:"Требование по претензии."},
{q:"{Spróbuj raz, a wrócisz na pewno!}",o:["реклама","отчёт","официальная просьба"],e:"Призыв и обещание."},
{q:"{Niech spełnią się wszystkie Pana marzenia.}",o:["поздравление","объявление","жалоба"],e:"Пожелание с niech."}]],
["Падежи в формулах","Поставьте слово в скобках в нужную форму.",[
{q:"Życzę Ci dużo ___. (radość)",a:["radości"],e:"życzyć czego — родительный."},
{q:"Zapraszam na ___ mojej książki. (premiera)",a:["premierę"],e:"na + винительный."},
{q:"Dziękuję za ___. (pomoc)",a:["pomoc"],e:"za + винительный, форма совпадает с именительным."},
{q:"Z okazji ___ składamy serdeczne życzenia. (jubileusz)",a:["jubileuszu"],e:"z okazji + родительный."},
{q:"Proszę o ___ kwoty 200 zł. (zwrócić → существительное)",a:["zwrot","zwrócenie"],e:"prosić o + винительный: zwrot."}]],
["Заполните пробелы в просьбе","Выберите слово.",[
{q:"Zwracamy się z ___ o wsparcie wyjazdu dla seniorów.",o:["prośbą","prośbę","pytanie"],e:"z prośbą — творительный."},
{q:"Fundacja od lat ___ osobom starszym.",o:["pomaga","wspiera","opiekuje się"],e:"Дательный osobom → pomagać. wspierać + винительный."},
{q:"Koszt wyjazdu ___ dziesięć tysięcy złotych.",o:["wynosi","kosztuje","płaci"],e:"wynosić — составлять."},
{q:"W ___ umieścimy logo banku na plakatach.",o:["zamian","zmianę","wymianie"],e:"w zamian — взамен."},
{q:"Liczymy ___ Państwa przychylność.",o:["na","o","za"],e:"liczyć na + винительный."}]],
["Прослушайте сообщение","Прослушайте автоответчик и выберите, что надо сделать.",[
{q:"Kto dzwoni?",o:["pracownik sklepu","klient","kurier"],e:"«Dzwonię ze sklepu»."},
{q:"Jaka jest decyzja?",o:["sklep wymieni kanapę","sklep odda pieniądze","sklep odrzucił reklamację"],e:"«Reklamacja została uznana»."},
{q:"Co trzeba potwierdzić?",o:["termin dostawy","numer konta","kolor nóg"],e:"Подтвердить четверг между девятью и двенадцатью."}],
{hear:"Dzień dobry, dzwonię ze sklepu meblowego w sprawie pani reklamacji. Mam dobrą wiadomość: została uznana i dostarczymy pani nową kanapę. Proponujemy czwartek między dziewiątą a dwunastą. Kierowca zabierze też starą. Proszę oddzwonić i potwierdzić, czy ten termin pani odpowiada. Jeśli nie, najbliższy wolny jest w przyszły wtorek."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Сердечно приглашаю на мой день рождения.",w:["Serdecznie zapraszam na moje urodziny."],e:"urodziny — множественное число."},
{q:"Ожидаю ответа в течение недели.",w:["Oczekuję odpowiedzi w ciągu tygodnia."],e:"oczekiwać + родительный."}]]],
em:["Письмо: короткий текст","Вы празднуете день рождения в ресторане. Напишите другу или подруге приглашение по электронной почте. Объём — 40 слов, допустимо от 36 до 44. Каждое слово на счету: сначала факты, потом украшения.",null,null,
"Cześć, Aniu! W sobotę 8 maja kończę czterdzieści lat i z tej okazji zapraszam Cię na kolację do restauracji «Pod Lipą». Zaczynamy o osiemnastej. Będzie muzyka na żywo i mnóstwo dobrego jedzenia. Daj znać do środy, czy przyjdziesz. Ściskam, Marta",
["Есть повод, дата, время и место","Есть просьба подтвердить участие","Обращение и подпись соответствуют дружескому тону","Cię, Ci, Twój написаны с прописной","Объём от 36 до 44 слов"]],
v:["zaproszenie|приглашение","ogłoszenie|объявление","życzenia|поздравление, пожелания","podziękowanie|благодарность","z okazji|по случаю","potwierdzić przybycie|подтвердить приход","zatrudnić|принять на работу","doświadczenie|опыт","wsparcie|поддержка","w zamian|взамен","liczyć na|рассчитывать на","domagać się|требовать","wymiana|замена, обмен","paragon|чек","gwarancja|гарантия","w ciągu|в течение","na koszt|за счёт","wynosić|составлять (о сумме)","fundacja|фонд","podopieczny|подопечный","jubileusz|юбилей","ściskam|обнимаю (в письме)","na żywo|вживую","mnóstwo|множество"]},
{t:"Слушание и чтение: длинные тексты",g:"После урока Вы сможете держать нить длинной передачи и статьи, отличать сказанное от додуманного.",
th:`<section><h2>Слушание: до 40 минут, пять заданий</h2><p>Каждую запись включают дважды. Первый раз ловите тему и порядок мыслей, второй — детали. Вопросы идут в том же порядке, что и ответы в записи.</p><p>Пятое задание — открытые вопросы: ответ пишут коротко, одним-тремя словами, но с верным окончанием.</p></section>
<section><h2>Чтение: 60 минут, пять заданий</h2><table><tr><th>Задание</th><th>Как решать</th><th>Время</th></tr><tr><td>Короткие тексты, выбор</td><td>ищите пересказ другими словами</td><td>8 мин</td></tr><tr><td>Вставить фрагменты</td><td>смотрите на союз, род и запятую</td><td>15 мин</td></tr><tr><td>Вопросы и ответы интервью</td><td>сначала отметьте имена, даты, местоимения</td><td>13 мин</td></tr><tr><td>TAK, NIE, BI</td><td>BI — если в тексте об этом ни слова</td><td>12 мин</td></tr><tr><td>Слово из четырёх</td><td>важна сочетаемость, а не перевод</td><td>7 мин</td></tr></table></section>
<section><h2>Слова-указатели</h2><p>Поворот мысли: {jednak, natomiast, tymczasem}. Уточнение: {to znaczy, czyli, a mianowicie}. Вывод: {a zatem, w rezultacie}. Ограничение: {jedynie, zaledwie, co najwyżej} — не более, {co najmniej} — не менее.</p></section>
<section><h2>Перефразирование</h2><p>{nie brakuje chętnych} = желающих много; {rzadko kto} = мало кто; {mało kto wie} = почти никто не знает; {nie sposób} = невозможно; {o mało nie} = чуть не.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{NIE} и {BI} путают чаще всего. NIE — текст прямо противоречит фразе. BI — фраза может быть правдой, но текст о ней молчит.</p><p>Знакомое слово в варианте ответа — частая приманка. Проверяйте всё утверждение, а не одно слово.</p></div>`,
d:["На радио: город и пчёлы",[["Redaktorka","Gościmy dziś Pawła Lipę, który hoduje pszczoły na dachu biurowca.","Сегодня у нас в гостях Павел Липа, который разводит пчёл на крыше офисного здания."],["Paweł","Dzień dobry. Tak, mamy tam sześć uli.","Добрый день. Да, у нас там шесть ульев."],["Redaktorka","Czy pszczołom w mieście nie szkodzą spaliny?","Не вредят ли пчёлам в городе выхлопные газы?"],["Paweł","Zaskoczę panią: miejski miód bywa czystszy niż wiejski, bo w parkach nie używa się tylu środków chemicznych.","Я Вас удивлю: городской мёд бывает чище деревенского, потому что в парках не применяют столько химии."],["Redaktorka","A sąsiedzi nie protestowali?","А соседи не протестовали?"],["Paweł","Na początku tak. Dopiero kiedy spróbowali miodu, zmienili zdanie.","Сначала да. Только попробовав мёд, изменили мнение."],["Redaktorka","Ile miodu zbiera się w sezonie?","Сколько мёда собирают за сезон?"],["Paweł","Co najmniej sto kilogramów. Połowę oddajemy szpitalowi dziecięcemu.","Не меньше ста килограммов. Половину отдаём детской больнице."],["Redaktorka","Czy każdy może postawić ul na balkonie?","Каждый ли может поставить улей на балконе?"],["Paweł","Raczej nie. Potrzebna jest zgoda, kurs i dużo cierpliwości.","Скорее нет. Нужны разрешение, курс и много терпения."]]],
ex:[
["Перефразирование","Выберите предложение с тем же смыслом.",[
{q:"Na koncert przyszło zaledwie dwadzieścia osób.",o:["Publiczności było mało.","Sala była pełna.","Przyszło ponad dwadzieścia osób."],e:"zaledwie — всего лишь."},
{q:"Rzadko kto pamięta ten film.",o:["Prawie nikt go nie pamięta.","Każdy go pamięta.","Rzadko o nim mówią w telewizji."],e:"rzadko kto — мало кто."},
{q:"Nie sposób odmówić mu racji.",o:["Trzeba przyznać, że ma rację.","Nie ma racji.","Nie wiadomo, czy ma rację."],e:"nie sposób — невозможно."},
{q:"O mało nie spóźniłam się na pociąg.",o:["Zdążyłam w ostatniej chwili.","Pociąg mi uciekł.","Przyszłam dużo za wcześnie."],e:"o mało nie — чуть не."},
{q:"Kosztuje to co najwyżej sto złotych.",o:["Zapłacisz sto złotych albo mniej.","Zapłacisz sto złotych albo więcej.","Zapłacisz dokładnie sto złotych."],e:"co najwyżej — самое большее."}]],
["Интервью: соедините вопрос и ответ","Прочитайте ответы A–E и подберите к каждому вопросу букву.",[
{q:"Skąd wziął się pomysł na kawiarnię z książkami?",f:["A","B","C","D","E"],c:2,e:"C: рассказ о бабушкиной кухне — источник идеи."},
{q:"Co było na początku najtrudniejsze?",f:["A","B","C","D","E"],c:0,e:"A: первый год и деньги."},
{q:"Czy klienci oddają pożyczone książki?",f:["A","B","C","D","E"],c:4,e:"E: «prawie zawsze» и книга, вернувшаяся через год."},
{q:"Kto najczęściej do państwa przychodzi?",f:["A","B","C","D","E"],c:1,e:"B: студенты утром, пенсионеры днём."},
{q:"Jakie ma pani plany?",f:["A","B","C","D","E"],c:3,e:"D: будущее время."}],
"A. Pierwszy rok. Rachunki przychodziły częściej niż goście i dwa razy chciałam wszystko sprzedać.<br>B. To zależy od godziny. Rano studenci z laptopami, a po obiedzie emeryci, którzy grają w szachy.<br>C. Moja babcia trzymała powieści w kuchni, między mąką a cukrem. Zawsze pachniały ciastem i to zapamiętałam.<br>D. Jesienią ruszą wieczorne kursy pisania, a za dwa lata, jeśli wszystko pójdzie dobrze, otworzymy drugi lokal.<br>E. Prawie zawsze. Jedna wróciła po roku z kartką: przepraszam, czytałem powoli."],
["Верно, неверно или нет информации?","Прочитайте текст и отметьте TAK, NIE или BI.",[
{q:"Pierwsza jadłodzielnia powstała w Polsce.",f:["TAK","NIE","BI"],c:1,e:"Идея пришла из Германии."},
{q:"Z lodówki może skorzystać każdy.",f:["TAK","NIE","BI"],c:0,e:"«Nikt nie pyta o dochody»."},
{q:"Do lodówki można włożyć surowe mięso.",f:["TAK","NIE","BI"],c:1,e:"Прямо запрещено."},
{q:"Lodówki najczęściej psują się latem.",f:["TAK","NIE","BI"],c:2,e:"О поломках ничего нет."},
{q:"Porządku pilnują wolontariusze.",f:["TAK","NIE","BI"],c:0,e:"«Wolontariusze codziennie sprawdzają»."}],
"Jadłodzielnia to ogólnodostępna lodówka, w której można zostawić jedzenie i wziąć to, co zostawili inni. Pomysł przywędrował z Niemiec, a dziś takie miejsca działają w wielu polskich miastach. Nikt nie pyta o dochody ani o powód: przychodzą studenci, emeryci, a także ci, którzy po prostu nie lubią marnować żywności. Zasady są proste. Nie wolno zostawiać surowego mięsa, alkoholu ani produktów bez daty ważności. Wolontariusze codziennie sprawdzają zawartość i myją półki."],
["Слушание: ответьте коротко","Прослушайте рассказ об изобретательнице и впишите ответ одним-двумя словами.",[
{q:"W jakim mieście urodziła się bohaterka? W ___.",a:["Krakowie","w Krakowie"],e:"«Urodziła się w Krakowie»."},
{q:"Kim był z zawodu jej ojciec?",a:["zegarmistrzem","zegarmistrz","był zegarmistrzem"],e:"zegarmistrz — часовщик."},
{q:"Ile lat miała, kiedy zbudowała pierwszą maszynę? (словом)",a:["dwanaście","dwanaście lat","miała dwanaście lat"],e:"«W wieku dwunastu lat» — нужен именительный: dwanaście."},
{q:"Dla kogo powstał jej najważniejszy wynalazek? Dla ___.",a:["niewidomych","dla niewidomych","osób niewidomych","dla osób niewidomych"],e:"niewidomy — незрячий."}],
{hear:"Helena Zając, bohaterka naszej dzisiejszej audycji, urodziła się w Krakowie w rodzinie zegarmistrza. Ojciec pozwalał jej rozbierać stare zegary, pod warunkiem że potem sama je złoży. W wieku dwunastu lat zbudowała maszynę do obierania jabłek. Prawdziwą sławę przyniósł jej jednak zegarek dla niewidomych, w którym godziny można sprawdzić palcami. Dziś z jej wynalazku korzystają ludzie na całym świecie."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Мало кто знает эту историю.",w:["Mało kto zna tę historię."],e:"mało kto + единственное число."},
{q:"Он чуть не забыл о встрече.",w:["O mało nie zapomniał o spotkaniu."],e:"o mało nie."}]]],
em:["Чтение: вставьте фрагменты","Статья о дневном сне. Подберите фрагмент к каждому пропуску: A. ponieważ potem trudno zasnąć wieczorem; B. że krótka drzemka poprawia pamięć; C. zanim zadzwoni budzik; D. a nie z lenistwa; E. w których pracownicy mogą się położyć. Один лишний.",[
{q:"Пропуск 1",f:["A","B","C","D","E"],c:1,e:"«Badania pokazują, że…» — B."},
{q:"Пропуск 2",f:["A","B","C","D","E"],c:0,e:"Причина, почему нельзя спать дольше, — A."},
{q:"Пропуск 3",f:["A","B","C","D","E"],c:4,e:"pokoje, w których… — E."},
{q:"Пропуск 4",f:["A","B","C","D","E"],c:3,e:"«Z troski o zdrowie, a nie z lenistwa» — D."}],
"Badania pokazują, (1). Wystarczy dwadzieścia minut po obiedzie. Dłuższy sen nie jest wskazany, (2). W niektórych firmach powstają nawet ciche pokoje, (3). Szefowie zapewniają, że robią to z troski o zdrowie zespołu, (4)."],
v:["audycja|радиопередача","słuchacz|слушатель","tymczasem|тем временем, между тем","czyli|то есть","jedynie|лишь, только","co najmniej|не менее","co najwyżej|самое большее","mało kto|мало кто","nie sposób|невозможно","o mało nie|чуть не","szkodzić|вредить","hodować|разводить, выращивать","pszczoła|пчела","miód|мёд","żywność|продовольствие","data ważności|срок годности","zawartość|содержимое","wolontariusz|волонтёр","niewidomy|незрячий","sława|слава","korzystać z|пользоваться","drzemka|дрёма, короткий сон","przypuszczać|предполагать","szczegół|деталь"]},

{t:"Устная часть B2",g:"После урока Вы сможете объединить несколько фотографий одной мыслью, прокомментировать текст и выстроить монолог.",
th:`<section><h2>Как проходит экзамен</h2><p>Около пяти минут на подготовку и до пятнадцати на ответ. После короткой разминки — три монолога в любом порядке, комиссия может задавать вопросы. Из 40 баллов половина за содержание, половина за язык.</p></section>
<section><h2>Задание 1: набор фотографий</h2><p>Не описывайте снимки по очереди. Сначала назовите общую тему: {Wszystkie fotografie łączy temat…} Затем сравните: {Na pierwszym zdjęciu…, natomiast na drugim…}, {W przeciwieństwie do…} + род. Закончите выводом и своим опытом: {Najbliższa jest mi sytuacja z trzeciego zdjęcia, ponieważ…}</p></section>
<section><h2>Задание 2: комментарий к тексту</h2><p>Одной фразой передайте мысль автора, потом выскажите своё отношение: {Autor zwraca uwagę na to, że…}, {Tekst porusza problem…} + род., {Zgadzam się z autorem tylko częściowo.}, {Z własnego doświadczenia wiem, że…}</p></section>
<section><h2>Задание 3: монолог</h2><p>Вступление — развитие — вывод. Переходы: {Zacznę od…} + род., {Jeśli chodzi o…} + вин., {Warto też wspomnieć o…} + предл., {Na zakończenie chciałbym powiedzieć, że…}</p><p>Поправляйте себя спокойно: {to znaczy…, a właściwie…, chciałam powiedzieć…}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>В комментарии не пересказывайте текст целиком. Две фразы о содержании, всё остальное — Ваши доводы.</p><p>{Na zdjęciu}, но {na tych zdjęciach}; {opisać zdjęcie} — без предлога. Частая ошибка — «opisać o zdjęciu».</p></div>`,
d:["Репетиция экзамена",[["Egzaminatorka","Proszę powiedzieć kilka słów o sobie.","Скажите несколько слов о себе."],["Kandydat","Nazywam się Denis, z zawodu jestem elektrykiem, a z pasji fotografem.","Меня зовут Денис, по профессии я электрик, а по увлечению — фотограф."],["Egzaminatorka","To świetnie, bo zaczniemy od fotografii.","Отлично, потому что начнём с фотографий."],["Kandydat","Wszystkie zdjęcia łączy temat pracy, ale każde pokazuje inne warunki.","Все фотографии объединяет тема работы, но каждая показывает разные условия."],["Egzaminatorka","W którym miejscu chciałby pan pracować?","В каком месте Вы хотели бы работать?"],["Kandydat","Najbliższy jest mi warsztat, ponieważ lubię widzieć efekt swojej pracy.","Ближе всего мне мастерская, потому что люблю видеть результат своего труда."],["Egzaminatorka","A praca zdalna? Same zalety?","А удалённая работа? Одни плюсы?"],["Kandydat","Niekoniecznie. Z jednej strony oszczędza się czas, z drugiej łatwo stracić kontakt z ludźmi.","Не обязательно. С одной стороны, экономишь время, с другой — легко потерять связь с людьми."],["Egzaminatorka","Dziękuję. Przejdźmy do tekstu.","Спасибо. Перейдём к тексту."],["Kandydat","Chwileczkę, zbiorę myśli… Autor twierdzi, że młodzi nie chcą być szefami.","Минуточку, соберусь с мыслями… Автор утверждает, что молодые не хотят быть начальниками."]]],
ex:[
["Объединить фотографии","Впишите пропущенное слово.",[
{q:"Wszystkie fotografie ___ temat wolnego czasu. (объединяет)",a:["łączy"],e:"łączyć — соединять."},
{q:"W ___ do pierwszego zdjęcia drugie jest pełne ludzi. (в отличие)",a:["przeciwieństwie"],e:"w przeciwieństwie do + родительный."},
{q:"Na pierwszym zdjęciu jest cicho, ___ na drugim panuje hałas. (а вот)",a:["natomiast"],e:"Сопоставление."},
{q:"Jeśli ___ o trzecie zdjęcie, budzi ono wspomnienia. (что касается)",a:["chodzi"],e:"jeśli chodzi o + винительный."}]],
["Комментарий: какая фраза лучше?","Выберите самый уместный вариант.",[
{q:"Начать комментарий",o:["Autor zwraca uwagę na problem samotności.","W tekście jest napisane dużo słów.","Tekst jest długi i trudny."],e:"Сразу назовите мысль автора."},
{q:"Частично согласиться",o:["Zgadzam się z autorem tylko częściowo.","Autor nie wie, co mówi.","Może tak, może nie."],e:"zgadzać się z + творительный."},
{q:"Опереться на опыт",o:["Z własnego doświadczenia wiem, że to możliwe.","Mój szwagier tak mówi, więc to prawda.","Wszyscy to wiedzą."],e:"z własnego doświadczenia."},
{q:"Поправить себя",o:["…a właściwie chciałam powiedzieć coś innego.","Ups, źle, od początku.","Proszę to wykreślić."],e:"a właściwie — а вернее."}]],
["Вопрос комиссии","Прослушайте вопрос и выберите лучший ответ.",[
{hear:"Czy zgadza się pan, że telewizja ogłupia?",q:"Вы согласны не полностью.",o:["Niekoniecznie, wszystko zależy od tego, co oglądamy.","Tak, mam telewizor.","Oglądam wieczorem."],e:"niekoniecznie — не обязательно."},
{hear:"A gdyby musiała pani wybrać tylko jedno z tych miejsc?",q:"Дайте ответ с причиной.",o:["Wybrałabym las, bo tam najlepiej odpoczywam.","Tak, muszę.","Wybrałam wczoraj."],e:"Условный вопрос — условный ответ."},
{hear:"Co autor miał na myśli, pisząc o cichej rewolucji?",q:"Объясните выражение.",o:["Myślę, że chodzi o powolną zmianę, której nie zauważamy.","Rewolucja była dawno temu.","Autor lubi ciszę."],e:"chodzi o — речь идёт о."}]],
["Прочитайте текст для комментария","Выберите ответы, потом прокомментируйте текст вслух за две минуты.",[
{q:"Jaki problem porusza tekst?",o:["niechęć młodych do awansu","brak pracy dla młodych","złe szkoły"],e:"Молодые отказываются от руководящих постов."},
{q:"Jaka jest przyczyna według autora?",o:["cenią czas prywatny","boją się języków obcych","są leniwi"],e:"«Wolą mieć wolne wieczory»."},
{q:"Co autor radzi firmom?",o:["pokazać inny model kierowania","podnieść pensje","zatrudniać starszych"],e:"«Szef nie musi być dostępny przez całą dobę»."}],
"Coraz więcej młodych ludzi odmawia, kiedy proponuje się im stanowisko kierownicze. Nie wynika to z lenistwa. Widzieli zmęczonych rodziców odbierających służbowe telefony przy kolacji i nie chcą tak żyć. Wolą mieć wolne wieczory niż wyższą pensję. Jeśli firmy chcą mieć w przyszłości dobrych menedżerów, muszą udowodnić, że szef nie musi być dostępny przez całą dobę."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Все фотографии объединяет тема дружбы.",w:["Wszystkie zdjęcia łączy temat przyjaźni."],e:"łączyć + винительный."},
{q:"Стоит также упомянуть о цене.",w:["Warto też wspomnieć o cenie."],e:"wspomnieć o + предложный."}]]],
em:["Говорение: набор иллюстраций","Рассмотрите три сцены на тему работы. Подготовьтесь две минуты, затем говорите около трёх: общая тема, сравнение, предположения о людях, Ваше мнение. В поле пишите только ключевые слова.",null,null,
"Wszystkie ilustracje łączy temat pracy, jednak każda pokazuje zupełnie inne warunki. Na pierwszej widzimy kobietę, która pracuje w domu przy laptopie. Obok niej śpi kot, więc atmosfera jest spokojna, wręcz domowa. Na drugiej natomiast trwa zebranie w biurze. Mężczyzna pokazuje wykres, a dwie osoby go słuchają. Przypuszczam, że omawiają wyniki sprzedaży, bo linia na wykresie rośnie. Trzecia scena przedstawia warsztat stolarski. Mężczyzna w fartuchu trzyma młotek, a na stole leży nowe krzesło. W przeciwieństwie do osób z biura od razu widzi efekt swojej pracy. Każde z tych miejsc ma zalety i wady. Praca zdalna pozwala zaoszczędzić czas, ale może prowadzić do samotności. W biurze łatwiej o kontakt z ludźmi, za to trudniej o ciszę. Praca fizyczna męczy, lecz daje satysfakcję. Najbliższa jest mi ostatnia scena, ponieważ mój dziadek był stolarzem i do dziś mam półkę, którą zrobił. Uważam, że niezależnie od miejsca najważniejsze jest to, by lubić to, co się robi.",
["Названа общая тема всех трёх сцен","Сцены сравниваются, а не перечисляются: natomiast, w przeciwieństwie do","Есть предположения: przypuszczam, że…","Есть вывод и личный опыт","Вы говорили не меньше двух с половиной минут"],{speak:180,pic:"work"}],
v:["łączyć|объединять, соединять","w przeciwieństwie do|в отличие от","przypuszczam, że|предполагаю, что","jeśli chodzi o|что касается","wspomnieć o|упомянуть о","poruszać problem|затрагивать проблему","częściowo|частично","niekoniecznie|не обязательно","niezależnie od|независимо от","a właściwie|а вернее","zebrać myśli|собраться с мыслями","na zakończenie|в завершение","z własnego doświadczenia|по собственному опыту","mieć na myśli|иметь в виду","przedstawiać|изображать, представлять","budzić|вызывать, будить","warsztat|мастерская","stolarz|столяр","zebranie|собрание","fartuch|фартук","młotek|молоток","samotność|одиночество","kontakt|связь, общение","efekt|результат, эффект"]}
];
