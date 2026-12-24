/* Уроки 21–29, уровень B1. Формат описан в index.html перед массивом L. */
const B1=[
{t:"Если бы",g:"После урока Вы сможете говорить о возможном и нереальном, советовать и мечтать вслух.",
th:`<section><h2>Условное наклонение: частица by с окончанием</h2><p>Берём прошедшее время третьего лица и добавляем by с окончанием лица. В русском «бы» отдельно, в польском — часть слова.</p>
<table><tr><th>Кто</th><th>Мужчина</th><th>Женщина</th></tr><tr><td>ja</td><td>{zrobiłbym}</td><td>{zrobiłabym}</td></tr><tr><td>ty</td><td>{zrobiłbyś}</td><td>{zrobiłabyś}</td></tr><tr><td>on, ona</td><td>{zrobiłby}</td><td>{zrobiłaby}</td></tr><tr><td>my</td><td>{zrobilibyśmy}</td><td>{zrobiłybyśmy}</td></tr><tr><td>wy</td><td>{zrobilibyście}</td><td>{zrobiłybyście}</td></tr><tr><td>oni, one</td><td>{zrobiliby}</td><td>{zrobiłyby}</td></tr></table></section>
<section><h2>Реальное условие: jeśli, jeżeli</h2><p>Если событие возможно, используют обычное будущее: {Jeśli będzie ładna pogoda, pojedziemy nad jezioro.} {Jeżeli zdam egzamin, złożę wniosek o obywatelstwo.}</p></section>
<section><h2>Нереальное условие: gdyby</h2><p>{Gdyby} притягивает окончание лица к себе, а глагол остаётся в форме на -ł:</p>
<table><tr><th>Кто</th><th>Союз</th><th>Пример</th></tr><tr><td>ja</td><td>gdybym</td><td>{Gdybym miał czas, uczyłbym się codziennie.}</td></tr><tr><td>ty</td><td>gdybyś</td><td>{Gdybyś zadzwoniła, przyjechałbym.}</td></tr><tr><td>on, ona</td><td>gdyby</td><td>{Gdyby Anna wiedziała, pomogłaby nam.}</td></tr><tr><td>my</td><td>gdybyśmy</td><td>{Gdybyśmy mieli dom, mielibyśmy psa.}</td></tr></table>
<p>Обе части — в условном наклонении. Одна форма служит и для настоящего, и для прошлого: {Gdybym wiedział, powiedziałbym ci.} — «Если бы я знал, сказал бы тебе».</p></section>
<section><h2>Советы и мечты</h2><p>{Na twoim miejscu poszłabym do lekarza.} — На твоём месте я пошла бы к врачу. {Mógłbyś z nim porozmawiać.} — Ты мог бы с ним поговорить. {Radzę panu odpocząć.} — Советую Вам отдохнуть. {Chciałabym, żebyś przyjechał.} — Я хотела бы, чтобы ты приехал.</p>
<p>{Szkoda, że nie mam samochodu.} — Жаль, что у меня нет машины. {Oby jutro nie padało!} — Только бы завтра не было дождя!</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Ja bym zrobił» в разговоре возможно, но на письме надёжнее слитная форма: {zrobiłbym}.</p><p>Не путайте {jeśli} (если) и {czy} (ли): «Не знаю, приедет ли он» — {Nie wiem, czy przyjedzie}, а не «jeśli».</p><p>Между частями сложного предложения запятая обязательна.</p></div>`,
d:["Совет подруги",[["Iga","Wyglądasz na zmęczoną. Co się dzieje?","Ты выглядишь уставшей. Что происходит?"],["Vera","Pracuję po dziesięć godzin dziennie. Nie mam już siły.","Работаю по десять часов в день. Сил уже нет."],["Iga","Na twoim miejscu porozmawiałabym z szefem.","На твоём месте я бы поговорила с начальником."],["Vera","Próbowałam. Powiedział, że gdyby miał więcej ludzi, byłoby łatwiej.","Пробовала. Он сказал, что, будь у него больше людей, было бы легче."],["Iga","A gdybyś zmieniła pracę?","А если бы ты сменила работу?"],["Vera","Myślę o tym. Gdybym lepiej mówiła po polsku, już dawno bym to zrobiła.","Думаю об этом. Если бы я лучше говорила по-польски, давно бы это сделала."],["Iga","Przecież mówisz świetnie! Mogłabyś zdać egzamin B1.","Ты же отлично говоришь! Ты могла бы сдать экзамен B1."],["Vera","Jeśli znajdę dobry kurs, zapiszę się od lutego.","Если найду хороший курс, запишусь с февраля."],["Iga","Koleżanka chwaliła szkołę przy Długiej. Dam ci numer.","Знакомая хвалила школу на Длугой. Дам тебе номер."],["Vera","Dziękuję. Co ja bym bez ciebie zrobiła!","Спасибо. Что бы я без тебя делала!"]]],
ex:[
["Форма условного наклонения","Поставьте глагол в нужную форму.",[
{q:"(Ja, мужчина) ___ do kina. (pójść)",a:["poszedłbym"],e:"poszedł + bym."},
{q:"(Ja, женщина) ___ nową pracę. (znaleźć)",a:["znalazłabym"],e:"znalazła + bym."},
{q:"Czy pani ___ mi pomóc? (móc)",a:["mogłaby"],e:"mogła + by."},
{q:"Oni chętnie ___ w górach. (mieszkać)",a:["mieszkaliby"],e:"mieszkali + by."},
{q:"(My, мужчины и женщины) ___ dom. (kupić)",a:["kupilibyśmy"],e:"kupili + byśmy."}]],
["Jeśli, gdyby или czy?","Выберите союз.",[
{q:"___ jutro będzie padać, zostaniemy w domu.",o:["Jeśli","Gdyby","Czy"],e:"Реальное условие и будущее время."},
{q:"___ miał pieniądze, kupiłby samochód.",o:["Gdyby","Jeśli","Czy"],e:"Нереальное условие."},
{q:"Nie wiem, ___ Marek przyjdzie.",o:["czy","jeśli","gdyby"],e:"Косвенный вопрос — czy."},
{q:"___ zadzwoniła wcześniej, przygotowałbym obiad. (ты)",o:["Gdybyś","Gdybym","Jeśli"],e:"ty → gdybyś."}]],
["Закончите мысль","Поставьте глагол в скобках в условное наклонение.",[
{q:"Gdybym miała urlop, ___ do Włoch. (pojechać)",a:["pojechałabym"],e:"Женщина о себе: -łabym."},
{q:"Gdyby Piotr się uczył, ___ egzamin. (zdać)",a:["zdałby"],e:"on: zdałby."},
{q:"Gdybyśmy mieszkali bliżej, częściej się ___. (spotykać)",a:["spotykalibyśmy"],e:"my: spotykalibyśmy."},
{q:"Gdybyś mnie zapytał, ___ ci prawdę. (powiedzieć, мужчина)",a:["powiedziałbym"],e:"ja: powiedziałbym."}]],
["Дайте совет","Выберите уместную реплику.",[
{q:"{Od tygodnia boli mnie ząb.}",o:["Na twoim miejscu poszedłbym do dentysty.","Szkoda, że jesteś dentystą.","Oby bolał cię ząb!"],e:"Совет: na twoim miejscu + условное наклонение."},
{q:"{Nie mogę znaleźć mieszkania.}",o:["Mógłbyś zapytać w agencji.","Musiałeś mieszkać.","Oby nie było mieszkania."],e:"mógłbyś — ты мог бы."},
{q:"{Jutro mam egzamin i bardzo się boję.}",o:["Radzę ci wcześnie pójść spać.","Radzę ci późno wracać z imprezy.","Radzę cię spać."],e:"radzić komu? — ci."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Если бы я знал, сказал бы тебе. (мужчина)",w:["Gdybym wiedział, powiedziałbym ci."],e:"Обе части — условные."},
{q:"Если сдам экзамен, пойдём на ужин.",w:["Jeśli zdam egzamin, pójdziemy na kolację."],e:"Реальное условие: будущее время."},
{q:"На твоём месте я бы отдохнула. (женщина)",w:["Na twoim miejscu odpoczęłabym."],e:"odpoczęła + bym."}]]],
em:["Грамматика: преобразуйте предложение","Перепишите предложение, сохранив смысл. Начало дано. Такое задание есть на экзамене B1.",[
{q:"Nie mam czasu, więc nie czytam książek. (мужчина) → Gdybym miał czas, …",a:["Gdybym miał czas, czytałbym książki","czytałbym książki"],e:"Отрицание исчезает, поэтому книги — в винительном: książki."},
{q:"Pada deszcz, więc nie pójdziemy na spacer. (группа с мужчиной) → Gdyby nie padał deszcz, …",a:["Gdyby nie padał deszcz, poszlibyśmy na spacer","poszlibyśmy na spacer"],e:"my: poszlibyśmy."},
{q:"Ewa nie zna angielskiego, więc nie dostanie tej pracy. → Gdyby Ewa znała angielski, …",a:["Gdyby Ewa znała angielski, dostałaby tę pracę","dostałaby tę pracę"],e:"Без отрицания: tę pracę."},
{q:"Radzę ci iść do lekarza. (женщина) → Na twoim miejscu …",a:["Na twoim miejscu poszłabym do lekarza","poszłabym do lekarza"],e:"poszła + bym."}]],
v:["gdyby|если бы","jeśli|если","jeżeli|если","czy|ли; или","na twoim miejscu|на твоём месте","radzić|советовать","rada|совет","szkoda, że|жаль, что","marzenie|мечта","marzyć o|мечтать о","próbować|пробовать, пытаться","zdać egzamin|сдать экзамен","zmienić|изменить, сменить","możliwy|возможный","chętnie|охотно","przecież|ведь, же","wyglądać na|выглядеть (каким)","zapisać się|записаться","siła|сила","dawno|давно"]},

{t:"Говорят, что",g:"После урока Вы сможете пересказать чужие слова, передать просьбу и выразить цель.",
th:`<section><h2>Пересказ: że</h2><p>Утверждение вводит союз {że}. Время не меняется, меняется только лицо: {Anna mówi: «Jestem chora».} — {Anna mówi, że jest chora.} {Tomek powiedział: «Zadzwonię jutro».} — {Tomek powiedział, że zadzwoni jutro.}</p>
<p>Глаголы речи: {mówić}, {powiedzieć}, {twierdzić} — утверждать, {wyjaśnić} — объяснить, {obiecać} — обещать, {przypomnieć} — напомнить, {odpowiedzieć} — ответить, {dodać} — добавить.</p></section>
<section><h2>Пересказ вопроса</h2><table><tr><th>Вопрос</th><th>Пересказ</th></tr><tr><td>{Masz czas?}</td><td>{Zapytała, czy mam czas.}</td></tr><tr><td>{Gdzie pan mieszka?}</td><td>{Zapytał, gdzie mieszkam.}</td></tr><tr><td>{Kiedy wrócisz?}</td><td>{Zapytała, kiedy wrócę.}</td></tr></table></section>
<section><h2>Просьба, желание, цель: żeby</h2><p>Союз {żeby} присоединяет окончание лица, а глагол стоит в форме на -ł.</p>
<table><tr><th>Кто</th><th>Союз</th><th>Пример</th></tr><tr><td>ja</td><td>żebym</td><td>{Mama chce, żebym zadzwonił.}</td></tr><tr><td>ty</td><td>żebyś</td><td>{Proszę, żebyś przyszła punktualnie.}</td></tr><tr><td>on, ona, pan</td><td>żeby</td><td>{Powiedz mu, żeby poczekał.}</td></tr><tr><td>my</td><td>żebyśmy</td><td>{Szef prosił, żebyśmy zostali dłużej.}</td></tr><tr><td>wy</td><td>żebyście</td><td>{Chcę, żebyście odpoczęli.}</td></tr><tr><td>oni</td><td>żeby</td><td>{Napisz im, żeby przyjechali.}</td></tr></table>
<p>Если действующее лицо одно, после żeby ставят инфинитив: {Uczę się, żeby zdać egzamin.}</p></section>
<section><h2>Другие союзы для связной речи</h2><p>{ponieważ}, {bo} — потому что; {dlatego} — поэтому; {więc} — значит, так что; {chociaż}, {choć} — хотя; {jednak} — однако; {zanim} — прежде чем; {podczas gdy} — в то время как; {dopóki nie} — пока не; {ani… ani…} — ни… ни…; {zarówno… jak i…} — как… так и…</p><p>С {bo} предложение не начинают, с {ponieważ} — можно.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Сказал, чтобы я пришёл» — {Powiedział, żebym przyszedł}, окончание уходит в союз. «Żeby ja przyszedł» — ошибка.</p><p>«Говорят, что…» — {Mówi się, że…} или {Podobno…}: {Podobno będzie strajk.}</p><p>Перед {że}, {żeby}, {który}, {bo}, {ale} запятая нужна всегда.</p></div>`,
d:["Что сказала воспитательница",[["Michał","Dzwoniła pani z przedszkola. Pytała, czy odbierzemy Zosię wcześniej.","Звонила воспитательница из сада. Спрашивала, заберём ли мы Зосю пораньше."],["Julia","Coś się stało?","Что-то случилось?"],["Michał","Powiedziała, że Zosia źle się czuje i ma lekką gorączkę.","Сказала, что Зося плохо себя чувствует и у неё небольшая температура."],["Julia","Ojej! Prosiła, żebyśmy przyjechali od razu?","Ой! Просила, чтобы мы приехали сразу?"],["Michał","Tak, ale dodała, żebyśmy się nie denerwowali.","Да, но добавила, чтобы мы не волновались."],["Julia","Mam spotkanie o drugiej. Mógłbyś pojechać?","У меня встреча в два. Ты мог бы поехать?"],["Michał","Już powiedziałem szefowi, że muszę wyjść.","Я уже сказал начальнику, что должен уйти."],["Julia","Zadzwoń do przychodni i zapytaj, czy lekarz ma wolny termin.","Позвони в поликлинику и спроси, есть ли у врача свободное время."],["Michał","Dobrze. Po drodze kupię syrop, żeby nie wychodzić drugi raz.","Хорошо. По дороге куплю сироп, чтобы не выходить второй раз."],["Julia","Dziękuję. Napisz, co powiedział lekarz.","Спасибо. Напиши, что сказал врач."]]],
ex:[
["Że, czy или żeby?","Выберите союз.",[
{q:"Marta mówi, ___ jest zmęczona.",o:["że","żeby","czy"],e:"Пересказ утверждения."},
{q:"Zapytał, ___ mam dzieci.",o:["czy","że","żeby"],e:"Пересказ вопроса без вопросительного слова."},
{q:"Proszę, ___ pan podpisał dokument.",o:["żeby","że","czy"],e:"Просьба к другому лицу."},
{q:"Oszczędzamy, ___ kupić mieszkanie.",o:["żeby","że","ponieważ"],e:"Цель: żeby + инфинитив."},
{q:"Nie pamiętam, ___ zamknąłem drzwi.",o:["czy","że","żeby"],e:"«Не помню, закрыл ли» — czy."}]],
["Żebym, żebyś, żeby…","Впишите союз с нужным окончанием.",[
{q:"Lekarz chce, ___ odpoczywał. (ja)",a:["żebym"],e:"ja → żebym."},
{q:"Mama prosi, ___ kupiła chleb. (ty)",a:["żebyś"],e:"ty → żebyś."},
{q:"Kierownik prosił, ___ przyszli wcześniej. (my)",a:["żebyśmy"],e:"my → żebyśmy."},
{q:"Powiedz Adamowi, ___ zadzwonił. (on)",a:["żeby"],e:"on → żeby."},
{q:"Zależy mi, ___ dobrze się bawili. (wy)",a:["żebyście"],e:"wy → żebyście."}]],
["Перескажите","Закончите предложение. Впишите часть после союза.",[
{q:"Ola: «Mam nową pracę». → Ola powiedziała, że …",a:["ma nową pracę"],e:"mam → ma."},
{q:"Jan: «Nie przyjdę». → Jan powiedział, że …",a:["nie przyjdzie"],e:"przyjdę → przyjdzie."},
{q:"Szef: «Czy pan rozumie?» → Szef zapytał, czy …",a:["rozumiem"],e:"pan rozumie → ja rozumiem."},
{q:"Rodzice: «Wrócimy w niedzielę». → Rodzice napisali, że …",a:["wrócą w niedzielę"],e:"wrócimy → wrócą."}]],
["Союзы","Выберите связку.",[
{q:"Poszedłem do pracy, ___ byłem chory.",o:["chociaż","ponieważ","dlatego"],e:"Вопреки: chociaż — хотя."},
{q:"Nie kupiłam butów, ___ były za drogie.",o:["bo","więc","chociaż"],e:"Причина: bo."},
{q:"Autobus się spóźnił, ___ pojechaliśmy taksówką.",o:["więc","ponieważ","że"],e:"Следствие: więc."},
{q:"Umyj ręce, ___ zaczniesz jeść.",o:["zanim","dopóki","jednak"],e:"zanim — прежде чем."},
{q:"Nie lubię ___ kawy, ani herbaty.",o:["ani","nie","albo"],e:"ani… ani… — ни… ни…"}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Он спросил, где я живу.",w:["Zapytał, gdzie mieszkam."],e:"Порядок слов как в обычном предложении."},
{q:"Я учусь, чтобы сдать экзамен.",w:["Uczę się, żeby zdać egzamin."],e:"Одно лицо — инфинитив."},
{q:"Скажи ему, чтобы он подождал.",w:["Powiedz mu, żeby poczekał."],e:"żeby + форма на -ł."}]]],
em:["Слушание: автоответчик","Прослушайте сообщение два раза и ответьте. Обратите внимание на просьбы: их вводит żeby.",[
{q:"Kto dzwoni?",o:["siostra Pawła","szefowa Pawła","sąsiadka Pawła"],e:"«Tu Kasia, twoja siostra»."},
{q:"Co powiedział tata?",o:["że przyjedzie w piątek","że jest chory","że nie przyjedzie"],e:"«Tata powiedział, że przyjedzie w piątek»."},
{q:"O co prosi mama?",o:["żeby Paweł odebrał tatę z dworca","żeby Paweł kupił bilety","żeby Paweł zadzwonił do lekarza"],e:"«Mama prosi, żebyś odebrał go z dworca»."},
{q:"Dlaczego Kasia nie może pojechać na dworzec?",o:["bo pracuje do wieczora","bo zepsuł się jej samochód","bo wyjeżdża"],e:"«W piątek pracuję do ósmej wieczorem»."}],
{hear:"Cześć, Paweł, tu Kasia, twoja siostra. Nie odbierasz, więc nagrywam wiadomość. Tata powiedział, że przyjedzie w piątek, a nie w sobotę. Mama prosi, żebyś odebrał go z dworca, bo będzie miał ciężką walizkę. Pociąg przyjeżdża o siedemnastej piętnaście. Ja niestety nie mogę, ponieważ w piątek pracuję do ósmej wieczorem. Oddzwoń, żebym wiedziała, czy wszystko jest jasne. Pa!"}],
v:["że|что (союз)","żeby|чтобы","ponieważ|потому что","dlatego|поэтому","więc|поэтому, так что","chociaż|хотя","jednak|однако","zanim|прежде чем","ani… ani…|ни… ни…","podobno|говорят, будто бы","obiecać|обещать","przypomnieć|напомнить","wyjaśnić|объяснить","zapytać|спросить","odpowiedzieć|ответить","dodać|добавить","wiadomość|сообщение","odebrać|забрать; ответить на звонок","oddzwonić|перезвонить","przychodnia|поликлиника"]},

{t:"Нужно и можно",g:"После урока Вы сможете понимать правила и запреты и говорить обобщённо, без подлежащего.",
th:`<section><h2>Слова вместо лица</h2><table><tr><th>Слово</th><th>Значение</th><th>Пример</th></tr><tr><td>{trzeba}</td><td>нужно</td><td>{Trzeba kupić bilet.}</td></tr><tr><td>{można}</td><td>можно</td><td>{Tu można płacić kartą.}</td></tr><tr><td>{nie można}</td><td>нельзя, невозможно</td><td>{Nie można otworzyć drzwi.}</td></tr><tr><td>{wolno}, {nie wolno}</td><td>разрешено, запрещено</td><td>{Nie wolno palić.}</td></tr><tr><td>{należy}</td><td>следует (официально)</td><td>{Należy zachować ciszę.}</td></tr><tr><td>{warto}</td><td>стоит, имеет смысл</td><td>{Warto zobaczyć ten film.}</td></tr><tr><td>{powinno się}</td><td>следует</td><td>{Powinno się jeść owoce.}</td></tr></table>
<p>Все они требуют инфинитива и не называют, кто действует.</p></section>
<section><h2>Прошедшее и будущее</h2><p>{trzeba było}, {trzeba będzie}; {można było}, {można będzie}; {warto było}, {warto będzie}. А {należy} даёт {należało}: {Należało zadzwonić wcześniej.}</p></section>
<section><h2>Robi się: так делают</h2><p>Частица się превращает фразу в обобщённую: {Jak to się robi?} — Как это делается? {W Polsce obiad je się po południu.} — В Польше обедают после полудня. {Mówi się, że…} — Говорят, что… {Jak się pisze to słowo?} — Как пишется это слово?</p><p>Глагол стоит в третьем лице единственного числа, предмет — в винительном: {Bilety kupuje się w automacie.}, {Tę książkę czyta się szybko.}</p></section>
<section><h2>Формы на -no и -to</h2><p>Встречаются в новостях и объявлениях: действие совершили люди, но кто — неважно. {Zbudowano nowy most.} — Построили новый мост. {Otwarto przychodnię.} — Открыли поликлинику. {Znaleziono klucze.} — Нашли ключи.</p><p>Предмет стоит в винительном: {Zamknięto ulicę Długą.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Мне нужно» — {muszę} или {potrzebuję}, а не «mi trzeba». {Muszę wyjść.}, {Potrzebuję pomocy.}</p><p>{Wolno} значит и «разрешено», и «медленно»: {Tu nie wolno parkować}, {Jedź wolno!}</p><p>Глагола jest после {trzeba} и {można} в настоящем времени нет.</p></div>`,
d:["Правила в новом доме",[["Dozorca","Pan jest nowym lokatorem? Powiem panu, co i jak.","Вы новый жилец? Расскажу Вам, что и как."],["Taras","Bardzo proszę. Gdzie wyrzuca się śmieci?","Пожалуйста. Куда выбрасывают мусор?"],["Dozorca","Na podwórku. Trzeba je segregować: szkło, papier, plastik i reszta.","Во дворе. Его нужно сортировать: стекло, бумага, пластик и остальное."],["Taras","A czy można tu parkować?","А здесь можно парковаться?"],["Dozorca","Na podwórku nie wolno, tylko na ulicy.","Во дворе нельзя, только на улице."],["Taras","Rozumiem. A rower?","Понятно. А велосипед?"],["Dozorca","Rowerów nie powinno się zostawiać na klatce. Jest rowerownia w piwnicy.","Велосипеды не следует оставлять в подъезде. Есть велокомната в подвале."],["Taras","Świetnie. Czy są jakieś godziny ciszy?","Отлично. Есть часы тишины?"],["Dozorca","Od dwudziestej drugiej do szóstej. Należy wtedy zachować ciszę.","С двадцати двух до шести. В это время следует соблюдать тишину."],["Taras","Oczywiście. Dziękuję za informacje.","Конечно. Спасибо за информацию."],["Dozorca","I warto poznać sąsiadów. To mili ludzie.","И стоит познакомиться с соседями. Приятные люди."]]],
ex:[
["Безличное слово","Выберите слово по смыслу.",[
{q:"W samolocie nie ___ palić.",o:["wolno","warto","trzeba"],e:"Запрет: nie wolno."},
{q:"Żeby wejść do muzeum, ___ kupić bilet.",o:["trzeba","wolno","nie warto"],e:"Необходимость: trzeba."},
{q:"Ten film jest świetny, ___ go zobaczyć.",o:["warto","nie wolno","nie można"],e:"Рекомендация: warto."},
{q:"Po wypełnieniu formularza ___ złożyć podpis.",o:["należy","warto się","wolno się"],e:"Официальная инструкция: należy."},
{q:"Drzwi są zepsute, nie ___ ich otworzyć.",o:["można","warto","trzeba"],e:"Невозможность: nie można."}]],
["Надписи","Что означает надпись?",[
{q:"{Nie dotykać eksponatów!}",o:["Экспонаты нельзя трогать.","Экспонаты нельзя снимать.","Экспонаты продаются."],e:"dotykać — трогать."},
{q:"{Zabrania się wstępu osobom nieupoważnionym.}",o:["Посторонним вход запрещён.","Вход только по билетам.","Вход бесплатный для всех."],e:"zabrania się — запрещается, wstęp — вход."},
{q:"{Należy odebrać numerek przy wejściu.}",o:["У входа надо взять талон.","Номер кабинета указан на двери.","Верните талон у выхода."],e:"odebrać numerek — получить талон."},
{q:"{Prosi się o niewprowadzanie psów.}",o:["С собаками просят не входить.","Собак просят выгуливать здесь.","Собаки должны быть на поводке."],e:"niewprowadzanie — отказ от того, чтобы вводить."}]],
["Прошедшее и будущее","Впишите пропущенное слово.",[
{q:"Wczoraj trzeba ___ czekać dwie godziny. (прошлое)",a:["było"],e:"trzeba było."},
{q:"Jutro trzeba ___ wstać wcześnie. (будущее)",a:["będzie"],e:"trzeba będzie."},
{q:"Warto ___ tam pojechać, wróciliśmy zachwyceni.",a:["było"],e:"warto było — стоило."},
{q:"Od maja można ___ płacić telefonem.",a:["będzie"],e:"można będzie."}]],
["-no, -to","Поставьте глагол в безличную форму прошедшего времени.",[
{q:"W zeszłym roku ___ nową szkołę. (zbudować)",a:["zbudowano"],e:"zbudować → zbudowano."},
{q:"___ ulicę Lipową. (zamknąć)",a:["zamknięto"],e:"zamknąć → zamknięto."},
{q:"___ portfel z dokumentami. (znaleźć)",a:["znaleziono"],e:"znaleźć → znaleziono."},
{q:"Na zebraniu ___ o cenach. (rozmawiać)",a:["rozmawiano"],e:"rozmawiać → rozmawiano."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Как пишется это слово?",w:["Jak się pisze to słowo?","Jak to słowo się pisze?"],e:"się + третье лицо."},
{q:"Здесь нельзя парковаться.",w:["Tu nie wolno parkować.","Nie wolno tu parkować."],e:"nie wolno + инфинитив."},
{q:"Стоит учиться каждый день.",w:["Warto uczyć się codziennie.","Warto się uczyć codziennie.","Warto codziennie się uczyć.","Warto codziennie uczyć się."],e:"warto + инфинитив."}]]],
em:["Чтение: правила бассейна","Прочитайте регламент и оцените утверждения. В таких текстах решают слова wolno, należy, tylko, wyłącznie.",[
{q:"Dziecko w wieku dziesięciu lat może wejść samo.",f:["TAK","NIE"],c:1,e:"«Dzieci do lat 13 — wyłącznie pod opieką dorosłych»."},
{q:"Przed wejściem do wody trzeba wziąć prysznic.",f:["TAK","NIE"],c:0,e:"«Należy skorzystać z prysznica»."},
{q:"Na terenie basenu można jeść w kawiarni.",f:["TAK","NIE"],c:0,e:"«Jeść i pić wolno wyłącznie w kawiarni»."},
{q:"Za zgubiony kluczyk płaci się 50 zł.",f:["TAK","NIE"],c:0,e:"«Za zgubienie kluczyka pobiera się opłatę 50 zł»."},
{q:"Ostatnie bilety sprzedaje się o 22.00.",f:["TAK","NIE"],c:1,e:"«Kasę zamyka się godzinę przed końcem», то есть в 21.00."}],
"Regulamin pływalni «Delfin». Pływalnia jest czynna codziennie od 7.00 do 22.00, a kasę zamyka się godzinę przed końcem. Dzieci do lat 13 mogą przebywać na basenie wyłącznie pod opieką dorosłych. Przed wejściem do wody należy skorzystać z prysznica. Obowiązuje strój kąpielowy i czepek. Nie wolno biegać ani skakać do wody. Jeść i pić wolno wyłącznie w kawiarni na pierwszym piętrze. Za zgubienie kluczyka do szafki pobiera się opłatę 50 zł. Za rzeczy pozostawione w szatni pływalnia nie odpowiada."],
v:["trzeba|нужно","można|можно","nie wolno|запрещено","należy|следует","warto|стоит, имеет смысл","zakaz|запрет","regulamin|правила, регламент","obowiązywać|действовать (о правиле)","wyłącznie|исключительно","cisza|тишина","śmieci|мусор","segregować|сортировать","podwórko|двор","piwnica|подвал","klatka schodowa|подъезд, лестница","wstęp|вход, доступ","opieka|присмотр, забота","czynny|открыт, работает","zachować|сохранить, соблюсти","zgubić|потерять"]},

{t:"Числа без ошибок",g:"После урока Вы сможете верно называть количество людей, даты, годы и дроби.",
th:`<section><h2>Два: пять разных слов</h2><table><tr><th>О ком</th><th>Форма</th><th>Пример</th></tr><tr><td>мужчины</td><td>dwaj или dwóch</td><td>{dwaj panowie są}, {dwóch panów jest}</td></tr><tr><td>женщины</td><td>dwie</td><td>{dwie panie są}</td></tr><tr><td>предметы мужского и среднего рода</td><td>dwa</td><td>{dwa domy}, {dwa okna}</td></tr><tr><td>дети, смешанная пара</td><td>dwoje</td><td>{dwoje dzieci}, {dwoje ludzi}</td></tr></table>
<p>Дальше так же: {trzej} и {trzech}, {trzy}, {troje}; {czterej} и {czterech}, {cztery}, {czworo}; {pięciu}, {pięć}, {pięcioro}. После собирательных — родительный, глагол в единственном числе: {Troje dzieci czeka.}</p></section>
<section><h2>Числа склоняются</h2><table><tr><th>Падеж</th><th>2</th><th>3</th><th>5</th></tr><tr><td>именительный</td><td>{dwa}, {dwie}</td><td>{trzy}</td><td>{pięć}</td></tr><tr><td>родительный</td><td>{dwóch}</td><td>{trzech}</td><td>{pięciu}</td></tr><tr><td>дательный</td><td>{dwóm}</td><td>{trzem}</td><td>{pięciu}</td></tr><tr><td>творительный</td><td>{dwoma}, {dwiema}</td><td>{trzema}</td><td>{pięcioma}, {pięciu}</td></tr><tr><td>предложный</td><td>{dwóch}</td><td>{trzech}</td><td>{pięciu}</td></tr></table>
<p>Удобно: одна форма {pięciu} закрывает почти всё. Примеры: {od dwóch lat}, {po trzech dniach}, {przed pięcioma laty}, {z dwiema córkami}.</p></section>
<section><h2>Даты и годы</h2><p>«Какое число» — порядковое в родительном: {Dzisiaj jest pierwszego maja} или {pierwszy maja}; «какого числа» — {pierwszego maja}.</p>
<p>В годах склоняют только десятки и единицы: {rok dwa tysiące dwudziesty siódmy}, {w dwa tysiące dwudziestym siódmym roku}; {w tysiąc dziewięćset dziewięćdziesiątym roku}.</p></section>
<section><h2>Дроби и приблизительность</h2><p>{pół godziny} — полчаса, {półtora roku} — полтора года, {półtorej godziny} — полтора часа (женский род), {ćwierć} — четверть, {jedna trzecia} — одна треть, {dwa i pół kilo} — два с половиной кило, {dwa przecinek pięć} — 2,5, {pięćdziesiąt procent} — 50 %.</p><p>{około dwudziestu osób} — около двадцати человек, {ponad sto} — более ста, {prawie tysiąc} — почти тысяча.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Dwadzieścia jeden osób}, а не «osoba»: слово jeden в составных числах не склоняется и на существительное не влияет.</p><p>{Dwoje} — это не «двое мужчин». Двое мужчин — {dwóch mężczyzn}.</p><p>{Tysiąc}: 2000 — {dwa tysiące}, 5000 — {pięć tysięcy}.</p></div>`,
d:["Бронирование гостиницы",[["Recepcja","Hotel Pod Lipami, słucham?","Гостиница «Под липами», слушаю."],["Borys","Dzień dobry. Chciałbym zarezerwować pokój od trzeciego do siódmego sierpnia.","Добрый день. Я хотел бы забронировать номер с третьего по седьмое августа."],["Recepcja","Czyli cztery noce. Dla ilu osób?","То есть четыре ночи. На сколько человек?"],["Borys","Dla czterech: dwoje dorosłych i dwoje dzieci.","На четверых: двое взрослых и двое детей."],["Recepcja","W jakim wieku są dzieci?","Какого возраста дети?"],["Borys","Syn ma pięć lat, a córka półtora roku.","Сыну пять лет, а дочери полтора года."],["Recepcja","Mamy pokój rodzinny za czterysta dwadzieścia złotych za noc.","У нас есть семейный номер за четыреста двадцать злотых за ночь."],["Borys","Ze śniadaniem?","С завтраком?"],["Recepcja","Tak, dzieci do trzech lat jedzą bezpłatnie.","Да, дети до трёх лет едят бесплатно."],["Borys","Doskonale. Przyjedziemy około piętnastej.","Прекрасно. Мы приедем около пятнадцати."],["Recepcja","Doba hotelowa zaczyna się o czternastej, więc pokój będzie gotowy.","Расчётные сутки начинаются в четырнадцать, так что номер будет готов."]]],
ex:[
["Два, две, двое","Выберите форму.",[
{q:"Mam ___ córki.",o:["dwie","dwa","dwoje"],e:"Женский род: dwie."},
{q:"W pokoju są ___ okna.",o:["dwa","dwie","dwoje"],e:"Средний род: dwa."},
{q:"Oni mają ___ dzieci.",o:["dwoje","dwa","dwie"],e:"Дети: dwoje."},
{q:"___ panów czeka na korytarzu.",o:["Dwóch","Dwaj","Dwa"],e:"panów czeka — конструкция с dwóch."},
{q:"___ koledzy przyszli wcześniej.",o:["Trzej","Trzech","Troje"],e:"koledzy przyszli — конструкция с trzej."}]],
["Число в падеже","Напишите число словом в нужной форме.",[
{q:"Mieszkam tu od ___ lat. (2)",a:["dwóch"],e:"Родительный: dwóch."},
{q:"Wrócę po ___ dniach. (3)",a:["trzech"],e:"Предложный: trzech."},
{q:"Sklep jest czynny do ___. (godzina 20)",a:["dwudziestej"],e:"Час — порядковое: do dwudziestej."},
{q:"Rozmawiałem z ___ osobami. (4)",a:["czterema"],e:"Творительный: czterema."},
{q:"Spotkanie dla ___ osób. (5)",a:["pięciu"],e:"Родительный: pięciu."}]],
["Даты и годы","Выберите правильное чтение.",[
{q:"Urodziłem się 21.06.1990. Какого числа?",o:["dwudziestego pierwszego czerwca","dwadzieścia jeden czerwiec","dwudziesty pierwszy czerwcu"],e:"Оба числа порядковые, в родительном."},
{q:"w 2027 roku",o:["w dwa tysiące dwudziestym siódmym roku","w dwutysięcznym dwadzieścia siedem roku","w dwa tysiące dwadzieścia siedem roku"],e:"Склоняются десятки и единицы."},
{q:"1,5 godziny",o:["półtorej godziny","półtora godziny","pół godziny"],e:"Женский род: półtorej."},
{q:"1,5 roku",o:["półtora roku","półtorej roku","pół roku"],e:"Мужской род: półtora."}]],
["Запишите цифрами","Прослушайте и выберите число.",[
{hear:"W badaniu wzięło udział dwa tysiące trzysta czterdzieści osób.",q:"Сколько участников?",o:["2340","2314","3240"],e:"czterdzieści — 40, czternaście — 14."},
{hear:"Bilet kosztuje sto dziewiętnaście złotych pięćdziesiąt groszy.",q:"Сколько стоит билет?",o:["119,50 zł","190,50 zł","119,15 zł"],e:"dziewiętnaście — 19."},
{hear:"Proszę dzwonić pod numer sześćset dwanaście, trzysta czterdzieści, pięćset siedem.",q:"Какой номер?",o:["612 340 507","620 340 507","612 314 570"],e:"Номера читают тройками."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Я живу в Польше полтора года.",w:["Mieszkam w Polsce od półtora roku.","Od półtora roku mieszkam w Polsce."],e:"od półtora roku."},
{q:"На встречу пришло около двадцати человек.",w:["Na spotkanie przyszło około dwudziestu osób.","Około dwudziestu osób przyszło na spotkanie."],e:"Глагол в единственном числе среднего рода."},
{q:"Сегодня пятое марта.",w:["Dzisiaj jest piąty marca."],e:"Верно и Dzisiaj jest piątego marca."}]]],
em:["Грамматика: числа в тексте","Прочитайте заметку и выберите форму для каждого пропуска.",[
{q:"(1)",o:["dwudziestego","dwudziesty","dwadzieścia"],e:"Какого числа? — родительный порядкового."},
{q:"(2)",o:["pięciu","pięć","pięcioro"],e:"Мужчины: pięciu strażaków."},
{q:"(3)",o:["troje","trzy","trzech"],e:"Дети: troje dzieci."},
{q:"(4)",o:["uratowano","uratowali","uratowany"],e:"Безличная форма: действовали неназванные люди."},
{q:"(5)",o:["dwóch","dwa","dwoma"],e:"po + предложный: po dwóch godzinach."},
{q:"(6)",o:["tysięcy","tysiące","tysiąc"],e:"piętnaście + родительный: tysięcy."}],
"Do pożaru doszło (1)… kwietnia w kamienicy przy ulicy Szkolnej. Na miejsce przyjechało (2)… strażaków. W mieszkaniu na drugim piętrze była matka i (3)… dzieci. Wszystkich (4)… i zabrano do szpitala na badania. Pożar ugaszono po (5)… godzinach. Straty wynoszą piętnaście (6)… złotych."],
v:["dwoje|двое (дети, мужчина и женщина)","troje|трое (так же)","półtora|полтора","półtorej|полторы, полтора (ж. р.)","ćwierć|четверть","połowa|половина","około|около","ponad|более, свыше","prawie|почти","tysiąc|тысяча","procent|процент","liczba|число","ilość|количество","rok|год","wiek|возраст; век","zarezerwować|забронировать","doba|сутки","bezpłatnie|бесплатно","gotowy|готовый","badanie|исследование, обследование"]},

{t:"Причастия и страдательный залог",g:"После урока Вы сможете читать новости и объявления, где всё сделано, открыто и отменено.",
th:`<section><h2>Делающий: -ący, -ąca, -ące</h2><p>Берём форму они и добавляем -cy: czytają — {czytający}, pracują — {pracujący}, mówią — {mówiący}. Склоняется как прилагательное: {osoby mówiące po polsku}, {dla pracujących rodziców}. Равносильно który: {człowiek, który czeka} — {czekający człowiek}.</p></section>
<section><h2>Сделанный: -ny, -ony, -ty</h2><table><tr><th>Окончание</th><th>Инфинитив</th><th>Пример</th></tr><tr><td>-any</td><td>-ać, -eć</td><td>{napisany}, {sprzedany}, {widziany}</td></tr><tr><td>-ony</td><td>-ić, -yć, -ść, -źć</td><td>{zrobiony}, {zapłacony}, {znaleziony}</td></tr><tr><td>-ty</td><td>-ąć, короткие основы</td><td>{zamknięty}, {otwarty}, {umyty}, {zajęty}</td></tr></table>
<p>Лично-мужская форма: {zaproszony — zaproszeni}, {zmęczony — zmęczeni}.</p></section>
<section><h2>Страдательный залог</h2><table><tr><th></th><th>Процесс: być</th><th>Результат: zostać</th></tr><tr><td>настоящее</td><td>{Dom jest budowany.}</td><td>—</td></tr><tr><td>прошедшее</td><td>{Dom był budowany.}</td><td>{Dom został zbudowany.}</td></tr><tr><td>будущее</td><td>{Dom będzie budowany.}</td><td>{Dom zostanie zbudowany.}</td></tr></table>
<p>Кем — {przez} и винительный: {Książka została napisana przez znaną autorkę.} Формы: {został}, {została}, {zostało}, {zostali}, {zostały}.</p></section>
<section><h2>Делая: -ąc</h2><p>Одновременное действие того же лица: {Czekając na autobus, czytałam książkę.} — Ожидая автобус, я читала книгу. Форма неизменяемая. {Nie znając języka, trudno znaleźć pracę.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Русское «книга написана автором» — {przez autora}, а не «autorem».</p><p>{Zostać} многолик: {Zostałem w domu} — остался, {Został lekarzem} — стал, {Został zaproszony} — был приглашён.</p><p>В деепричастном обороте действует то же лицо, что и в главной части. «Idąc do pracy, zadzwonił telefon» — ошибка: телефон на работу не шёл.</p></div>`,
d:["Новости района",[["Elżbieta","Czytałeś? Nasza biblioteka zostanie zamknięta.","Ты читал? Нашу библиотеку закроют."],["Marcin","Jak to, na stałe?","Как это, насовсем?"],["Elżbieta","Nie, na czas remontu. Będzie odnowiona do września.","Нет, на время ремонта. Её обновят к сентябрю."],["Marcin","A co z ludźmi pracującymi w bibliotece?","А что с людьми, работающими в библиотеке?"],["Elżbieta","Zostali przeniesieni do domu kultury.","Их перевели в дом культуры."],["Marcin","Skąd to wszystko wiesz?","Откуда ты всё это знаешь?"],["Elżbieta","Wracając z pracy, spotkałam dyrektorkę.","Возвращаясь с работы, я встретила директора."],["Marcin","Podobno na tej samej ulicy jest budowany nowy plac zabaw.","Говорят, на той же улице строят новую детскую площадку."],["Elżbieta","Tak, został zaprojektowany przez mieszkańców.","Да, его спроектировали жители."],["Marcin","Świetny pomysł! Kiedy zostanie otwarty?","Отличная идея! Когда откроют?"],["Elżbieta","W czerwcu, jeśli wszystko dobrze pójdzie.","В июне, если всё пойдёт хорошо."]]],
ex:[
["Причастие на -ący","Замените часть с który причастием.",[
{q:"osoba, która czeka → ___ osoba",a:["czekająca"],e:"czekają → czekający, женский род."},
{q:"dziecko, które śpi → ___ dziecko",a:["śpiące"],e:"śpią → śpiące, средний род."},
{q:"ludzie, którzy pracują → ___ ludzie",a:["pracujący"],e:"Лично-мужская форма: -ący."},
{q:"pan, który mówi → ___ pan",a:["mówiący"],e:"mówią → mówiący."}]],
["Причастие на -ny, -ony, -ty","Поставьте глагол в форму причастия.",[
{q:"Sklep jest ___. (zamknąć)",a:["zamknięty"],e:"-ąć → -ęty."},
{q:"List został ___ wczoraj. (napisać)",a:["napisany"],e:"-ać → -any."},
{q:"Rachunek jest już ___. (zapłacić)",a:["zapłacony"],e:"-ić → -ony."},
{q:"Portfel został ___ w parku. (znaleźć)",a:["znaleziony"],e:"znaleźć → znaleziony."},
{q:"Kawiarnia jest ___ do ósmej. (otworzyć)",a:["otwarta"],e:"otwarty, женский род: otwarta."}]],
["Być или zostać?","Выберите форму.",[
{q:"Most ___ zbudowany w 1905 roku.",o:["został","jest","będzie"],e:"Завершённое событие в прошлом: został."},
{q:"W tej chwili droga ___ remontowana.",o:["jest","została","zostanie"],e:"Процесс сейчас: jest."},
{q:"Wyniki ___ ogłoszone jutro.",o:["zostaną","zostały","są"],e:"Результат в будущем: zostaną."},
{q:"Goście ___ zaproszeni na ósmą.",o:["zostali","zostały","został"],e:"Лично-мужская форма: zostali."}]],
["Перестройте предложение","Из действительного залога — в страдательный. Впишите продолжение целиком.",[
{q:"Architekt zaprojektował dom. → Dom został …",a:["zaprojektowany przez architekta"],e:"przez + винительный: architekta."},
{q:"Policja zatrzymała kierowcę. → Kierowca został …",a:["zatrzymany przez policję"],e:"policja → przez policję."},
{q:"Lekarz zbadał pacjentkę. → Pacjentka została …",a:["zbadana przez lekarza"],e:"Женский род: zbadana."}]],
["Деепричастие на -ąc","Объедините действия. Впишите одно слово.",[
{q:"___ do pracy, słucham radia. (jechać)",a:["jadąc"],e:"jadą → jadąc."},
{q:"___ obiad, rozmawiała przez telefon. (gotować)",a:["gotując"],e:"gotują → gotując."},
{q:"Nie ___ adresu, nie mogliśmy go znaleźć. (znać)",a:["znając"],e:"znają → znając."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Новая школа будет открыта в сентябре.",w:["Nowa szkoła zostanie otwarta we wrześniu.","We wrześniu zostanie otwarta nowa szkoła."],e:"zostanie + otwarta."},
{q:"Фильм был снят известным режиссёром.",w:["Film został nakręcony przez znanego reżysera."],e:"nakręcić film — снять фильм."}]]],
em:["Чтение: короткие новости","Прочитайте сообщения и выберите верное утверждение. На экзамене первое задание по чтению построено так же.",[
{q:"{Z powodu awarii tramwaje linii 5 i 8 zostały skierowane na inną trasę. Utrudnienia potrwają do wieczora.}",o:["Tramwaje jeżdżą inaczej niż zwykle.","Tramwaje nie jeżdżą do jutra.","Linia 5 została zlikwidowana."],e:"skierowane na inną trasę — направлены по другому маршруту."},
{q:"{Zaginął pies wabiący się Bursztyn. Dla znalazcy przewidziana jest nagroda.}",o:["Ktoś szuka swojego psa.","Ktoś znalazł psa.","Ktoś sprzedaje psa."],e:"zaginął — пропал; znalazca — нашедший."},
{q:"{Bilety zakupione na odwołany koncert można zwrócić w kasie do końca miesiąca.}",o:["Koncert się nie odbędzie.","Koncert odbędzie się pod koniec miesiąca.","Biletów nie można oddać."],e:"odwołany — отменённый."},
{q:"{Osoby posiadające kartę mieszkańca wchodzą do muzeum bezpłatnie w każdy czwartek.}",o:["W czwartki mieszkańcy z kartą nie płacą.","W czwartki muzeum jest zamknięte.","Karta mieszkańca jest płatna w czwartki."],e:"bezpłatnie — бесплатно."},
{q:"{Zajęcia prowadzone przez panią Lis przeniesiono do sali 12.}",o:["Zmieniło się miejsce zajęć.","Zmieniła się nauczycielka.","Zajęcia zostały odwołane."],e:"przeniesiono — перенесли."}]],
v:["zostać|остаться; стать","otwarty|открытый","zamknięty|закрытый","zbudować|построить","budowa|стройка","wynik|результат","ogłosić|объявить","mieszkaniec|житель","awaria|авария, поломка","utrudnienie|затруднение","nagroda|награда","zaginąć|пропасть","zatrzymać|остановить, задержать","przenieść|перенести","dyrektor|директор","biblioteka|библиотека","na stałe|навсегда, постоянно","z powodu|из-за","trasa|маршрут","odbyć się|состояться"]},

{t:"Письмо",g:"После урока Вы сможете написать личное и официальное письмо, объявление и рассказ нужного объёма.",
th:`<section><h2>Что ждёт на экзамене</h2><p>Вам дадут три набора, Вы выбираете один и пишете оба текста из него: короткий на 25–40 слов (SMS, объявление, поздравление, приглашение) и длинный на 160–175 слов (письмо, рассказ, описание, отзыв, сочинение). На всё — 75 минут.</p>
<table><tr><th>Критерий</th><th>Баллы</th><th>На что смотрят</th></tr><tr><td>Выполнение задания</td><td>0–10</td><td>все пункты, жанр, объём, логика</td></tr><tr><td>Языковые средства</td><td>0–10</td><td>разнообразие слов и конструкций</td></tr><tr><td>Правильность</td><td>0–10</td><td>грамматика, орфография, пунктуация</td></tr></table></section>
<section><h2>Личное и официальное</h2><table><tr><th></th><th>Личное</th><th>Официальное</th></tr><tr><td>обращение</td><td>{Droga Aniu!}, {Cześć, Marku!}</td><td>{Szanowna Pani,}, {Szanowni Państwo,}</td></tr><tr><td>начало</td><td>{Dziękuję za Twój list.}, {Co u Ciebie słychać?}</td><td>{Piszę w sprawie…}, {Zwracam się z prośbą o…}</td></tr><tr><td>конец</td><td>{Czekam na odpowiedź.}, {Napisz szybko!}</td><td>{Będę wdzięczny za odpowiedź.}</td></tr><tr><td>подпись</td><td>{Pozdrawiam}, {Ściskam}, {Całuję}</td><td>{Z poważaniem}</td></tr></table>
<p>В письмах местоимения адресата пишут с большой буквы: {Ty}, {Ciebie}, {Twój}, {Pan}, {Pani}, {Państwo}. После обращения с запятой текст начинают с маленькой буквы, после восклицательного знака — с большой.</p></section>
<section><h2>Звательный падеж</h2><p>{Anna — Anno!}, {Ania — Aniu!}, {Kasia — Kasiu!}, {Marek — Marku!}, {Tomek — Tomku!}, {Piotr — Piotrze!}, {mama — mamo!}, {pan — panie!}, {pani — pani!}</p></section>
<section><h2>Связки, которые держат рассказ</h2><p>Начало: {pewnego dnia} — однажды, {na początku} — сначала. Развитие: {najpierw} — сперва, {potem}, {następnie} — затем, {tymczasem} — тем временем, {nagle} — вдруг. Конец: {w końcu}, {na szczęście} — к счастью, {od tamtej pory} — с тех пор. Мнение: {moim zdaniem} — по-моему, {uważam, że}, {z jednej strony… z drugiej strony…}, {podsumowując} — подводя итог.</p>
<p>План на 170 слов: вступление 30, основная часть 110 в двух абзацах, завершение 30. Пять минут на план, десять на проверку.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Проверяйте последними именно эти места: хвостики ą, ę; {ł} вместо l; {ó} и {u}; {rz} и {ż}; запятую перед {że}, {który}, {żeby}; род глагола в прошедшем времени.</p><p>Не пишите о себе то в мужском, то в женском роде. Слово «я» в начале каждой фразы выдаёт перевод: {Ja} почти всегда лишнее.</p></div>`,
d:["Подруга проверяет письмо",[["Sasza","Mogłabyś sprawdzić mój list? Jutro muszę go wysłać.","Ты могла бы проверить моё письмо? Завтра мне нужно его отправить."],["Dorota","Jasne. Do kogo piszesz?","Конечно. Кому пишешь?"],["Sasza","Do administracji budynku, w sprawie hałasu.","В управление дома, по поводу шума."],["Dorota","To dlaczego zaczynasz od «Cześć»? Napisz «Szanowni Państwo».","Тогда почему начинаешь с «Cześć»? Напиши «Szanowni Państwo»."],["Sasza","Racja. A dalej?","Верно. А дальше?"],["Dorota","Dalej jest dobrze, ale brakuje konkretnej prośby.","Дальше хорошо, но не хватает конкретной просьбы."],["Sasza","Może: «Proszę o rozwiązanie tego problemu»?","Может: «Прошу решить эту проблему»?"],["Dorota","Świetnie. I dodaj daty, kiedy było głośno.","Отлично. И добавь даты, когда было шумно."],["Sasza","A na końcu «pozdrawiam»?","А в конце «pozdrawiam»?"],["Dorota","W liście oficjalnym lepiej «z poważaniem».","В официальном письме лучше «z poważaniem»."]]],
ex:[
["Личное или официальное?","К какому письму относится фраза?",[
{q:"{Zwracam się z uprzejmą prośbą o informację.}",f:["личное","официальное"],c:1,e:"Стандартный официальный оборот."},
{q:"{Co u Ciebie słychać?}",f:["личное","официальное"],c:0,e:"«Как у тебя дела?»"},
{q:"{Będę wdzięczny za szybką odpowiedź.}",f:["личное","официальное"],c:1,e:"«Буду благодарен за скорый ответ»."},
{q:"{Ściskam Cię mocno!}",f:["личное","официальное"],c:0,e:"«Крепко обнимаю!»"}]],
["Обращение","Поставьте имя в звательный падеж.",[
{q:"Droga ___! (Ania)",a:["Aniu"],e:"Ласкательные на -ia: -iu."},
{q:"Drogi ___! (Marek)",a:["Marku"],e:"После k: -u, беглое e выпадает."},
{q:"Kochana ___! (mama)",a:["Mamo"],e:"-a → -o."},
{q:"Szanowny ___, (Pan)",a:["Panie"],e:"pan → panie."},
{q:"Drogi ___! (Piotr)",a:["Piotrze"],e:"r → rze."}]],
["Связки","Выберите слово.",[
{q:"Zgubiłem portfel. ___ ktoś go znalazł.",o:["Na szczęście","Niestety","Ponieważ"],e:"Хорошая новость: na szczęście."},
{q:"___ zjedliśmy śniadanie, a potem poszliśmy na plażę.",o:["Najpierw","W końcu","Jednak"],e:"najpierw… potem…"},
{q:"___ praca zdalna ma więcej zalet niż wad.",o:["Moim zdaniem","Mój zdanie","Od tamtej pory"],e:"moim zdaniem — по-моему."},
{q:"Czekaliśmy dwie godziny i ___ przyjechał autobus.",o:["w końcu","na początku","pewnego dnia"],e:"w końcu — наконец."}]],
["Найдите ошибку","Перепишите предложение без ошибки.",[
{q:"Dziękuję Pana za list.",a:["Dziękuję Panu za list"],e:"dziękować + дательный: Panu."},
{q:"Moja siostra jest bardzo miły.",a:["Moja siostra jest bardzo miła"],e:"siostra — женский род: miła."},
{q:"Wczoraj ja był w kinie. (мужчина)",a:["Wczoraj byłem w kinie"],e:"Лицо — в окончании: byłem."},
{q:"Proszę o pomocy.",a:["Proszę o pomoc"],e:"prosić o + винительный."}]],
["Короткий текст: объявление","Соберите объявление из фраз по порядку.",[
{q:"Продам велосипед в хорошем состоянии.",w:["Sprzedam rower w dobrym stanie."],e:"Объявления начинают с глагола: sprzedam, kupię, wynajmę."},
{q:"Цена по договорённости.",w:["Cena do uzgodnienia."],e:"do uzgodnienia — по согласованию."},
{q:"Подробности по телефону.",w:["Szczegóły podam przez telefon."],e:"szczegóły — подробности."}]]],
em:["Письмо: длинный текст","Напишите рассказ «Przygoda w podróży» («Приключение в поездке»). Расскажите, куда и с кем Вы ехали, что неожиданно случилось, как всё закончилось и чему научило. Объём — 160–175 слов, время — 50 минут.",null,null,
"Przygoda w podróży. W zeszłe wakacje postanowiłam pojechać z siostrą do Torunia. Kupiłyśmy bilety przez internet i w sobotę rano byłyśmy już na dworcu. Pociąg stał przy peronie, więc szybko wsiadłyśmy i zajęłyśmy miejsca przy oknie. Było bardzo wesoło: rozmawiałyśmy, jadłyśmy kanapki i oglądałyśmy zdjęcia. Po godzinie przyszedł konduktor. Spojrzał na nasze bilety i powiedział, że jedziemy w złym kierunku! Okazało się, że nasz pociąg stał przy tym samym peronie, ale po drugiej stronie. Na początku byłam zła, a siostra zaczęła się śmiać. Konduktor był bardzo uprzejmy i poradził nam, żebyśmy wysiadły na następnej stacji. Było to małe miasteczko nad jeziorem. Następny pociąg odjeżdżał dopiero za cztery godziny, dlatego poszłyśmy na spacer, a potem pływałyśmy w czystej, ciepłej wodzie. Spotkałyśmy też bardzo miłą starszą panią, która poczęstowała nas domowym ciastem z jabłkami. Do Torunia przyjechałyśmy wieczorem, zmęczone, ale szczęśliwe. Od tamtej pory zawsze dwa razy sprawdzam numer peronu i kierunek jazdy. Myślę jednak, że najlepsze wspomnienia to te, których nikt nie planował.",
["Есть название, вступление, событие, развязка и вывод","Время прошедшее, род глаголов одинаков во всём тексте","Использовано не меньше пяти связок: na początku, nagle, potem, na szczęście, w końcu","Есть хотя бы по одному предложению с że, który и żeby","Перед że, który, żeby, ale стоят запятые","Объём от 150 до 185 слов"]],
v:["list|письмо","odpowiedź|ответ","ogłoszenie|объявление","życzenia|поздравление, пожелания","szanowny|уважаемый","wdzięczny|благодарный","pozdrawiam|с приветом","pewnego dnia|однажды","najpierw|сперва","następnie|затем","na szczęście|к счастью","tymczasem|тем временем","od tamtej pory|с тех пор","moim zdaniem|по-моему","uważać, że|считать, что","z jednej strony|с одной стороны","zaleta|достоинство","wada|недостаток","szczegół|подробность","okazało się, że|оказалось, что"]},

{t:"Слушание",g:"После урока Вы будете знать, как устроен модуль, и потренируете все пять типов заданий.",
th:`<section><h2>Как устроен модуль</h2><table><tr><th>Задание</th><th>Что звучит</th><th>Что делать</th></tr><tr><td>1</td><td>короткие реплики, один раз</td><td>выбрать смысл или реакцию</td></tr><tr><td>2</td><td>короткие диалоги</td><td>понять, где, кто, о чём</td></tr><tr><td>3</td><td>интервью</td><td>ответить на вопросы, три варианта</td></tr><tr><td>4</td><td>информационный текст</td><td>TAK или NIE</td></tr><tr><td>5</td><td>высказывания нескольких людей</td><td>подобрать мнение к говорящему</td></tr></table><p>Всего пять заданий и 30 баллов. Точное распределение баллов меняется от сессии к сессии.</p></section>
<section><h2>До, во время и после</h2><p><b>До записи.</b> Прочитайте вопросы и подчеркните слова, которыми варианты различаются: числа, места, имена.</p><p><b>Первое прослушивание.</b> Ловите общий смысл и ставьте предварительный ответ карандашом.</p><p><b>Второе.</b> Проверяйте детали, особенно отрицания и числа. Не застревайте: пропустили — переходите к следующему вопросу.</p><p>Пустых ответов не оставляйте: в образцах экзамена штрафа за ошибку нет.</p></section>
<section><h2>Пять типовых ловушек</h2><table><tr><th>Ловушка</th><th>Пример</th></tr><tr><td>звучит слово из неверного варианта</td><td>{Chciałem kupić czerwoną, ale wziąłem niebieską.}</td></tr><tr><td>планы изменились</td><td>{Mieliśmy jechać w piątek, jednak pojedziemy w sobotę.}</td></tr><tr><td>похожие числа</td><td>{dwanaście} и {dwadzieścia}, {szesnaście} и {sześćdziesiąt}</td></tr><tr><td>скрытое отрицание</td><td>{Wcale nie było drogo.}, {Prawie nikt nie przyszedł.}</td></tr><tr><td>другое слово с тем же смыслом</td><td>{bezpłatny} и {za darmo}, {lekarz} и {doktor}</td></tr></table></section>
<section><h2>Слова-сигналы</h2><p>{jednak}, {ale}, {tylko że} — сейчас прозвучит главное. {Niestety} — план сорвался. {Na szczęście} — всё уладилось. {Właściwie} — «вообще-то», говорящий поправляет себя. {Zamiast} — вместо: {Zamiast do kina poszliśmy na spacer.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>В быстрой речи {trzeba} звучит как «тшэба», {w ogóle} — «вогуле», {jabłko} — «японко», {sześćset} — «шэйсэт». Слушайте польское радио хотя бы 15 минут в день: привыкание важнее словаря.</p><p>Голос в самоучителе синтетический и ровный. На экзамене говорят живые люди, иногда на фоне шума, поэтому тренируйтесь и на настоящих записях, например на образцах с сайта комиссии.</p></div>`,
d:["После экзамена",[["Alina","I jak ci poszło słuchanie?","Ну как у тебя прошло слушание?"],["Fedor","Lepiej, niż myślałem. Najtrudniejsze było pierwsze zadanie.","Лучше, чем я думал. Самым трудным было первое задание."],["Alina","To, które puszczają tylko raz?","То, которое включают только один раз?"],["Fedor","Tak. Jednego zdania w ogóle nie zrozumiałem.","Да. Одно предложение я вообще не понял."],["Alina","I co zrobiłeś?","И что ты сделал?"],["Fedor","Zaznaczyłem odpowiedź na wyczucie i słuchałem dalej.","Отметил ответ наугад и слушал дальше."],["Alina","Bardzo dobrze. Ja kiedyś się zatrzymałam i straciłam trzy pytania.","Очень хорошо. Я когда-то застряла и потеряла три вопроса."],["Fedor","Wywiad był za to całkiem łatwy.","Зато интервью было совсем лёгким."],["Alina","Bo wcześniej przeczytałeś pytania!","Потому что ты заранее прочитал вопросы!"],["Fedor","Właśnie. To najlepsza rada, jaką dostałem.","Именно. Это лучший совет, который я получил."]]],
ex:[
["Задание 1. Реплики","Слушайте один раз, как на экзамене, и выберите ответ.",[
{hear:"Niestety, wszystkie bilety są już wyprzedane.",q:"Co to znaczy?",o:["Nie ma już biletów.","Bilety są tanie.","Bilety będą jutro."],e:"wyprzedane — распроданы."},
{hear:"Miałam jechać z mężem, ale pojechałam z córką.",q:"Z kim pojechała ta kobieta?",o:["z córką","z mężem","sama"],e:"Miałam jechać — собиралась; планы изменились."},
{hear:"Czy mógłby pan ściszyć muzykę?",q:"O co prosi ta osoba?",o:["żeby było ciszej","żeby było głośniej","żeby włączyć radio"],e:"ściszyć — сделать тише."},
{hear:"Wcale nie jestem zmęczony, możemy iść dalej.",q:"Jak się czuje ten mężczyzna?",o:["dobrze","źle","jest chory"],e:"wcale nie — вовсе не."},
{hear:"Zamiast kawy poproszę herbatę.",q:"Co zamawia klient?",o:["herbatę","kawę","kawę i herbatę"],e:"zamiast — вместо."}]],
["Задание 2. Диалоги","Можно прослушать дважды. Определите место или тему.",[
{hear:"Proszę otworzyć szerzej. Czy tu boli?|Tak, bardzo, szczególnie kiedy piję coś zimnego.",q:"Gdzie są te osoby?",o:["u dentysty","w restauracji","w sklepie"],e:"«Откройте шире» и боль от холодного — стоматолог."},
{hear:"Ile waży ta paczka?|Prawie pięć kilo. Ma być priorytetem.|To będzie dwadzieścia osiem złotych.",q:"Gdzie toczy się rozmowa?",o:["na poczcie","na targu","na lotnisku"],e:"paczka, priorytet — почта."},
{hear:"Przepraszam za spóźnienie, uciekł mi autobus.|Nic nie szkodzi, zebranie jeszcze się nie zaczęło.",q:"Co się stało?",o:["Kobieta spóźniła się na autobus.","Zebranie już się skończyło.","Autobus miał wypadek."],e:"uciekł mi autobus — автобус ушёл у меня из-под носа."}]],
["Задание 3. Интервью","Прослушайте разговор с хозяйкой пекарни два раза.",[
{q:"Dlaczego pani Joanna otworzyła piekarnię?",o:["bo straciła pracę w banku","bo tak chcieli rodzice","bo wygrała pieniądze"],e:"«Bank, w którym pracowałam, został zamknięty»."},
{q:"O której zaczyna pracę?",o:["o trzeciej w nocy","o szóstej rano","o trzynastej"],e:"«O trzeciej w nocy»."},
{q:"Kto jej pomaga?",o:["mąż i dwóch pracowników","córka","nikt"],e:"«Mąż i dwóch pracowników»."},
{q:"Co jest dla niej najtrudniejsze?",o:["wczesne wstawanie","rozmowy z klientami","wysokie ceny"],e:"«Najtrudniej jest wstawać»."},
{q:"Jakie ma plany?",o:["chce prowadzić warsztaty dla dzieci","chce otworzyć drugi sklep","chce wrócić do banku"],e:"«Nie myślę o drugim sklepie… zapraszam dzieci na warsztaty»."}],
{hear:"Pani Joanno, dlaczego właśnie piekarnia?|To był przypadek. Przez dwanaście lat pracowałam w banku. Kiedy został zamknięty, pomyślałam, że zawsze lubiłam piec.|Rodzina się nie dziwiła?|Rodzice byli przeciwni, ale mąż od razu powiedział: spróbuj!|Jak wygląda pani dzień?|Zaczynam o trzeciej w nocy, a o szóstej otwieramy sklep. Pomaga mi mąż i dwóch pracowników.|Co jest najtrudniejsze?|Klienci są wspaniali. Najtrudniej jest wstawać, nawet po pięciu latach.|A plany? Może drugi sklep?|Nie, o drugim sklepie nie myślę. Od września chcę zapraszać dzieci na warsztaty pieczenia chleba."}],
["Задание 4. Информационный текст","Прослушайте объявление и отметьте TAK или NIE.",[
{q:"Festiwal trwa trzy dni.",f:["TAK","NIE"],c:0,e:"«Od piątku do niedzieli»."},
{q:"Za koncerty trzeba płacić.",f:["TAK","NIE"],c:1,e:"«Wstęp na wszystkie koncerty jest wolny», то есть бесплатный."},
{q:"Na festiwal można przyjechać samochodem i zaparkować w parku.",f:["TAK","NIE"],c:1,e:"«W parku nie ma parkingu»."},
{q:"Jeśli będzie padać, koncerty odbędą się w hali sportowej.",f:["TAK","NIE"],c:0,e:"«W razie deszczu… w hali sportowej»."}],
{hear:"Zapraszamy na Festiwal Muzyki Ludowej, który odbędzie się w Parku Miejskim od piątku do niedzieli. Wstęp na wszystkie koncerty jest wolny, płatne są tylko warsztaty tańca. Prosimy o korzystanie z komunikacji miejskiej, ponieważ w parku nie ma parkingu. W razie deszczu koncerty zostaną przeniesione do hali sportowej przy ulicy Szkolnej."}]],
em:["Задание 5: кто так думает?","Прослушайте трёх человек, которые говорят о жизни без автомобиля, и решите, кому принадлежит мнение. Один и тот же человек может подойти дважды.",[
{q:"Bez samochodu oszczędzam pieniądze.",f:["osoba 1","osoba 2","osoba 3"],c:0,e:"Первый: «zostaje mi w kieszeni pięćset złotych»."},
{q:"Na wsi nie da się żyć bez auta.",f:["osoba 1","osoba 2","osoba 3"],c:1,e:"Вторая: «autobus jeździ dwa razy dziennie»."},
{q:"Dzięki rowerowi jestem zdrowszy.",f:["osoba 1","osoba 2","osoba 3"],c:2,e:"Третий: «schudłem osiem kilo i nie choruję»."},
{q:"Czasami pożyczam samochód.",f:["osoba 1","osoba 2","osoba 3"],c:0,e:"Первый: «biorę auto na godziny»."}],
{hear:"Osoba pierwsza. Sprzedałem samochód rok temu i nie żałuję. Co miesiąc zostaje mi w kieszeni jakieś pięćset złotych. Kiedy muszę coś przewieźć, biorę auto na godziny.|Osoba druga. Łatwo tak mówić w mieście. U nas autobus jeździ dwa razy dziennie, a do lekarza mam piętnaście kilometrów. Bez samochodu nie dałabym rady.|Osoba trzecia. Przesiadłem się na rower i to była najlepsza decyzja. Schudłem osiem kilo i od dwóch lat nie choruję."}],
v:["słuchanie|слушание","nagranie|запись","zaznaczyć|отметить","pytanie|вопрос","zadanie|задание","wywiad|интервью","wcale nie|вовсе не","w ogóle|вообще","zamiast|вместо","właściwie|вообще-то","za darmo|бесплатно","bezpłatny|бесплатный","wyprzedany|распроданный","spóźnienie|опоздание","nic nie szkodzi|ничего страшного","zebranie|собрание","w razie|в случае","oszczędzać|экономить","żałować|жалеть","dać radę|справиться"]},

{t:"Чтение и грамматика",g:"После урока Вы освоите типовые задания двух модулей: подстановки, заголовки и преобразования.",
th:`<section><h2>Два модуля по 45 минут</h2><p><b>Чтение</b> — обычно пять заданий: короткие тексты с выбором, TAK/NIE, пропущенные предложения, заголовки к абзацам, выбор слова в тексте. <b>Грамматика</b> — восемь: формы имён, союзы, степени сравнения, глаголы, вопросы, преобразования, смешанный выбор, предлоги.</p><p>Распределите время: в чтении около восьми минут на задание, в грамматике около пяти. Последние пять минут оставьте на проверку.</p></section>
<section><h2>Пропущенные предложения</h2><p>Смотрите на стыки. Местоимение {ten}, {on}, {tam} указывает назад: значит, выше должно быть названо, о ком речь. Связка {jednak} требует противоречия, {dlatego} — причины, {potem} — предыдущего события. Число и род глагола тоже подсказывают.</p></section>
<section><h2>Вопрос к выделенному слову</h2><table><tr><th>Выделено</th><th>Вопрос</th></tr><tr><td>кого, что</td><td>{kogo?}, {co?}</td></tr><tr><td>чего, кого (родительный)</td><td>{czego?}, {kogo?}</td></tr><tr><td>кому, чему</td><td>{komu?}, {czemu?}</td></tr><tr><td>с кем, чем</td><td>{z kim?}, {czym?}</td></tr><tr><td>о ком, о чём</td><td>{o kim?}, {o czym?}</td></tr><tr><td>чей</td><td>{czyj?}, {czyja?}, {czyje?}</td></tr><tr><td>какой по качеству, который по счёту</td><td>{jaki?}, {który?}</td></tr><tr><td>где, куда, откуда</td><td>{gdzie?}, {dokąd?}, {skąd?}</td></tr></table>
<p>Пример: {Marta czeka na siostrę.} — {Na kogo czeka Marta?} Предлог переходит в вопрос.</p></section>
<section><h2>Предлоги и падежи: шпаргалка</h2><table><tr><th>Падеж</th><th>Предлоги</th></tr><tr><td>родительный</td><td>{do}, {od}, {z} (из), {bez}, {dla}, {u}, {obok}, {koło}, {podczas}, {z powodu}, {oprócz}</td></tr><tr><td>дательный</td><td>{dzięki}, {przeciwko}, {wbrew}</td></tr><tr><td>винительный</td><td>{przez}, {na} (куда), {w} (в какой день), {za} (через), {po} (за чем)</td></tr><tr><td>творительный</td><td>{z} (с), {przed}, {nad}, {pod}, {między}, {za} (где)</td></tr><tr><td>предложный</td><td>{w}, {na}, {o}, {po}, {przy}</td></tr></table></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Чаще всего баллы теряют на управлении, где языки расходятся: {czekać na kogo}, {pytać o co}, {dziękować komu}, {słuchać czego}, {uczyć się czego}, {interesować się czym}, {bać się czego}, {tęsknić za kim}, {śmiać się z czego}.</p><p>{Po} значит «после» с предложным ({po pracy}), «за» с винительным ({iść po chleb}).</p></div>`,
d:["Как готовиться",[["Inna","Został mi miesiąc do egzaminu. Od czego zacząć?","До экзамена остался месяц. С чего начать?"],["Lektor","Od testu przykładowego. Zobaczy pani, gdzie traci punkty.","С пробного теста. Увидите, где теряете баллы."],["Inna","Boję się gramatyki, szczególnie przyimków.","Боюсь грамматики, особенно предлогов."],["Lektor","Niech pani uczy się czasownika razem z przyimkiem: czekać na, prosić o.","Учите глагол вместе с предлогом: czekać na, prosić o."],["Inna","A czytanie? Brakuje mi czasu.","А чтение? Мне не хватает времени."],["Lektor","Najpierw proszę przeczytać pytania, a dopiero potem tekst.","Сначала прочитайте вопросы, а уже потом текст."],["Inna","A jeśli nie znam jakiegoś słowa?","А если я не знаю какого-то слова?"],["Lektor","Proszę iść dalej. Zwykle zdanie i tak jest zrozumiałe.","Идите дальше. Обычно предложение и так понятно."],["Inna","Ile czasu dziennie powinnam się uczyć?","Сколько времени в день мне следует заниматься?"],["Lektor","Lepiej pół godziny codziennie niż pięć godzin w niedzielę.","Лучше полчаса каждый день, чем пять часов в воскресенье."]]],
ex:[
["Грамматика I. Формы имён","Выберите форму.",[
{q:"Interesuję się ___.",o:["historią","historię","historii"],e:"interesować się czym?"},
{q:"Boję się ___.",o:["egzaminu","egzamin","egzaminem"],e:"bać się czego?"},
{q:"Dzięki ___ znalazłem pracę.",o:["przyjaciołom","przyjaciół","przyjaciółmi"],e:"dzięki komu? — дательный."},
{q:"Tęsknię za ___.",o:["rodziną","rodzinę","rodziny"],e:"tęsknić za kim? — творительный."},
{q:"Słucham ___.",o:["muzyki","muzykę","muzyką"],e:"słuchać czego? — родительный."}]],
["Грамматика V. Вопрос к выделенному","Напишите вопрос к слову в скобках ‹ ›.",[
{q:"Adam rozmawia ‹z bratem›. → ___ rozmawia Adam?",a:["Z kim"],e:"с кем — z kim."},
{q:"Czekamy ‹na autobus›. → ___ czekacie?",a:["Na co"],e:"Неодушевлённое: na co."},
{q:"To jest torba ‹Anny›. → ___ to torba?",a:["Czyja"],e:"Женский род: czyja."},
{q:"Myślę ‹o wakacjach›. → ___ myślisz?",a:["O czym"],e:"o czym — о чём."},
{q:"Kupiła prezent ‹synowi›. → ___ kupiła prezent?",a:["Komu"],e:"komu — кому."}]],
["Грамматика VI. Преобразования","Перепишите с данным словом, сохранив смысл.",[
{q:"Zanim zjem obiad, umyję ręce. (przed) → Umyję ręce przed …",a:["Umyję ręce przed obiadem","obiadem"],e:"przed + творительный."},
{q:"Muszę zadzwonić do lekarza. (trzeba) → …",a:["Trzeba zadzwonić do lekarza"],e:"trzeba + инфинитив, лицо исчезает."},
{q:"Podoba mi się ten film. (lubić) → …",a:["Lubię ten film"],e:"lubić + винительный."},
{q:"Ta zupa jest lepsza niż tamta. (od) → Ta zupa jest lepsza …",a:["Ta zupa jest lepsza od tamtej","od tamtej"],e:"od + родительный."},
{q:"Ktoś ukradł mój rower. (ukradziono) → …",a:["Ukradziono mój rower","Mój rower ukradziono"],e:"Форма на -no, предмет в винительном."}]],
["Грамматика VIII. Предлоги","Выберите предлог.",[
{q:"Idę do sklepu ___ mleko.",f:["po","za","dla","przez"],c:0,e:"iść po co? — за чем."},
{q:"Spóźniłem się ___ powodu korków.",f:["z","od","przez","dla"],c:0,e:"z powodu — из-за."},
{q:"Rozmawialiśmy ___ godzinę.",f:["w","przez","na","po"],c:1,e:"przez godzinę — в течение часа."},
{q:"Spotkamy się ___ kinem.",f:["przed","do","w","na"],c:0,e:"przed + творительный."},
{q:"To jest prezent ___ ciebie.",f:["po","dla","do","o"],c:1,e:"dla kogo? — для кого."}]],
["Чтение IV. Заголовки","Подберите заголовок к абзацу. Один лишний. A. Lepiej mniej, ale często. B. Nie bój się błędów. C. Ile kosztuje kurs? D. Język jest wszędzie.",[
{q:"{Wiele osób milczy, bo chce mówić idealnie. Tymczasem Polacy chętnie pomagają i cieszą się, że ktoś uczy się ich języka. Nikt nie oczekuje perfekcji.}",f:["A","B","C","D"],c:1,e:"О страхе ошибок."},
{q:"{Dwadzieścia minut dziennie daje lepsze efekty niż trzy godziny raz w tygodniu. Mózg potrzebuje regularnych powtórek.}",f:["A","B","C","D"],c:0,e:"О регулярности."},
{q:"{Czytaj reklamy, menu i napisy w autobusie. Zmień język w telefonie. Słuchaj radia, kiedy gotujesz.}",f:["A","B","C","D"],c:3,e:"Язык вокруг нас."}]]],
em:["Чтение V: слово в пропуск","Прочитайте весь текст, затем выберите слово. Здесь важны и смысл, и сочетаемость. На экзамене такой текст длиннее.",[
{q:"(1)",o:["zapisała się","zapisała","napisała się"],e:"zapisać się na kurs — записаться на курс."},
{q:"(2)",o:["ponieważ","chociaż","dlatego"],e:"Дальше причина."},
{q:"(3)",o:["wolnego","wolny","wolnym"],e:"nie mieć + родительный: wolnego czasu."},
{q:"(4)",o:["jednak","więc","bo"],e:"Противопоставление."},
{q:"(5)",o:["zdała","zdawała","oddała"],e:"za pierwszym razem — результат."},
{q:"(6)",o:["dzięki","przez","mimo"],e:"Положительная причина: dzięki."},
{q:"(7)",o:["polecam","prosi","radzić"],e:"«Всем рекомендую»: polecam."}],
"Pani Swietłana mieszka w Lublinie od trzech lat. W zeszłym roku (1)… na kurs polskiego, (2)… chciała zmienić pracę. Na początku było trudno, bo miała dwoje małych dzieci i prawie nie miała (3)… czasu. Nie poddała się (4)… i uczyła się wieczorami. W czerwcu (5)… egzamin za pierwszym razem. «Udało się (6)… mojej lektorce i mężowi, który zajmował się dziećmi — mówi. — Wszystkim (7)… naukę w grupie: razem jest weselej»."],
v:["przyimek|предлог","czasownik|глагол","akapit|абзац","nagłówek|заголовок","czekać na|ждать кого, что","pytać o|спрашивать о","słuchać|слушать (кого, чего)","interesować się|интересоваться","bać się|бояться","tęsknić za|скучать по","dzięki|благодаря","przeciwko|против","oprócz|кроме","podczas|во время","między|между","komu?|кому?","czyj?|чей?","dokąd?|куда?","poddać się|сдаться","udać się|удаться; отправиться"]},

{t:"Устная часть",g:"После урока Вы сможете описать фотографию, построить монолог и разыграть ситуацию с экзаменатором.",
th:`<section><h2>Пятнадцать минут и три задания</h2><p>Вы тянете набор, около пяти минут готовитесь, затем говорите с комиссией. В начале — короткая беседа для знакомства. Порядок заданий выбираете сами.</p>
<table><tr><th>Что оценивают</th><th>Баллы</th></tr><tr><td>описание фотографии</td><td>0–7</td></tr><tr><td>монолог</td><td>0–7</td></tr><tr><td>ситуация</td><td>0–6</td></tr><tr><td>грамматика</td><td>0–8</td></tr><tr><td>словарь и стиль</td><td>0–8</td></tr><tr><td>произношение и беглость</td><td>0–4</td></tr></table>
<p>Всего 40, нужно не меньше 20.</p></section>
<section><h2>Описание фотографии</h2><p>Идите от общего к частному: место, люди, действия, детали, предположения, своё мнение.</p>
<p>{Na zdjęciu widzę…} — На фотографии я вижу… (дальше винительный). {Na pierwszym planie} — на переднем плане, {w tle} — на фоне, {po lewej stronie}, {po prawej stronie}, {w środku} — в центре.</p><p>{Wydaje mi się, że…} — мне кажется, что…; {być może} — может быть; {prawdopodobnie} — вероятно; {Ta kobieta wygląda na zadowoloną.} — Эта женщина выглядит довольной.</p></section>
<section><h2>Монолог</h2><p>Схема на две минуты: ответ на вопрос, две причины с примерами из жизни, вывод.</p><p>{Chciałabym opowiedzieć o…}, {Po pierwsze…}, {Po drugie…}, {Na przykład…}, {Moim zdaniem…}, {Dlatego uważam, że…}, {Podsumowując…}</p></section>
<section><h2>Ситуация</h2><p>Экзаменатор играет продавца, служащего, соседа. Ваша задача: поздороваться, объяснить дело, задать вопросы, договориться, попрощаться. Следите за {pan} и {pani}.</p><p>Если не расслышали — это часть живой речи, а не провал: {Przepraszam, czy może pan powtórzyć?}, {Nie jestem pewna, czy dobrze zrozumiałam.} Чтобы выиграть время: {Muszę się zastanowić.}, {To ciekawe pytanie.}, {Jak to powiedzieć…}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>После {widzę} нужен винительный: {Widzę kobietę, mężczyznę i dwoje dzieci}, а не «widzę kobieta».</p><p>Забыли слово — опишите его: {to jest rzecz, która służy do…} (вещь, которая служит для…). Переходить на русский нельзя.</p><p>Не заучивайте монолог наизусть: комиссия это слышит и задаёт уточняющий вопрос.</p></div>`,
d:["Ситуация: заказ торта",[["Kandydatka","Dzień dobry. Chciałabym zamówić tort na urodziny.","Добрый день. Я хотела бы заказать торт на день рождения."],["Egzaminator","Dzień dobry. Na kiedy ma być gotowy?","Добрый день. К какому дню он должен быть готов?"],["Kandydatka","Na sobotę, najlepiej na godzinę dwunastą.","К субботе, лучше к двенадцати часам."],["Egzaminator","A dla ilu osób?","А на сколько человек?"],["Kandydatka","Dla piętnastu. Jakie smaki państwo mają?","На пятнадцать. Какие у Вас вкусы?"],["Egzaminator","Czekoladowy, owocowy i orzechowy.","Шоколадный, фруктовый и ореховый."],["Kandydatka","Poproszę owocowy, ponieważ jedna osoba jest uczulona na orzechy.","Фруктовый, пожалуйста, потому что у одного человека аллергия на орехи."],["Egzaminator","Rozumiem. Czy ma być jakiś napis?","Понимаю. Нужна надпись?"],["Kandydatka","Tak, «Sto lat, Haniu!». Ile to będzie kosztowało?","Да, «Сто лет, Ханя!». Сколько это будет стоить?"],["Egzaminator","Sto sześćdziesiąt złotych. Potrzebuję zaliczki.","Сто шестьдесят злотых. Нужен задаток."],["Kandydatka","Oczywiście. Czy mogę zapłacić kartą?","Конечно. Можно заплатить картой?"]]],
ex:[
["Описание: нужная фраза","Выберите выражение.",[
{q:"«На переднем плане»",o:["na pierwszym planie","w tle","w pierwszym planie"],e:"Предлог na."},
{q:"«На фоне»",o:["w tle","na dworze","na tło"],e:"tło → w tle."},
{q:"Widzę ___ z dzieckiem.",o:["kobietę","kobieta","kobietą"],e:"widzieć + винительный."},
{q:"Mężczyzna wygląda ___ zmęczonego.",o:["na","jak","za"],e:"wyglądać na + винительный."},
{q:"___ to jest rodzina na wakacjach.",o:["Prawdopodobnie","Niestety","Zamiast"],e:"Предположение: вероятно."}]],
["Как выиграть время?","Выберите лучшую реакцию.",[
{q:"Вы не расслышали вопрос.",o:["Przepraszam, czy może pani powtórzyć?","Co?","Nie wiem."],e:"Вежливая просьба повторить."},
{q:"Вам нужно подумать.",o:["Muszę się chwilę zastanowić.","Proszę czekać na mnie.","Nie będę odpowiadać."],e:"zastanowić się — подумать."},
{q:"Вы забыли слово «зонт».",o:["To jest rzecz, której używam, kiedy pada deszcz.","Nie znam polskiego.","To jest deszcz."],e:"Описание вместо слова."},
{q:"Вы не уверены, что поняли.",o:["Czy dobrze rozumiem, że mam zadzwonić?","Wszystko jedno.","Pan źle mówi."],e:"Переспросите своими словами."}]],
["Реакция в ситуации","Прослушайте реплику экзаменатора и выберите ответ.",[
{hear:"Dzień dobry, szkoła językowa, w czym mogę pomóc?",q:"Вы ищете курс.",o:["Dzień dobry, chciałbym zapytać o kurs polskiego.","Nie, dziękuję, tylko patrzę.","Pomogę panu chętnie."],e:"Назовите цель звонка."},
{hear:"Niestety, na sobotę nie mamy już wolnych miejsc.",q:"Вы хотите решить проблему.",o:["A czy jest coś wolnego w niedzielę?","Świetnie, do soboty!","Sobota jest po piątku."],e:"Предложите другой вариант."},
{hear:"Czy woli pani zajęcia rano, czy wieczorem?",q:"Вы работаете днём.",o:["Wolę wieczorem, bo pracuję do piątej.","Tak, wolę.","Zajęcia są drogie."],e:"На вопрос с czy… czy… нужен выбор, а не «да»."}]],
["Каркас монолога","Впишите пропущенное слово.",[
{q:"Po ___, praca daje mi satysfakcję. (во-первых)",a:["pierwsze"],e:"po pierwsze — во-первых."},
{q:"Moim ___ warto uczyć się języków.",a:["zdaniem"],e:"moim zdaniem — по-моему."},
{q:"Na ___ moja siostra mówi w trzech językach. (например)",a:["przykład"],e:"na przykład."},
{q:"Wydaje ___ się, że to rodzina. (мне)",a:["mi"],e:"wydaje mi się."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"На фотографии я вижу молодую женщину.",w:["Na zdjęciu widzę młodą kobietę."],e:"widzę + винительный."},
{q:"Мне кажется, что они отдыхают.",w:["Wydaje mi się, że odpoczywają."],e:"wydaje mi się, że…"},
{q:"Я хотел бы рассказать о своей работе. (мужчина)",w:["Chciałbym opowiedzieć o swojej pracy."],e:"o + предложный."}]]],
em:["Говорение: опишите иллюстрацию","Рассмотрите картинку, подготовьтесь минуту и говорите вслух полторы-две минуты. Запишите себя на телефон и прослушайте. Для заметок есть поле: пишите только ключевые слова, не целые фразы.",null,null,
"Na zdjęciu widzę rodzinę, która odpoczywa w parku. Jest ładna pogoda, świeci słońce, więc prawdopodobnie jest lato. Na pierwszym planie na kocu siedzi kobieta w czerwonej sukience. Obok niej jest mężczyzna w niebieskiej koszuli. Wydaje mi się, że to rodzice. Na kocu stoi koszyk, w którym są owoce i kanapki. Po prawej stronie mała dziewczynka bawi się z psem. W tle widać drzewa i jezioro. Wszyscy wyglądają na zadowolonych. Moim zdaniem to niedziela, bo mają dużo czasu. Ja też lubię spędzać wolny czas na świeżym powietrzu. Latem często jeżdżę z dziećmi nad jezioro.",
["Названы место, погода и время года","Описаны все люди: где они, во что одеты, что делают","Есть хотя бы одно предположение: wydaje mi się, prawdopodobnie, być może","После widzę стоит винительный падеж","Высказано своё мнение или личный опыт","Вы говорили не меньше полутора минут"],{speak:120,pic:"park"}],
v:["na zdjęciu|на фотографии","na pierwszym planie|на переднем плане","w tle|на фоне","w środku|в середине","po prawej stronie|справа","wydaje mi się|мне кажется","być może|может быть","prawdopodobnie|вероятно","po pierwsze|во-первых","po drugie|во-вторых","na przykład|например","podsumowując|подводя итог","zastanowić się|подумать","opowiedzieć|рассказать","powtórzyć|повторить","służyć do|служить для","koc|плед, одеяло","koszyk|корзина","świeże powietrze|свежий воздух","zadowolony|довольный"]}
];
