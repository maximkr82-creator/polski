/* Уроки 51–69, уровень C1. Формат описан в index.html перед массивом L. */
const C1=[
{t:"Имена действий: археология",g:"После урока Вы сможете образовывать существительные от глаголов и пересказывать научные находки книжным языком.",
th:`<section><h2>Зачем это нужно</h2><p>В статьях и докладах действие часто прячется в существительное: {Naukowcy odkryli grób} → {odkrycie grobu przez naukowców}. На экзамене C1 этому посвящено отдельное задание: дан глагол, нужно существительное в верном падеже.</p></section>
<section><h2>Регулярные: -anie, -enie, -cie</h2><table><tr><th>Глагол</th><th>Существительное</th></tr><tr><td>на -ać, -eć: {badać}, {istnieć}</td><td>{badanie}, {istnienie}</td></tr><tr><td>на -ić, -yć: {stwierdzić}, {tworzyć}</td><td>{stwierdzenie}, {tworzenie}</td></tr><tr><td>на -nąć: {osiągnąć}, {zamknąć}</td><td>{osiągnięcie}, {zamknięcie}</td></tr><tr><td>короткие: {odkryć}, {użyć}, {zająć}, {rozpocząć}</td><td>{odkrycie}, {użycie}, {zajęcie}, {rozpoczęcie}</td></tr></table>
<p>Согласный меняется, как в форме «я»: {zgłoszę — zgłoszenie}, {spostrzegę — spostrzeżenie}, {przekonać — przekonanie}, {zanieczyszczę — zanieczyszczenie}.</p></section>
<section><h2>Краткие, их надо запомнить</h2><p>{analizować — analiza}, {obrabiać — obróbka}, {rozwijać — rozwój}, {wybierać — wybór}, {podbić — podbój}, {napływać — napływ}, {ubywać — ubytek}, {pozostać — pozostałość}, {znać — znajomość}, {próbować — próba}, {dowodzić — dowód}, {odbudować — odbudowa}.</p></section>
<section><h2>Человек действия</h2><p>{odkryć — odkrywca}, {badać — badacz}, {założyć — założyciel}, {tworzyć — twórca}, {kierować — kierownik}, {zwiedzać — zwiedzający}.</p></section>
<section><h2>Падеж соседей</h2><p>Бывший винительный становится родительным: {badać teren — badanie terenu}. Остальные падежи и предлоги сохраняются: {kierować zespołem — kierowanie zespołem}, {dbać o zabytki — dbanie o zabytki}. Исполнитель — через {przez}: {odkrycie dokonane przez studentów}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Частица {się} сохраняется: {pojawienie się wody} — появление воды, {uczenie się języków} — изучение языков. Без {się} смысл другой: {uczenie dzieci} — обучение детей.</p><p>{Znajomość} — знание или знакомство, {znaczenie} — значение, {znalezisko} — находка.</p></div>`,
d:["Находка под парковкой",[["Dziennikarka","Panie doktorze, jak doszło do tego odkrycia?","Доктор, как произошло это открытие?"],["Archeolog","Przypadkiem. Przy poszerzaniu parkingu robotnicy natrafili na mur.","Случайно. При расширении парковки рабочие наткнулись на стену."],["Dziennikarka","I od razu wstrzymano prace?","И работы сразу остановили?"],["Archeolog","Tak, zgłoszenie znaleziska jest obowiązkowe.","Да, сообщать о находке обязательно."],["Dziennikarka","Co wykazało badanie?","Что показало исследование?"],["Archeolog","Istnienie osady starszej, niż przypuszczaliśmy.","Существование поселения более древнего, чем мы предполагали."],["Dziennikarka","Są jakieś przedmioty?","Есть какие-нибудь предметы?"],["Archeolog","Narzędzia do obróbki skóry i pozostałości pieca.","Орудия для обработки кожи и остатки печи."],["Dziennikarka","A co z parkingiem?","А что с парковкой?"],["Archeolog","Na jego otwarcie trzeba będzie poczekać. Może tysiąc lat.","Его открытия придётся подождать. Может, тысячу лет."]]],
ex:[
["Образуйте существительное","Именительный падеж единственного числа.",[
{q:"odkryć → ___",a:["odkrycie"],e:"-yć → -ycie."},
{q:"stwierdzić → ___",a:["stwierdzenie"],e:"-ić → -enie."},
{q:"osiągnąć → ___",a:["osiągnięcie"],e:"-nąć → -nięcie."},
{q:"rozpocząć → ___",a:["rozpoczęcie"],e:"-ąć → -ęcie."},
{q:"rozwijać → ___ (коротко)",a:["rozwój"],e:"Краткая форма: rozwój."},
{q:"spostrzec → ___",a:["spostrzeżenie"],e:"spostrzegę → spostrzeżenie."}]],
["Обратный ход","От какого глагола образовано слово?",[
{q:"{pozostałość}",o:["pozostać","postawić","pozować"],e:"остаток — от остаться."},
{q:"{ubytek}",o:["ubywać","ubierać","ubiegać się"],e:"ubywać — убывать."},
{q:"{obróbka}",o:["obrobić","obrócić","obradować"],e:"obrobić — обработать."},
{q:"{znajomość}",o:["znać","znaleźć","znaczyć"],e:"знание, знакомство."},
{q:"{podbój}",o:["podbić","podbiec","podobać się"],e:"завоевание — от podbić."}]],
["Поставьте в нужный падеж","Образуйте существительное от глагола в скобках.",[
{q:"Zespół jest dumny ze swojego ___. (osiągnąć)",a:["osiągnięcia"],e:"z + родительный."},
{q:"Dyrektor zdecydował o ___ prac. (rozpocząć)",a:["rozpoczęciu"],e:"o + предложный."},
{q:"Dzięki ___ języka łatwo znalazła pracę. (znać)",a:["znajomości"],e:"dzięki + дательный."},
{q:"Wykopaliska zakończyły się ___ skarbu. (odnaleźć)",a:["odnalezieniem"],e:"zakończyć się + творительный."},
{q:"Nikt nie wierzył w ___ miasta. (istnieć)",a:["istnienie"],e:"wierzyć w + винительный."}]],
["Прочитайте заметку","Выберите ответ по тексту.",[
{q:"Co umożliwiło odnalezienie wraku?",o:["niski stan wody","praca nurków","stara mapa"],e:"opadnięcie wody — падение уровня."},
{q:"Czego dotyczy spór badaczy?",o:["wieku statku","miejsca odkrycia","wartości ładunku"],e:"«Datowanie budzi wątpliwości»."},
{q:"Dlaczego wrak pozostanie w rzece?",o:["na powietrzu uległby zniszczeniu","brakuje pieniędzy na dźwig","nie zgodził się właściciel"],e:"«Wydobycie groziłoby rozpadem drewna»."},
{q:"Kto pierwszy zauważył statek?",o:["amator wędkowania","archeolog","rzecznik muzeum"],e:"wędkarz — рыболов."}],
"Długotrwała susza przyczyniła się do niezwykłego odkrycia. Po opadnięciu wody w Bugu wędkarz dostrzegł wystające z dna belki. Okazało się, że to wrak statku rzecznego. Badacze są zgodni co do jego przeznaczenia, służył bowiem do przewozu zboża, jednak datowanie wciąż budzi wątpliwości: jedni mówią o wieku szesnastym, drudzy o osiemnastym. Na razie statku nie wydobyto i prawdopodobnie tak już zostanie, gdyż wydobycie groziłoby rozpadem drewna."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Исследование местности подтвердило существование поселения.",w:["Badanie terenu potwierdziło istnienie osady."],e:"badanie + родительный."},
{q:"Появление воды затруднило продолжение работ.",w:["Pojawienie się wody utrudniło kontynuowanie prac."],e:"się сохраняется."},
{q:"Учёные требуют остановки строительства.",w:["Naukowcy domagają się wstrzymania budowy."],e:"domagać się + родительный."}]]],
em:["Грамматика: отглагольные существительные","Образуйте существительное от слова в скобках и поставьте в нужный падеж. На экзамене таких пропусков десять, по 0,5 балла.",[
{q:"Dokonaliśmy ważnego ___. (spostrzec)",a:["spostrzeżenia"],e:"dokonać + родительный."},
{q:"Kamienie poddano ręcznej ___. (obrobić)",a:["obróbce"],e:"poddać + дательный: obróbka → obróbce."},
{q:"Na polu widać liczne ___ zamku. (pozostać)",a:["pozostałości"],e:"Множественное число: pozostałości."},
{q:"Mamy głębokie ___, że to grób władcy. (przekonać)",a:["przekonanie"],e:"mieć + винительный."},
{q:"___ tych budowli był nieznany lud. (tworzyć)",a:["Twórcą"],e:"być + творительный: twórcą."},
{q:"Na ___ wystawy przyszły tłumy. (otworzyć)",a:["otwarcie"],e:"otworzyć → otwarcie."}],null],
v:["odkrycie|открытие","spostrzeżenie|наблюдение, замечание","znalezisko|находка","wykopaliska|раскопки","pozostałość|остаток, след","obróbka|обработка","osada|поселение","istnienie|существование","osiągnięcie|достижение","rozpoczęcie|начало","twórca|создатель","badacz|исследователь","stanowisko|позиция; место раскопок","dokonać|совершить","natrafić na|наткнуться на","wstrzymać|приостановить","poddać|подвергнуть","wykazać|показать, доказать","wydobyć|извлечь","wrak|обломки судна","datowanie|датировка","przeznaczenie|назначение; судьба","budzić wątpliwości|вызывать сомнения","przyczynić się do|способствовать"]},
{t:"Прилагательные-конструкторы: космос",g:"После урока Вы сможете строить прилагательные от любых слов и точно описывать технику и опыт.",
th:`<section><h2>Главные суффиксы</h2><table><tr><th>Суффикс</th><th>Значение</th><th>Примеры</th></tr><tr><td>-owy</td><td>относится к предмету</td><td>{ciśnienie — ciśnieniowy}, {próba — próbny}, {zawód — zawodowy}</td></tr><tr><td>-ny, -czny</td><td>связь или качество</td><td>{owoc — owocny}, {klasyka — klasyczny}, {atmosfera — atmosferyczny}</td></tr><tr><td>-ski, -cki</td><td>место, люди</td><td>{człowiek — ludzki}, {morze — morski}, {miasto — miejski}</td></tr><tr><td>-alny, -yjny</td><td>иностранные корни</td><td>{ekstremum — ekstremalny}, {rewelacja — rewelacyjny}, {emocja — emocjonalny}</td></tr><tr><td>-liwy, -ły</td><td>склонность, состояние</td><td>{cierpieć — cierpliwy}, {wytrzymać — wytrzymały}</td></tr></table></section>
<section><h2>Приставки</h2><p>{bez awarii} → {bezawaryjny}, {między narodami} → {międzynarodowy}, {ponad normę} → {ponadnormatywny}, {przed wojną} → {przedwojenny}, {pod ziemią} → {podziemny}, {nad morzem} → {nadmorski}, {po wojnie} → {powojenny}.</p><p>«Не-» с возможностью: {niezawodny} — надёжный, {niepowtarzalny} — неповторимый, {nieunikniony} — неизбежный, {niezbędny} — необходимый.</p></section>
<section><h2>Сложные</h2><p>Соединительная -o-: {długotrwały} — длительный, {dwudziestowieczny}, {wielogodzinny}, {ogólnopolski}. Равноправные части — через дефис: {naukowo-techniczny}, {biało-czerwony}.</p></section>
<section><h2>Место прилагательного</h2><p>Тип или класс — после существительного: {stacja kosmiczna}, {ciśnienie atmosferyczne}. Качество — перед: {niezawodny przyrząd}. Вместе: {nowoczesna stacja kosmiczna}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Owocny} — плодотворный, {owocowy} — фруктовый. {Zawodny} — ненадёжный, {zawodowy} — профессиональный. {Ludzki} — человеческий, {ludowy} — народный.</p><p>{Prawdziwy} — настоящий, {prawny} — правовой, {prawy} — правый, честный.</p></div>`,
d:["Ручка для космонавта",[["Franek","Tato, czy to prawda, że w kosmosie zwykły długopis nie pisze?","Пап, правда, что в космосе обычная ручка не пишет?"],["Tata","W stanie nieważkości bywa zawodny.","В невесомости она бывает ненадёжной."],["Franek","To czym oni piszą?","А чем они пишут?"],["Tata","Specjalnym długopisem ciśnieniowym. Kiedyś używano też ołówków.","Специальной ручкой под давлением. Раньше пользовались и карандашами."],["Franek","I po co wydawać miliony, skoro są ołówki?","И зачем тратить миллионы, если есть карандаши?"],["Tata","Ołówek się łamie, a pył jest łatwopalny.","Карандаш ломается, а пыль огнеопасна."],["Franek","Czyli to było rozsądne?","То есть это было разумно?"],["Tata","Jak najbardziej. A opowieść o milionach jest mocno przesadzona.","Вполне. А история о миллионах сильно преувеличена."],["Franek","Szkoda, była taka zabawna.","Жаль, она была такой забавной."],["Tata","Zabawne historie rzadko bywają całkiem prawdziwe.","Забавные истории редко бывают совсем правдивыми."]]],
ex:[
["Образуйте прилагательное","Мужской род, именительный падеж.",[
{q:"klasyka → ___",a:["klasyczny"],e:"-ka → -czny."},
{q:"atmosfera → ___",a:["atmosferyczny"],e:"-a → -yczny."},
{q:"ekstremum → ___",a:["ekstremalny"],e:"-um → -alny."},
{q:"bez awarii → ___",a:["bezawaryjny"],e:"bez + awaria."},
{q:"przed wojną → ___",a:["przedwojenny"],e:"wojna → wojenny."},
{q:"rewelacja → ___",a:["rewelacyjny"],e:"-cja → -cyjny."}]],
["Похожие слова","Выберите слово по смыслу.",[
{q:"Rozmowy były bardzo ___: podpisaliśmy trzy umowy.",o:["owocne","owocowe","owocujące"],e:"owocny — плодотворный."},
{q:"To błąd ___, każdemu może się zdarzyć.",o:["ludzki","ludowy","ludny"],e:"Человеческая ошибка."},
{q:"Potrzebujemy porady ___ w sprawie spadku.",o:["prawnej","prawdziwej","prawej"],e:"prawny — юридический."},
{q:"Stary silnik jest ___, wciąż się psuje.",o:["zawodny","zawodowy","zawiedziony"],e:"ненадёжный."},
{q:"Ten lek jest ___ do życia.",o:["niezbędny","zbędny","nieustanny"],e:"необходимый."}]],
["Одним словом","Замените выделенное прилагательным в нужной форме.",[
{q:"spotkanie, które trwało wiele godzin → ___ spotkanie",a:["wielogodzinne"],e:"Средний род: -e."},
{q:"parking pod ziemią → parking ___",a:["podziemny"],e:"pod + ziemia."},
{q:"miejscowość nad morzem → miejscowość ___",a:["nadmorska"],e:"Женский род."},
{q:"współpraca między narodami → współpraca ___",a:["międzynarodowa"],e:"między + naród."},
{q:"susza, która trwa długo → ___ susza",a:["długotrwała"],e:"długo + trwać."}]],
["Прослушайте объявление музея","Запись можно повторять.",[
{q:"Dla kogo przeznaczony jest pokaz?",o:["dla osób powyżej dwunastu lat","dla przedszkolaków","wyłącznie dla studentów"],e:"«Od dwunastego roku życia»."},
{q:"Co jest niezwykłego w wystawie?",o:["eksponaty można dotykać","odbywa się nocą","prowadzi ją astronauta"],e:"«Wolno wszystkiego dotknąć»."},
{q:"Co trzeba zrobić wcześniej?",o:["zarezerwować miejsce","kupić przewodnik","wypełnić ankietę"],e:"«Rezerwacja jest niezbędna»."}],
{hear:"Planetarium zaprasza na pokaz Życie na orbicie. Opowiemy o codzienności załogi: jak się śpi w stanie nieważkości, co się je i dlaczego okruchy bywają niebezpieczne. Obok sali czeka wystawa, na której, wbrew muzealnym zwyczajom, wolno wszystkiego dotknąć. Pokaz jest przeznaczony dla widzów od dwunastego roku życia. Liczba miejsc jest ograniczona, dlatego rezerwacja jest niezbędna."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Прибор прошёл многочисленные испытания на прочность.",w:["Przyrząd przeszedł liczne próby wytrzymałościowe."],e:"wytrzymałość → wytrzymałościowy."},
{q:"Это абсолютно надёжное устройство.",w:["To absolutnie niezawodne urządzenie."],e:"urządzenie — средний род."},
{q:"Последствия неизбежны.",w:["Konsekwencje są nieuniknione."],e:"Множественное число."}]]],
em:["Грамматика: образование прилагательных","Образуйте прилагательное от слова в скобках в нужной форме.",[
{q:"Zwykłe długopisy nie działają w warunkach ___. (ekstremum)",a:["ekstremalnych"],e:"Предложный множественного."},
{q:"Potrzebowano ___ przyrządu. (bez, awaria)",a:["bezawaryjnego"],e:"Родительный мужского."},
{q:"Ta historia nie jest do końca ___. (prawda)",a:["prawdziwa"],e:"Женский род."},
{q:"Prace okazały się bardzo ___. (owoc)",a:["owocne"],e:"Именительный множественного: owocne."},
{q:"Sprawdzono go przy różnym ciśnieniu ___. (atmosfera)",a:["atmosferycznym"],e:"Предложный: ciśnieniu atmosferycznym."},
{q:"Był absolutnie ___. (nie zawodzić)",a:["niezawodny"],e:"niezawodny — безотказный."}],null],
v:["niezawodny|надёжный, безотказный","zawodny|ненадёжный","owocny|плодотворный","rewelacyjny|потрясающий","niezbędny|необходимый","zbędny|лишний","nieunikniony|неизбежный","niepowtarzalny|неповторимый","długotrwały|длительный","łatwopalny|огнеопасный","wytrzymały|прочный, выносливый","rozsądny|разумный","przesadzony|преувеличенный","załoga|экипаж","stan nieważkości|невесомость","ciśnienie|давление","przyrząd|прибор","urządzenie|устройство","orbita|орбита","okruch|крошка","awaria|авария, поломка","jak najbardziej|вполне, безусловно","wbrew|вопреки","przeznaczony dla|предназначенный для"]},
{t:"Книжные причастия: мода и бережливость",g:"После урока Вы сможете свободно менять который и kiedy на причастные обороты и рассуждать о потреблении.",
th:`<section><h2>Пять форм в одном ряду</h2><table><tr><th>Форма</th><th>Пример</th><th>Склоняется</th></tr><tr><td>Действительное -ący</td><td>{sklep oferujący ubrania}</td><td>да</td></tr><tr><td>Страдательное -ny, -ty</td><td>{sklep zamknięty}, {rzeczy używane}</td><td>да</td></tr><tr><td>Одновременность -ąc</td><td>{spacerując ulicą, zauważysz…}</td><td>нет</td></tr><tr><td>Предшествование -wszy, -łszy</td><td>{zauważywszy błąd, przerwała}</td><td>нет</td></tr><tr><td>Прошедшее -ły</td><td>{pożółkły list}, {zardzewiały klucz}</td><td>да</td></tr></table></section>
<section><h2>Как выбрать</h2><p>1. Вопрос «какой?» — склоняемая форма, согласуем с существительным. Вопрос «что делая? что сделав?» — деепричастие.</p><p>2. Предмет действует сам — {-ący}; с ним что-то сделали — {-ny, -ty}.</p><p>3. Два действия вместе — {-ąc} от несовершенного; одно раньше другого — {-wszy} от совершенного: {zarazić — zaraziwszy}, {usłyszeć — usłyszawszy}, {wejść — wszedłszy}, {spostrzec — spostrzegłszy}.</p></section>
<section><h2>Причастия, ставшие прилагательными</h2><p>{wymagający} — требовательный, {porywający} — захватывающий, {zapalony} — страстный, заядлый, {znaczący} — значительный, {bijący w oczy} — бросающийся в глаза.</p></section>
<section><h2>Запятые</h2><p>Деепричастный оборот отделяют всегда: {Wychodząc, zgasiła światło.} Причастный оборот после существительного — обычно без запятой, если он уточняет, о каком предмете речь: {Osoby kupujące w sieci oszczędzają czas.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Прошедшего действительного причастия в польском нет. «Приехавший гость» — {gość, który przyjechał}. Форма на {-ły} возможна лишь у глаголов состояния: {przybyły gość}, {zmarły}, {upadły}.</p><p>Субъект один на оба действия. «Wracając do domu, zaczął padać deszcz» — ошибка: дождь никуда не возвращался.</p></div>`,
d:["Второе рождение пальто",[["Lena","Skąd masz ten płaszcz? Wygląda na szyty na miarę.","Откуда у тебя это пальто? Похоже, сшито на заказ."],["Ola","Z lumpeksu. Kosztował mniej niż obiad.","Из секонд-хенда. Стоило меньше, чем обед."],["Lena","Nie przeszkadza ci, że ktoś go już nosił?","Тебе не мешает, что его уже кто-то носил?"],["Ola","Ani trochę. Wyprany i odświeżony jest jak nowy.","Ничуть. Выстиранное и освежённое, оно как новое."],["Lena","Ja, wchodząc do takiego sklepu, od razu się gubię.","А я, входя в такой магазин, сразу теряюсь."],["Ola","Trzeba wiedzieć, czego się szuka. Patrzę na materiał, nie na metkę.","Надо знать, что ищешь. Я смотрю на ткань, а не на ярлык."],["Lena","A jeśli coś nie pasuje?","А если что-то не подходит?"],["Ola","Znajoma krawcowa przerabia mi rzeczy, biorąc grosze.","Знакомая портниха переделывает мне вещи, беря гроши."],["Lena","Przekonałaś mnie. Idziemy w sobotę?","Убедила. Идём в субботу?"],["Ola","Tylko rano. Najlepsze rzeczy znikają, zanim zdążysz mrugnąć.","Только утром. Лучшие вещи исчезают, не успеешь моргнуть."]]],
ex:[
["Замените придаточное","Впишите одно причастие в нужной форме.",[
{q:"firma, która sprzedaje buty → firma ___ buty",a:["sprzedająca"],e:"Женский род: -ąca."},
{q:"klientom, którzy czekają → klientom ___",a:["czekającym"],e:"Дательный множественного."},
{q:"rzeczy, które ktoś porzucił → rzeczy ___",a:["porzucone"],e:"Страдательное: porzucone."},
{q:"o sukience, którą uszyto w domu → o sukience ___ w domu",a:["uszytej"],e:"Предложный: uszytej."},
{q:"z osobą, która szuka pracy → z osobą ___ pracy",a:["szukającą"],e:"Творительный: szukającą."}]],
["Деепричастие","Впишите форму на -ąc или -wszy, -łszy.",[
{q:"___ zakupy, zawsze sprawdzam skład tkaniny. (robić)",a:["Robiąc"],e:"Одновременность."},
{q:"___ metkę, odłożyła bluzkę na półkę. (przeczytać)",a:["Przeczytawszy"],e:"Сначала прочитала."},
{q:"Nie ___ o promocji, zapłacił pełną cenę. (wiedzieć)",a:["wiedząc"],e:"wiedzą → wiedząc."},
{q:"___ do sklepu, od razu poprosił kierownika. (wejść)",a:["Wszedłszy"],e:"wszedł → wszedłszy."},
{q:"___ rozmowę, wrócił do pracy. (zakończyć)",a:["Zakończywszy"],e:"zakończył → zakończywszy."}]],
["Найдите верную фразу","Субъект должен совпадать.",[
{q:"Возвращаясь домой, я промокла.",o:["Wracając do domu, zmokłam.","Wracając do domu, padał deszcz.","Wracająca do domu, zmokłam."],e:"Один субъект — я."},
{q:"Приехавшие гости устали.",o:["Goście, którzy przyjechali, są zmęczeni.","Przyjechający goście są zmęczeni.","Goście przyjechawszy są zmęczeni."],e:"Действительного прошедшего причастия нет."},
{q:"Она страстная любительница винтажа.",o:["Jest zapaloną miłośniczką stylu vintage.","Jest zapalającą miłośniczką stylu vintage.","Jest zapaliwszy miłośniczką stylu vintage."],e:"zapalony — увлечённый."},
{q:"Прочитав отзыв, он отказался от покупки.",o:["Przeczytawszy opinię, zrezygnował z zakupu.","Przeczytając opinię, zrezygnował z zakupu.","Przeczytany opinię, zrezygnował z zakupu."],e:"От совершенного вида — только -wszy."}]],
["Прочитайте текст","Выберите ответ.",[
{q:"Dlaczego autorka przestała kupować w sieciówkach?",o:["policzyła nienoszone rzeczy","straciła pracę","zmieniła rozmiar"],e:"Сорок вещей с ярлыками."},
{q:"Jaką zasadę przyjęła?",o:["jedna rzecz do szafy, jedna z szafy","zakupy tylko raz w roku","ubrania wyłącznie czarne"],e:"«Kupując jedną, oddaję jedną»."},
{q:"Co sądzi o wyprzedażach?",o:["skłaniają do zbędnych wydatków","pozwalają zaoszczędzić","są coraz rzadsze"],e:"«Oszczędzając na przecenie, wydajemy»."}],
"Porządkując szafę, znalazłam czterdzieści rzeczy z nieodciętymi metkami. Zawstydzona, policzyłam, ile kosztowały, i usiadłam z wrażenia: za te pieniądze można by polecieć do Japonii. Od tamtej pory trzymam się prostej zasady: kupując jedną rzecz, oddaję jedną. Omijam też wyprzedaże. Oszczędzając na przecenie, wydajemy przecież na coś, czego nie potrzebujemy."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Заметив ошибку, она прервала разговор.",w:["Spostrzegłszy błąd, przerwała rozmowę."],e:"spostrzegł → spostrzegłszy."},
{q:"Магазин, предлагающий подержанную одежду, закрыт.",w:["Sklep oferujący używaną odzież jest zamknięty."],e:"Оборот без запятых."}]]],
em:["Грамматика: причастия и деепричастия","Впишите нужную форму слова в скобках.",[
{q:"Zaczynają każdą rozmowę od uśmiechu, ___ sobie w ten sposób klientów. (zjednywać)",a:["zjednując"],e:"zjednują → zjednując: располагая к себе."},
{q:"O tej porze sklep jest jeszcze ___. (zamknąć)",a:["zamknięty"],e:"-nąć → -nięty."},
{q:"Jesteśmy ludźmi ___ stare przedmioty. (kochać)",a:["kochającymi"],e:"Творительный множественного."},
{q:"___, że moda ją nudzi, zmieniła zawód. (zrozumieć)",a:["Zrozumiawszy"],e:"Сначала поняла."},
{q:"To miejsce ___ marzeń. (spełnić)",a:["spełnionych"],e:"Родительный множественного."},
{q:"Szukanie skarbów jest ___ zajęciem. (porywać)",a:["porywającym"],e:"Творительный среднего рода."}],null],
v:["lumpeks|секонд-хенд (разг.)","odzież używana|подержанная одежда","szyty na miarę|сшитый на заказ","metka|ярлык","krawcowa|портниха","przerabiać|переделывать","skład|состав","tkanina|ткань","wyprzedaż|распродажа","przecena|уценка","porządkować|приводить в порядок","trzymać się zasady|придерживаться правила","zapalony|увлечённый, заядлый","porywający|захватывающий","wymagający|требовательный","znaczący|значительный","zjednywać|располагать к себе","zawstydzony|пристыженный","z wrażenia|от потрясения","pożółkły|пожелтевший","zardzewiały|ржавый","grosze|гроши, копейки","mrugnąć|моргнуть","ani trochę|ничуть"]},
{t:"Глагол в законе: искусственный интеллект",g:"После урока Вы сможете выбирать вид и форму глагола в сложном тексте и обсуждать правила для новых технологий.",
th:`<section><h2>Что проверяют на C1</h2><p>Дана пара глаголов. Нужно решить сразу три вопроса: вид, время или наклонение, личная форма или безличная.</p></section>
<section><h2>Подсказки в тексте</h2><table><tr><th>Сигнал</th><th>Форма</th></tr><tr><td>{dopiero}, {właśnie}, {w tej chwili}</td><td>настоящее, несовершенный: {dopiero uzgadniają treść}</td></tr><tr><td>{jeszcze nie}, {już}, {ostatecznie}</td><td>прошедшее, совершенный: {jeszcze nie rozstrzygnięto sporu}</td></tr><tr><td>{wkrótce}, {gdy tylko}</td><td>будущее, совершенный: {wkrótce dobiją targu}</td></tr><tr><td>{gdyby}, {oby}</td><td>условное: {gdyby weszło w życie}</td></tr><tr><td>{żeby}, {by}, {domagać się, by}</td><td>форма на -ł: {domagano się, by wyposażono…}</td></tr><tr><td>нет деятеля, есть дополнение в винительном</td><td>-no, -to: {krytykowano pomysł}</td></tr></table></section>
<section><h2>Условное с результатом</h2><p>{Dowiedzielibyśmy się, gdyby ustawa weszła w życie.} — Мы узнали бы, если бы закон вступил в силу. Окончания подвижны: {gdybyśmy wiedzieli}, {żebyście przyszli}, но не «gdyby my wiedzieli».</p><p>Безличное: {uznano by}, {można by}, {trzeba by} — «by» пишется отдельно.</p></section>
<section><h2>Книжные пары</h2><p>{rozstrzygać / rozstrzygnąć} — разрешать спор, {uzgadniać / uzgodnić} — согласовывать, {stwierdzać / stwierdzić} — констатировать, {podlegać} (только несов.) — подлежать, {wyposażać / wyposażyć w} — оснащать, {ulegać / ulec} — подвергаться.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>После {zanim} и {gdy tylko} о будущем нужен совершенный вид в будущем времени: {zanim podpiszesz}. По-русски «прежде чем подписать» — инфинитив, по-польски так можно лишь с {przed podpisaniem}.</p><p>{Ulec zmianie} — измениться: {plan uległ zmianie}. Дословно «план подвергся изменению».</p></div>`,
d:["Кто отвечает за робота",[["Prawniczka","Wczoraj uzgodniono treść nowych przepisów.","Вчера согласовали текст новых правил."],["Inżynier","Wreszcie. Od dwóch lat tylko się o nich dyskutuje.","Наконец-то. Два года о них только говорят."],["Prawniczka","Nie ciesz się za wcześnie, jeszcze nie weszły w życie.","Не радуйся раньше времени, они ещё не вступили в силу."],["Inżynier","A gdyby program podał błędną diagnozę, kto by odpowiadał?","А если бы программа поставила неверный диагноз, кто бы отвечал?"],["Prawniczka","Tego właśnie nie rozstrzygnięto.","Вот это как раз не решили."],["Inżynier","Czyli najważniejsze pominięto.","То есть самое важное опустили."],["Prawniczka","Zanim zaczniesz krytykować, przeczytaj całość. Sto stron.","Прежде чем начнёшь критиковать, прочитай всё. Сто страниц."],["Inżynier","Poproszę program, żeby mi streścił.","Попрошу программу, чтобы пересказала."],["Prawniczka","A jeśli się pomyli?","А если она ошибётся?"],["Inżynier","Wtedy sprawdzimy, kto odpowiada.","Тогда и проверим, кто отвечает."]]],
ex:[
["Вид и время","Выберите форму.",[
{q:"Posłowie dopiero ___ szczegóły ustawy.",o:["uzgadniają","uzgodnili","uzgodnią"],e:"dopiero — процесс сейчас."},
{q:"Sąd jeszcze nie ___ sprawy.",o:["rozstrzygnął","rozstrzygnie","rozstrzygnąłby"],e:"jeszcze nie — нет результата."},
{q:"Gdy tylko ___ odpowiedź, zadzwonię.",o:["dostanę","dostaję","dostawałem"],e:"Будущее совершенного вида."},
{q:"Przez lata ___ ten pomysł, dziś nikt nie protestuje.",o:["krytykowano","skrytykowano","krytykuje się"],e:"Долгий процесс в прошлом."},
{q:"Zanim ___ regulamin, zapoznaj się z nim.",o:["zaakceptujesz","akceptować","zaakceptować"],e:"zanim + личная форма."}]],
["Условное наклонение","Поставьте глагол в нужную форму.",[
{q:"Gdyby przepisy ___ w życie, firmy musiałyby je stosować. (wejść)",a:["weszły"],e:"przepisy weszły."},
{q:"Gdybyśmy ___ wcześniej, zareagowalibyśmy inaczej. (wiedzieć, мы, мужчины или смешанная группа)",a:["wiedzieli"],e:"Окончание -śmy уже в gdybyśmy."},
{q:"Obywatele domagają się, by rząd ___ ich dane. (chronić)",a:["chronił"],e:"by + форма на -ł."},
{q:"Zależy nam na tym, żebyście ___ zadowoleni. (być, вы, смешанная группа)",a:["byli"],e:"żebyście byli."},
{q:"Na twoim miejscu nie ___ tej umowy. (podpisać, говорит женщина)",a:["podpisałabym"],e:"podpisała + bym."}]],
["Безличные формы","Впишите форму на -no или -to.",[
{q:"Wczoraj ___ nowy projekt. (przedstawić)",a:["przedstawiono"],e:"przedstawić → przedstawiono."},
{q:"W dokumencie ___ najważniejszą kwestię. (pominąć)",a:["pominięto"],e:"-ąć → -ięto."},
{q:"Programowi ___ zbyt wiele danych. (udostępnić)",a:["udostępniono"],e:"Предоставили."},
{q:"Jak dotąd nie ___ winnych. (ukarać)",a:["ukarano"],e:"ukarać → ukarano."}]],
["Прослушайте беседу","Прослушайте и выберите ответ.",[
{q:"Do czego szpital wykorzystuje program?",o:["do wstępnej oceny zdjęć","do umawiania wizyt","do przeprowadzania operacji"],e:"«Wstępnie ocenia zdjęcia»."},
{q:"Kto podejmuje ostateczną decyzję?",o:["lekarz","program","dyrektor szpitala"],e:"«Ostatnie słowo należy do lekarza»."},
{q:"Czego obawia się lekarka?",o:["że młodzi lekarze stracą czujność","że program będzie za drogi","że pacjenci zrezygnują z leczenia"],e:"czujność — бдительность."}],
{hear:"Pani doktor, czy sztuczna inteligencja zastąpi lekarzy?|Nie sądzę. U nas program wstępnie ocenia zdjęcia i wskazuje podejrzane miejsca, ale ostatnie słowo należy do lekarza.|Czyli same korzyści?|Oszczędzamy czas, to prawda. Obawiam się jednak, że młodzi koledzy przyzwyczają się do podpowiedzi i stracą czujność. Maszyna też się myli, tyle że robi to z wielką pewnością siebie."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"План подвергся изменению.",w:["Plan uległ zmianie."],e:"ulec + дательный."},
{q:"Если бы закон вступил в силу, мы бы узнали.",w:["Gdyby ustawa weszła w życie, dowiedzielibyśmy się."],e:"Два условных глагола."},
{q:"Этот вопрос можно было бы решить иначе.",w:["Tę sprawę można by rozstrzygnąć inaczej.","Tę sprawę można by inaczej rozstrzygnąć."],e:"można by — отдельно."}]]],
em:["Грамматика: вид и формы глагола","Выберите глагол из пары и поставьте в нужную форму.",[
{q:"Sporu jak dotąd nie ___. (rozstrzygać / rozstrzygnąć, безлично)",a:["rozstrzygnięto"],e:"jak dotąd nie — нет результата, безлично."},
{q:"W tej chwili eksperci ___ raport. (przygotowywać / przygotować)",a:["przygotowują"],e:"Процесс сейчас."},
{q:"Jeśli rząd ___ zagrożenie, wprowadzi ograniczenia. (stwierdzać / stwierdzić)",a:["stwierdzi"],e:"Условие в будущем."},
{q:"Postulowano, by urządzenia ___ w dodatkowe zabezpieczenia. (wyposażać / wyposażyć, безлично)",a:["wyposażono","wyposażano"],e:"by + безличная форма."},
{q:"Niektóre programy obecnie ___ ograniczeniom. (podlegać / podlec)",a:["podlegają"],e:"Настоящее."},
{q:"Obawiam się, że firmy wkrótce ___ targu. (dobijać / dobić)",a:["dobiją"],e:"wkrótce + совершенный: ударят по рукам."}],null],
v:["ustawa|закон","przepis|норма, правило; рецепт","wejść w życie|вступить в силу","rozstrzygnąć|разрешить (спор)","uzgodnić|согласовать","stwierdzić|констатировать","podlegać|подлежать, подчиняться","ulec zmianie|измениться","wyposażyć w|оснастить","pominąć|пропустить, обойти","dobić targu|ударить по рукам","sztuczna inteligencja|искусственный интеллект","ograniczenie|ограничение","zabezpieczenie|защита, обеспечение","dane|данные","udostępnić|предоставить доступ","wstępny|предварительный","ostatnie słowo|последнее слово","czujność|бдительность","podpowiedź|подсказка","streścić|кратко изложить","kwestia|вопрос, проблема","jak dotąd|до сих пор","pewność siebie|уверенность в себе"]},
{t:"Числа без цифр: музеи и коллекции",g:"После урока Вы сможете читать вслух любые даты, десятилетия и суммы в нужном падеже.",
th:`<section><h2>Большие числа</h2><table><tr><th>Число</th><th>Родительный</th><th>Творительный</th></tr><tr><td>{trzysta}</td><td>{trzystu}</td><td>{trzystu}, {trzystoma}</td></tr><tr><td>{pięćset}</td><td>{pięciuset}</td><td>{pięciuset}</td></tr><tr><td>{tysiąc}</td><td>{tysiąca}</td><td>{tysiącem}</td></tr><tr><td>{pięć tysięcy}</td><td>{pięciu tysięcy}</td><td>{pięcioma tysiącami}</td></tr><tr><td>{milion}</td><td>{miliona}</td><td>{milionem}</td></tr></table>
<p>{Tysiąc} и {milion} — существительные: после них родительный множественного в любом падеже: {z tysiącem obiektów}, {o dwóch milionach widzów}.</p></section>
<section><h2>Слова со скрытым числом</h2><p>{setka} — сотня, {kilkanaście} — от 11 до 19, {kilkadziesiąt} — несколько десятков, {kilkaset} — несколько сотен, {blisko, niemal, prawie} — почти, {ponad} — более, {około} + род. — около.</p><p>{Kilkanaście} склоняется как пять: {od kilkunastu lat}, {z kilkudziesięcioma osobami}, {kilkuset zdjęć}.</p></section>
<section><h2>Годы и десятилетия</h2><p>{lata dziewięćdziesiąte} — девяностые: {w latach dziewięćdziesiątych}, {moda lat sześćdziesiątych}. Дата: {siódmego marca dwa tysiące dwudziestego siódmego roku}. В году склоняются только две последние части: {w tysiąc dziewięćset osiemdziesiątym dziewiątym roku}, но {w dwutysięcznym roku}.</p></section>
<section><h2>Дробные и собирательные</h2><p>{półtora miliona} — полтора миллиона, {dwa i pół roku}, {trzy czwarte zbiorów}. {Dwoje, troje, czworo} — смешанная группа: {czworo artystów} — среди них есть и женщины, и мужчины. Косвенные: {czworga}, {czworgu}, {czworgiem}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Więcej jak sto» — просторечие, правильно {więcej niż sto} или {ponad sto}. «Две тысячи седьмой» — {dwa tysiące siódmy}, слово {dwa} не склоняется: {w dwa tysiące siódmym roku}.</p><p>{Stulecie, dziesięciolecie, tysiąclecie} — век, десятилетие, тысячелетие. {Dekada} — тоже десять лет, а не десять дней.</p></div>`,
d:["Фотографии с чердака",[["Kustoszka","Ile zdjęć pan przyniósł?","Сколько фотографий Вы принесли?"],["Pan Karol","Około trzystu. Leżały na strychu od kilkudziesięciu lat.","Около трёхсот. Лежали на чердаке несколько десятков лет."],["Kustoszka","Z jakiego okresu pochodzą?","К какому времени они относятся?"],["Pan Karol","Głównie z lat pięćdziesiątych. Robił je mój dziadek.","В основном к пятидесятым. Снимал мой дедушка."],["Kustoszka","Zbieramy fotografię amatorską. Mamy już blisko dwadzieścia tysięcy odbitek.","Мы собираем любительскую фотографию. У нас уже почти двадцать тысяч отпечатков."],["Pan Karol","I ktoś to ogląda?","И кто-то это смотрит?"],["Kustoszka","W zeszłym roku odwiedziło nas ponad sto tysięcy osób.","В прошлом году нас посетило более ста тысяч человек."],["Pan Karol","Dziadek byłby zdziwiony. Pokazywał je najwyżej czterem kolegom.","Дедушка бы удивился. Он показывал их от силы четырём приятелям."],["Kustoszka","Wystawę otwieramy dwunastego maja. Zapraszamy całą rodzinę.","Выставку открываем двенадцатого мая. Приглашаем всю семью."],["Pan Karol","Uprzedzam: jest nas dwadzieścioro troje.","Предупреждаю: нас двадцать три человека."]]],
ex:[
["Числа в косвенных падежах","Впишите число словами.",[
{q:"Kolekcja składa się z ponad ___ obrazów. (300)",a:["trzystu"],e:"ponad здесь не меняет падеж: z + родительный."},
{q:"Rozmawiano z ___ twórcami. (4)",a:["czterema"],e:"Творительный."},
{q:"Muzeum istnieje od ___ lat. (50)",a:["pięćdziesięciu"],e:"od + родительный."},
{q:"Zawdzięczamy to ___ darczyńcom. (12)",a:["dwunastu"],e:"Дательный."},
{q:"W ___ salach pokazano rzeźby. (6)",a:["sześciu"],e:"Предложный."},
{q:"Cykl składa się z ___ odcinków. (10)",a:["dziesięciu"],e:"z + родительный."}]],
["Даты и десятилетия","Впишите словами.",[
{q:"Lubię muzykę lat ___. (80.)",a:["osiemdziesiątych"],e:"Родительный множественного."},
{q:"Wystawa potrwa do ___ lutego. (19)",a:["dziewiętnastego"],e:"Порядковое в родительном."},
{q:"W latach ___ rzadko robiono kolorowe zdjęcia. (50.)",a:["pięćdziesiątych"],e:"w latach + предложный."},
{q:"Muzeum założono w tysiąc dziewięćset ___ roku. (36)",a:["trzydziestym szóstym"],e:"Склоняются две последние части."},
{q:"Urodziła się w dwa tysiące ___ roku. (3)",a:["trzecim"],e:"dwa tysiące trzecim."}]],
["Существительное после числа","Выберите форму.",[
{q:"Pokazano tysiąc ___.",o:["eksponatów","eksponaty","eksponatami"],e:"После tysiąc — родительный."},
{q:"Film z trzema milionami ___ pobił rekord sezonu.",o:["widzów","widzami","widzom"],e:"milion управляет родительным и в творительном."},
{q:"Rozmawiałem z kilkunastoma ___.",o:["osobami","osób","osobom"],e:"kilkanaście ведёт себя как пять."},
{q:"Czworo ___ otrzymało nagrody.",o:["artystów","artyści","artystom"],e:"Собирательное + родительный."},
{q:"Minęło półtora ___.",o:["roku","roki","lat"],e:"półtora + родительный единственного."}]],
["Прочитайте текст","Выберите ответ.",[
{q:"Ile w przybliżeniu guzików liczy kolekcja?",o:["kilkadziesiąt tysięcy","kilkaset","kilkanaście"],e:"Сорок тысяч — несколько десятков тысяч."},
{q:"Kiedy powstało muzeum?",o:["w latach dziewięćdziesiątych","w latach osiemdziesiątych","w tym stuleciu"],e:"1997 год."},
{q:"Skąd pochodzi większość eksponatów?",o:["z darów","z zakupów","z wykopalisk"],e:"Три четверти подарены."}],
"W niewielkim miasteczku działa jedno z najdziwniejszych muzeów w kraju: muzeum guzików. Założono je w 1997 roku, a dziś jego zbiory liczą około czterdziestu tysięcy eksponatów. Trzy czwarte z nich podarowali znani ludzie i zwykli zwiedzający. Do każdego guzika dołączona jest historia, bo, jak mawia założyciel, guzik bez opowieści to tylko kawałek plastiku."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Выставка собрала почти двести авторов.",w:["Wystawa zgromadziła blisko dwustu autorów."],e:"Лично-мужская форма: dwustu autorów."},
{q:"Моде шестидесятых посвящён отдельный зал.",w:["Modzie lat sześćdziesiątych poświęcono osobną salę."],e:"poświęcić + дательный."}]]],
em:["Грамматика: числа и существительные","Впишите число словами в нужной форме, а в скобках со словом — существительное.",[
{q:"To spotkanie z ponad ___ fotografami. (200)",a:["dwustu","dwustoma"],e:"Творительный: dwustu или dwustoma."},
{q:"Obejrzało ją już pięć tysięcy ___. (osoba)",a:["osób"],e:"Родительный множественного."},
{q:"Do zbioru włączono prace ___ artystów. (4)",a:["czterech","czworga"],e:"Родительный; czworga — если группа смешанная."},
{q:"Zbiórkę wsparło blisko ___ osób. (50)",a:["pięćdziesiąt"],e:"blisko не меняет падеж: здесь именительный."},
{q:"Podcast składa się z ośmiu ___. (odcinek)",a:["odcinków"],e:"Родительный множественного."},
{q:"Opowiada o Warszawie lat ___. (90.)",a:["dziewięćdziesiątych"],e:"lat dziewięćdziesiątych."}],null],
v:["zbiory|собрание, фонды","kolekcja|коллекция","kustosz|хранитель музея","odbitka|отпечаток (фото)","eksponat|экспонат","darczyńca|даритель","dar|дар","zgromadzić|собрать","liczyć|насчитывать; считать","setka|сотня","kilkanaście|от 11 до 19","kilkadziesiąt|несколько десятков","kilkaset|несколько сотен","blisko|почти; близко","niemal|почти","półtora|полтора","stulecie|столетие","dziesięciolecie|десятилетие","odcinek|серия, отрезок","włączyć do|включить в","zawdzięczać|быть обязанным","poświęcić|посвятить","strych|чердак","guzik|пуговица"]},
{t:"Редкие формы: римляне и врачи",g:"После урока Вы сможете склонять латинские слова, названия народов и стран и не ошибаться в сложных окончаниях.",
th:`<section><h2>Латинские на -um</h2><p>В единственном числе не склоняются: {w tym muzeum}, {do centrum}. Во множественном: {muzea, muzeów, muzeom, muzeami, muzeach}. Так же {epitafium — epitafia — epitafiów}, {akwarium}, {stypendium}, {kryterium — kryteria — kryteriów}.</p></section>
<section><h2>Народы на -anin</h2><table><tr><th></th><th>Ед. число</th><th>Мн. число</th></tr><tr><td>Именительный</td><td>{Rzymianin}</td><td>{Rzymianie}</td></tr><tr><td>Родительный</td><td>{Rzymianina}</td><td>{Rzymian}</td></tr><tr><td>Дательный</td><td>{Rzymianinowi}</td><td>{Rzymianom}</td></tr></table><p>Так же {mieszczanin}, {chrześcijanin}, {Słowianin}. Но {Amerykanin — Amerykanów}, {Meksykanin — Meksykanów}.</p></section>
<section><h2>Страны во множественном числе</h2><p>{Włochy — Włoch — we Włoszech}, {Niemcy — Niemiec — w Niemczech}, {Węgry — Węgier — na Węgrzech}, {Chiny — Chin — w Chinach}, {Czechy — Czech — w Czechach}.</p></section>
<section><h2>Родительный множественного с беглым гласным</h2><p>{narzędzie — narzędzi}, {wiertło — wierteł}, {igła — igieł}, {krzesło — krzeseł}, {szkło — szkieł}, {pudełko — pudełek}, {wojna — wojen}, {kropla — kropel} и {kropli}.</p></section>
<section><h2>Люди, которые «сопротивляются»</h2><p>{człowiek — ludzie — ludzi — ludźmi}, {przyjaciel — przyjaciół — przyjaciołom — przyjaciółmi}, {brat — bracia — braci — braćmi}, {ksiądz — księdza — księża — księży}, {lekarz — lekarze — lekarzy}, {staż — staże — staży / stażów}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Местоимение после предлога получает n-: {wobec nich}, {dzięki niemu}. Винительный множественного: о мужчинах {ich}, обо всём остальном {je}; с предлогом {na nich}, {na nie}.</p><p>{We Włoszech}, но {na Węgrzech, na Litwie, na Słowacji, na Łotwie}. С Украиной сегодня употребляют и {na Ukrainie}, и {w Ukrainie}.</p></div>`,
d:["Римский скальпель",[["Przewodniczka","Przed państwem narzędzia rzymskiego chirurga.","Перед вами инструменты римского хирурга."],["Turysta","Wyglądają jak te u mojego dentysty.","Похожи на те, что у моего стоматолога."],["Przewodniczka","Niewiele się zmieniło: skalpele, igły, komplet wierteł.","Мало что изменилось: скальпели, иглы, набор свёрл."],["Turystka","Gdzie je znaleziono?","Где их нашли?"],["Przewodniczka","Na Węgrzech, w grobie lekarza. Podobny zestaw odkryto we Włoszech.","В Венгрии, в могиле врача. Похожий набор нашли в Италии."],["Turysta","Czyli lekarze byli wtedy szanowani?","То есть врачей тогда уважали?"],["Przewodniczka","Niekoniecznie. Wielu z nich było niewolnikami.","Не обязательно. Многие из них были рабами."],["Turystka","A to prawda, że na nagrobkach skarżono się na lekarzy?","А правда, что на надгробиях жаловались на врачей?"],["Przewodniczka","Owszem, zachowało się kilka takich epitafiów.","Да, сохранилось несколько таких эпитафий."],["Turysta","Dziś piszemy opinie w internecie. Szybciej i taniej.","Сегодня мы пишем отзывы в интернете. Быстрее и дешевле."]]],
ex:[
["Родительный множественного","Впишите форму.",[
{q:"zestaw ___ (narzędzie)",a:["narzędzi"],e:"narzędzie → narzędzi."},
{q:"pięć ___ (krzesło)",a:["krzeseł"],e:"Беглое e."},
{q:"kilka ___ (muzeum)",a:["muzeów"],e:"-um → -ów."},
{q:"wielu ___ (Rzymianin)",a:["Rzymian"],e:"Без окончания."},
{q:"grupa ___ (Amerykanin)",a:["Amerykanów"],e:"Исключение: -ów."},
{q:"spotkanie dawnych ___ (przyjaciel)",a:["przyjaciół"],e:"przyjaciel → przyjaciół."}]],
["Страны и предлоги","Выберите верный вариант.",[
{q:"Studiowała medycynę ___.",o:["we Włoszech","na Włochach","w Włochach"],e:"we Włoszech."},
{q:"Konferencja odbyła się ___.",o:["na Węgrzech","w Węgrzech","we Węgrach"],e:"na Węgrzech."},
{q:"Wrócił niedawno ___.",o:["z Niemiec","z Niemców","od Niemczech"],e:"Niemcy (страна) → Niemiec."},
{q:"Firma ma oddział ___.",o:["w Czechach","na Czechach","w Czechów"],e:"w Czechach."},
{q:"Pojechali na staż ___.",o:["na Litwę","do Litwy","w Litwę"],e:"na Litwę, na Litwie."}]],
["Местоимения","Впишите местоимение в нужной форме.",[
{q:"Rzymianie nie ufali lekarzom, a nawet się z ___ śmiali. (oni)",a:["nich"],e:"śmiać się z + родительный: z nich."},
{q:"Znaleziono instrumenty i przekazano ___ muzeum. (one)",a:["je"],e:"Винительный неодушевлённых: je."},
{q:"To dzięki ___ znamy tę historię. (on)",a:["niemu"],e:"dzięki + дательный, после предлога n-."},
{q:"Pokazała narzędzia, ___ używano w starożytności. (które)",a:["których"],e:"używać + родительный."},
{q:"Miała braci i często o ___ pisała. (oni)",a:["nich"],e:"o + предложный."}]],
["Прослушайте рассказ","Прослушайте и выберите ответ.",[
{q:"Dlaczego Rzymianie jedli kapustę?",o:["uważali ją za lek","była najtańsza","nakazywało prawo"],e:"«Na niemal wszystkie choroby»."},
{q:"Skąd sprowadzano najlepszych lekarzy?",o:["z Grecji","z Egiptu","z Galii"],e:"«Greccy lekarze»."},
{q:"Co mówi się o szpitalach?",o:["służyły głównie wojsku","były dostępne dla wszystkich","nie istniały"],e:"Военные госпитали."}],
{hear:"Dawni Rzymianie długo obywali się bez lekarzy. Polityk Katon zalecał kapustę na niemal wszystkie choroby i ostrzegał syna przed medykami. Z czasem do Rzymu zaczęli przyjeżdżać greccy lekarze, najlepiej wykształceni w ówczesnym świecie. Budowano też szpitale, ale służyły one przede wszystkim żołnierzom. Zwykły mieszkaniec leczył się w domu, a w poważniejszych przypadkach szedł do świątyni."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Многие врачи были свободными людьми.",w:["Wielu lekarzy było wolnymi ludźmi."],e:"wielu + единственное число, быть + творительный."},
{q:"Похожие наборы нашли в Германии.",w:["Podobne zestawy znaleziono w Niemczech.","W Niemczech znaleziono podobne zestawy."],e:"w Niemczech."}]]],
em:["Грамматика: склонение","Поставьте слово в скобках в нужную форму.",[
{q:"Na nagrobkach widniały ___ tej treści. (epitafium)",a:["epitafia"],e:"Именительный множественного."},
{q:"Sporo lekarzy było wolnymi ___. (człowiek)",a:["ludźmi"],e:"Творительный множественного."},
{q:"W skrzyni leżał komplet ___. (wiertło)",a:["wierteł"],e:"Беглое e."},
{q:"Podziwiamy wiedzę ___. (Rzymianin, мн. ч.)",a:["Rzymian"],e:"Родительный множественного."},
{q:"Medycy odbywali długie ___ w wojsku. (staż)",a:["staże"],e:"Винительный множественного."},
{q:"Najbogatszy zestaw odkryto we ___. (Włochy)",a:["Włoszech"],e:"we Włoszech."}],null],
v:["narzędzie|инструмент, орудие","wiertło|сверло","igła|игла","zestaw|набор","komplet|комплект","nagrobek|надгробие","grób|могила","niewolnik|раб","starożytność|древность","ówczesny|тогдашний","świątynia|храм","staż|стажировка","zalecać|рекомендовать","ostrzegać przed|предостерегать от","obywać się bez|обходиться без","wykształcony|образованный","szanowany|уважаемый","skarżyć się na|жаловаться на","zachować się|сохраниться; повести себя","owszem|да, действительно","niekoniecznie|не обязательно","sprowadzać|привозить, выписывать","leczyć się|лечиться","kryterium|критерий"]},
{t:"Связки книжной речи: загадки науки",g:"После урока Вы сможете соединять мысли так, как это делают в хорошей статье, и понимать авторские оговорки.",
th:`<section><h2>Причина и следствие</h2><p>{bowiem} — ибо, стоит на втором месте: {Rysunki są stare, wykonano je bowiem przed epoką lodową.} {gdyż}, {ponieważ} — в начале придаточного. {toteż} — поэтому (ставит вывод после запятой), {zatem}, {a więc} — следовательно, {stąd} + существительное: {stąd nazwa} — отсюда название, {wskutek}, {na skutek} + род. — вследствие.</p></section>
<section><h2>Противопоставление</h2><p>{jednak}, {natomiast} (не в начале чаще), {tymczasem} — между тем, {niemniej}, {mimo to} — тем не менее, {wprawdzie…, ale} — хотя и…, но, {zamiast} + род. или инфинитив — вместо того чтобы.</p></section>
<section><h2>Уточнение и сравнение</h2><p>{mianowicie} — а именно, {innymi słowy}, {słowem} — одним словом, {w tym} — в том числе, {ponadto}, {co więcej} — более того, {zaledwie} — всего лишь, {co najmniej} — по меньшей мере, {o ile…, o tyle…} — если…, то…</p></section>
<section><h2>Дистанция</h2><p>{jakoby}, {rzekomo} — якобы, говорящий не верит: {Krążyła plotka, jakoby była to mistyfikacja.} {Podobno} — говорят, нейтрально.</p></section>
<section><h2>Относительные</h2><p>{co} о целой ситуации: {Nie przyszedł, co mnie zdziwiło.} {Czego} — если глагол требует родительного: {Spóźnił się, czego nie znoszę.} {dopiero} — только, лишь тогда: {dopiero w kolejnym stuleciu}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Dopiero} и {tylko} — оба «только»: {Mam tylko dwie godziny} — не больше; {Jest dopiero druga} — раньше, чем ожидали.</p><p>{Bowiem} никогда не открывает предложение, {ponieważ} — может.</p></div>`,
d:["Рисунки в пещере",[["Redaktor","Te rysunki mają podobno pięćdziesiąt siedem tysięcy lat.","Говорят, этим рисункам пятьдесят семь тысяч лет."],["Badaczka","Co najmniej tyle. Wejście do jaskini zasypało bowiem właśnie wtedy.","По меньшей мере столько. Вход в пещеру засыпало ведь именно тогда."],["Redaktor","A plotka, jakoby zrobili je turyści?","А слух, будто их сделали туристы?"],["Badaczka","Wprawdzie jaskinię odkryto w dziewiętnastym wieku, ale rysunki są o wiele starsze.","Хотя пещеру и открыли в девятнадцатом веке, рисунки намного старше."],["Redaktor","Zatem ich autorami byli neandertalczycy?","Следовательно, их авторами были неандертальцы?"],["Badaczka","Wszystko na to wskazuje. Znaleźliśmy wyłącznie ich narzędzia.","Всё на это указывает. Мы нашли только их орудия."],["Redaktor","Tymczasem to słowo wciąż bywa obelgą.","Между тем это слово до сих пор бывает оскорблением."],["Badaczka","Niesłusznie. Opiekowali się chorymi i, jak widać, rysowali.","Несправедливо. Они заботились о больных и, как видно, рисовали."],["Redaktor","Co przedstawiają te rysunki?","Что изображают эти рисунки?"],["Badaczka","Tego nie wiemy. Są zbyt abstrakcyjne, słowem: sztuka nowoczesna.","Этого мы не знаем. Они слишком абстрактны, словом — современное искусство."]]],
ex:[
["Выберите связку","Одна подходит по смыслу и по месту.",[
{q:"Zdjęcia były nieostre, nie wykonano ich ___ profesjonalnym aparatem.",o:["bowiem","ponieważ","gdyż"],e:"Не в начале части — только bowiem."},
{q:"Krążyła pogłoska, ___ zamek był nawiedzony.",o:["jakoby","ażeby","zatem"],e:"Слух, которому не верят."},
{q:"___ czekać, poszli sami.",o:["Zamiast","Mimo","Wskutek"],e:"zamiast + инфинитив."},
{q:"Wszyscy sądzili, że śpi. ___ on słuchał uważnie.",o:["Tymczasem","Toteż","Mianowicie"],e:"Между тем."},
{q:"Most zamknięto ___ awarii.",o:["wskutek","zamiast","bowiem"],e:"wskutek + родительный."}]],
["Dopiero или tylko","Впишите слово.",[
{q:"Pociąg odjeżdża ___ za godzinę, zdążymy na kawę.",a:["dopiero"],e:"Позже, чем могли бы ждать."},
{q:"Mam ___ jedno pytanie.",a:["tylko"],e:"Не больше одного."},
{q:"___ po latach zrozumiał, co stracił.",a:["Dopiero"],e:"Лишь спустя годы."},
{q:"To nie moja wina, ja ___ przekazałem wiadomość.",a:["tylko"],e:"Ограничение."}]],
["Соедините части","Выберите продолжение.",[
{q:"O ile pierwszy film był zabawny,…",o:["o tyle drugi okazał się nudny.","ale drugi okazał się nudny.","dlatego drugi okazał się nudny."],e:"o ile… o tyle."},
{q:"Wprawdzie nie mam doświadczenia,…",o:["ale szybko się uczę.","o tyle szybko się uczę.","toteż szybko się uczę."],e:"wprawdzie… ale."},
{q:"Nie odpisał ani razu,…",o:["co bardzo mnie zabolało.","który bardzo mnie zabolał.","czego bardzo mnie zabolało."],e:"co — о всей ситуации."},
{q:"Odwołano wszystkie loty,…",o:["czego nikt się nie spodziewał.","co nikt się nie spodziewał.","jakoby nikt się nie spodziewał."],e:"spodziewać się + родительный."}]],
["Прочитайте текст","Выберите ответ.",[
{q:"Jak autor odnosi się do teorii o kosmitach?",o:["z ironią","z przekonaniem","z lękiem"],e:"«Rzekomi goście… nie zostawili nawet śrubki»."},
{q:"Do czego służyły linie według większości badaczy?",o:["do obrzędów związanych z wodą","do lądowania pojazdów","do liczenia bydła"],e:"obrzęd — обряд."},
{q:"Dlaczego linie się zachowały?",o:["prawie tam nie pada","pilnowali ich strażnicy","wyryto je w skale"],e:"«Deszcz pada tam zaledwie kilka minut w roku»."}],
"Linie na pustyni Nazca widać w całości dopiero z powietrza, toteż od lat rozpalają wyobraźnię. Najgłośniejsza hipoteza głosi, jakoby były to lądowiska dla przybyszów z kosmosu. Rzekomi goście nie zostawili jednak nawet śrubki. Większość badaczy łączy rysunki z obrzędami, które miały sprowadzić wodę. Jej brak ocalił zresztą całe dzieło: deszcz pada tam zaledwie kilka minut w roku."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Он опоздал, чего я терпеть не могу.",w:["Spóźnił się, czego nie znoszę."],e:"nie znosić + родительный."},
{q:"Лишь в следующем веке там начались исследования.",w:["Dopiero w kolejnym stuleciu rozpoczęto tam badania."],e:"dopiero — лишь."}]]],
em:["Грамматика: связующие слова","Впишите слово из списка: jakoby, bowiem, w tym, co, tymczasem, niż, by, dopiero, słowem. Каждое — один раз, одно лишнее.",[
{q:"Powtarzano plotkę, ___ obraz był fałszywy.",a:["jakoby"],e:"plotka, jakoby."},
{q:"Zbadano wiele przedmiotów, ___ kilka naczyń.",a:["w tym"],e:"в том числе."},
{q:"Obok leżały narzędzia, ___ uznano za ważny dowód.",a:["co"],e:"co — о факте в целом."},
{q:"Osada była większa, ___ sądzono.",a:["niż"],e:"Сравнительная степень + niż."},
{q:"To nie wystarczyło, ___ przekonać sceptyków.",a:["by"],e:"wystarczyć, by."},
{q:"Jaskinię odkryto dawno, lecz ___ teraz ją zbadano.",a:["dopiero"],e:"Лишь теперь."},
{q:"Rysunki są niewyraźne, uszkodzone, niepełne, ___: nieczytelne.",a:["słowem"],e:"Одним словом."},
{q:"Uważano go za prostaka, ___ był wybitnym uczonym.",a:["tymczasem"],e:"Между тем. Лишнее — bowiem."}],null],
v:["bowiem|ибо, ведь","toteż|поэтому","zatem|следовательно","stąd|отсюда","wskutek|вследствие","tymczasem|между тем","natomiast|а, же, зато","niemniej|тем не менее","wprawdzie|хотя, правда","mianowicie|а именно","słowem|одним словом","w tym|в том числе","ponadto|кроме того","zaledwie|всего лишь","co najmniej|по меньшей мере","jakoby|якобы, будто","rzekomy|мнимый","dopiero|лишь, только","jaskinia|пещера","plotka|сплетня, слух","hipoteza głosi|гипотеза гласит","obrzęd|обряд","ocalić|спасти, сберечь","nie znosić|терпеть не мочь"]},
{t:"Одна мысль — одна фраза: бизнес",g:"После урока Вы сможете перестраивать сложное предложение в простое с заданным глаголом — типичное задание C1.",
th:`<section><h2>В чём задача</h2><p>Дано сложное предложение и слово. Нужно пересказать то же одним простым предложением: {Szefowie planują, że udział kobiet wzrośnie. (dążyć)} → {Szefowie dążą do wzrostu udziału kobiet.}</p></section>
<section><h2>Алгоритм</h2><p>1. Возьмите глагол из скобок и вспомните его управление.</p><p>2. Превратите сказуемое придаточного в существительное: {wzrośnie → wzrost}.</p><p>3. Подлежащее придаточного поставьте в родительный: {udział → udziału}.</p><p>4. Проверьте время: оно должно остаться прежним.</p></section>
<section><h2>Глаголы, которые встречаются чаще всего</h2><table><tr><th>Глагол</th><th>Управление</th></tr><tr><td>{dążyć do}, {przyczynić się do}, {doprowadzić do}, {zachęcać do}, {zmierzać do}</td><td>родительный</td></tr><tr><td>{liczyć na}, {zasługiwać na}, {nalegać na}, {zgodzić się na}, {pozwolić na}</td><td>винительный</td></tr><tr><td>{zerwać z}, {zwlekać z}, {pogodzić się z}, {wiązać się z}</td><td>творительный</td></tr><tr><td>{zapowiadać}, {obserwować}, {umożliwiać}, {planować}</td><td>винительный без предлога</td></tr><tr><td>{domagać się}, {spodziewać się}, {obawiać się}, {wymagać}</td><td>родительный без предлога</td></tr><tr><td>{zapobiegać}, {sprzyjać}, {sprzeciwiać się}</td><td>дательный</td></tr></table></section>
<section><h2>Готовые превращения</h2><p>{jest coraz więcej} → {wzrost liczby}, {jest coraz mniej} → {spadek liczby}, {jest potrzebny} → {zapotrzebowanie na}, {brakuje} → {brak}, {staje się lepszy} → {poprawa}, {dominują mężczyźni} → {dominacja mężczyzn}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Способствовать чему» по-польски двумя глаголами: {sprzyjać} + дательный (создаёт условия) и {przyczynić się do} + родительный (реально помогло).</p><p>«Требовать чего»: человек {domaga się} или {żąda}, а дело {wymaga}: {Projekt wymaga pracy}.</p></div>`,
d:["Планёрка",[["Prezeska","Obserwujemy spadek liczby zamówień. Skąd to się bierze?","Мы видим падение числа заказов. Откуда это?"],["Marek","Konkurencja obniżyła ceny, a my zwlekamy z decyzją.","Конкуренты снизили цены, а мы тянем с решением."],["Prezeska","Nie zgodzę się na obniżenie jakości.","Я не соглашусь на снижение качества."],["Marek","Nikt tego nie proponuje. Dążę do skrócenia czasu dostaw.","Никто этого не предлагает. Я стремлюсь к сокращению сроков доставки."],["Iza","To wymaga zatrudnienia dwóch osób.","Это требует найма двух человек."],["Prezeska","Możemy sobie na to pozwolić?","Мы можем себе это позволить?"],["Iza","Tak, pod warunkiem rezygnacji z targów w Berlinie.","Да, при условии отказа от выставки в Берлине."],["Marek","Szkoda, targi przyczyniły się do zdobycia trzech klientów.","Жаль, выставка помогла получить трёх клиентов."],["Prezeska","Trudno. Liczę na przygotowanie planu do środy.","Ничего не поделаешь. Рассчитываю на подготовку плана к среде."],["Marek","Tej środy?","К этой среде?"]]],
ex:[
["Управление","Выберите продолжение.",[
{q:"Firma dąży ___.",o:["do zwiększenia sprzedaży","na zwiększenie sprzedaży","zwiększeniu sprzedaży"],e:"dążyć do + родительный."},
{q:"Musimy zerwać ___.",o:["z tą praktyką","tę praktykę","od tej praktyki"],e:"zerwać z + творительный."},
{q:"Nowe przepisy sprzyjają ___.",o:["rozwojowi firm","rozwoju firm","do rozwoju firm"],e:"sprzyjać + дательный."},
{q:"Związki domagają się ___.",o:["podwyżek","podwyżki dla nich","o podwyżki"],e:"domagać się + родительный."},
{q:"Szczepienia zapobiegają ___.",o:["chorobom","choroby","przed chorobami"],e:"zapobiegać + дательный."},
{q:"Nie zwlekaj ___.",o:["z odpowiedzią","na odpowiedź","odpowiedzi"],e:"zwlekać z + творительный."}]],
["Превратите в существительное","Впишите одно слово в именительном падеже.",[
{q:"ceny rosną → ___ cen",a:["wzrost"],e:"rosnąć → wzrost."},
{q:"sprzedaż spada → ___ sprzedaży",a:["spadek"],e:"spadać → spadek."},
{q:"warunki się poprawiają → ___ warunków",a:["poprawa"],e:"poprawiać → poprawa."},
{q:"brakuje pracowników → ___ pracowników",a:["brak"],e:"brakować → brak."},
{q:"zakład zamknięto → ___ zakładu",a:["zamknięcie"],e:"-nąć → -nięcie."}]],
["Закончите преобразование","Впишите недостающую часть вместе с предлогом.",[
{q:"Mamy nadzieję, że podpiszemy umowę. (liczyć) → Liczymy ___.",a:["na podpisanie umowy"],e:"liczyć na + винительный."},
{q:"Nie wiadomo, czy budynek zostanie sprzedany; mieszkańcy się tego boją. (obawiać się) → Mieszkańcy obawiają się ___.",a:["sprzedaży budynku","sprzedania budynku"],e:"obawiać się + родительный."},
{q:"Dzięki reklamie sklep stał się popularny. (przyczynić się) → Reklama przyczyniła się ___.",a:["do popularności sklepu","do wzrostu popularności sklepu"],e:"przyczynić się do + родительный."},
{q:"Szef pozwolił, żebyśmy pracowali zdalnie. (zgodzić się) → Szef zgodził się ___.",a:["na naszą pracę zdalną","na pracę zdalną","na naszą zdalną pracę"],e:"zgodzić się na + винительный."}]],
["Прослушайте интервью","Выберите ответ.",[
{q:"Od czego zaczęła się firma?",o:["od niezadowolenia z cudzych produktów","od dużego kredytu","od rady nauczyciela"],e:"Ни одна мазь не помогала."},
{q:"Co uważa za swój największy błąd?",o:["zbyt szybkie zatrudnianie","zbyt wysokie ceny","brak reklamy"],e:"«Zatrudniłam dziesięć osób w miesiąc»."},
{q:"Czego nie zamierza zrobić?",o:["sprzedać firmy","otworzyć sklepu","zmienić przepisu"],e:"«Nie zgodzę się na sprzedaż»."}],
{hear:"Skąd pomysł na kosmetyki?|Z rozpaczy. Mój syn miał alergię i żaden krem mu nie pomagał, więc zaczęłam mieszać własne w kuchni.|I od razu sukces?|Skąd! Największy błąd popełniłam w drugim roku. Zatrudniłam dziesięć osób w miesiąc, a potem nie miałam im z czego zapłacić.|Podobno duży koncern chce panią kupić?|Pytali trzy razy. Na sprzedaż się nie zgodzę. To tak, jakby ktoś chciał kupić moją kuchnię."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Мы наблюдаем рост спроса на специалистов.",w:["Obserwujemy wzrost zapotrzebowania na specjalistów."],e:"zapotrzebowanie na + винительный."},
{q:"Начальник настаивает на сокращении встреч.",w:["Szef nalega na skrócenie spotkań."],e:"nalegać na + винительный."}]]],
em:["Грамматика: из двух предложений одно","Перестройте фразу с глаголом в скобках. Впишите недостающую часть вместе с предлогом.",[
{q:"Co roku widzimy, że ekspertów potrzeba coraz więcej. (obserwować wzrost) → Co roku obserwujemy wzrost ___ na ekspertów.",a:["zapotrzebowania"],e:"wzrost + родительный."},
{q:"Firma chce skończyć z tym, że dominują mężczyźni. (zerwać) → Firma chce zerwać ___.",a:["z dominacją mężczyzn"],e:"zerwać z + творительный."},
{q:"Zarząd ogłosił, że zmieni zasady. (zapowiedzieć) → Zarząd zapowiedział ___.",a:["zmianę zasad"],e:"Винительный без предлога."},
{q:"Planują, że udział kobiet wzrośnie. (dążyć) → Dążą ___ udziału kobiet.",a:["do wzrostu"],e:"dążyć do + родительный."},
{q:"Firmy mają nadzieję, że osiągną równowagę. (liczyć) → Firmy liczą ___.",a:["na osiągnięcie równowagi"],e:"liczyć na + винительный."}],null],
v:["dążyć do|стремиться к","przyczynić się do|способствовать, помочь","doprowadzić do|привести к","zerwać z|порвать с, покончить с","zwlekać z|тянуть, медлить с","nalegać na|настаивать на","zapobiegać|предотвращать","sprzyjać|благоприятствовать","sprzeciwiać się|возражать, противиться","wymagać|требовать","zasługiwać na|заслуживать","zapotrzebowanie|спрос, потребность","wzrost|рост","spadek|падение; наследство","poprawa|улучшение","zarząd|правление","konkurencja|конкуренты, конкуренция","targi|выставка, ярмарка","dostawa|доставка","rezygnacja z|отказ от","pod warunkiem|при условии","równowaga|равновесие","podwyżka|повышение (зарплаты)","zapowiedzieć|объявить (о планах)"]},
{t:"Тон и ирония: частицы",g:"После урока Вы сможете слышать, шутит ли собеседник, сомневается или сердится, и сами управлять тоном.",
th:`<section><h2>Источник и сомнение</h2><p>{podobno}, {ponoć} — говорят; {rzekomo}, {jakoby} — якобы, я не верю; {bodaj}, {bodajże} — кажется, если не ошибаюсь; {chyba} — наверное; {zapewne} — по всей вероятности; {niewątpliwie} — несомненно.</p></section>
<section><h2>Усиление и отрицание</h2><p>{wszak}, {przecież} — ведь (первое книжное); {bynajmniej nie} — отнюдь не; {wcale nie} — вовсе не; {ależ} — да, но же: {Ależ oczywiście!}; {nawet}; {aż} — целых: {aż trzy godziny}; {ledwie, ledwo} — едва.</p></section>
<section><h2>Отношение</h2><p>{niestety}, {na szczęście}, {o dziwo} — как ни странно, {co gorsza} — что ещё хуже, {szczerze mówiąc} — честно говоря, {że tak powiem} — так сказать, {skądinąd} — впрочем, с другой стороны, {notabene} — кстати говоря.</p></section>
<section><h2>Порядок слов</h2><p>Важное стоит в конце. {Ania kupiła dom} — что купила; {Dom kupiła Ania} — кто купил. Ставя слово вперёд, мы показываем контраст: {Pieniądze to on ma, ale gustu nie.} Краткие {się, go, mi, ci} не ставятся в самом начале и по возможности в самом конце: {Bardzo mi się to podoba.}</p></section>
<section><h2>Ирония</h2><p>{No pięknie!} — ну отлично (плохо), {Też mi coś!} — подумаешь!, {Akurat!} — как же!, {Dobre sobie!} — ничего себе!, {Łaskawca się znalazł} — нашёлся благодетель.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Bynajmniej} значит «отнюдь», а не «по крайней мере». «По крайней мере» — {przynajmniej}. Эту ошибку делают и поляки: {Ja bynajmniej przyszedłem} — неверно.</p><p>{Akurat} — ещё и «как раз»: {Akurat wychodziłem.} Различает интонация.</p></div>`,
d:["Гений в семье",[["Babcia","Podobno twój brat napisał powieść.","Говорят, твой брат написал роман."],["Zuza","Rzekomo. Nikt jej jeszcze nie widział.","Якобы. Её ещё никто не видел."],["Babcia","Przecież opowiadał, że pracował nad nią aż pięć lat.","Он ведь рассказывал, что работал над ней целых пять лет."],["Zuza","Akurat! Pięć lat to on wybierał biurko.","Как же! Пять лет он выбирал письменный стол."],["Babcia","Nie bądź złośliwa. Ma chłopak talent.","Не язви. Талант у парня есть."],["Zuza","Ależ ja bynajmniej nie przeczę. Ma talent do opowiadania o pracy.","Да я отнюдь не отрицаю. Талант рассказывать о работе."],["Babcia","A co, jeśli jednak wyda tę książkę?","А что, если он всё-таки издаст книгу?"],["Zuza","Wtedy, o dziwo, będę pierwsza w kolejce po autograf.","Тогда, как ни странно, я буду первой в очереди за автографом."],["Babcia","No proszę. A mówią, że w rodzinie nie ma miłości.","Вот видишь. А говорят, что в семье нет любви."],["Zuza","Jest. Skądinąd dobrze ukryta.","Есть. Впрочем, хорошо спрятанная."]]],
ex:[
["Bynajmniej или przynajmniej","Впишите слово.",[
{q:"Nie jestem ___ zmęczona, możemy iść dalej.",a:["bynajmniej"],e:"Отнюдь не."},
{q:"Mógłbyś ___ zadzwonić.",a:["przynajmniej"],e:"Хотя бы."},
{q:"Film był długi, ale ___ ciekawy.",a:["przynajmniej"],e:"По крайней мере."},
{q:"To ___ nie koniec kłopotów.",a:["bynajmniej"],e:"Отнюдь не конец."}]],
["Что думает говорящий?","Выберите толкование.",[
{q:"{Rzekomy ekspert pomylił Wiedeń z Wenecją.}",o:["говорящий не считает его экспертом","говорящий восхищается экспертом","говорящий сам эксперт"],e:"rzekomy — мнимый."},
{q:"{Ponoć zamykają naszą pocztę.}",o:["слух, без проверки","точный факт","твёрдое намерение"],e:"ponoć — говорят."},
{q:"{Pomoże ci? Akurat!}",o:["не верит в помощь","уверен в помощи","просит о помощи"],e:"Ироничное «как же»."},
{q:"{Mieszkał tam bodajże w latach siedemdziesiątych.}",o:["вспоминает, не вполне уверен","спорит","иронизирует"],e:"bodajże — кажется."},
{q:"{Czekaliśmy aż dwie godziny.}",o:["это много","это мало","это ровно столько, сколько нужно"],e:"aż — целых."}]],
["Порядок слов","Какая фраза отвечает на вопрос естественнее?",[
{q:"Kto stłukł wazon?",o:["Wazon stłukł Janek.","Janek stłukł wazon wczoraj.","Stłukł Janek wazon."],e:"Новое — в конце: Janek."},
{q:"Co zrobił Janek?",o:["Janek stłukł wazon.","Wazon stłukł Janek.","Stłukł wazon Janek."],e:"Новое — действие."},
{q:"Как правильно?",o:["Bardzo mi się to podoba.","Mi się to bardzo podoba.","Się bardzo mi to podoba."],e:"Краткие mi, się не открывают фразу."},
{q:"Kiedy to się stało?",o:["To się stało w niedzielę.","W niedzielę się to.","Się stało to w niedzielę."],e:"Время — новое, в конце."}]],
["Прочитайте фельетон","Выберите ответ.",[
{q:"Co naprawdę myśli autor o aplikacji?",o:["jest bezużyteczna","jest genialna","jest za droga"],e:"Весь текст ироничен."},
{q:"Dlaczego dawniej autor pił wodę?",o:["bo czuł pragnienie","bo przypominała mu żona","bo zalecił lekarz"],e:"«Kierowałem się prymitywnym sygnałem zwanym pragnieniem»."},
{q:"Jaki jest ostateczny skutek?",o:["autor usunął aplikację","autor kupił nowszą wersję","autor przestał pić wodę"],e:"«Skasowałem ją»."}],
"Zainstalowałem aplikację, która przypomina mi, żebym pił wodę. Jak ja mogłem bez niej żyć? Przez czterdzieści lat kierowałem się wszak prymitywnym sygnałem zwanym pragnieniem. Teraz telefon chwali mnie za każdą szklankę, a wczoraj przyznał mi, o dziwo, medal. Co gorsza, o trzeciej w nocy uznał, że mam zaległości. Wstałem, wypiłem i skasowałem ją. Medal, niestety, przepadł."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Он отнюдь не жалеет о своём решении.",w:["On bynajmniej nie żałuje swojej decyzji.","Bynajmniej on nie żałuje swojej decyzji."],e:"żałować + родительный."},
{q:"Да мы ведь это уже обсуждали!",w:["Ależ my już o tym rozmawialiśmy!","Ależ my o tym już rozmawialiśmy!"],e:"ależ — усиление."}]]],
em:["Чтение: о чём на самом деле текст","На C1 проверяют, отличаете ли Вы сказанное прямо от намёка. Выберите вывод, который следует из текста.",[
{q:"{Krytyk napisał, że spektakl jest niewątpliwie długi.}",o:["Критик, вероятно, скучал","Критик в восторге","Критик не был на спектакле"],e:"Единственная «похвала» — длина."},
{q:"{Prezes, wprawdzie nieobecny, zapewnił nas o swoim wsparciu.}",o:["Поддержка сомнительна","Председатель присутствовал","Председатель отказал в поддержке"],e:"wprawdzie nieobecny — ирония."},
{q:"{O dziwo, pociąg przyjechał punktualnie.}",o:["Поезда обычно опаздывают","Поезд опоздал","Поезд отменили"],e:"o dziwo — неожиданно."},
{q:"{Wszyscy chwalą tę książkę, ledwie dwie osoby ją przeczytały.}",o:["Хвалят, не читая","Книгу прочли все","Книгу никто не хвалит"],e:"ledwie — всего лишь."},
{q:"{Autor bynajmniej nie krytykuje turystów, prosi jedynie o ciszę.}",o:["Автор не против туристов","Автор против туристов","Автор сам турист"],e:"bynajmniej nie — отнюдь не."}],null],
v:["podobno|говорят, будто бы","ponoć|говорят (разг. или книжн.)","rzekomo|якобы","bodajże|кажется, если не ошибаюсь","zapewne|вероятно","niewątpliwie|несомненно","wszak|ведь (книжн.)","bynajmniej|отнюдь","przynajmniej|по крайней мере","ledwie|едва, всего лишь","aż|целых; аж","o dziwo|как ни странно","co gorsza|что ещё хуже","skądinąd|впрочем","szczerze mówiąc|честно говоря","akurat|как раз; как же!","złośliwy|язвительный","przeczyć|отрицать","powieść|роман","wydać|издать; потратить","pragnienie|жажда; желание","zaległości|задолженность, хвосты","przepaść|пропасть, исчезнуть","skasować|удалить, стереть"]},
{t:"Психология и здоровье: контрольная",g:"Урок собирает грамматику уроков 51–59 на теме, о которой любят спорить на экзамене: сон, стресс, привычки.",
th:`<section><h2>Что повторить перед контрольной</h2><table><tr><th>Урок</th><th>Проверьте себя</th></tr><tr><td>51</td><td>{spostrzec — spostrzeżenie}, {obrobić — obróbka}</td></tr><tr><td>52</td><td>{bez snu — bezsenny}, {ekstremum — ekstremalny}</td></tr><tr><td>53</td><td>{osoby cierpiące na bezsenność}, {zauważywszy objawy}</td></tr><tr><td>54</td><td>{jeszcze nie rozstrzygnięto}, {gdyby się okazało}</td></tr><tr><td>55</td><td>{z kilkunastoma pacjentami}, {w latach siedemdziesiątych}</td></tr><tr><td>56</td><td>{ludźmi}, {kryteriów}, {we Włoszech}</td></tr><tr><td>57</td><td>{bowiem}, {toteż}, {dopiero}</td></tr><tr><td>58</td><td>{dążyć do poprawy}, {zapobiegać chorobom}</td></tr><tr><td>59</td><td>{bynajmniej nie}, {rzekomo}</td></tr></table></section>
<section><h2>Слова темы</h2><p>{cierpieć na bezsenność} — страдать бессонницей, {popaść w uzależnienie} — попасть в зависимость, {radzić sobie ze stresem} — справляться со стрессом, {objaw} — симптом, {nawyk} — привычка, {wypalenie zawodowe} — профессиональное выгорание, {samopoczucie} — самочувствие, {odporność psychiczna} — психологическая устойчивость, {wyrzuty sumienia} — угрызения совести.</p></section>
<section><h2>Осторожные обобщения</h2><p>Учёный редко говорит «доказано». {Badania sugerują, że…} — исследования позволяют предположить, {można przypuszczać}, {wydaje się, że}, {w większości przypadków}, {nie ma jednoznacznych dowodów na to, że…}, {wiele wskazuje na to, że…}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Chorować na} и {cierpieć na} + винительный: {choruje na grypę}, {cierpi na migreny}. {Umrzeć na} + винительный или {z powodu}. Боль: {boli mnie głowa}, во множественном {bolą mnie plecy}.</p><p>{Przekonanie} — убеждение, {przyzwyczajenie} — привычка, {nawyk} — полезная или вредная привычка-автоматизм, {nałóg} — пагубная.</p></div>`,
d:["Не спится",[["Psycholożka","Od jak dawna cierpi pan na bezsenność?","Как давно Вы страдаете бессонницей?"],["Pan Tomasz","Od kilkunastu miesięcy. Budzę się o trzeciej i liczę zaległe sprawy.","Уже больше года. Просыпаюсь в три и считаю незаконченные дела."],["Psycholożka","Co pan wtedy robi?","Что Вы тогда делаете?"],["Pan Tomasz","Sięgam po telefon, żeby się uspokoić.","Берусь за телефон, чтобы успокоиться."],["Psycholożka","I pomaga?","И помогает?"],["Pan Tomasz","Bynajmniej. Czytam wiadomości i jest jeszcze gorzej.","Отнюдь. Читаю новости, и становится ещё хуже."],["Psycholożka","Proszę zostawiać telefon w kuchni, a zmartwienia zapisywać na kartce.","Оставляйте телефон на кухне, а тревоги записывайте на листке."],["Pan Tomasz","Tak po prostu? Myślałem, że dostanę tabletki.","Так просто? Я думал, получу таблетки."],["Psycholożka","Zaczniemy od zmiany nawyków. Badania sugerują, że to działa dłużej.","Начнём со смены привычек. Исследования показывают, что это действует дольше."],["Pan Tomasz","Kartkę mam. Obawiam się, że potrzebny będzie zeszyt.","Листок есть. Боюсь, понадобится тетрадь."]]],
ex:[
["Имена и прилагательные","Образуйте нужную форму от слова в скобках.",[
{q:"Naukowcy doszli do zaskakujących ___. (spostrzec)",a:["spostrzeżeń"],e:"Родительный множественного."},
{q:"Spędził ___ noc. (bez, sen)",a:["bezsenną"],e:"Винительный женского рода."},
{q:"Lekarz zalecił ___ diety. (zmienić)",a:["zmianę"],e:"zmienić → zmiana, винительный."},
{q:"To wynik ___ stresu. (długo, trwać)",a:["długotrwałego"],e:"Родительный мужского рода."},
{q:"Sen ma ogromne ___ dla pamięci. (znaczyć)",a:["znaczenie"],e:"znaczyć → znaczenie."}]],
["Причастия и глаголы","Впишите форму.",[
{q:"Osobom ___ na bezsenność odradza się kawę. (cierpieć)",a:["cierpiącym"],e:"Дательный множественного."},
{q:"___ pierwsze objawy, zgłosił się do lekarza. (zauważyć)",a:["Zauważywszy"],e:"Сначала заметил."},
{q:"Przyczyn choroby jeszcze nie ___. (ustalić, безлично)",a:["ustalono"],e:"-ić → -ono."},
{q:"Gdybyś wcześniej ___ spać, nie byłbyś zmęczony. (chodzić, мужчина)",a:["chodził"],e:"Окончание уже в gdybyś."},
{q:"Nie ___, kiedy zasnęła. (wiedzieć)",a:["wiedząc"],e:"Деепричастие с отрицанием."}]],
["Числа и падежи","Выберите форму.",[
{q:"Badanie objęło tysiąc dwustu ___.",o:["pacjentów","pacjenci","pacjentami"],e:"Родительный множественного."},
{q:"Rozmawiano z kilkudziesięcioma ___.",o:["ludźmi","ludziami","ludzi"],e:"ludzie → ludźmi."},
{q:"W latach ___ rzadko mówiono o stresie.",o:["siedemdziesiątych","siedemdziesiąte","siedemdziesiąt"],e:"Предложный."},
{q:"Podobny program działa we ___.",o:["Włoszech","Włochach","Włochy"],e:"we Włoszech."}]],
["Связки и управление","Выберите слово.",[
{q:"Ruch ___ depresji.",o:["zapobiega","chroni","unika"],e:"zapobiegać + дательный: depresji."},
{q:"Sen jest niezbędny, mózg porządkuje ___ wtedy wspomnienia.",o:["bowiem","ponieważ","jakoby"],e:"Второе место — bowiem."},
{q:"Terapia zmierza do ___.",o:["poprawy samopoczucia","poprawę samopoczucia","poprawie samopoczucia"],e:"do + родительный."},
{q:"Tabletki ___ działały cuda, w praktyce nie pomogły nikomu.",o:["rzekomo","przynajmniej","ponadto"],e:"Якобы."},
{q:"___ po trzech tygodniach zauważył różnicę.",o:["Dopiero","Zaledwie","Tylko że"],e:"Лишь спустя."}]],
["Прочитайте статью","Выберите ответ.",[
{q:"Ile czasu zajmuje wyrobienie nawyku według autorki?",o:["to zależy od osoby i czynności","dokładnie dwadzieścia jeden dni","zawsze rok"],e:"«Od kilkunastu dni do ośmiu miesięcy»."},
{q:"Co radzi czytelnikom?",o:["łączyć nowy nawyk ze starym","liczyć na silną wolę","zaczynać od poniedziałku"],e:"Приседания, пока закипает чайник."},
{q:"Jak ocenia jeden opuszczony dzień?",o:["nie jest groźny","niweczy cały wysiłek","wymaga kary"],e:"«Niczego nie przekreśla»."}],
"Podobno nowy nawyk wyrabia się w dwadzieścia jeden dni. To mit. Badania sugerują, że potrzeba na to od kilkunastu dni do ośmiu miesięcy, w zależności od osoby i czynności. Zamiast liczyć na silną wolę, lepiej dołączyć nową czynność do starej: przysiady, póki gotuje się woda na herbatę, słówka w tramwaju. Jeden opuszczony dzień niczego nie przekreśla. Dopiero dwa z rzędu to początek innego nawyku, tego gorszego."]],
em:["Письмо: осторожное мнение","Напишите 100–120 слов: «Нужно ли запретить телефоны в спальне?» Используйте не меньше двух осторожных обобщений и одну связку из урока 57.",null,null,
"Coraz więcej osób zasypia z telefonem w ręku i budzi się bardziej zmęczonych, niż się położyło. Badania sugerują, że niebieskie światło ekranu opóźnia zasypianie. Wydaje się jednak, że większym problemem jest treść: wiadomości i cudze zdjęcia nie pozwalają nam się wyciszyć. Czy należy więc wprowadzić zakaz? Moim zdaniem zakazy działają krótko, skłaniają bowiem do szukania wyjątków. Skuteczniejsza bywa zmiana otoczenia: zwykły budzik na szafce, książka zamiast ekranu, ładowarka w przedpokoju. Sama spróbowałam tego przed rokiem. Przez pierwszy tydzień czułam niepokój, dopiero później zauważyłam, że wstaję bez bólu głowy. Nie twierdzę, że ta metoda pomoże każdemu. Wiele wskazuje jednak na to, że sypialnia bez telefonu to najtańszy lek na bezsenność, jaki znamy.",
["Есть ясное мнение","Есть два осторожных обобщения: badania sugerują, wydaje się, wiele wskazuje na to","Есть связка bowiem, toteż или dopiero","Есть пример","Объём от 100 до 120 слов"]],
v:["bezsenność|бессонница","cierpieć na|страдать (болезнью)","objaw|симптом","uzależnienie|зависимость","nałóg|пагубная привычка","nawyk|привычка","wypalenie zawodowe|профессиональное выгорание","samopoczucie|самочувствие","odporność|устойчивость, иммунитет","wyrzuty sumienia|угрызения совести","silna wola|сила воли","zmartwienie|тревога, забота","wyciszyć się|успокоиться, утихнуть","sugerować|наводить на мысль","jednoznaczny|однозначный","dowód|доказательство","w zależności od|в зависимости от","wyrobić nawyk|выработать привычку","przekreślić|перечеркнуть","z rzędu|подряд","skuteczny|действенный","otoczenie|окружение","wyjątek|исключение","skłaniać do|побуждать к"]},
{t:"Идиомы прессы и политики",g:"После урока Вы сможете понимать заголовки и устойчивые выражения и вставлять их к месту.",
th:`<section><h2>Разговор и правда</h2><p>{owijać w bawełnę} — ходить вокруг да около (заворачивать в хлопок), {nabić kogoś w butelkę} — обвести вокруг пальца, {robić z igły widły} — делать из мухи слона, {wyssać z palca} — высосать из пальца, {wyłożyć karty na stół} — раскрыть карты, {puścić parę z ust} — проболтаться.</p></section>
<section><h2>Дело и результат</h2><p>{wziąć sprawy w swoje ręce} — взять дело в свои руки, {stanąć na wysokości zadania} — оказаться на высоте, {spalić na panewce} — провалиться (о плане), {dopiąć swego} — добиться своего, {iść jak po maśle} — идти как по маслу, {mieć ręce pełne roboty} — иметь дел по горло, {spocząć na laurach} — почивать на лаврах.</p></section>
<section><h2>Конфликт</h2><p>{dolać oliwy do ognia} — подлить масла в огонь, {iść w zaparte} — упорно всё отрицать, {zamieść pod dywan} — замять, {kość niezgody} — яблоко раздора, {umywać ręce} — умывать руки, {burza w szklance wody} — буря в стакане воды.</p></section>
<section><h2>Библия и мифы</h2><p>{syzyfowa praca} — сизифов труд, {pięta achillesowa} — ахиллесова пята, {puszka Pandory} — ящик Пандоры (дословно «банка»), {judaszowy pocałunek}, {zakazany owoc} — запретный плод, {koń trojański}.</p></section>
<section><h2>Как употреблять</h2><p>Идиому не меняют и не переводят по словам. Одна на абзац — украшение, три — пародия. В официальном письме их избегают.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Яблоко раздора» — {jabłko niezgody} или {kość niezgody}, «делать из мухи слона» — {z igły widły} (из иголки вилы). «Не видеть дальше своего носа» — {nie widzieć dalej niż czubek własnego nosa}.</p><p>{Mieć kogoś w nosie} — плевать на кого-то, разговорно и грубовато.</p></div>`,
d:["В редакции",[["Naczelna","Burmistrz znów idzie w zaparte?","Мэр опять всё отрицает?"],["Reporter","Tak. Twierdzi, że sprawę wyssaliśmy z palca.","Да. Утверждает, что мы высосали дело из пальца."],["Naczelna","A dokumenty?","А документы?"],["Reporter","Mamy trzy. Próbowano je zamieść pod dywan.","Есть три. Их пытались замять."],["Naczelna","Piszemy, ale bez dolewania oliwy do ognia.","Пишем, но не подливая масла в огонь."],["Reporter","Czyli nie owijamy w bawełnę, tylko grzecznie?","То есть без обиняков, но вежливо?"],["Naczelna","Dokładnie. Fakty, daty, wypowiedź drugiej strony.","Именно. Факты, даты, слово другой стороне."],["Reporter","Rzeczniczka nie puści pary z ust.","Пресс-секретарь не проронит ни слова."],["Naczelna","To napisz, że odmówiła komentarza. Tekst na siedemnastą.","Тогда напиши, что отказалась от комментария. Текст к пяти."],["Reporter","Mam ręce pełne roboty, ale zdążę.","Дел по горло, но успею."]]],
ex:[
["Значение идиомы","Выберите толкование.",[
{q:"{Nie owijaj w bawełnę.}",o:["Говори прямо","Оденься теплее","Не торопись"],e:"Без обиняков."},
{q:"{Plan spalił na panewce.}",o:["План провалился","План утвердили","План засекретили"],e:"Осечка старинного ружья."},
{q:"{Minister umywa ręce.}",o:["Снимает с себя ответственность","Берётся за дело","Приносит извинения"],e:"Как Пилат."},
{q:"{Drużyna spoczęła na laurach.}",o:["Перестала стараться после успеха","Получила награду","Проиграла финал"],e:"Почивать на лаврах."},
{q:"{Dopięła swego.}",o:["Она добилась своего","Она застегнула пальто","Она сдалась"],e:"dopiąć swego — добиться цели."}]],
["Вставьте идиому","Выберите выражение по смыслу.",[
{q:"To drobiazg, nie rób ___.",o:["z igły widły","burzy w szklance","oliwy do ognia"],e:"Не делай из мухи слона."},
{q:"Matematyka to moja ___.",o:["pięta achillesowa","puszka Pandory","kość niezgody"],e:"Слабое место."},
{q:"Spadek po ciotce stał się ___.",o:["kością niezgody","syzyfową pracą","zakazanym owocem"],e:"Причина ссоры."},
{q:"Odśnieżanie podczas zamieci to ___.",o:["syzyfowa praca","koń trojański","burza w szklance wody"],e:"Бесконечный напрасный труд."},
{q:"Strażacy stanęli ___.",o:["na wysokości zadania","na laurach","w zaparte"],e:"Оказались на высоте."}]],
["Закончите выражение","Впишите одно слово.",[
{q:"Wziął sprawy w swoje ___.",a:["ręce"],e:"в свои руки."},
{q:"Egzamin poszedł jak po ___.",a:["maśle"],e:"как по маслу, предложный."},
{q:"Czas wyłożyć karty na ___.",a:["stół"],e:"на стол, винительный."},
{q:"Oszust nabił klientów w ___.",a:["butelkę"],e:"обвёл вокруг пальца."},
{q:"Skandal próbowano zamieść pod ___.",a:["dywan"],e:"замести под ковёр."}]],
["Прослушайте новости","Прослушайте и выберите ответ.",[
{q:"Dlaczego odwołano koncert?",o:["organizator nie zapłacił za halę","artystka zachorowała","sprzedano za mało biletów"],e:"«Nie uregulował rachunku za halę»."},
{q:"Jak zachowuje się organizator?",o:["zrzuca winę na innych","przeprasza","wyjechał za granicę"],e:"Умывает руки и винит артистку."},
{q:"Co mogą zrobić widzowie?",o:["zwrócić bilety do końca miesiąca","wymienić bilety na inny koncert","złożyć skargę u artystki"],e:"«Zwroty przyjmują kasy do końca miesiąca»."}],
{hear:"Wczorajszy koncert w hali miejskiej odwołano na godzinę przed rozpoczęciem. Jak ustaliliśmy, organizator nie uregulował rachunku za halę. On sam umywa ręce i twierdzi, że zawiniła artystka. Jej menedżerka nazywa to burzą w szklance wody i zapewnia, że zespół był gotowy do występu. Zwroty biletów przyjmują kasy do końca miesiąca."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Это решение лишь подлило масла в огонь.",w:["Ta decyzja tylko dolała oliwy do ognia."],e:"dolać + родительный."},
{q:"Журналисты высосали эту историю из пальца.",w:["Dziennikarze wyssali tę historię z palca."],e:"wyssać z palca."}]]],
em:["Чтение: заголовки","О чём статья? На C1 заголовки часто построены на игре с идиомой.",[
{q:"{Kolej na laurach nie spocznie}",o:["Железная дорога продолжит развитие","Железная дорога закрывает линии","Железной дороге вручили венок"],e:"не будет почивать на лаврах."},
{q:"{Mleko się rozlało. Co dalej z umową?}",o:["Дело сделано, поздно жалеть","Молоко подорожало","Договор о поставках молока подписан"],e:"mleko się rozlało — после драки кулаками не машут."},
{q:"{Radni wyłożyli karty na stół}",o:["Депутаты раскрыли планы","Депутаты играли в карты","Депутаты подали в отставку"],e:"Раскрыть карты."},
{q:"{Reforma otworzyła puszkę Pandory}",o:["Реформа вызвала череду проблем","Реформа помогла консервной отрасли","Реформу отменили"],e:"puszka Pandory — источник бед."},
{q:"{Szpital stanął na wysokości zadania}",o:["Больница справилась","Больницу построили на холме","Больницу закрывают"],e:"оказаться на высоте."}],null],
v:["owijać w bawełnę|ходить вокруг да около","robić z igły widły|делать из мухи слона","wyssać z palca|высосать из пальца","nabić w butelkę|обвести вокруг пальца","spalić na panewce|провалиться (о плане)","dopiąć swego|добиться своего","iść w zaparte|упорно отрицать","zamieść pod dywan|замять дело","kość niezgody|яблоко раздора","umywać ręce|умывать руки","stanąć na wysokości zadania|оказаться на высоте","spocząć na laurach|почивать на лаврах","syzyfowa praca|сизифов труд","pięta achillesowa|ахиллесова пята","puszka Pandory|ящик Пандоры","burza w szklance wody|буря в стакане воды","mleko się rozlało|дело сделано, поздно","mieć ręce pełne roboty|иметь дел по горло","nagłówek|заголовок","burmistrz|мэр, бургомистр","radny|депутат городского совета","rzeczniczka|пресс-секретарь (ж.)","uregulować rachunek|оплатить счёт","odmówić|отказать"]},
{t:"Чистота речи: ошибки самих поляков",g:"После урока Вы сможете избегать частых ошибок и скрытых русизмов, за которые на C1 снимают баллы.",
th:`<section><h2>Так говорят, но не пишут</h2><table><tr><th>Ошибка</th><th>Правильно</th></tr><tr><td>w każdym bądź razie</td><td>{w każdym razie} или {bądź co bądź}</td></tr><tr><td>poszłem, wyszłem</td><td>{poszedłem, wyszedłem}</td></tr><tr><td>włanczać</td><td>{włączać}</td></tr><tr><td>ubrać buty, ubrać płaszcz</td><td>{włożyć buty, włożyć płaszcz}; {ubrać dziecko}</td></tr><tr><td>w dwutysięcznym siódmym</td><td>{w dwa tysiące siódmym}</td></tr><tr><td>cofnąć się do tyłu, okres czasu, dalej kontynuować</td><td>{cofnąć się, okres, kontynuować}: лишнее слово — плеоназм</td></tr><tr><td>półtorej roku</td><td>{półtora roku}, {półtorej godziny}</td></tr></table></section>
<section><h2>Скрытые русизмы</h2><table><tr><th>Калька</th><th>По-польски</th></tr><tr><td>u mnie jest brat</td><td>{mam brata}</td></tr><tr><td>mi jest trzy lata</td><td>{mam trzy lata}</td></tr><tr><td>przyjmować udział</td><td>{brać udział}</td></tr><tr><td>okazać pomoc</td><td>{udzielić pomocy}</td></tr><tr><td>w pierwszą kolej</td><td>{w pierwszej kolejności, przede wszystkim}</td></tr><tr><td>na mój pogląd</td><td>{moim zdaniem}</td></tr><tr><td>dziękuję wam (незнакомым)</td><td>{dziękuję Państwu}</td></tr><tr><td>zadać pytanie do kogoś</td><td>{zadać komuś pytanie}</td></tr></table></section>
<section><h2>Ложные друзья уровня C1</h2><p>{adekwatny} — соответствующий, {aktualny} — нынешний, {ewentualnie} — при необходимости, возможно, {konsekwentny} — последовательный, {pretensja} — обида, {sympatyczny} — милый, {zapomnieć} — забыть, {zabytek} — памятник старины, {rozprawa} — судебное заседание, {uroda} — красота, {nagły} — внезапный, {dywan} — ковёр, {przytomny} — в сознании.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Mieć pretensje do kogoś} — обижаться, а претензия на товар — {reklamacja}. {Uroda} — красота, а «урод» — {brzydal}; {rodzina} — семья, «родина» — {ojczyzna}.</p><p>{Bądź co bądź} — как-никак, {w każdym razie} — во всяком случае. Не смешивайте.</p></div>`,
d:["Спор о слове",[["Kuba","Poszłem do dyrektora i mu powiedziałem.","Я пошёл к директору и сказал ему. (с ошибкой)"],["Hania","Poszedłem. Poszłem mówi się tylko, gdy było blisko.","«Poszedłem». «Poszłem» говорят, только если было близко."],["Kuba","Bardzo śmieszne. W każdym bądź razie się zgodził.","Очень смешно. Во всяком случае, он согласился. (с ошибкой)"],["Hania","W każdym razie. Bez bądź.","«W każdym razie». Без «bądź»."],["Kuba","Ty zawsze musisz mieć ostatnie słowo?","Тебе всегда нужно последнее слово?"],["Hania","Skądże. Czasem wystarcza mi przedostatnie.","Вовсе нет. Иногда мне хватает предпоследнего."],["Kuba","Masz do mnie jakieś pretensje?","Ты на меня за что-то обижаешься?"],["Hania","Nie, tylko bądź co bądź piszesz podanie o awans.","Нет, просто ты как-никак пишешь заявление о повышении."],["Kuba","No dobrze. Ubieram buty i idę je wysłać.","Ну ладно. Надеваю ботинки и иду отправлять. (с ошибкой)"],["Hania","Wkładasz. Buty się wkłada. Idź już.","«Wkładasz». Ботинки — «wkłada się». Иди уже."]]],
ex:[
["Исправьте фразу","Выберите правильный вариант.",[
{q:"Во всяком случае, я приду.",o:["W każdym razie przyjdę.","W każdym bądź razie przyjdę.","W każdy raz przyjdę."],e:"Без bądź."},
{q:"Я надел пальто.",o:["Włożyłem płaszcz.","Ubrałem płaszcz.","Nadziałem płaszcz."],e:"Одежду — włożyć, założyć."},
{q:"Я вышел в пять.",o:["Wyszedłem o piątej.","Wyszłem o piątej.","Wyszedłem w piątą."],e:"wyszedł + em."},
{q:"Мы продолжаем работу.",o:["Kontynuujemy pracę.","Dalej kontynuujemy pracę.","Kontynuujemy dalej pracę."],e:"dalej — лишнее."},
{q:"Это произошло в 2005 году.",o:["To się stało w dwa tysiące piątym roku.","To się stało w dwutysięcznym piątym roku.","To się stało w dwóch tysiącach piątym roku."],e:"dwa tysiące не склоняется."}]],
["Уберите русизм","Впишите недостающее слово.",[
{q:"Lekarz ___ pomocy rannemu. (оказал)",a:["udzielił"],e:"udzielić pomocy."},
{q:"W konferencji ___ udział sto osób. (приняло)",a:["wzięło","brało"],e:"brać / wziąć udział."},
{q:"Chciałbym zadać ___ pytanie. (Вам, женщине)",a:["Pani"],e:"zadać komuś pytanie: дательный Pani."},
{q:"Moim ___ to błąd. (по-моему)",a:["zdaniem"],e:"moim zdaniem."},
{q:"Córka ___ dziesięć lat. (дочери десять лет)",a:["ma"],e:"mieć lata."}]],
["Ложные друзья","Что значит выделенное слово?",[
{q:"Zachwycano się jej {urodą}.",o:["красотой","уродством","родословной"],e:"uroda — красота."},
{q:"Pacjent jest już {przytomny}.",o:["в сознании","утомлённый","уже на месте"],e:"przytomny — в сознании."},
{q:"Jest bardzo {konsekwentna} w działaniu.",o:["последовательная","консервативная","нерешительная"],e:"konsekwentny — последовательный."},
{q:"{Rozprawę} odroczono do maja.",o:["судебное заседание","расправу","поправку"],e:"rozprawa sądowa."},
{q:"Możemy jechać w sobotę, {ewentualnie} w niedzielę.",o:["или, если нужно,","обязательно","в конце концов"],e:"возможный запасной вариант."}]],
["Прочитайте колонку","Выберите ответ.",[
{q:"Co autorka sądzi o poprawianiu innych?",o:["trzeba to robić z wyczuciem","jest zawsze obowiązkiem","jest zabronione"],e:"«Na osobności i z uśmiechem»."},
{q:"Skąd biorą się normy językowe według tekstu?",o:["z powszechnego użycia","z ustawy","z łaciny"],e:"«Decyduje zwyczaj»."},
{q:"Jaki przykład zmiany podaje?",o:["dawny błąd, dziś uznany za poprawny","wyraz, który zniknął","nową literę"],e:"To, co raziło dziadków, trafia do słownika."}],
"Czy wypada poprawiać rozmówcę? Na egzaminie tak, przy obiedzie rzadko. Język to nie kodeks karny: o normie decyduje ostatecznie zwyczaj, a niejeden błąd, który raził naszych dziadków, trafił w końcu do słownika. Nie oznacza to, że wolno wszystko. W podaniu o pracę forma poszłem zamyka drzwi szybciej niż brak doświadczenia. Jeśli więc musimy kogoś poprawić, róbmy to na osobności i z uśmiechem."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Ты на меня обижаешься?",w:["Masz do mnie pretensje?"],e:"mieć pretensje do + родительный."},
{q:"Прежде всего нужно оказать помощь раненым.",w:["Przede wszystkim należy udzielić pomocy rannym."],e:"udzielić + род. + дат."}]]],
em:["Чтение и стиль: найдите ошибку","В каждой строке выберите верную фразу. За такие ошибки на письме снимают баллы.",[
{q:"Срок",o:["Czekałem półtora roku.","Czekałem półtorej roku.","Czekałem półtora lata."],e:"rok — мужской род."},
{q:"Включить",o:["Proszę włączyć światło.","Proszę włanczyć światło.","Proszę zawłączyć światło."],e:"włączyć, włączać."},
{q:"Меньше чем",o:["Kosztuje mniej niż sto złotych.","Kosztuje mniej jak sto złotych.","Kosztuje mniej od sto złotych."],e:"mniej niż."},
{q:"Обращение к публике",o:["Dziękuję Państwu za uwagę.","Dziękuję Wam, Państwo, za uwagę.","Dziękuję Państwa za uwagę."],e:"dziękować + дательный."},
{q:"Период",o:["To był trudny okres.","To był trudny okres czasu.","To był trudny czasookres."],e:"okres czasu — плеоназм."}],null],
v:["w każdym razie|во всяком случае","bądź co bądź|как-никак","przede wszystkim|прежде всего","udzielić pomocy|оказать помощь","brać udział|принимать участие","włożyć|надеть; вложить","pretensja|обида","konsekwentny|последовательный","ewentualnie|при необходимости","aktualny|нынешний, действующий","adekwatny|соответствующий","uroda|красота","przytomny|в сознании","rozprawa|судебное заседание","ojczyzna|родина","nagły|внезапный","odroczyć|отложить (заседание)","awans|повышение по службе","skądże|вовсе нет","wyczucie|чутьё, такт","na osobności|наедине","razić|резать слух, раздражать","norma|норма","słownik|словарь"]},
{t:"Точное слово: сочетаемость",g:"После урока Вы сможете выбирать из четырёх близких слов единственно верное — пятое задание модуля чтения.",
th:`<section><h2>Почему это трудно</h2><p>Слова похожи, но дружат с разными соседями: {odnieść sukces}, {ponieść klęskę}, {zadać cios}, {wywrzeć wpływ}. Учите не слово, а пару.</p></section>
<section><h2>Глагол и существительное</h2><table><tr><th>Пара</th><th>Перевод</th></tr><tr><td>{odnieść sukces, zwycięstwo, ranę}</td><td>добиться успеха, победы, получить рану</td></tr><tr><td>{ponieść klęskę, koszty, odpowiedzialność}</td><td>потерпеть поражение, понести расходы, ответственность</td></tr><tr><td>{wywrzeć wpływ, wrażenie, presję}</td><td>оказать влияние, произвести впечатление, оказать давление</td></tr><tr><td>{podjąć decyzję, próbę, pracę, temat}</td><td>принять решение, предпринять попытку, устроиться на работу, поднять тему</td></tr><tr><td>{wyciągnąć wnioski, konsekwencje}</td><td>сделать выводы, наказать</td></tr><tr><td>{zawrzeć umowę, znajomość, małżeństwo}</td><td>заключить договор, завязать знакомство, вступить в брак</td></tr><tr><td>{cieszyć się popularnością, zaufaniem}</td><td>пользоваться популярностью, доверием</td></tr><tr><td>{pełnić funkcję, dyżur}</td><td>исполнять функцию, дежурить</td></tr><tr><td>{budzić zaufanie, zachwyt, sprzeciw}</td><td>вызывать доверие, восторг, протест</td></tr></table></section>
<section><h2>Ремесло и сырьё</h2><p>{surowiec} — сырьё, {tworzywo} — материал, {wyrób} — изделие, {uprawa} — выращивание растений, {hodowla} — разведение животных, {siedziba} — главный офис, {placówka} — учреждение, {filia} — филиал, {zaplecze} — база, тылы.</p></section>
<section><h2>Как готовиться</h2><p>В тексте посмотрите на слова слева и справа: предлог или прилагательное уже подсказывает ответ. {W stanie dzikim}, {na własny użytek}, {w ramach projektu}, {na mocy ustawy}, {pod wpływem}, {z inicjatywy}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Играть роль» — {odgrywać rolę}, «играть в театре» — {grać rolę}. «Иметь значение» — {mieć znaczenie}. «Произвести впечатление» — {zrobić} или {wywrzeć wrażenie}, а не «wyprodukować».</p></div>`,
d:["Корзины из Новой Веси",[["Turystka","Od kiedy zajmuje się pan wikliną?","Как давно Вы занимаетесь лозой?"],["Rzemieślnik","Od dziecka. Rzemiosło przejąłem po ojcu.","С детства. Ремесло я перенял от отца."],["Turystka","Surowiec kupuje pan w hurtowni?","Сырьё Вы покупаете на оптовом складе?"],["Rzemieślnik","Mam własną uprawę. Wierzba rośnie tuż za domem.","У меня собственные посадки. Ива растёт сразу за домом."],["Turystka","Te kosze robią ogromne wrażenie.","Эти корзины производят огромное впечатление."],["Rzemieślnik","Dziękuję. Największą popularnością cieszą się kołyski.","Спасибо. Наибольшей популярностью пользуются колыбели."],["Turystka","Nie bał się pan konkurencji z plastiku?","Вы не боялись конкуренции пластика?"],["Rzemieślnik","Bałem się. W latach dziewięćdziesiątych poniosłem duże straty.","Боялся. В девяностых я понёс большие убытки."],["Turystka","Ale nie zrezygnował pan.","Но Вы не бросили."],["Rzemieślnik","Podjąłem ryzyko i wyszło na moje.","Я рискнул, и вышло по-моему."]]],
ex:[
["Глагол к существительному","Выберите пару.",[
{q:"Spektakl ___ ogromny sukces.",o:["odniósł","poniósł","podjął","zawarł"],e:"odnieść sukces."},
{q:"Armia ___ klęskę.",o:["poniosła","odniosła","wywarła","zadała się"],e:"ponieść klęskę."},
{q:"Nauczycielka ___ na mnie duży wpływ.",o:["wywarła","zrobiła","podjęła","postawiła"],e:"wywrzeć wpływ."},
{q:"Rada ___ ostateczną decyzję.",o:["podjęła","zawarła","wzięła","położyła"],e:"podjąć decyzję."},
{q:"Obie firmy ___ umowę.",o:["zawarły","odniosły","zrobiły","pełniły"],e:"zawrzeć umowę."},
{q:"Lekarz ___ nocny dyżur.",o:["pełnił","wypełniał","spełniał","dopełniał"],e:"pełnić dyżur."}]],
["Почти синонимы","Выберите точное слово.",[
{q:"Rodzina zajmuje się ___ chmielu.",o:["uprawą","hodowlą","budową","obsługą"],e:"Растения — uprawa."},
{q:"Pan Adam prowadzi ___ owiec.",o:["hodowlę","uprawę","plantację","produkcję"],e:"Животные — hodowla."},
{q:"Główna ___ firmy mieści się w Łodzi.",o:["siedziba","filia","miejscowość","osada"],e:"главный офис."},
{q:"Drewno to ważny ___ budowlany.",o:["surowiec","wyrób","towar","przyrząd"],e:"сырьё."},
{q:"Mapa jest wystawiona wyłącznie na ___ szkolny.",o:["użytek","używanie","zużycie","pożytek"],e:"na użytek — для пользования."}]],
["Впишите глагол","Прошедшее время.",[
{q:"Policjant ___ poważną ranę. (получил)",a:["odniósł"],e:"odnieść ranę."},
{q:"Z tej porażki wszyscy ___ wnioski. (сделали)",a:["wyciągnęli"],e:"wyciągnąć wnioski."},
{q:"Internet ___ ogromną rolę w kampanii. (сыграл)",a:["odegrał"],e:"odegrać rolę."},
{q:"Para ___ związek małżeński w maju. (заключила)",a:["zawarła"],e:"zawrzeć związek małżeński."},
{q:"Projekt ___ sprzeciw mieszkańców. (вызвал)",a:["wzbudził","budził","wywołał"],e:"budzić / wzbudzić sprzeciw."}]],
["Устойчивые предложные обороты","Выберите слово.",[
{q:"Roślina ta w ___ dzikim rośnie tylko w Tatrach.",o:["stanie","rodzaju","układzie","czasie"],e:"w stanie dzikim."},
{q:"Muzeum powstało z ___ mieszkańców.",o:["inicjatywy","powodu","okazji","skutku"],e:"z inicjatywy."},
{q:"Warsztaty odbywają się w ___ projektu unijnego.",o:["ramach","granicach","zakresach","ramie"],e:"w ramach."},
{q:"Na ___ ustawy każdy ma prawo do informacji.",o:["mocy","siłę","rzecz","podstawę"],e:"na mocy — в силу."},
{q:"Rzemieślnik ma solidne ___: warsztat, magazyn i sklep.",o:["zaplecze","zastępstwo","zagłębie","zaopatrzenie się"],e:"материальная база."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Музей пользуется большой популярностью.",w:["Muzeum cieszy się dużą popularnością."],e:"cieszyć się + творительный."},
{q:"Он понёс все расходы на ремонт.",w:["Poniósł wszystkie koszty remontu."],e:"ponieść koszty."}]]],
em:["Чтение: лучшее слово","Одно слово из четырёх подходит к тексту. Рассказ о стекольной мастерской.",[
{q:"Huta to jedyna tego typu ___ w regionie.",o:["placówka","pozycja","komórka","agencja"],e:"учреждение, заведение."},
{q:"Początki szklarstwa ___ się z przybyciem osadników z Czech.",o:["wiążą","stapiają","skupiają","integrują"],e:"wiązać się z."},
{q:"Król nadał im ___, dzięki którym nie płacili podatków.",o:["przywileje","awanse","pierwszeństwa","zalety"],e:"nadać przywilej."},
{q:"Decydujący ___ na rozwój rzemiosła miała bliskość lasów.",o:["wpływ","skutek","napływ","efekt"],e:"mieć wpływ na."},
{q:"Każdy ___ powstaje ręcznie.",o:["wyrób","wybór","wywóz","surowiec"],e:"wyrób — изделие."},
{q:"Goście mogą ___ próbę samodzielnego wykonania wazonu.",o:["podjąć","ponieść","odnieść","zawrzeć"],e:"podjąć próbę."}],null],
v:["odnieść sukces|добиться успеха","ponieść klęskę|потерпеть поражение","ponieść koszty|понести расходы","wywrzeć wpływ|оказать влияние","podjąć próbę|предпринять попытку","wyciągnąć wnioski|сделать выводы","zawrzeć umowę|заключить договор","odgrywać rolę|играть роль","cieszyć się zaufaniem|пользоваться доверием","pełnić dyżur|дежурить","budzić sprzeciw|вызывать протест","surowiec|сырьё","tworzywo|материал","wyrób|изделие","uprawa|выращивание","hodowla|разведение (животных)","siedziba|главный офис, резиденция","placówka|учреждение","zaplecze|база, тылы","rzemiosło|ремесло","wiklina|лоза, прутья ивы","przywilej|привилегия","w ramach|в рамках","na mocy|в силу, на основании"]},
{t:"История и общество: о чём говорят поляки",g:"После урока Вы сможете понимать исторические намёки в прессе и поддержать разговор о прошлом страны.",
th:`<section><h2>Даты, которые знают все</h2><table><tr><th>Когда</th><th>Что</th></tr><tr><td>{3 maja 1791}</td><td>{uchwalenie konstytucji} — принятие первой в Европе современной конституции</td></tr><tr><td>1772, 1793, 1795</td><td>{rozbiory} — разделы Польши между Россией, Пруссией и Австрией</td></tr><tr><td>{11 listopada 1918}</td><td>{odzyskanie niepodległości} — возвращение независимости после 123 лет</td></tr><tr><td>{1 września 1939}</td><td>{wybuch wojny} — начало Второй мировой войны</td></tr><tr><td>{1 sierpnia 1944}</td><td>{Powstanie Warszawskie}, 63 дня боёв в столице</td></tr><tr><td>{sierpień 1980}</td><td>{Solidarność} — независимый профсоюз, рождённый забастовками</td></tr><tr><td>{13 grudnia 1981}</td><td>{stan wojenny} — военное положение</td></tr><tr><td>{4 czerwca 1989}</td><td>{częściowo wolne wybory} — частично свободные выборы, начало перемен</td></tr><tr><td>{1 maja 2004}</td><td>{wejście do Unii Europejskiej}</td></tr></table></section>
<section><h2>Слова эпохи</h2><p>{PRL} (Polska Rzeczpospolita Ludowa) — народная Польша, {kartki na mięso} — карточки на мясо, {kolejka} — очередь, {cenzura}, {załatwić spod lady} — достать из-под прилавка, {opozycja}, {Okrągły Stół} — Круглый стол, {transformacja ustrojowa} — смена строя.</p></section>
<section><h2>Как рассказывать об истории</h2><p>Можно в настоящем времени, для живости: {W 1918 roku Polska odzyskuje niepodległość.} В нейтральном тексте — прошедшее: {uchwalono}, {został zawarty}, {wybuchło powstanie}. Последствия: {doprowadziło do}, {zapoczątkowało} + вин., {przypieczętowało} — окончательно решило.</p></section>
<section><h2>Деликатность</h2><p>О болезненном говорят осторожно: {Z mojej perspektywy…}, {W moim kraju uczono nas inaczej}, {Chętnie posłucham, jak widzą to Państwo.} На экзамене оценивают язык, а не взгляды.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Powstanie} — и «восстание», и «возникновение»: {powstanie firmy}. {Wolność} — свобода, {niepodległość} — независимость государства, {samodzielność} — самостоятельность.</p><p>{Naród} — нация, народ; {lud} — простой народ; «много народу» — {dużo ludzi}.</p></div>`,
d:["Очередь за диваном",[["Wnuk","Dziadku, naprawdę staliście w kolejce całą noc?","Дедушка, вы правда стояли в очереди всю ночь?"],["Dziadek","Za tą kanapą staliśmy trzy dni, na zmianę z babcią.","За этим диваном мы стояли три дня, по очереди с бабушкой."],["Wnuk","Nie można było zamówić?","Нельзя было заказать?"],["Dziadek","Można było pomarzyć. Prowadziliśmy listę kolejkową.","Можно было помечтать. Мы вели список очереди."],["Wnuk","A mięso było na kartki?","А мясо было по карточкам?"],["Dziadek","Było. Za to przyjaźnie z kolejki przetrwały do dziś.","Да. Зато дружба из очереди сохранилась до сих пор."],["Wnuk","Tęsknisz za tamtymi czasami?","Ты скучаешь по тем временам?"],["Dziadek","Za młodością tak, za cenzurą bynajmniej.","По молодости — да, по цензуре — отнюдь."],["Wnuk","A kiedy zrozumiałeś, że coś się zmienia?","А когда ты понял, что что-то меняется?"],["Dziadek","Gdy w sklepie pojawiły się trzy rodzaje sera i nie wiedziałem, co wybrać.","Когда в магазине появились три вида сыра, и я не знал, что выбрать."]]],
ex:[
["Событие и дата","Выберите событие.",[
{q:"11 listopada 1918 roku",o:["odzyskanie niepodległości","uchwalenie konstytucji","wprowadzenie stanu wojennego"],e:"День независимости."},
{q:"13 grudnia 1981 roku",o:["wprowadzenie stanu wojennego","wybuch wojny","wejście do Unii"],e:"stan wojenny."},
{q:"4 czerwca 1989 roku",o:["częściowo wolne wybory","trzeci rozbiór","Powstanie Warszawskie"],e:"Начало перемен."},
{q:"1 maja 2004 roku",o:["wejście do Unii Europejskiej","powstanie Solidarności","odzyskanie niepodległości"],e:"Вступление в ЕС."},
{q:"3 maja 1791 roku",o:["uchwalenie konstytucji","pierwszy rozbiór","obrady Okrągłego Stołu"],e:"Конституция 3 мая."}]],
["Точное слово","Выберите слово.",[
{q:"Kraj odzyskał ___ po 123 latach.",o:["niepodległość","samodzielność","dowolność"],e:"Независимость государства."},
{q:"W Warszawie wybuchło ___.",o:["powstanie","powstawanie","wstawanie"],e:"powstanie — восстание."},
{q:"Na placu zebrało się dużo ___.",o:["ludzi","narodu","ludu"],e:"«Много народу» — dużo ludzi."},
{q:"Strajki ___ zmiany w całym regionie.",o:["zapoczątkowały","zaczęły się","powstały"],e:"zapoczątkować + винительный."},
{q:"Rozmowy ___ do kompromisu.",o:["doprowadziły","przyprowadziły","wprowadziły"],e:"doprowadzić do."}]],
["Форма слова","Впишите нужную форму.",[
{q:"Konstytucję ___ w maju 1791 roku. (uchwalić, безлично)",a:["uchwalono"],e:"-ić → -ono."},
{q:"Po ___ Polska zniknęła z mapy. (rozbiór, мн. ч.)",a:["rozbiorach"],e:"po + предложный."},
{q:"Uczestnicy ___ do dziś spotykają się w sierpniu. (powstanie)",a:["powstania","powstań"],e:"Родительный."},
{q:"Wielu ___ wyjechało wtedy z kraju. (Polak)",a:["Polaków"],e:"wielu + родительный."},
{q:"Od ___ wyborów minęło ponad trzydzieści lat. (tamten)",a:["tamtych"],e:"Родительный множественного."}]],
["Прослушайте воспоминание","Прослушайте и выберите ответ.",[
{q:"Dlaczego telefon nie działał?",o:["wyłączono łączność w całym kraju","rodzina nie zapłaciła rachunku","burza zerwała kable"],e:"Военное положение: связь отключили."},
{q:"Czego dziecko oczekiwało w niedzielę?",o:["programu dla dzieci","wizyty gości","śniegu"],e:"Teleranek — детская передача."},
{q:"Co najlepiej zapamiętała?",o:["milczenie dorosłych","czołgi na ulicy","smak kolacji"],e:"«Najbardziej pamiętam ciszę dorosłych»."}],
{hear:"Miałam siedem lat. Była niedziela, trzynasty grudnia, i czekałam na Teleranek, mój ulubiony program dla dzieci. Zamiast niego na ekranie pojawił się generał w mundurze. Pobiegłam zadzwonić do babci, ale telefon milczał, bo wyłączono łączność w całym kraju. Potem widziałam czołgi i żołnierzy przy koksownikach. Najbardziej pamiętam jednak ciszę dorosłych. Siedzieli przy stole i nikt nie dokończył śniadania."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Забастовки привели к смене строя.",w:["Strajki doprowadziły do zmiany ustroju."],e:"doprowadzić do + родительный."},
{q:"В 1918 году страна вернула независимость.",w:["W 1918 roku kraj odzyskał niepodległość.","Kraj odzyskał niepodległość w 1918 roku."],e:"odzyskać + винительный."}]]],
em:["Чтение: TAK, NIE, BI","Прочитайте текст и решите: верно, неверно или нет информации.",[
{q:"Bary mleczne wymyślono w czasach PRL.",f:TNB,c:1,e:"Первый открылся ещё в XIX веке."},
{q:"W PRL-u bary mleczne były tanie.",f:TNB,c:0,e:"Дешёвые блюда без мяса."},
{q:"Obraz łyżek na łańcuchach spopularyzował film.",f:TNB,c:0,e:"Сцена из комедии «Miś»."},
{q:"Dziś jedzą tam wyłącznie emeryci.",f:TNB,c:1,e:"И студенты, и туристы, и юристы."},
{q:"Barów mlecznych jest dziś więcej niż w 1980 roku.",f:TNB,c:2,e:"О количестве текст молчит."}],
"Bar mleczny kojarzy się z PRL-em, tymczasem pierwszy otwarto w Warszawie jeszcze pod koniec dziewiętnastego wieku. W Polsce Ludowej takie bary karmiły tanio i bezmięsnie całe zakłady pracy. Legendarna scena z łyżkami na łańcuchach pochodzi z komedii «Miś» i nie ma dokumentów, które by ją potwierdzały. Po 1989 roku wróżono barom śmierć. Przetrwały, a dziś przy jednym stoliku siedzą emerytka, student, prawnik i turysta z aparatem."],
v:["niepodległość|независимость","rozbiory|разделы Польши","powstanie|восстание; возникновение","uchwalić|принять (закон)","odzyskać|вернуть себе","stan wojenny|военное положение","ustrój|общественный строй","wybory|выборы","strajk|забастовка","związek zawodowy|профсоюз","kartki na mięso|карточки на мясо","spod lady|из-под прилавка","cenzura|цензура","obrady|заседания, переговоры","zapoczątkować|положить начало","przetrwać|пережить, уцелеть","łączność|связь","mundur|мундир","czołg|танк","naród|народ, нация","na zmianę|по очереди","tęsknić za|скучать по","bar mleczny|молочный бар, дешёвая столовая","wróżyć|предсказывать, гадать"]},
{t:"Слушание C1: с одного раза",g:"После урока Вы сможете ловить смысл с первого прослушивания, узнавать перефразировку и отвечать на вопросы в верной форме.",
th:`<section><h2>Что ждёт на экзамене</h2><p>Пять заданий, до 40 минут, 40 баллов. Состав заданий меняется от сессии к сессии, но в бланках 2021 и 2023 годов первую запись, новости, дают послушать <b>только один раз</b>. Остальные — дважды.</p></section>
<section><h2>Перефразировка</h2><p>В верном ответе почти никогда нет слов из записи. {Skarga została odrzucona} превратится в {sąd nie przyznał racji pracownikowi}. А вот услышанное слово в слово часто ловушка.</p><table><tr><th>В записи</th><th>В ответе</th></tr><tr><td>{o ponad połowę}</td><td>{znacząco}</td></tr><tr><td>{wbrew zapowiedziom}</td><td>{nie dotrzymano obietnicy}</td></tr><tr><td>{nie jest wykluczone}</td><td>{możliwe}</td></tr><tr><td>{odłożono do jesieni}</td><td>{termin się zmienił}</td></tr></table></section>
<section><h2>Один раз: как слушать</h2><p>1. До записи прочитайте варианты и найдите, чем они различаются. 2. Слушайте глагол и отрицание, а не числа. 3. Не успели — отметьте лучшее и идите дальше: следующая новость уже звучит.</p></section>
<section><h2>Открытые ответы</h2><p>Форма ответа должна подходить к вопросу. {Kim był?} — {dziennikarzem}, {Z czego jest znany?} — {z dokładności}, {Dlaczego?} — {bo zachorował} или {z powodu choroby}. Полное предложение не нужно, а падеж — нужен.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Nie ma wątpliwości, że} — «нет сомнений», {nie bez wahania} — «не без колебаний», {trudno nie zauważyć} — «трудно не заметить»: двойное отрицание здесь даёт утверждение.</p></div>`,
d:["Перед записью",[["Trenerka","Jak pan słucha wiadomości za pierwszym razem?","Как Вы слушаете новости с первого раза?"],["Viktor","Próbuję zapisać wszystko i gubię się po drugim zdaniu.","Пытаюсь записать всё и теряюсь после второй фразы."],["Trenerka","Proszę odłożyć długopis. Najpierw czytamy odpowiedzi.","Отложите ручку. Сначала читаем ответы."],["Viktor","Wszystkie wyglądają podobnie.","Все выглядят похоже."],["Trenerka","Właśnie dlatego szukamy różnicy. Kto? Kiedy? Czy na pewno?","Именно поэтому ищем разницу. Кто? Когда? Точно ли?"],["Viktor","A jeśli usłyszę słowo z odpowiedzi?","А если услышу слово из ответа?"],["Trenerka","Wtedy proszę być szczególnie ostrożnym.","Тогда будьте особенно осторожны."],["Viktor","Czyli mam nie ufać własnym uszom?","То есть не верить своим ушам?"],["Trenerka","Uszom tak. Pierwszemu wrażeniu bynajmniej.","Ушам — верить. Первому впечатлению — отнюдь."],["Viktor","Trudno się z panią nie zgodzić.","Трудно с Вами не согласиться."]]],
ex:[
["Перефразировка","Выберите фразу с тем же смыслом.",[
{q:"{Nie jest wykluczone, że most zostanie zamknięty.}",o:["Most może zostać zamknięty.","Most na pewno zostanie zamknięty.","Mostu nie wolno zamykać."],e:"Не исключено — возможно."},
{q:"{Wbrew zapowiedziom bilety zdrożeją.}",o:["Obiecywano, że ceny się nie zmienią.","Zapowiadano podwyżkę biletów.","Bilety będą tańsze."],e:"Вопреки обещаниям."},
{q:"{Trudno nie zauważyć postępów.}",o:["Postępy są wyraźne.","Postępów nie widać.","Trudno o postępy."],e:"Двойное отрицание."},
{q:"{Decyzję odłożono do jesieni.}",o:["Jeszcze nic nie postanowiono.","Decyzja zapadła jesienią.","Decyzję cofnięto."],e:"Отложили."},
{q:"{Sąd oddalił skargę.}",o:["Sąd nie przyznał racji skarżącemu.","Sąd przeprowadził się dalej.","Sąd zgodził się ze skargą."],e:"oddalić skargę — отклонить жалобу."}]],
["Новости: слушайте один раз","Каждая запись — одна новость. Сначала прочитайте варианты.",[
{hear:"Od poniedziałku pasażerowie nocnych autobusów w Lublinie wsiadają wyłącznie przednimi drzwiami. Miasto tłumaczy, że chodzi nie o kontrolę biletów, lecz o bezpieczeństwo kierowców.",q:"Z nagrania wynika, że zmiana…",o:["ma chronić prowadzących pojazdy","służy sprawdzaniu biletów","dotyczy wszystkich autobusów"],e:"Безопасность водителей."},
{hear:"Tegoroczne zbiory jabłek będą o jedną trzecią niższe niż przed rokiem. Sadownicy winią majowe przymrozki. Ceny w sklepach na razie nie rosną, ale, jak przyznają handlowcy, to tylko kwestia czasu.",q:"Z nagrania wynika, że jabłka…",o:["prawdopodobnie zdrożeją","już są droższe","obrodziły lepiej niż zwykle"],e:"«To tylko kwestia czasu»."},
{hear:"Po dwudziestu latach sporów zapadł wyrok w sprawie obrazu z krakowskiego muzeum. Płótno wróci do rodziny przedwojennego właściciela. Spadkobiercy zapowiedzieli jednak, że pozostawią je w muzeum jako depozyt.",q:"Z nagrania wynika, że obraz…",o:["nadal będzie można oglądać w muzeum","zostanie sprzedany","okazał się falsyfikatem"],e:"Останется на хранении."},
{hear:"Reprezentacja siatkarek awansowała do półfinału, choć po dwóch setach mało kto w to wierzył. Trenerka przyznała, że o wyniku przesądziła zmiana rozgrywającej w trzecim secie.",q:"Z nagrania wynika, że zawodniczki…",o:["odwróciły losy meczu","prowadziły od początku","przegrały półfinał"],e:"Проигрывали, но вышли в полуфинал."}]],
["Интервью: краткие ответы","Прослушайте и впишите ответ в нужной форме.",[
{q:"Kim była wcześniej z zawodu Renata Lis? Była ___.",a:["tłumaczką","tłumaczką przysięgłą"],e:"być + творительный."},
{q:"Gdzie nagrała pierwszą rozmowę? W ___.",a:["pociągu","pociągu do Zakopanego"],e:"Предложный: w pociągu."},
{q:"Czego boją się jej rozmówcy? Boją się ___.",a:["ciszy","ciszy w rozmowie"],e:"bać się + родительный."},
{q:"Na co przeznaczyła nagrodę? Na ___.",a:["nowy mikrofon","mikrofon"],e:"na + винительный."}],
{hear:"Pani Renato, jest pani autorką popularnego podcastu, a wcześniej była pani tłumaczką.|Tak, przez dwanaście lat mówiłam cudzymi zdaniami i w końcu zachciało mi się własnych pytań.|Jak powstał pierwszy odcinek?|Przypadkiem, w pociągu do Zakopanego. Starsza pani naprzeciwko opowiadała tak pięknie, że zapytałam, czy mogę włączyć dyktafon.|Co jest najtrudniejsze?|Cisza. Ludzie się jej boją i natychmiast ją zagadują, a najciekawsze zdania padają właśnie po niej.|Dostała pani niedawno nagrodę. Na co pójdą pieniądze?|Już poszły. Na nowy mikrofon, bo stary nagrywał głównie lodówkę."}],
["Чьё это мнение?","Прослушайте спор и решите, кто так думает.",[
{q:"Zakaz wjazdu samochodów szkodzi sklepom.",f:["Kobieta","Mężczyzna","Oboje"],c:1,e:"Мужчина — владелец магазина."},
{q:"W centrum jest teraz ciszej.",f:["Kobieta","Mężczyzna","Oboje"],c:2,e:"Он тоже это признаёт."},
{q:"Brakuje parkingów na obrzeżach.",f:["Kobieta","Mężczyzna","Oboje"],c:2,e:"Она говорит «tu się zgadzamy»."},
{q:"Ludzie potrzebują czasu, by zmienić przyzwyczajenia.",f:["Kobieta","Mężczyzna","Oboje"],c:0,e:"«Dajmy ludziom rok»."}],
{hear:"Od kiedy zamknięto centrum dla samochodów, wreszcie słychać ptaki. Uważam, że to świetna decyzja.|Ptaki słychać, nie przeczę, zrobiło się ciszej. Tylko że w moim sklepie też zrobiło się cicho. Obroty spadły o jedną piątą.|Dajmy ludziom rok. Muszą zmienić przyzwyczajenia.|Za rok może mnie tu nie być. Gdyby chociaż wybudowano parkingi na obrzeżach.|Tu się zgadzamy, od tego należało zacząć."}],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Нет сомнений, что жалобу отклонят.",w:["Nie ma wątpliwości, że skarga zostanie odrzucona."],e:"zostać + причастие."},
{q:"Это лишь вопрос времени.",w:["To tylko kwestia czasu."],e:"kwestia czasu."}]]],
em:["Слушание: TAK или NIE","Прослушайте репортаж о реконструкции набережной не больше двух раз.",[
{q:"Bulwar w całości sfinansowało miasto.",f:TN,c:1,e:"Половину дал европейский фонд."},
{q:"Przed remontem mieszkańcy omijali to miejsce.",f:TN,c:0,e:"«Nikt się tam nie zapuszczał»."},
{q:"Pani Halina jest zadowolona bez zastrzeżeń.",f:TN,c:1,e:"Ей мешает ночной шум."},
{q:"Drzewa posadzono na nowo.",f:TN,c:1,e:"Старые липы сохранили."},
{q:"Restauracja ma zostać otwarta wiosną.",f:TN,c:0,e:"«Na wiosnę ruszy restauracja»."}],
{hear:"Jeszcze trzy lata temu na bulwar nad Wieprzą nikt się po zmroku nie zapuszczał. Dziś trudno tu o wolną ławkę. Remont kosztował osiemnaście milionów, z czego połowę pokrył fundusz europejski. Projektanci uparli się, żeby ocalić stare lipy, i poprowadzili ścieżkę między nimi. Pani Halina, która mieszka naprzeciwko, chwali widok, ale przyznaje, że w sobotnie noce zamyka okna. Na wiosnę w dawnym magazynie ruszy restauracja. Miasto zapewnia, że będzie czynna tylko do dwudziestej drugiej."}],
v:["za pierwszym razem|с первого раза","wykluczony|исключённый","wbrew zapowiedziom|вопреки обещаниям","dotrzymać obietnicy|сдержать обещание","odłożyć|отложить","oddalić skargę|отклонить жалобу","przyznać rację|признать правоту","wyrok zapadł|приговор вынесен","spadkobierca|наследник","przymrozek|заморозок","zbiory|урожай; собрание","kwestia czasu|вопрос времени","przesądzić o|предрешить","awansować|выйти в следующий круг; получить повышение","odwrócić losy meczu|переломить ход матча","rozmówca|собеседник","zagadać|заговорить, заглушить словами","obroty|оборот (торговый)","obrzeża|окраины","bulwar|набережная","zapuszczać się|забредать","zastrzeżenie|оговорка, возражение","ruszyć|тронуться; начать работу","wahanie|колебание"]},
{t:"Чтение C1: авторская мысль",g:"После урока Вы сможете восстанавливать логику длинного текста, находить тему абзаца и отличать факт от намёка.",
th:`<section><h2>Пять заданий, 60 минут</h2><p>В бланке ноября 2023 года: выбор ответа по статье (7 баллов), {TAK, NIE, BI} (8), вставить фрагменты A–M, два лишних (10), указать, в каком абзаце поднята тема (10), выбрать лучшее слово (5).</p></section>
<section><h2>Распределите время</h2><p>Примерно так: статья — 12 минут, {TAK, NIE, BI} — 12, фрагменты — 18, темы — 12, слова — 6. Застряли — ставьте лучший вариант и возвращайтесь в конце.</p></section>
<section><h2>Фрагменты: за что цепляться</h2><p>1. Местоимение: {on sam}, {tego rodzaju}, {jego} — о ком сказано перед пропуском? 2. Связка: {co więcej} добавляет, {jednak} спорит, {bowiem} объясняет. 3. Повтор мысли другими словами после пропуска. 4. Время и число глагола.</p></section>
<section><h2>Темы абзацев</h2><p>Сначала прочитайте темы, затем к каждому абзацу припишите два-три слова по-русски. Тему передают обобщением: в абзаце {czynsz, rachunki, kredyt}, а в задании — {obawy ekonomiczne}. Одна тема может быть в двух абзацах.</p></section>
<section><h2>Отношение автора</h2><p>{Rzekomy}, кавычки, преувеличение — ирония. {Trudno się oprzeć wrażeniu, że} — автор склонен так думать. {Zdaniem X} — это мнение X, а не автора.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{BI} ставят, когда тема есть, а ответа нет. Если текст прямо противоречит фразе — {NIE}. Собственные знания не считаются: ответ только в тексте.</p></div>`,
d:["Рукопись и редактор",[["Redaktor","Pani tekst jest świetny, ale brakuje w nim jednego akapitu.","Ваш текст отличный, но в нём не хватает одного абзаца."],["Autorka","Jak to brakuje? Czytałam trzy razy.","Как не хватает? Я читала три раза."],["Redaktor","Pisze pani on sam, a wcześniej nie ma nikogo.","Вы пишете «он сам», а раньше никого нет."],["Autorka","Rzeczywiście. Wypadł fragment o Koperniku.","И правда. Выпал фрагмент о Копернике."],["Redaktor","Poza tym trudno się oprzeć wrażeniu, że pani z niego żartuje.","Кроме того, трудно отделаться от впечатления, что Вы над ним подшучиваете."],["Autorka","Z niego nie. Z biografów, którzy wiedzą, co jadł na śniadanie.","Не над ним. Над биографами, которые знают, что он ел на завтрак."],["Redaktor","To proszę dać czytelnikowi jakąś wskazówkę.","Тогда дайте читателю какую-нибудь подсказку."],["Autorka","Dodam słowo rzekomo.","Добавлю слово «якобы»."],["Redaktor","Jedno wystarczy. Czytelnik nie jest głupi.","Одного хватит. Читатель не глуп."],["Autorka","Rzekomo.","Якобы."]]],
ex:[
["Вставьте фрагмент","Подберите к пропуску фрагмент A–F. Один лишний.",[
{q:"Пропуск 1",f:["A","B","C","D","E","F"],c:2,e:"C: ona — о карте, которая «обещает точность»."},
{q:"Пропуск 2",f:["A","B","C","D","E","F"],c:0,e:"A: пример искажения, Гренландия."},
{q:"Пропуск 3",f:["A","B","C","D","E","F"],c:4,e:"E: «такие шутки» — о выдуманных городах."},
{q:"Пропуск 4",f:["A","B","C","D","E","F"],c:1,e:"B: jednak противопоставляет телефон карте."},
{q:"Пропуск 5",f:["A","B","C","D","E","F"],c:5,e:"F: вывод. Лишний — D."}],
"Mapa wydaje się najuczciwszym z dokumentów. [1] Tymczasem każda z nich kłamie, bo kuli nie da się rozprostować bez zniekształceń. [2] Zdarzały się też kłamstwa zamierzone. Dawni kartografowie umieszczali na mapach miasta, których nie było, by złapać złodziei cudzej pracy. [3] Dziś mapę nosimy w telefonie i rzadko na nią patrzymy, słuchamy tylko poleceń. [4] Badacze zauważyli, że osoby prowadzone przez głos gorzej zapamiętują drogę. [5]<br><br>A. Grenlandia wygląda na niej na równą Afryce, choć jest czternaście razy mniejsza.<br>B. Wygoda ma jednak swoją cenę.<br>C. Ma skalę, legendę i obiecuje dokładność.<br>D. Dlatego najlepiej podróżować statkiem.<br>E. Dzięki takim żartom niejeden plagiat trafił do sądu.<br>F. Może więc czasem warto się zgubić, żeby naprawdę gdzieś dotrzeć."],
["О каком абзаце речь?","Прочитайте три абзаца и найдите тему.",[
{q:"Obawy związane z pieniędzmi",f:["A","B","C"],c:1,e:"Аренда и кредит — деньги."},
{q:"Rozwiązanie znane od dawna wraca pod nową nazwą",f:["A","B","C"],c:2,e:"Coliving — прежняя коммуна или пансион."},
{q:"Zmiana modelu rodziny",f:["A","B","C"],c:0,e:"Всё больше людей живут одни."},
{q:"Potrzeba prywatności",f:["A","B","C"],c:2,e:"«Drzwi, które można zamknąć»."},
{q:"Mieszkanie jako inwestycja, a nie dom",f:["A","B","C"],c:1,e:"Квартиры покупают, чтобы заработать."}],
"A. W co trzecim mieszkaniu dużego miasta stoi dziś jedno łóżko. Nie zawsze z konieczności: późniejsze małżeństwa, rozwody i dłuższe życie sprawiły, że samodzielność stała się normą, a nie etapem przejściowym.<br>B. Budujemy przy tym dużo, tyle że nie zawsze dla mieszkańców. Lokale kupuje się, by na nich zarobić, a młodzi obliczają, ile pensji pochłonie czynsz i czy bank zaufa im na trzydzieści lat.<br>C. Odpowiedzią ma być coliving: wspólna kuchnia, pralnia i ogród oraz niewielki pokój. Nasze babcie nazywały to pensjonatem. Architekci podkreślają, że taki dom działa tylko pod jednym warunkiem: każdy musi mieć drzwi, które można zamknąć."],
["Отношение автора","Что автор имеет в виду?",[
{q:"{Trudno się oprzeć wrażeniu, że raport pisano w pośpiechu.}",o:["Отчёт небрежный","Отчёт блестящий","Отчёт опоздал"],e:"Автор склоняется к такому мнению."},
{q:"{Zdaniem producenta krem odmładza o dziesięć lat.}",o:["Автор не ручается за это","Автор это проверил","Автор и есть производитель"],e:"Мнение чужое."},
{q:"{«Ekspert» przyznał, że książki nie czytał.}",o:["Автор иронизирует","Автор хвалит","Автор извиняется"],e:"Кавычки — ирония."},
{q:"{Nowy stadion, duma prezydenta, świeci pustkami.}",o:["Стадион не пользуется спросом","Стадион ярко освещён","Стадион ещё строят"],e:"świecić pustkami — пустовать."}]],
["Слова автора","Впишите слово в нужной форме.",[
{q:"Trudno się ___ wrażeniu, że to żart. (oprzeć)",a:["oprzeć"],e:"trudno + инфинитив."},
{q:"Sala koncertowa świeci ___. (pustka)",a:["pustkami"],e:"Творительный множественного."},
{q:"Zdaniem ___ kryzys minie. (ekspert, мн. ч.)",a:["ekspertów"],e:"Родительный."},
{q:"Autor nie bez ___ zgodził się na zmiany. (wahanie)",a:["wahania"],e:"bez + родительный."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"У удобства, однако, есть своя цена.",w:["Wygoda ma jednak swoją cenę."],e:"jednak — после сказуемого."},
{q:"Это сработает только при одном условии.",w:["To zadziała tylko pod jednym warunkiem.","To zadziała pod jednym tylko warunkiem."],e:"pod warunkiem."}]]],
em:["Чтение: статья и вопросы","Семь вопросов на экзамене, здесь — пять. Ищите перефразировку.",[
{q:"Autor zaczyna od sceny w kawiarni, aby…",o:["pokazać, że cisza stała się rzadkością","polecić konkretny lokal","skrytykować obsługę"],e:"Тишину приходится покупать."},
{q:"Cisza jest dziś…",o:["towarem dla zamożnych","prawem każdego pracownika","dostępna głównie w miastach"],e:"«Kto ma pieniądze, ten kupuje ciszę»."},
{q:"Badanie na myszach wykazało, że cisza…",o:["może wspierać mózg","skraca życie","działa słabiej niż muzyka"],e:"Новые клетки мозга."},
{q:"Autor traktuje wyniki badania…",o:["z ostrożnością","z entuzjazmem","z pogardą"],e:"«Człowiek to nie mysz»."},
{q:"W zakończeniu autor proponuje…",o:["drobną zmianę codziennych zwyczajów","wyjazd na pustynię","zakaz muzyki w sklepach"],e:"Не включать радио."}],
"W warszawskiej kawiarni za rogiem jest stolik, za który dopłaca się dziesięć złotych. Nie stoi przy oknie i ma kiwającą się nogę. Stoi natomiast w pokoju bez muzyki. Cisza, niegdyś darmowa i trochę wstydliwa, awansowała do rangi luksusu. Kto ma pieniądze, ten kupuje ciszę: przedział w pociągu, saloniki na lotnisku, dom pod lasem. Reszta słucha cudzych telefonów.<br>A szkoda, bo cisza prawdopodobnie leczy. W głośnym badaniu na myszach dwie godziny ciszy dziennie wystarczyły, by w ich mózgach pojawiły się nowe komórki. Człowiek to nie mysz i z wnioskami należy poczekać, trudno jednak nie zauważyć, że po godzinie bez dźwięku myślimy jaśniej. Nie trzeba od razu jechać na pustynię. Wystarczy jutro rano nie włączyć radia. Uprzedzam: pierwsze pięć minut jest nieznośne."],
v:["akapit|абзац","wątek|сюжетная линия, нить","zniekształcenie|искажение","zamierzony|намеренный","plagiat|плагиат","skala|масштаб","wskazówka|подсказка, указание","oprzeć się|опереться; устоять перед","świecić pustkami|пустовать","samodzielność|самостоятельность","czynsz|арендная плата","pochłonąć|поглотить","konieczność|необходимость","ranga|ранг, значение","niegdyś|некогда","wstydliwy|стыдливый, неловкий","luksus|роскошь","zamożny|состоятельный","komórka|клетка; мобильный","nieznośny|невыносимый","kiwać się|качаться","z pogardą|с презрением","przelotny|мимолётный","żartować z|подшучивать над"]},
{t:"Письмо C1: рецензия и ходатайство",g:"После урока Вы сможете написать рецензию и официальное письмо по 200 слов — это один из трёх экзаменационных наборов.",
th:`<section><h2>Как устроен модуль</h2><p>90 минут, три набора, выбираете один. В наборах I и II по два текста, вместе около 400 слов, в наборе III один текст на 400. Баллы: выполнение задания 10, языковые средства 18, правильность 12. Язык весит больше, чем содержание.</p></section>
<section><h2>Рецензия (recenzja)</h2><table><tr><th>Часть</th><th>Что сказать</th><th>Формулы</th></tr><tr><td>Данные</td><td>автор, жанр, тема</td><td>{Najnowsza powieść… to…}</td></tr><tr><td>Содержание</td><td>завязка без развязки</td><td>{Akcja rozgrywa się w…}, {bohaterka zmaga się z…}</td></tr><tr><td>Анализ</td><td>язык, герои, композиция</td><td>{Na uwagę zasługuje…}, {autor po mistrzowsku…}</td></tr><tr><td>Недостаток</td><td>одно честное «но»</td><td>{Zastrzeżenia może budzić…}</td></tr><tr><td>Оценка</td><td>кому и почему</td><td>{Gorąco polecam każdemu, kto…}</td></tr></table></section>
<section><h2>Ходатайство и мотивация</h2><p>{Zwracam się z uprzejmą prośbą o…} → {Pragnę podkreślić, że…} → {Państwa wsparcie umożliwiłoby…} → {Będę zobowiązany/zobowiązana za pozytywne rozpatrzenie prośby.} → {Z wyrazami szacunku}.</p></section>
<section><h2>Прощальное письмо коллегам (80 слов)</h2><p>Повод, благодарность, одно общее воспоминание, контакт. Тон тёплый, но не слезливый: {Czas spędzony z Wami wiele mnie nauczył.}</p></section>
<section><h2>Богатство языка: чем набирают 18 баллов</h2><p>Замените {bardzo dobry} на {znakomity}, {wyborny}, {błyskotliwy}; {mówi o} на {porusza temat}, {ukazuje}, {opowiada o}; {jest} на {stanowi}. Вставьте один причастный оборот, одно {o ile… o tyle}, одну идиому. Не больше: перебор заметен.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Роман» — {powieść} (женский род), а {romans} — любовная история. {Nowela} — новелла, {opowiadanie} — рассказ. Названия склоняют вместе с родовым словом: {w powieści «Lalka»}, но {w «Lalce»}.</p></div>`,
d:["Рецензия за ночь",[["Wydawca","Czy recenzja będzie dziś?","Рецензия будет сегодня?"],["Krytyczka","Będzie, tylko nie wiem, jak napisać, że środek jest nudny.","Будет, только не знаю, как написать, что середина скучная."],["Wydawca","Wprost, ale elegancko.","Прямо, но изящно."],["Krytyczka","Tempo środkowych rozdziałów może budzić zastrzeżenia?","«Темп средних глав может вызвать нарекания»?"],["Wydawca","Znakomicie. A co pani chwali?","Превосходно. А что Вы хвалите?"],["Krytyczka","Język. Autorka po mistrzowsku buduje dialogi.","Язык. Автор мастерски строит диалоги."],["Wydawca","Tylko proszę nie zdradzić zakończenia.","Только не выдайте финал."],["Krytyczka","Nie zdradzę. Sama go nie zrozumiałam.","Не выдам. Я сама его не поняла."],["Wydawca","To też można ująć elegancko.","Это тоже можно изящно сформулировать."],["Krytyczka","Zakończenie pozostawia czytelnikowi dużą swobodę interpretacji.","«Финал оставляет читателю большую свободу толкования»."]]],
ex:[
["Сделайте богаче","Выберите более точное и книжное слово.",[
{q:"Film ___ problem samotności.",o:["porusza","rusza","robi"],e:"poruszać problem — поднимать проблему."},
{q:"Na uwagę ___ znakomita scenografia.",o:["zasługuje","służy","wysługuje"],e:"zasługiwać na uwagę."},
{q:"Bohater ___ się z chorobą ojca.",o:["zmaga","wzmaga","wymaga"],e:"zmagać się z — бороться с."},
{q:"Akcja ___ się w powojennym Wrocławiu.",o:["rozgrywa","rozrywa","ogrywa"],e:"Действие происходит."},
{q:"Zakończenie może budzić ___.",o:["zastrzeżenia","ostrzeżenia","zastrzyki"],e:"Возражения, нарекания."}]],
["Официально или по-дружески?","Выберите фразу для ходатайства.",[
{q:"Просьба",o:["Zwracam się z uprzejmą prośbą o dofinansowanie zajęć.","Dorzućcie się do naszych zajęć!","Chcę kasę na zajęcia."],e:"Официальная формула."},
{q:"Аргумент",o:["Pragnę podkreślić, że z oferty korzysta sto osób.","No i chodzi do nas mnóstwo ludzi.","Sto osób, serio."],e:"pragnę podkreślić."},
{q:"Завершение",o:["Będę zobowiązana za pozytywne rozpatrzenie prośby.","Liczę, że pan coś wymyśli.","Dajcie znać, pa!"],e:"rozpatrzenie prośby."},
{q:"Подпись",o:["Z wyrazami szacunku","Buziaki","No to cześć"],e:"С уважением."}]],
["Впишите форму","Слово в скобках поставьте в нужную форму.",[
{q:"Książka spotkała się z dużym ___. (zainteresowanie)",a:["zainteresowaniem"],e:"spotkać się z + творительный."},
{q:"Państwa wsparcie ___ zakup komputerów. (umożliwić, условное наклонение)",a:["umożliwiłoby"],e:"wsparcie — средний род: -łoby."},
{q:"Gorąco polecam ją ___, kto lubi reportaże. (każdy)",a:["każdemu"],e:"polecać komu — дательный."},
{q:"W «___» Prus ukazuje dawną Warszawę. (Lalka)",a:["Lalce"],e:"Без родового слова название склоняется."},
{q:"Autorka po ___ łączy humor i grozę. (mistrzowski)",a:["mistrzowsku"],e:"po mistrzowsku — мастерски."}]],
["Прочитайте рецензию","Выберите ответ.",[
{q:"O czym opowiada książka?",o:["o mieszkańcach jednej kamienicy","o budowie Warszawy","o podróży koleją"],e:"Дом от подвала до крыши."},
{q:"Co recenzent ceni najbardziej?",o:["język postaci","zaskakujące zakończenie","ilustracje"],e:"«Każdy bohater mówi własną polszczyzną»."},
{q:"Jaką wadę wskazuje?",o:["zbyt wiele postaci","zbyt krótką akcję","błędy językowe"],e:"Легко потеряться."}],
"«Klatka schodowa» Ireny Mazur to powieść, w której główną rolę gra kamienica. Poznajemy ją od piwnicy po strych, a wraz z nią cztery pokolenia lokatorów. Na uwagę zasługuje przede wszystkim język: każdy bohater mówi własną polszczyzną, od przedwojennej hrabiny po dostawcę pizzy. Zastrzeżenia może budzić liczba postaci, w której łatwo się pogubić. O ile jednak pierwszy rozdział wymaga cierpliwości, o tyle ostatni żal zamykać."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Действие разворачивается в довоенной Варшаве.",w:["Akcja rozgrywa się w przedwojennej Warszawie."],e:"rozgrywać się."},
{q:"Обращаюсь с любезной просьбой о поддержке.",w:["Zwracam się z uprzejmą prośbą o wsparcie."],e:"prośba o + винительный."}]]],
em:["Письмо: рецензия, 200 слов","Напишите рецензию под названием «Ta książka wywołuje wiele emocji» для сайта издательства: данные, завязка, анализ, один недостаток, рекомендация. Допустимо от 180 до 220 слов.",null,null,
"Ta książka wywołuje wiele emocji\n\nNajnowsza powieść Adama Wrony «Ostatni prom» to opowieść o rodzinie, która przez trzy pokolenia przewozi ludzi przez rzekę. Akcja rozgrywa się w małej miejscowości na wschodzie kraju, w chwili gdy zapada decyzja o budowie mostu. Główna bohaterka, Weronika, musi wybrać: sprzedać prom i wyjechać czy walczyć o świat, który i tak odchodzi.\n\nNa uwagę zasługuje przede wszystkim język powieści. Autor pisze oszczędnie, krótkimi zdaniami, a mimo to po mistrzowsku buduje nastrój. Czytając opisy mgły nad wodą, niemal czujemy chłód poranka. Znakomicie wypadają także dialogi, w których najważniejsze bywa to, czego bohaterowie nie mówią. Nie zabrakło również humoru: rozmowy Weroniki z upartym ojcem niejednego czytelnika rozbawią do łez.\n\nPewne zastrzeżenia może budzić zakończenie. O ile bowiem pierwsze rozdziały prowadzą nas powoli, o tyle ostatni pędzi, jakby autorowi zabrakło czasu. Szkoda, chciałoby się pożegnać z bohaterami spokojniej.\n\nMimo tej wady «Ostatni prom» pozostaje w pamięci na długo. To książka o stracie, ale bynajmniej nie smutna, zmusza bowiem do pytania, co naprawdę warto ocalić. Gorąco polecam ją każdemu, kto choć raz wrócił w rodzinne strony i zauważył, że wszystko się zmieniło. Uprzedzam tylko: lepiej nie zaczynać wieczorem, bo trudno się oderwać.",
["Названы автор, жанр и тема","Завязка рассказана, развязка — нет","Есть анализ языка или героев","Есть один недостаток","Есть рекомендация с адресатом","Объём от 180 до 220 слов"]],
v:["recenzja|рецензия","powieść|роман","opowiadanie|рассказ","rozdział|глава","bohater|герой","akcja rozgrywa się|действие происходит","zmagać się z|бороться с","zasługiwać na uwagę|заслуживать внимания","po mistrzowsku|мастерски","budzić zastrzeżenia|вызывать нарекания","poruszać temat|поднимать тему","ukazywać|показывать, раскрывать","nastrój|настроение, атмосфера","oszczędny|скупой, бережливый","gorąco polecać|горячо рекомендовать","oderwać się|оторваться","dofinansowanie|софинансирование, субсидия","pragnę podkreślić|хочу подчеркнуть","rozpatrzenie|рассмотрение","umożliwić|сделать возможным","zobowiązany|обязанный, признательный","z wyrazami szacunku|с уважением","zdradzić|выдать; изменить","pokolenie|поколение"]},
{t:"Письмо C1: рассказ и эссе на 400 слов",g:"После урока Вы сможете выстроить длинный текст: рассказ на 320 слов или рассуждение на 400.",
th:`<section><h2>Рассуждение на 400 слов</h2><table><tr><th>Абзац</th><th>Слов</th><th>Задача</th></tr><tr><td>Вступление</td><td>50–60</td><td>истолковать цитату, задать вопрос, назвать тезис</td></tr><tr><td>Довод 1</td><td>80–90</td><td>мысль, пояснение, пример из жизни</td></tr><tr><td>Довод 2</td><td>80–90</td><td>пример из книги, фильма, истории</td></tr><tr><td>Возражение</td><td>70–80</td><td>честно изложить и ответить</td></tr><tr><td>Вывод</td><td>50–60</td><td>тезис другими словами, взгляд шире</td></tr></table></section>
<section><h2>Работа с цитатой</h2><p>{Autor tych słów sugeruje, że…}, {Odczytuję tę myśl jako…}, {Trudno odmówić jej słuszności, a jednak…}, {Zgadzam się z tą opinią, choć z jednym zastrzeżeniem.}</p></section>
<section><h2>Рассказ на 320 слов</h2><p>1. Начальная фраза дана — подхватите её тон и лицо. 2. Один день, одно место, два героя: больше не уместится. 3. Перелом в середине. 4. Последняя фраза возвращает к первой.</p><p>Времена: фон — несовершенный вид ({padało}, {siedziałam}), события — совершенный ({zadzwonił}, {odebrałam}). Диалог — не больше четырёх реплик.</p></section>
<section><h2>Синтаксис, который ценят</h2><p>Чередуйте длину. Длинное предложение с {o ile… o tyle}, причастием или {nie tylko… lecz także}, за ним — короткое. {Zamilkł. Nie musiał nic dodawać.} Риторический вопрос — один на текст.</p></section>
<section><h2>Последние десять минут</h2><p>Проверьте: окончания {-ą, -ę}, согласование с {-li / -ły}, запятые перед {że, żeby, który, bo, ale, gdy}, {nie} с глаголами отдельно, а с прилагательными и причастиями слитно: {niewielki}, {niezrozumiany}. Посчитайте слова.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Кавычки и тире не заменяют глагол: «Жизнь — театр» → {Życie to teatr} или {Życie jest teatrem}. После {to} — именительный, после {jest} — творительный.</p><p>Прямую речь оформляют с тире, авторские слова после неё пишут со строчной: — {Kto mówi? — zapytała}.</p></div>`,
d:["Ошиблись номером",[["Głos","Dzień dobry, czy to zakład naprawy fortepianów?","Добрый день, это мастерская по ремонту роялей?"],["Nina","Nie, to pomyłka.","Нет, Вы ошиблись."],["Głos","Szkoda. Ma pani taki spokojny głos.","Жаль. У Вас такой спокойный голос."],["Nina","A co się stało z fortepianem?","А что случилось с роялем?"],["Głos","Zamilkł. Zupełnie jak ja od śmierci żony.","Замолчал. Совсем как я после смерти жены."],["Nina","Mój ojciec stroił fortepiany. Mogę zapytać, czy jeszcze pamięta.","Мой отец настраивал рояли. Могу спросить, помнит ли он ещё."],["Głos","Zrobiłaby to pani dla nieznajomego?","Вы сделали бы это для незнакомца?"],["Nina","Nudzi się na emeryturze. To pan zrobi coś dla niego.","Ему скучно на пенсии. Это Вы сделаете что-то для него."],["Głos","W takim razie to chyba nie była pomyłka.","В таком случае это, пожалуй, не было ошибкой."],["Nina","Proszę podać adres. Zapisuję.","Продиктуйте адрес. Записываю."]]],
ex:[
["Части рассуждения","Из какой части текста эта фраза?",[
{q:"{Odczytuję tę myśl jako przestrogę przed pośpiechem.}",o:["вступление","возражение","вывод"],e:"Толкование цитаты — в начале."},
{q:"{Przeciwnicy tego poglądu wskazują, że…}",o:["возражение","вступление","первый довод"],e:"Мнение противников."},
{q:"{Reasumując, udawanie bywa nie tyle kłamstwem, ile formą uprzejmości.}",o:["вывод","пример","вступление"],e:"reasumując — подытоживая."},
{q:"{Najlepiej ilustruje to bohater «Lalki» Bolesława Prusa.}",o:["довод с примером","вывод","возражение"],e:"Пример из литературы."}]],
["Книжные связки","Выберите подходящее.",[
{q:"Udajemy nie ___ ze strachu, ile z grzeczności.",o:["tyle","tylko","aż"],e:"nie tyle… ile — не столько… сколько."},
{q:"Trudno odmówić tej myśli ___.",o:["słuszności","słuszność","słusznością"],e:"odmówić + родительный."},
{q:"Zgadzam się z tym poglądem z jednym ___.",o:["zastrzeżeniem","zastrzeżeniu","zastrzeżenia"],e:"z + творительный."},
{q:"Kłamstwo rani nie tylko innych, ___ także nas samych.",o:["lecz","tyle","ile"],e:"nie tylko… lecz także."}]],
["Фон и событие","Поставьте глагол в прошедшее время, рассказчик — женщина.",[
{q:"Tego dnia od rana ___ deszcz. (padać / spaść)",a:["padał"],e:"Фон — несовершенный."},
{q:"Właśnie ___ herbatę, gdy zadzwonił telefon. (ja: parzyć / zaparzyć)",a:["parzyłam"],e:"Процесс прерван."},
{q:"___ słuchawkę bez zastanowienia. (ja: odbierać / odebrać)",a:["Odebrałam"],e:"Событие."},
{q:"Przez chwilę nikt się nie ___. (odzywać / odezwać)",a:["odzywał"],e:"Длительность: przez chwilę."},
{q:"Potem mężczyzna cicho ___. (śmiać się / roześmiać się; второе — «рассмеялся»)",a:["się roześmiał","roześmiał się"],e:"Событие."}]],
["Прочитайте отрывок","Выберите ответ.",[
{q:"Co łączy pierwsze i ostatnie zdanie?",o:["ten sam motyw zegara","nazwisko bohatera","pora roku"],e:"Кольцевая композиция."},
{q:"Dlaczego narratorka nie naprawiła zegara?",o:["spodobała jej się cisza","zegarmistrz był za drogi","zgubiła klucz"],e:"«Usłyszałam własne myśli»."},
{q:"Jaki jest ton tekstu?",o:["refleksyjny","oskarżycielski","urzędowy"],e:"Размышление."}],
"Zegar po dziadku stanął we wtorek. Przez trzydzieści lat odmierzał nam śniadania i spóźnienia, a teraz po prostu zamilkł. Szukałam zegarmistrza, dzwoniłam, umawiałam się. Zanim jednak nadszedł piątek, zauważyłam, że wieczorami siedzę w kuchni dłużej niż zwykle i słyszę własne myśli. Odwołałam wizytę. Zegar nadal pokazuje dziesięć po czwartej i dwa razy na dobę ma rację."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Мы притворяемся не столько из страха, сколько из вежливости.",w:["Udajemy nie tyle ze strachu, ile z uprzejmości."],e:"nie tyle… ile."},
{q:"Автор этих слов предостерегает нас от спешки.",w:["Autor tych słów ostrzega nas przed pośpiechem."],e:"ostrzegać przed + творительный."}]]],
em:["Письмо: рассуждение, 400 слов","«Szczęście to nie cel, lecz sposób podróżowania». Согласны ли Вы с этой мыслью? Напишите rozprawkę. Допустимо от 360 до 440 слов, отведите на неё 75 минут, ещё 15 — на проверку.",null,null,
"Od dzieciństwa słyszymy, że do szczęścia trzeba dojść. Najpierw matura, potem dyplom, dobra praca, mieszkanie, a na końcu tej drogi ma na nas czekać spełnienie. Tymczasem autor przytoczonej myśli sugeruje coś przeciwnego: szczęście nie stoi na mecie, lecz idzie obok nas. Zgadzam się z tą opinią, choć z jednym zastrzeżeniem, o którym wspomnę poniżej.\n\nPo pierwsze, osiągnięty cel cieszy zaskakująco krótko. Pamiętam, jak przez pięć lat odkładałam pieniądze na własne mieszkanie. Byłam przekonana, że w dniu przeprowadzki zacznie się nowe życie. Zaczęło się, owszem, od cieknącego kranu. Radość minęła po miesiącu, za to do dziś z czułością wspominam wieczory, kiedy z siostrą oglądałyśmy ogłoszenia i na papierze ustawiałyśmy meble. To wtedy byłam szczęśliwa, tylko nikt mi tego nie powiedział. Psychologowie nazywają to zjawisko przyzwyczajeniem: każda nowość z czasem powszednieje, a my natychmiast wyznaczamy sobie następną metę.\n\nPo drugie, uzależniając szczęście od celu, oddajemy je w ręce losu. Dobrze ilustruje to historia Stanisława Wokulskiego z «Lalki» Bolesława Prusa. Bohater podporządkował wszystko jednemu marzeniu, miłości pięknej Izabeli. Zdobył majątek i pozycję, lecz nie potrafił cieszyć się ani przyjaźnią, ani pracą, która miała przecież sens. Gdy marzenie się rozwiało, nie zostało mu nic. Kto natomiast znajduje radość w samej drodze, temu porażka odbiera najwyżej jeden z wielu powodów do uśmiechu.\n\nPrzeciwnicy tego poglądu wskazują, że bez celu człowiek dryfuje. Trudno odmówić im słuszności. Podróż bez kierunku szybko zamienia się w błądzenie, a życie wyłącznie chwilą bywa wygodną wymówką dla lenistwa. Tu właśnie widzę wspomniane zastrzeżenie: cel jest potrzebny, by w ogóle wyruszyć. Nie należy jednak mylić go z nagrodą. Alpinista musi znać szczyt, na który się wspina, lecz jeśli nie lubi chodzić po górach, widok z wierzchołka nie wynagrodzi mu tygodni męki. Ci zaś, którzy kochają samą wspinaczkę, potrafią zawrócić sto metrów przed szczytem i zejść na dół z podniesioną głową.\n\nReasumując, uważam, że szczęście jest nie tyle miejscem, ile umiejętnością. Można się jej uczyć: zauważać dobrą rozmowę, udany dzień, smak chleba. Cele niech wyznaczają kierunek, ale niech nie zasłaniają krajobrazu. Być może warto więc wieczorem pytać siebie nie o to, ile dziś osiągnęliśmy, lecz co dobrego spotkało nas po drodze. Mnie to ćwiczenie nauczyło cierpliwości do siebie i do innych. Odpowiedź rzadko bywa pusta. Trzeba tylko zwolnić na tyle, żeby ją usłyszeć.",
["Цитата истолкована, тезис назван во вступлении","Два довода с примерами, один из культуры","Есть возражение и ответ на него","Вывод не повторяет вступление дословно","Есть nie tyle… ile, причастие или o ile… o tyle","Проверены окончания и запятые","Объём от 360 до 440 слов"]],
v:["przytoczyć|привести (цитату)","przestroga|предостережение","reasumując|подытоживая","słuszność|правота, справедливость","pogląd|взгляд, мнение","nie tyle… ile|не столько… сколько","uprzejmość|вежливость","udawać|притворяться","pośpiech|спешка","spełnienie|исполнение, самореализация","meta|финиш","czułość|нежность","podporządkować|подчинить","majątek|состояние, имущество","rozwiać się|развеяться","porażka|поражение, неудача","błądzić|блуждать","wymówka|отговорка","wspinać się|взбираться","wierzchołek|вершина","męka|мука","wynagrodzić|вознаградить","pomyłka|ошибка","odezwać się|отозваться, заговорить"]},
{t:"Устная часть C1",g:"После урока Вы сможете говорить четыре минуты по изображению и цитате, кратко пересказать статью и высказать своё мнение.",
th:`<section><h2>Как проходит экзамен</h2><p>Около десяти минут подготовки и до двадцати минут ответа. После короткой разминки — два монолога в любом порядке. Из 40 баллов: задание 1 — 10, пересказ — 5, мнение — 5, грамматика — 8, словарь и стиль — 8, произношение и беглость — 4.</p></section>
<section><h2>Задание 1: высказывание по материалу</h2><p>Материал — изображения, лозунг, цитата или график. Описывать подробно не нужно, это лишь повод. План: {Punktem wyjścia jest…} → толкование {Odczytuję to jako…} → два довода → пример → вывод {Zmierzam do tego, że…}</p></section>
<section><h2>Задание 2А: пересказ</h2><p>Одна-две минуты своими словами: {Tekst dotyczy…}, {Autor stawia tezę, że…}, {Na poparcie przytacza…}, {Dochodzi do wniosku, że…} Без собственного мнения и без цитат длиннее двух-трёх слов.</p></section>
<section><h2>Задание 2Б: мнение</h2><p>{Przychylam się do opinii autora}, {Nie do końca przekonuje mnie…}, {Autor pomija istotną kwestię…}. Покажите то, о чём автор не сказал.</p></section>
<section><h2>Если трудно</h2><p>Ищете слово: {jak to ująć…}, {mam na myśli…}, {innymi słowy}. Ошиблись: {przepraszam, chciałam powiedzieć…} — исправление не минус. Вопрос непонятен: {Czy dobrze rozumiem, że pyta Pan o…?}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Ударение — на предпоследнем слоге, но {gramatyka}, {matematyka}, {fizyka} книжно — на третьем с конца, а в формах {zrobiliśmy}, {zrobiłbym} «-śmy» и «-by» ударение не сдвигают: zro-BI-li-śmy.</p><p>Не смягчайте твёрдые {sz, ż, cz, dż}: {szyba}, {życie}, {czysty}. И не заполняйте паузы русским «ну» и «как бы».</p></div>`,
d:["Перед комиссией",[["Egzaminatorka","Od którego zadania chciałby pan zacząć?","С какого задания Вы хотели бы начать?"],["Artem","Od tekstu, jeśli można.","С текста, если можно."],["Egzaminatorka","Proszę bardzo, słuchamy streszczenia.","Пожалуйста, слушаем пересказ."],["Artem","Autorka stawia tezę, że nuda jest nam potrzebna.","Автор выдвигает тезис, что скука нам нужна."],["Egzaminatorka","A pan się z tym zgadza?","А Вы с этим согласны?"],["Artem","Przychylam się do tej opinii, choć autorka pomija istotną kwestię.","Я склоняюсь к этому мнению, хотя автор упускает важный вопрос."],["Egzaminatorka","Mianowicie?","А именно?"],["Artem","Na nudę trzeba mieć czas. Jak to ująć… to przywilej wypoczętych.","На скуку нужно время. Как бы это выразить… это привилегия отдохнувших."],["Egzaminatorka","Ciekawe. Kiedy pan się ostatnio nudził?","Интересно. Когда Вы в последний раз скучали?"],["Artem","Na korytarzu, godzinę temu. Bardzo to było twórcze.","В коридоре, час назад. Это было очень плодотворно."]]],
ex:[
["Зачем эта фраза?","Выберите назначение.",[
{q:"{Autor stawia tezę, że…}",o:["начать пересказ","высказать своё мнение","исправить ошибку"],e:"Главная мысль автора."},
{q:"{Nie do końca przekonuje mnie…}",o:["вежливо возразить","согласиться","пересказать"],e:"«Меня не вполне убеждает»."},
{q:"{Jak to ująć…}",o:["выиграть время","закончить ответ","задать вопрос комиссии"],e:"Как бы выразиться."},
{q:"{Zmierzam do tego, że…}",o:["подвести к выводу","описать картинку","представиться"],e:"«Я веду к тому, что»."},
{q:"{Autor pomija istotną kwestię.}",o:["дополнить автора","пересказать пример","попросить повторить"],e:"Показать пропущенное."}]],
["Где пересказ, а где мнение?","Разделите фразы.",[
{q:"{Autorka przytacza badania z 2019 roku.}",f:["Пересказ","Мнение"],c:0,e:"Передаёт содержание."},
{q:"{Trudno mi się z tym zgodzić.}",f:["Пересказ","Мнение"],c:1,e:"Своя позиция."},
{q:"{Tekst dotyczy zaniku listów pisanych ręcznie.}",f:["Пересказ","Мнение"],c:0,e:"Тема текста."},
{q:"{Z własnego doświadczenia wiem, że bywa odwrotnie.}",f:["Пересказ","Мнение"],c:1,e:"Личный опыт."},
{q:"{Dochodzi do wniosku, że przegrywamy z pośpiechem.}",f:["Пересказ","Мнение"],c:0,e:"Вывод автора, не Ваш."}]],
["Закончите формулу","Впишите одно слово.",[
{q:"Przychylam się do ___ autora. (мнение)",a:["opinii","zdania","poglądu"],e:"do + родительный."},
{q:"Na poparcie tej ___ autor podaje dwa przykłady. (тезис)",a:["tezy"],e:"Родительный: tezy."},
{q:"Punktem ___ jest dla mnie to zdjęcie. (отправная точка)",a:["wyjścia"],e:"punkt wyjścia."},
{q:"Mam na ___ codzienne drobiazgi. (имею в виду)",a:["myśli"],e:"mieć na myśli."}]],
["Прочитайте текст для пересказа","Какой пересказ и какой комментарий лучше?",[
{q:"Najlepsze streszczenie to…",o:["Autor twierdzi, że odręczne pisanie pomaga myśleć, i ubolewa nad jego zanikiem.","Autor lubi pióra i kupił sobie trzy.","Autor uważa, że komputery trzeba zakazać."],e:"Главная мысль без мелочей."},
{q:"Czego nie powinno być w streszczeniu?",o:["własnej opinii","tezy autora","wniosku autora"],e:"Мнение — во второй части."},
{q:"Który komentarz dodaje coś nowego?",o:["Autor pomija osoby, dla których klawiatura jest jedyną możliwością pisania.","Autor ma rację, bo pisze ciekawie.","Autor mówi, że pismo zanika."],e:"Показывает, о чём автор не сказал."}],
"Kiedy ostatnio napisali Państwo coś dłuższego niż lista zakupów, ręcznie? Pismo odręczne znika po cichu, jak budki telefoniczne. Tymczasem studenci, którzy notują długopisem, zapamiętują więcej niż ci, którzy stukają w klawiaturę. Ręka jest wolniejsza, musi więc wybierać, a wybieranie to już myślenie. Nie wzywam do palenia komputerów. Żal mi tylko, że nasze wnuki nie poznają po piśmie, czy autor listu był spokojny, czy drżała mu ręka."],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Автор приводит два примера в поддержку тезиса.",w:["Autor przytacza dwa przykłady na poparcie tezy.","Na poparcie tezy autor przytacza dwa przykłady."],e:"na poparcie + родительный."},
{q:"Правильно ли я понимаю, что Вы спрашиваете о работе?",w:["Czy dobrze rozumiem, że pyta Pan o pracę?","Czy dobrze rozumiem, że Pan pyta o pracę?"],e:"pytać o + винительный."}]]],
em:["Говорение: высказывание по материалу","Рассмотрите две сцены и лозунг {«Bliżej niż myślisz»}. Подготовьтесь пять минут, затем говорите четыре. Не описывайте детали: истолкуйте, приведите доводы и пример. В поле пишите только ключевые слова.",null,null,
"Punktem wyjścia są dla mnie dwie sceny z życia rodziny. Na pierwszej starsza pani rozmawia z wnuczką przez ekran, na drugiej kilka osób siedzi przy jednym stole, lecz każda patrzy we własny telefon. Hasło «Bliżej niż myślisz» odczytuję jako przewrotne: technologia skraca odległość, ale nie zawsze zbliża ludzi.\n\nPo pierwsze, bliskość nie zależy od kilometrów. Mieszkam za granicą od pięciu lat i z mamą rozmawiam częściej niż wtedy, gdy dzieliły nas dwie ulice. Umawiamy się na konkretną godzinę, obie parzymy herbatę i naprawdę siebie słuchamy.\n\nPo drugie, obecność bez uwagi bywa pozorna. Można siedzieć obok kogoś i być na drugim końcu świata. Nie obwiniałabym jednak samych urządzeń. Mój dziadek zasłaniał się przy obiedzie gazetą i efekt był dokładnie ten sam.\n\nZmierzam do tego, że to nie telefon decyduje, czy jesteśmy blisko, lecz to, komu poświęcamy uwagę. U nas w domu wprowadziliśmy prostą zasadę: podczas kolacji telefony leżą w koszyku. Przez pierwszy tydzień było niezręcznie, teraz trudno nas uciszyć. Innymi słowy, bliżej jest naprawdę niż myślimy, tylko trzeba podnieść wzrok.",
["Есть толкование, а не описание","Два довода и личный пример","Есть вывод с Zmierzam do tego, że","Нет пауз дольше трёх секунд","Ответ длится от трёх до четырёх минут"],{speak:240,pic:"near"}],
v:["streszczenie|краткий пересказ","teza|тезис","na poparcie|в поддержку","przytaczać|приводить (пример)","wniosek|вывод","przychylać się do|склоняться к","istotny|существенный","pomijać|упускать","punkt wyjścia|отправная точка","mieć na myśli|иметь в виду","ująć|выразить, сформулировать","zmierzać do|вести к","hasło|лозунг; пароль","przewrotny|лукавый, с подвохом","pozorny|мнимый, кажущийся","uwaga|внимание; замечание","niezręcznie|неловко","twórczy|творческий","wypoczęty|отдохнувший","zanik|исчезновение","pismo odręczne|рукописный почерк","ubolewać nad|сожалеть о","komisja|комиссия","swobodnie|свободно"]}
];
