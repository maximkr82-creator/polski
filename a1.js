/* Уроки 4–10, уровень A1. Формат описан в index.html перед массивом L. */
const A1=[
{t:"Моя семья",g:"После урока Вы сможете рассказать о родных, назвать их возраст и описать характер и внешность.",
th:`<section><h2>Семья: главные слова</h2><table><tr><th>Он</th><th>Она</th><th>Вместе</th></tr>
<tr><td>{ojciec}, {tata} — отец, папа</td><td>{matka}, {mama} — мать, мама</td><td>{rodzice} — родители</td></tr><tr><td>{syn} — сын</td><td>{córka} — дочь</td><td>{dzieci} — дети</td></tr><tr><td>{brat} — брат</td><td>{siostra} — сестра</td><td>{rodzeństwo} — братья и сёстры</td></tr><tr><td>{dziadek} — дедушка</td><td>{babcia} — бабушка</td><td>{dziadkowie} — дедушка с бабушкой</td></tr><tr><td>{mąż} — муж</td><td>{żona} — жена</td><td>{małżeństwo} — супруги, брак</td></tr></table></section>
<section><h2>Мой, твой, наш</h2><table><tr><th>Чей</th><th>Он</th><th>Она</th><th>Оно</th></tr><tr><td>мой</td><td>{mój brat}</td><td>{moja siostra}</td><td>{moje dziecko}</td></tr><tr><td>твой</td><td>{twój brat}</td><td>{twoja siostra}</td><td>{twoje dziecko}</td></tr><tr><td>наш</td><td>{nasz syn}</td><td>{nasza córka}</td><td>{nasze mieszkanie}</td></tr><tr><td>ваш</td><td>{wasz syn}</td><td>{wasza córka}</td><td>{wasze mieszkanie}</td></tr></table>
<p>{jego} (его), {jej} (её) и {ich} (их) не меняются: {jego żona}, {jej mąż}, {ich dzieci}. О детях и предметах во множественном числе говорят {moje}: {moje dzieci}. О группе, где есть мужчина, — {moi}: {moi rodzice}, {moi synowie}.</p>
<p>Вежливое «Ваш» — это {pana} и {pani}: {Czy to pana syn?}, {Jak ma na imię pani córka?}</p></section>
<section><h2>Прилагательные: -y, -a, -e</h2><p>Окончание зависит от рода: {dobry syn}, {dobra córka}, {dobre dziecko}. После k и g у мужского рода пишут -i, у среднего -ie: {wysoki brat}, {wysoka siostra}, {wysokie dziecko}.</p>
<p>О человеке: {wysoki} — высокий, {niski} — низкий, {młody} — молодой, {stary} — старый, {miły} — милый, {wesoły} — весёлый, {spokojny} — спокойный, {pracowity} — трудолюбивый.</p></section>
<section><h2>Сколько лет: rok, lata, lat</h2><p>Возраст «имеют»: {Mam trzydzieści pięć lat.} Вопрос — {Ile masz lat?} или {Ile ma pan lat?}</p>
<table><tr><th>Число</th><th>Форма</th><th>Пример</th></tr><tr><td>1</td><td>rok</td><td>{Moja córka ma rok.}</td></tr><tr><td>кончается на 2, 3, 4</td><td>lata</td><td>{Syn ma cztery lata.}</td></tr><tr><td>остальные, а также 12–14 и 21, 31…</td><td>lat</td><td>{Żona ma trzydzieści jeden lat.}</td></tr></table></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Dziecko} — ребёнок, среднего рода: {To jest moje małe dziecko.} Множественное число — {dzieci}.</p><p>«У меня есть брат» — {Mam brata}, а не «u mnie jest brat». Живое мужского рода после mam получает -a: {Mam brata i syna}.</p><p>{Krewny} — родственник, а {rodzina} — семья, вовсе не «родина». Родина — {ojczyzna}.</p></div>`,
d:["Фотография на столе",[["Marta","Kto to jest na zdjęciu? Twoja rodzina?","Кто это на фотографии? Твоя семья?"],["Igor","Tak. To jest moja żona, Alina, a to nasze dzieci.","Да. Это моя жена, Алина, а это наши дети."],["Marta","Jaka ładna córka! Ile ma lat?","Какая красивая дочь! Сколько ей лет?"],["Igor","Nina ma sześć lat, a syn, Maks, ma trzy lata.","Нине шесть лет, а сыну, Максу, три года."],["Marta","A kim jest ten wysoki mężczyzna?","А кто этот высокий мужчина?"],["Igor","To mój starszy brat. Mieszka w Poznaniu.","Это мой старший брат. Он живёт в Познани."],["Marta","Jest podobny do ciebie. Też jest informatykiem?","Он похож на тебя. Он тоже программист?"],["Igor","Nie, jest kucharzem. A ty masz rodzeństwo?","Нет, он повар. А у тебя есть братья или сёстры?"],["Marta","Mam siostrę. Jest młoda i bardzo wesoła.","У меня есть сестра. Она молодая и очень весёлая."]]],
ex:[
["Mój, moja, moje","Впишите нужную форму слова из скобок.",[
{q:"To jest ___ żona. (mój)",a:["moja"],e:"żona — женский род: moja."},
{q:"Gdzie jest ___ brat? (twój)",a:["twój"],e:"brat — мужской род: twój."},
{q:"To ___ dziecko. (nasz)",a:["nasze"],e:"dziecko — средний род: nasze."},
{q:"___ rodzice mieszkają w Lublinie. (mój)",a:["moi"],e:"rodzice — лично-мужская форма: moi."},
{q:"___ dzieci są małe. (mój)",a:["moje"],e:"dzieci: moje."}]],
["Его, её или Ваш?","Выберите слово по смыслу.",[
{q:"Anna ma męża. ___ mąż jest lekarzem.",o:["Jej","Jego","Ich"],e:"Муж Анны — её муж: jej mąż."},
{q:"Tomek ma siostrę. ___ siostra mieszka w Łodzi.",o:["Jego","Jej","Ich"],e:"Сестра Томека — его сестра: jego siostra."},
{q:"Ola i Jan mają syna. ___ syn ma dwa lata.",o:["Ich","Jego","Jej"],e:"Сын двоих — их сын: ich syn."},
{q:"Czy to ___ córka? (вежливо к мужчине)",o:["pana","pan","pani"],e:"Вежливое «Ваш» мужчине — pana."}]],
["Прилагательное и род","Поставьте прилагательное в нужную форму.",[
{q:"Mój brat jest ___. (wysoki)",a:["wysoki"],e:"Мужской род: wysoki."},
{q:"Moja babcia jest ___. (miły)",a:["miła"],e:"Женский род: -a."},
{q:"To jest ___ dziecko. (spokojny)",a:["spokojne"],e:"Средний род: -e."},
{q:"Nasza córka jest ___. (niski)",a:["niska"],e:"Женский род: niska."},
{q:"To jest ___ zdjęcie. (dobry)",a:["dobre"],e:"zdjęcie — средний род: dobre."}]],
["Rok, lata или lat?","Выберите форму.",[
{q:"Mam 42 ___.",f:["rok","lata","lat"],c:1,e:"czterdzieści dwa lata."},
{q:"Mój syn ma 1 ___.",f:["rok","lata","lat"],c:0,e:"rok — только при числе 1."},
{q:"Babcia ma 71 ___.",f:["rok","lata","lat"],c:2,e:"siedemdziesiąt jeden lat: составное число с единицей требует lat."},
{q:"Córka ma 13 ___.",f:["rok","lata","lat"],c:2,e:"12, 13, 14 — всегда lat."},
{q:"Brat ma 24 ___.",f:["rok","lata","lat"],c:1,e:"dwadzieścia cztery lata."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Сколько Вам лет? (к мужчине)",w:["Ile pan ma lat?","Ile ma pan lat?"],e:"Возраст «имеют»: глагол mieć."},
{q:"У меня есть брат и сестра.",w:["Mam brata i siostrę.","Mam siostrę i brata."],e:"brat → brata, siostra → siostrę."},
{q:"Это наши дети.",w:["To są nasze dzieci."],e:"О нескольких людях: to są."}]]],
em:["Чтение: верно или неверно","Прочитайте текст и оцените утверждения.",[
{q:"Kasia ma dwóch braci.",f:["Верно","Неверно"],c:1,e:"«Mam brata i siostrę» — брат один."},
{q:"Ojciec Kasi jest kierowcą.",f:["Верно","Неверно"],c:0,e:"«Tata… jest kierowcą»."},
{q:"Siostra Kasi ma męża.",f:["Верно","Неверно"],c:0,e:"«Jej mąż ma na imię Robert»."},
{q:"Babcia mieszka z rodziną Kasi w Toruniu.",f:["Верно","Неверно"],c:1,e:"«Babcia mieszka na wsi» — в деревне."},
{q:"Kasia ma dwadzieścia trzy lata.",f:["Верно","Неверно"],c:0,e:"«Mam dwadzieścia trzy lata»."}],
"Nazywam się Kasia Mazur i mam dwadzieścia trzy lata. Mieszkam w Toruniu. Mam brata i siostrę. Moja mama jest lekarką, a tata jest kierowcą. Mój brat Filip jest wysoki i bardzo spokojny. Siostra Ewa ma trzydzieści lat. Jej mąż ma na imię Robert, a ich córka, mała Hania, ma dopiero rok. Babcia mieszka na wsi. Jest stara, ale wesoła i pracowita."],
v:["rodzina|семья","rodzice|родители","ojciec|отец","matka|мать","brat|брат","siostra|сестра","rodzeństwo|братья и сёстры","dziecko|ребёнок","dzieci|дети","babcia|бабушка","dziadek|дедушка","mężczyzna|мужчина","kobieta|женщина","zdjęcie|фотография","wysoki|высокий","niski|низкий","młody|молодой","wesoły|весёлый","podobny do|похожий на","ile masz lat?|сколько тебе лет?"]},

{t:"Который час и мой день",g:"После урока Вы сможете назвать время, день недели и рассказать, что делаете с утра до вечера.",
th:`<section><h2>Три типа спряжения</h2><p>Тип -am/-asz Вы уже знаете: {mieszkam}, {mam}. Остались два больших.</p>
<table><tr><th>Кто</th><th>-ę, -esz: pracować</th><th>-ę, -isz: robić</th></tr><tr><td>ja</td><td>{pracuję}</td><td>{robię}</td></tr><tr><td>ty</td><td>{pracujesz}</td><td>{robisz}</td></tr><tr><td>on, pan, pani</td><td>{pracuje}</td><td>{robi}</td></tr><tr><td>my</td><td>{pracujemy}</td><td>{robimy}</td></tr><tr><td>wy</td><td>{pracujecie}</td><td>{robicie}</td></tr><tr><td>oni, państwo</td><td>{pracują}</td><td>{robią}</td></tr></table>
<p>Глаголы на -ować теряют -owa-: kupować — {kupuję}, gotować — {gotuję}. После шипящих вместо i пишут y: uczyć się — {uczę się}, {uczysz się}; tańczyć — {tańczysz}.</p></section>
<section><h2>Глаголы на каждый день</h2><table><tr><th>Инфинитив</th><th>Я</th><th>Ты</th></tr><tr><td>wstawać — вставать</td><td>{wstaję}</td><td>{wstajesz}</td></tr><tr><td>myć się — мыться</td><td>{myję się}</td><td>{myjesz się}</td></tr><tr><td>jeść — есть</td><td>{jem}</td><td>{jesz}</td></tr><tr><td>pić — пить</td><td>{piję}</td><td>{pijesz}</td></tr><tr><td>czytać — читать</td><td>{czytam}</td><td>{czytasz}</td></tr><tr><td>spać — спать</td><td>{śpię}</td><td>{śpisz}</td></tr></table>
<p>Частица się — отдельное слово и часто стоит перед глаголом: {O siódmej się myję.} С неё фразу не начинают.</p></section>
<section><h2>Который час</h2><p>Час — это порядковое числительное женского рода: {Która godzina?} — {Jest ósma.} «Во сколько» — {O której?} — {O ósmej.}</p>
<table><tr><th>Время</th><th>Jest…</th><th>O…</th></tr><tr><td>1:00</td><td>{pierwsza}</td><td>{o pierwszej}</td></tr><tr><td>3:00</td><td>{trzecia}</td><td>{o trzeciej}</td></tr><tr><td>7:00</td><td>{siódma}</td><td>{o siódmej}</td></tr><tr><td>10:15</td><td>{dziesiąta piętnaście}</td><td>{o dziesiątej piętnaście}</td></tr><tr><td>8:30</td><td>{wpół do dziewiątej}</td><td>{o wpół do dziewiątej}</td></tr><tr><td>16:00</td><td>{szesnasta}</td><td>{o szesnastej}</td></tr></table>
<p>Остальные: {druga}, {czwarta}, {piąta}, {szósta}, {ósma}, {dziewiąta}, {jedenasta}, {dwunasta}. С … до …: {od ósmej do szesnastej}.</p></section>
<section><h2>Дни недели</h2><p>{poniedziałek}, {wtorek}, {środa}, {czwartek}, {piątek}, {sobota}, {niedziela}. «Когда?» — w и винительный: {w poniedziałek}, {we wtorek}, {w środę}, {w sobotę}, {w niedzielę}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Niedziela} — воскресенье, а неделя — {tydzień}.</p><p>{Godzina} — час, а не «година». {Rano} — утром, а не «рано»: рано будет {wcześnie}.</p><p>{Wpół do dziewiątej} — половина девятого, логика как в русском: полчаса до девяти.</p></div>`,
d:["Когда встретимся",[["Ola","Cześć, Bartek! Masz czas w środę?","Привет, Бартек! У тебя есть время в среду?"],["Bartek","W środę pracuję od ósmej do szesnastej.","В среду я работаю с восьми до шестнадцати."],["Ola","A wieczorem co robisz?","А вечером что делаешь?"],["Bartek","O osiemnastej mam angielski. Może w czwartek?","В восемнадцать у меня английский. Может, в четверг?"],["Ola","W czwartek gotuję obiad dla rodziny. A w sobotę?","В четверг я готовлю обед для семьи. А в субботу?"],["Bartek","W sobotę rano śpię! Ale po południu mam czas.","В субботу утром я сплю! Но после обеда время есть."],["Ola","Dobrze. O której?","Хорошо. Во сколько?"],["Bartek","O wpół do czwartej, dobrze?","В половине четвёртого, хорошо?"],["Ola","Świetnie. Do soboty!","Отлично. До субботы!"]]],
ex:[
["Спряжение","Поставьте глагол в нужную форму.",[
{q:"(Ja) ___ w banku. (pracować)",a:["pracuję"],e:"-ować: ja pracuję."},
{q:"Co (ty) ___ wieczorem? (robić)",a:["robisz"],e:"ty robisz."},
{q:"Moja mama dobrze ___. (gotować)",a:["gotuje"],e:"ona gotuje."},
{q:"(My) ___ polskiego. (uczyć się)",a:["uczymy się"],e:"После cz пишем y: uczymy się."},
{q:"Oni ___ kawę. (pić)",a:["piją"],e:"oni piją."},
{q:"O której pan ___? (wstawać)",a:["wstaje"],e:"pan wstaje: -wa- выпадает."}]],
["Который час?","Выберите правильный ответ.",[
{q:"9:00",o:["dziewiąta","dziesiąta","dziewięć"],e:"Час называют порядковым числительным: dziewiąta."},
{q:"6:30",o:["wpół do siódmej","wpół do szóstej","siódma trzydzieści"],e:"Полчаса до семи: wpół do siódmej."},
{q:"14:00",o:["czternasta","czwarta","czterdziesta"],e:"14 — czternasta."},
{q:"11:15",o:["jedenasta piętnaście","dwunasta piętnaście","jedenasta pięćdziesiąt"],e:"piętnaście — 15, pięćdziesiąt — 50."}]],
["Во сколько?","Нажмите «Прослушать» и выберите время.",[
{hear:"Spotkanie jest o wpół do dziesiątej.",q:"Во сколько встреча?",o:["9:30","10:30","10:00"],e:"wpół do dziesiątej — 9:30."},
{hear:"Sklep jest otwarty od szóstej do dwudziestej drugiej.",q:"До которого часа открыт магазин?",o:["до 22:00","до 20:00","до 12:00"],e:"do dwudziestej drugiej — до 22."},
{hear:"Autobus odjeżdża o siedemnastej dwadzieścia.",q:"Когда отправляется автобус?",o:["17:20","7:20","17:12"],e:"siedemnasta — 17, dwadzieścia — 20."}]],
["Когда?","Поставьте слово в нужную форму.",[
{q:"Mam czas w ___. (sobota)",a:["sobotę"],e:"w + винительный: w sobotę."},
{q:"Pracuję w ___. (piątek)",a:["piątek"],e:"Неживой мужской род не меняется."},
{q:"Obiad jemy o ___. (druga)",a:["drugiej"],e:"o drugiej."},
{q:"Uczę się od ___ do ósmej. (szósta)",a:["szóstej"],e:"od szóstej."},
{q:"W ___ śpię długo. (niedziela)",a:["niedzielę"],e:"w niedzielę — в воскресенье."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Во сколько ты встаёшь?",w:["O której wstajesz?"],e:"O której — во сколько."},
{q:"Я работаю с восьми до четырёх.",w:["Pracuję od ósmej do czwartej."],e:"od … do … + форма на -ej."},
{q:"Утром я пью кофе и читаю.",w:["Rano piję kawę i czytam."],e:"rano — утром."}]]],
em:["Слушание: распорядок дня","Прослушайте рассказ два раза и ответьте на вопросы. Сначала прочитайте вопросы: так Вы будете знать, что искать.",[
{q:"O której wstaje Monika?",o:["o szóstej","o siódmej","o wpół do siódmej"],e:"«Wstaję o szóstej»."},
{q:"Co Monika pije rano?",o:["herbatę","kawę","mleko"],e:"«Piję herbatę, bo nie lubię kawy»."},
{q:"Do której pracuje?",o:["do piętnastej","do siódmej","do szesnastej"],e:"«Od siódmej do piętnastej»."},
{q:"Kiedy Monika uczy się angielskiego?",o:["we wtorek i w czwartek","w środę i w piątek","w sobotę"],e:"«We wtorek i w czwartek uczę się angielskiego»."}],
{hear:"Mam na imię Monika. Jestem pielęgniarką. Wstaję o szóstej, myję się i jem śniadanie. Piję herbatę, bo nie lubię kawy. Pracuję od siódmej do piętnastej. Po pracy robię zakupy i gotuję obiad. We wtorek i w czwartek uczę się angielskiego. W sobotę długo śpię, a w niedzielę odwiedzam rodziców."}],
v:["która godzina?|который час?","o której?|во сколько?","rano|утром","wieczorem|вечером","po południu|после полудня","dzisiaj|сегодня","jutro|завтра","tydzień|неделя","niedziela|воскресенье","wstawać|вставать","pracować|работать","gotować|готовить (еду)","robić zakupy|делать покупки","uczyć się|учиться","jeść śniadanie|завтракать","obiad|обед","kolacja|ужин","spać|спать","spotkanie|встреча","wcześnie|рано"]},

{t:"Дом и квартира",g:"После урока Вы сможете описать квартиру и сказать, где что стоит, лежит и висит.",
th:`<section><h2>Комнаты и вещи</h2><p>{pokój} — комната, {kuchnia} — кухня, {łazienka} — ванная, {sypialnia} — спальня, {salon} — гостиная, {przedpokój} — прихожая, {balkon} — балкон, {piętro} — этаж.</p><p>{stół} — стол, {krzesło} — стул, {łóżko} — кровать, {szafa} — шкаф, {lampa} — лампа, {okno} — окно, {ściana} — стена, {podłoga} — пол, {lodówka} — холодильник.</p></section>
<section><h2>Предложный падеж: где?</h2><p>После {w} (в) и {na} (на), когда отвечаем на вопрос {gdzie?}, существительное получает -e или -u.</p>
<table><tr><th>Окончание</th><th>Когда</th><th>Пример</th></tr><tr><td>-e со смягчением</td><td>большинство твёрдых основ</td><td>{na balkonie}, {na oknie}, {w szafie}</td></tr><tr><td>-u</td><td>мужской и средний род после k, g, ch, шипящих и мягких</td><td>{w pokoju}, {na łóżku}, {w biurku}; исключение — {w domu}</td></tr><tr><td>-i, -y</td><td>женский род после мягких и шипящих</td><td>{w kuchni}, {w sypialni}, {na ulicy}</td></tr></table></section>
<section><h2>Чередования перед -e</h2><p>Согласная меняется, и это надо запомнить: потом эти же пары встретятся в других падежах.</p>
<table><tr><th>Было</th><th>Стало</th><th>Пример</th></tr><tr><td>t</td><td>ci</td><td>{w kwiecie} от kwiat</td></tr><tr><td>d</td><td>dzi</td><td>{w samochodzie} от samochód</td></tr><tr><td>r</td><td>rz</td><td>{w biurze} от biuro</td></tr><tr><td>ł</td><td>l</td><td>{na stole} от stół</td></tr><tr><td>k (женский род)</td><td>c</td><td>{w łazience} от łazienka</td></tr><tr><td>g (женский род)</td><td>dz</td><td>{na podłodze} от podłoga</td></tr><tr><td>st</td><td>ści</td><td>{w mieście} от miasto</td></tr></table>
<p>Прилагательное: {w dużym pokoju}, {w małej kuchni}, {w moim mieszkaniu}.</p></section>
<section><h2>Стоит, лежит, висит</h2><p>{Stół stoi przy oknie.} — Стол стоит у окна. {Dywan leży na podłodze.} — Ковёр лежит на полу. {Obraz wisi na ścianie.} — Картина висит на стене.</p><p>{Obok} (рядом) и {koło} (около) требуют родительного, который мы разберём в уроке 9: {obok okna}, {koło szafy}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Pokój} — комната, а ещё «мир» (не война). {Dywan} — ковёр, диван — {kanapa} или {sofa}. {Krzesło} — стул, кресло — {fotel}.</p><p>{Parter} — первый этаж в русском понимании, а {pierwsze piętro} — уже второй. Это важно при аренде.</p></div>`,
d:["Новая квартира",[["Zofia","Wejdź, proszę! To jest moje nowe mieszkanie.","Входи, пожалуйста! Это моя новая квартира."],["Artur","Jakie jasne! Na którym piętrze jesteśmy?","Какая светлая! На каком мы этаже?"],["Zofia","Na trzecim. Tu jest salon, a tam mała kuchnia.","На третьем. Здесь гостиная, а там маленькая кухня."],["Artur","Ładny stół. Stoi przy oknie, to dobry pomysł.","Красивый стол. Стоит у окна, хорошая идея."],["Zofia","Tak, przy stole pracuję. W sypialni nie mam miejsca.","Да, за столом я работаю. В спальне нет места."],["Artur","A gdzie jest łazienka?","А где ванная?"],["Zofia","W przedpokoju po lewej stronie.","В прихожей слева."],["Artur","Masz balkon?","У тебя есть балкон?"],["Zofia","Mam. Na balkonie stoją kwiaty i rower.","Есть. На балконе стоят цветы и велосипед."]]],
ex:[
["Где это?","Поставьте слово в предложный падеж.",[
{q:"Lampa stoi na ___. (stół)",a:["stole"],e:"ł → l, ó → o: na stole."},
{q:"Jesteśmy w ___. (kuchnia)",a:["kuchni"],e:"Мягкая основа: -i."},
{q:"Książka leży na ___. (podłoga)",a:["podłodze"],e:"g → dz: na podłodze."},
{q:"Mama jest w ___. (łazienka)",a:["łazience"],e:"k → c: w łazience."},
{q:"Dziecko śpi w ___. (pokój)",a:["pokoju"],e:"Мягкая основа мужского рода: -u."},
{q:"Pracuję w ___. (biuro)",a:["biurze"],e:"r → rz: w biurze."}]],
["Прилагательное в предложном падеже","Выберите форму.",[
{q:"Mieszkam w ___ mieście.",o:["dużym","dużej","duże"],e:"Средний и мужской род: -ym."},
{q:"Rower stoi w ___ piwnicy.",o:["małej","małym","mała"],e:"Женский род: -ej."},
{q:"W ___ pokoju jest zimno.",o:["moim","mojej","mój"],e:"pokój — мужской род: w moim."},
{q:"Jesteśmy na ___ piętrze.",o:["drugim","drugiej","drugie"],e:"piętro — средний род, после g пишем -im."}]],
["Stoi, leży или wisi?","Выберите глагол.",[
{q:"Obraz ___ na ścianie.",o:["wisi","leży","stoi"],e:"Картина висит."},
{q:"Dywan ___ na podłodze.",o:["leży","wisi","stoi"],e:"Ковёр лежит."},
{q:"Szafa ___ w sypialni.",o:["stoi","leży","wisi"],e:"Шкаф стоит."},
{q:"Krzesła ___ przy stole.",o:["stoją","stoi","leży"],e:"Стульев несколько: stoją."}]],
["Слова-обманки","Выберите правильный перевод.",[
{q:"{dywan}",o:["ковёр","диван","одеяло"],e:"Диван — kanapa или sofa."},
{q:"{krzesło}",o:["стул","кресло","крыша"],e:"Кресло — fotel."},
{q:"{parter}",o:["первый этаж","подвал","партнёр"],e:"Parter — этаж на уровне земли."},
{q:"{pokój}",o:["комната","покойник","покупка"],e:"Pokój — комната или мир."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Стол стоит у окна.",w:["Stół stoi przy oknie.","Przy oknie stoi stół."],e:"przy + предложный падеж."},
{q:"В моей комнате есть большая кровать.",w:["W moim pokoju jest duże łóżko."],e:"łóżko — средний род: duże."},
{q:"Где ванная?",w:["Gdzie jest łazienka?"],e:"Глагол jest обязателен."}]]],
em:["Чтение: подберите ответ","Прочитайте описание квартиры и ответьте на вопросы.",[
{q:"Na którym piętrze jest mieszkanie?",o:["na drugim","na parterze","na czwartym"],e:"«Mieszkanie jest na drugim piętrze»."},
{q:"Gdzie stoi biurko?",o:["w sypialni","w salonie","w kuchni"],e:"«W sypialni jest łóżko, szafa i biurko»."},
{q:"Czego nie ma w mieszkaniu?",o:["balkonu","łazienki","okna w kuchni"],e:"«Nie ma balkonu»."},
{q:"Co wisi na ścianie w salonie?",o:["obrazy","zdjęcia","lustro"],e:"«Na ścianie wiszą obrazy»."}],
"Mieszkamy w Gdyni, w starym domu przy małej ulicy. Nasze mieszkanie jest na drugim piętrze. Mamy dwa pokoje, kuchnię i łazienkę. W salonie stoi duża kanapa, a na ścianie wiszą obrazy. W sypialni jest łóżko, szafa i biurko. W kuchni jest duże okno i okrągły stół. Nie ma balkonu, ale obok domu jest park. Bardzo lubię to mieszkanie, bo jest ciche i jasne."],
v:["mieszkanie|квартира","dom|дом","pokój|комната","kuchnia|кухня","łazienka|ванная","sypialnia|спальня","salon|гостиная","piętro|этаж","parter|первый этаж","okno|окно","stół|стол","krzesło|стул","łóżko|кровать","szafa|шкаф","kanapa|диван","dywan|ковёр","ściana|стена","przy|у, возле, при","po lewej stronie|слева","jasny|светлый"]},

{t:"В кафе и ресторане",g:"После урока Вы сможете заказать еду и напитки, сказать, что Вам нравится, и попросить счёт.",
th:`<section><h2>Творительный падеж: с чем?</h2><p>Вы уже знаете его по профессиям. Теперь — после предлога {z} (с):</p>
<table><tr><th>Род</th><th>Окончание</th><th>Пример</th></tr><tr><td>мужской, средний</td><td>-em, после k и g -iem</td><td>{z serem}, {z mlekiem}, {z cukrem}</td></tr><tr><td>женский</td><td>-ą</td><td>{z cytryną}, {ze śmietaną}</td></tr><tr><td>множественное число</td><td>-ami</td><td>{z ziemniakami}, {z grzybami}, {z owocami}</td></tr></table>
<p>Прилагательное: {z białym serem}, {z gorącą zupą}, {ze świeżymi owocami}. Перед стечением согласных {z} превращается в {ze}.</p>
<p>«Без» — {bez} и родительный: {bez cukru}, {bez mięsa}.</p></section>
<section><h2>Местоимения: со мной, с тобой</h2><p>{ze mną} — со мной, {z tobą} — с тобой, {z nim} — с ним, {z nią} — с ней, {z nami} — с нами, {z wami} — с вами, {z nimi} — с ними. Вежливо: {z panem}, {z panią}.</p></section>
<section><h2>Хочу, ем, пью</h2><table><tr><th>Кто</th><th>chcieć</th><th>jeść</th><th>pić</th></tr><tr><td>ja</td><td>{chcę}</td><td>{jem}</td><td>{piję}</td></tr><tr><td>ty</td><td>{chcesz}</td><td>{jesz}</td><td>{pijesz}</td></tr><tr><td>on, pani</td><td>{chce}</td><td>{je}</td><td>{pije}</td></tr><tr><td>my</td><td>{chcemy}</td><td>{jemy}</td><td>{pijemy}</td></tr><tr><td>wy</td><td>{chcecie}</td><td>{jecie}</td><td>{pijecie}</td></tr><tr><td>oni</td><td>{chcą}</td><td>{jedzą}</td><td>{piją}</td></tr></table></section>
<section><h2>Заказ</h2><p>{Czy jest wolny stolik?} — Есть ли свободный столик? {Poproszę kartę.} — Меню, пожалуйста. {Co pan poleca?} — Что Вы посоветуете? {Dla mnie zupa pomidorowa.} — Мне томатный суп. {Poproszę rachunek.} — Счёт, пожалуйста. {Smacznego!} — Приятного аппетита!</p>
<p>О вкусах: {Lubię ryby.} — Я люблю рыбу. {Wolę herbatę.} — Предпочитаю чай. {Smakuje mi ta zupa.} — Мне вкусен этот суп.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Zapomnieć} — забыть, а не «запомнить». {Pieczywo} — хлебобулочные изделия, не печенье. {Kawior} — икра. {Szklanka} — стакан, не склянка.</p><p>Инструмент — без предлога: {Jem zupę łyżką} (ложкой). С предлогом z получится «ем суп вместе с ложкой».</p><p>{Obiad} едят днём или после работы, а {lunch} — в обеденный перерыв.</p></div>`,
d:["Обед на двоих",[["Kelner","Dzień dobry. Stolik dla dwóch osób?","Добрый день. Столик на двоих?"],["Lena","Tak, poproszę. Najlepiej przy oknie.","Да, пожалуйста. Лучше у окна."],["Kelner","Proszę bardzo. Oto karta. Co dla państwa?","Прошу. Вот меню. Что для вас?"],["Lena","Dla mnie pierogi z serem i herbata z cytryną.","Мне вареники с сыром и чай с лимоном."],["Oleg","Ja chcę coś z mięsem. Co pan poleca?","Я хочу что-нибудь с мясом. Что посоветуете?"],["Kelner","Polecam schabowego z ziemniakami i surówką.","Советую отбивную с картошкой и салатом из сырых овощей."],["Oleg","Dobrze, poproszę. I wodę bez gazu.","Хорошо, давайте. И воду без газа."],["Kelner","Oczywiście. Czy coś jeszcze?","Конечно. Что-нибудь ещё?"],["Lena","Na razie dziękujemy. A potem poproszę rachunek.","Пока спасибо. А потом, пожалуйста, счёт."],["Kelner","Razem czy osobno?","Вместе или раздельно?"],["Oleg","Razem, płacę kartą.","Вместе, плачу картой."]]],
ex:[
["С чем?","Поставьте слово в творительный падеж.",[
{q:"Poproszę kawę z ___. (mleko)",a:["mlekiem"],e:"После k: -iem."},
{q:"Herbata z ___. (cytryna)",a:["cytryną"],e:"Женский род: -ą."},
{q:"Kanapka z ___. (ser)",a:["serem"],e:"Мужской род: -em."},
{q:"Pierogi z ___. (grzyby)",a:["grzybami"],e:"Множественное число: -ami."},
{q:"Zupa ze ___. (śmietana)",a:["śmietaną"],e:"Женский род: -ą."},
{q:"Kurczak z ___. (ryż)",a:["ryżem"],e:"Мужской род: -em."}]],
["С кем?","Выберите местоимение.",[
{q:"To Marek. Jem obiad ___.",o:["z nim","z nią","z nimi"],e:"on → z nim."},
{q:"Idziesz ___ do kina? (со мной)",o:["ze mną","z mną","z tobą"],e:"Перед mną нужно ze."},
{q:"Anna i Jan są tutaj. Mieszkam ___.",o:["z nimi","z nami","z nim"],e:"oni → z nimi."},
{q:"Chętnie porozmawiam ___. (с Вами, к женщине)",o:["z panią","z pani","z panem"],e:"pani → z panią."}]],
["Есть, пить, хотеть","Впишите нужную форму.",[
{q:"Moje dzieci nie ___ mięsa. (jeść)",a:["jedzą"],e:"oni jedzą."},
{q:"Co pani ___? (pić)",a:["pije"],e:"pani pije."},
{q:"(My) ___ zamówić deser. (chcieć)",a:["chcemy"],e:"my chcemy."},
{q:"(Ja) ___ zupę łyżką. (jeść)",a:["jem"],e:"ja jem."},
{q:"Czy (wy) ___ kawę? (chcieć)",a:["chcecie"],e:"wy chcecie."}]],
["Что ответить официанту?","Выберите уместную фразу.",[
{q:"{Co dla pani?}",o:["Poproszę zupę pomidorową.","Jestem z Lublina.","Smacznego!"],e:"Официант спрашивает о заказе."},
{q:"{Razem czy osobno?}",o:["Razem, proszę.","Z cytryną, proszę.","Na razie nie."],e:"Вопрос о том, как разделить счёт."},
{q:"{Smacznego!}",o:["Dziękuję, nawzajem.","Proszę bardzo, rachunek.","Nie ma za co."],e:"nawzajem — «и Вам того же»."},
{q:"{Woda gazowana czy niegazowana?}",o:["Bez gazu.","Bez cukru.","Bez mleka."],e:"niegazowana — без газа."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Что Вы посоветуете? (к мужчине)",w:["Co pan poleca?"],e:"polecać — советовать, рекомендовать."},
{q:"Кофе без сахара, пожалуйста.",w:["Poproszę kawę bez cukru.","Kawę bez cukru poproszę."],e:"bez + родительный."},
{q:"Счёт, пожалуйста.",w:["Poproszę rachunek.","Rachunek poproszę."],e:"rachunek — счёт в ресторане."}]]],
em:["Слушание: заказ в ресторане","Прослушайте разговор два раза и выберите ответ.",[
{q:"Co zamawia klient na początku?",o:["zupę","rybę","sałatkę"],e:"«Najpierw poproszę zupę ogórkową»."},
{q:"Z czym jest ryba?",o:["z ryżem i warzywami","z frytkami","z ziemniakami"],e:"«Ryba z ryżem i warzywami»."},
{q:"Co klient pije?",o:["sok jabłkowy","wodę","herbatę"],e:"«Sok jabłkowy»."},
{q:"Dlaczego klient nie zamawia deseru?",o:["bo nie ma czasu","bo nie lubi ciasta","bo jest drogi"],e:"«Nie mam czasu»."}],
{hear:"Dzień dobry, co podać?|Najpierw poproszę zupę ogórkową, a potem rybę.|Ryba jest z ryżem i warzywami. Czy tak może być?|Tak, świetnie.|A do picia?|Sok jabłkowy.|Może deser? Mamy ciasto z owocami.|Bardzo lubię ciasto, ale dzisiaj nie mam czasu. Poproszę od razu rachunek."}],
v:["karta|меню; карта","kelner|официант","stolik|столик","zamówić|заказать","polecać|рекомендовать","rachunek|счёт","zupa|суп","mięso|мясо","ryba|рыба","warzywa|овощи","ziemniaki|картофель","sok|сок","cukier|сахар","ciasto|пирог, торт","łyżka|ложка","widelec|вилка","szklanka|стакан","smacznego!|приятного аппетита!","razem|вместе","osobno|раздельно"]},

{t:"По городу",g:"После урока Вы сможете спросить дорогу, понять ответ, купить билет и сказать, на чём едете.",
th:`<section><h2>Iść и jechać</h2><p>Как и в русском, пешком и на транспорте — разные глаголы.</p>
<table><tr><th>Кто</th><th>iść — идти</th><th>jechać — ехать</th></tr><tr><td>ja</td><td>{idę}</td><td>{jadę}</td></tr><tr><td>ty</td><td>{idziesz}</td><td>{jedziesz}</td></tr><tr><td>on, pan, pani</td><td>{idzie}</td><td>{jedzie}</td></tr><tr><td>my</td><td>{idziemy}</td><td>{jedziemy}</td></tr><tr><td>wy</td><td>{idziecie}</td><td>{jedziecie}</td></tr><tr><td>oni, państwo</td><td>{idą}</td><td>{jadą}</td></tr></table>
<p>Регулярно, по привычке — {chodzić} и {jeździć}: {Codziennie chodzę do pracy pieszo.}, {Zwykle jeżdżę tramwajem.} Спряжение: {chodzę}, {chodzisz}; {jeżdżę}, {jeździsz}.</p></section>
<section><h2>Куда: do и na</h2><table><tr><th>Предлог</th><th>Когда</th><th>Пример</th></tr><tr><td>do + родительный</td><td>здания, города, большинство стран, люди</td><td>{do banku}, {do szkoły}, {do Warszawy}, {do lekarza}</td></tr><tr><td>na + винительный</td><td>открытые места и мероприятия</td><td>{na dworzec}, {na pocztę}, {na koncert}, {na Białoruś}</td></tr></table></section>
<section><h2>На чём — творительный без предлога</h2><p>{Jadę autobusem.}, {tramwajem}, {metrem}, {pociągiem}, {samochodem}, {rowerem}, {taksówką}. «Пешком» — {pieszo}.</p></section>
<section><h2>Спросить дорогу</h2><p>{Przepraszam, jak dojść do dworca?} — Как дойти до вокзала? {Jak dojechać do centrum?} — Как доехать до центра?</p>
<p>{prosto} — прямо, {w lewo} — налево, {w prawo} — направо, {na skrzyżowaniu} — на перекрёстке, {za rogiem} — за углом, {naprzeciwko} — напротив, {blisko} — близко, {daleko} — далеко.</p>
<p>{Proszę iść prosto, a potem skręcić w lewo.} — Идите прямо, а потом поверните налево.</p>
<p>{Poproszę bilet normalny.} — обычный билет, {ulgowy} — льготный. Билет в автобусе надо прокомпостировать: {skasować bilet}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>В Польше {dworzec} — вокзал, а дворец — {pałac}. {Przystanek} — остановка автобуса и трамвая, {stacja} — станция метро и поезда.</p><p>«Еду на автобусе» — не «na autobusie» (это значило бы «на крыше»), а {jadę autobusem}.</p><p>{Prosto} — прямо, а «просто» — {po prostu}.</p></div>`,
d:["Как пройти на вокзал",[["Turysta","Przepraszam, jak dojść do dworca?","Извините, как дойти до вокзала?"],["Pani","Pieszo? To dość daleko, dwa kilometry.","Пешком? Это довольно далеко, два километра."],["Turysta","A czym mogę dojechać?","А на чём можно доехать?"],["Pani","Najlepiej tramwajem numer cztery.","Лучше всего на трамвае номер четыре."],["Turysta","Gdzie jest przystanek?","Где остановка?"],["Pani","Proszę iść prosto i na skrzyżowaniu skręcić w prawo.","Идите прямо и на перекрёстке поверните направо."],["Turysta","Prosto i w prawo. A gdzie kupię bilet?","Прямо и направо. А где я куплю билет?"],["Pani","W automacie w tramwaju. Można płacić kartą.","В автомате в трамвае. Можно платить картой."],["Turysta","Ile to przystanków?","Сколько это остановок?"],["Pani","Trzy. Czwarty to już dworzec.","Три. Четвёртая уже вокзал."],["Turysta","Bardzo dziękuję za pomoc!","Большое спасибо за помощь!"]]],
ex:[
["Iść или jechać?","Выберите глагол по смыслу.",[
{q:"___ do Gdańska pociągiem.",o:["Jadę","Idę","Chodzę"],e:"На поезде едут: jadę."},
{q:"Szkoła jest za rogiem, dzieci ___ pieszo.",o:["idą","jadą","jeżdżą"],e:"Пешком идут: idą."},
{q:"Codziennie ___ do pracy rowerem.",o:["jeżdżę","jadę","chodzę"],e:"Регулярно и на транспорте: jeżdżę."},
{q:"W niedzielę zawsze ___ do babci pieszo.",o:["chodzę","jeżdżę","jadę"],e:"Регулярно и пешком: chodzę."}]],
["Do или na?","Выберите предлог.",[
{q:"Idę ___ lekarza.",f:["do","na"],c:0,e:"К человеку — do + родительный."},
{q:"Idziemy ___ koncert.",f:["do","na"],c:1,e:"Мероприятие — na."},
{q:"Jedziesz ___ Krakowa?",f:["do","na"],c:0,e:"Город — do."},
{q:"Muszę iść ___ pocztę.",f:["do","na"],c:1,e:"Устойчиво: na pocztę."},
{q:"Pani idzie ___ sklepu?",f:["do","na"],c:0,e:"Здание — do sklepu."}]],
["На чём?","Поставьте слово в нужную форму.",[
{q:"Jadę ___. (tramwaj)",a:["tramwajem"],e:"Творительный без предлога: -em."},
{q:"Jedziemy ___. (taksówka)",a:["taksówką"],e:"Женский род: -ą."},
{q:"On jedzie ___. (pociąg)",a:["pociągiem"],e:"После g: -iem."},
{q:"Często jeżdżę ___. (metro)",a:["metrem"],e:"metro склоняется: metrem."}]],
["Поймите дорогу","Прослушайте и выберите, куда идти.",[
{hear:"Proszę iść prosto, a potem skręcić w lewo.",q:"Куда идти?",o:["прямо, затем налево","прямо, затем направо","назад, затем налево"],e:"w lewo — налево."},
{hear:"Apteka jest naprzeciwko banku.",q:"Где аптека?",o:["напротив банка","за банком","в банке"],e:"naprzeciwko — напротив."},
{hear:"Proszę wysiąść na trzecim przystanku.",q:"Где выходить?",o:["на третьей остановке","через тринадцать остановок","на конечной"],e:"trzeci — третий."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Извините, как дойти до банка?",w:["Przepraszam, jak dojść do banku?"],e:"jak dojść do + родительный."},
{q:"Я еду в центр на метро.",w:["Jadę do centrum metrem.","Jadę metrem do centrum."],e:"Слово centrum в единственном числе не меняется."},
{q:"Обычный билет, пожалуйста.",w:["Poproszę bilet normalny."],e:"bilet normalny — полный, ulgowy — льготный."}]]],
em:["Чтение: объявления в городе","Прочитайте надпись и решите, что она означает.",[
{q:"{Kasa nieczynna. Bilety w automacie.}",o:["Билет надо купить в автомате.","Касса откроется через час.","Билеты закончились."],e:"nieczynna — не работает."},
{q:"{Uwaga! Przystanek przeniesiony za skrzyżowanie.}",o:["Остановку перенесли за перекрёсток.","Перекрёсток закрыт.","Автобусы больше не ходят."],e:"przeniesiony — перенесённый."},
{q:"{Wejście od ulicy Długiej.}",o:["Вход с улицы Длугой.","Выход на улицу Длугую.","Въезда нет."],e:"wejście — вход, wyjście — выход."},
{q:"{Zakaz wprowadzania rowerów.}",o:["С велосипедом нельзя.","Прокат велосипедов.","Парковка для велосипедов."],e:"zakaz — запрет."}]],
v:["iść|идти","jechać|ехать","dworzec|вокзал","przystanek|остановка","stacja|станция","pociąg|поезд","samochód|автомобиль","rower|велосипед","pieszo|пешком","bilet|билет","ulica|улица","skrzyżowanie|перекрёсток","prosto|прямо","w lewo|налево","w prawo|направо","skręcić|повернуть","blisko|близко","daleko|далеко","wejście|вход","wyjście|выход"]},

{t:"Чего нет и сколько",g:"После урока Вы сможете сказать, чего у Вас нет, назвать количество и купить продукты на вес.",
th:`<section><h2>Нет — nie ma</h2><p>{Nie ma} значит «нет, отсутствует» и требует родительного падежа: {Nie ma mleka.} — Нет молока. {Nie ma Anny.} — Анны нет.</p><p>Родительным сменяется и винительный, если глагол с отрицанием: {Mam czas} — {Nie mam czasu}; {Lubię kawę} — {Nie lubię kawy}. В русском так тоже бывает, но в польском это правило без исключений.</p></section>
<section><h2>Окончания в единственном числе</h2><table><tr><th>Род</th><th>Окончание</th><th>Пример</th></tr><tr><td>женский</td><td>-y, после k, g и мягких -i</td><td>{wody}, {kawy}, {bułki}, {babci}</td></tr><tr><td>средний</td><td>-a</td><td>{mleka}, {masła}, {jabłka}</td></tr><tr><td>мужской, живое</td><td>-a</td><td>{brata}, {psa}, {lekarza}</td></tr><tr><td>мужской, предметы</td><td>-u или -a</td><td>{cukru}, {soku}, {sera}, {chleba}</td></tr></table>
<p>Вещества и абстрактное чаще получают -u ({cukru}, {czasu}, {ryżu}), предметы с чёткой формой — -a ({noża}, {telefonu} — исключение). Учите вместе со словом.</p>
<p>Прилагательное: {dobrego sera}, {świeżej wody}.</p></section>
<section><h2>Во множественном числе</h2><table><tr><th>Род</th><th>Окончание</th><th>Пример</th></tr><tr><td>мужской твёрдый</td><td>-ów</td><td>{pomidorów}, {bananów}</td></tr><tr><td>мужской после мягких и шипящих</td><td>-i, -y</td><td>{gości}, {talerzy}</td></tr><tr><td>женский и средний</td><td>без окончания</td><td>{gruszek}, {jabłek}, {jajek}, {osób}</td></tr></table>
<p>Прилагательное: {świeżych owoców}.</p></section>
<section><h2>Сколько: после чего нужен родительный</h2><p>{ile} — сколько, {dużo} — много, {mało} — мало, {trochę} — немного, {kilka} — несколько, а также меры: {kilogram ziemniaków}, {pół kilo sera}, {litr mleka}, {butelka wody}, {paczka makaronu}, {dwadzieścia deka szynki} (200 граммов ветчины).</p>
<p>Числа от пяти: {pięć jabłek}, {dziesięć jajek}. А после 2, 3, 4 — именительный множественного: {dwa jabłka}, {trzy bułki}.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>«Два яблока» — {dwa jabłka}, это множественное число. По-русски там единственное, отсюда ошибки вроде «dwa pomidora». Правильно: {dwa pomidory}.</p><p>После пяти глагол стоит в единственном числе: {Pięć osób czeka.} — Пять человек ждут.</p><p>В магазине считают на {deka}: 10 граммов. {Dwadzieścia deka} — 200 граммов.</p></div>`,
d:["На рынке",[["Sprzedawca","Dzień dobry, w czym mogę pomóc?","Добрый день, чем могу помочь?"],["Klient","Poproszę kilogram pomidorów i pół kilo ogórków.","Килограмм помидоров и полкило огурцов."],["Sprzedawca","Proszę. Są też świeże truskawki.","Пожалуйста. Есть и свежая клубника."],["Klient","Nie, dziękuję, dzieci nie lubią truskawek. A są jabłka?","Нет, спасибо, дети не любят клубнику. А яблоки есть?"],["Sprzedawca","Słodkich już nie ma, są tylko kwaśne.","Сладких уже нет, есть только кислые."],["Klient","Mogą być. Pięć jabłek, proszę. I dziesięć jajek.","Подойдут. Пять яблок, пожалуйста. И десять яиц."],["Sprzedawca","Coś jeszcze? Może trochę sera?","Что-нибудь ещё? Может, немного сыра?"],["Klient","Tak, dwadzieścia deka białego sera.","Да, двести граммов творога."],["Sprzedawca","Razem trzydzieści osiem złotych.","Всего тридцать восемь злотых."],["Klient","Nie mam drobnych. Można kartą?","У меня нет мелочи. Можно картой?"]]],
ex:[
["Чего нет?","Поставьте слово в родительный падеж.",[
{q:"Nie ma ___. (woda)",a:["wody"],e:"Женский род: -y."},
{q:"Nie mam ___. (czas)",a:["czasu"],e:"Абстрактное мужского рода: -u."},
{q:"Nie lubię ___. (mleko)",a:["mleka"],e:"Средний род: -a."},
{q:"W domu nie ma ___. (chleb)",a:["chleba"],e:"chleb → chleba."},
{q:"Nie piję ___. (kawa)",a:["kawy"],e:"Отрицание меняет kawę на kawy."},
{q:"Nie mam ___. (brat)",a:["brata"],e:"Живое: -a."}]],
["Kilogram czego?","Поставьте в родительный множественного числа.",[
{q:"Kilogram ___. (pomidory)",a:["pomidorów"],e:"Мужской твёрдый: -ów."},
{q:"Pięć ___. (jabłka)",a:["jabłek"],e:"Без окончания, появляется беглое e."},
{q:"Dużo ___. (owoce)",a:["owoców"],e:"owoce → owoców."},
{q:"Sześć ___. (bułki)",a:["bułek"],e:"Без окончания, беглое e."},
{q:"Kilka ___. (osoby)",a:["osób"],e:"o → ó: osób."}]],
["Два, пять, много","Выберите форму.",[
{q:"dwa ___",o:["pomidory","pomidora","pomidorów"],e:"После 2, 3, 4 — именительный множественного."},
{q:"pięć ___",o:["jajek","jajka","jajko"],e:"После 5 — родительный множественного."},
{q:"trzy ___",o:["butelki","butelek","butelkę"],e:"trzy butelki."},
{q:"dużo ___",o:["cukru","cukier","cukrem"],e:"Вещество — родительный единственного."},
{q:"dwadzieścia deka ___",o:["szynki","szynka","szynkę"],e:"Мера + родительный."}]],
["Скажите «нет»","Напишите предложение с отрицанием целиком.",[
{q:"Mam samochód. → Nie…",a:["Nie mam samochodu"],e:"samochód → samochodu."},
{q:"Lubię herbatę. → Nie…",a:["Nie lubię herbaty"],e:"herbatę → herbaty."},
{q:"Jest masło. → Nie…",a:["Nie ma masła"],e:"jest → nie ma + родительный."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Литр молока, пожалуйста.",w:["Poproszę litr mleka.","Litr mleka poproszę."],e:"Мера + родительный."},
{q:"У меня нет мелочи.",w:["Nie mam drobnych."],e:"drobne — мелочь, склоняется как прилагательное."},
{q:"Сколько это килограммов?",w:["Ile to kilogramów?"],e:"ile + родительный множественного."}]]],
em:["Грамматика: выберите форму в тексте","На экзамене формы дают в скобках внутри связного рассказа. Прочитайте весь текст, затем выбирайте.",[
{q:"(1)",o:["mleka","mleko","mlekiem"],e:"nie ma + родительный."},
{q:"(2)",o:["jajek","jajka","jajkami"],e:"sześć + родительный множественного."},
{q:"(3)",o:["bułki","bułek","bułkę"],e:"cztery + именительный множественного."},
{q:"(4)",o:["sera","ser","serem"],e:"trochę + родительный."},
{q:"(5)",o:["pieniędzy","pieniądze","pieniędzmi"],e:"dużo + родительный: pieniędzy."}],
"Dzisiaj w lodówce nie ma (1)…, więc idę do sklepu. Kupuję sześć (2)…, cztery (3)… i trochę (4)…. Zakupy są drogie, a ja nie mam przy sobie dużo (5)…. Płacę kartą i wracam do domu."],
v:["nie ma|нет, отсутствует","ile?|сколько?","dużo|много","mało|мало","trochę|немного","kilka|несколько","kilogram|килограмм","pół|половина, пол-","butelka|бутылка","paczka|пачка, посылка","pomidor|помидор","ogórek|огурец","truskawki|клубника","jajko|яйцо","masło|масло","szynka|ветчина","biały ser|творог","drobne|мелочь","pieniądze|деньги","słodki|сладкий"]},

{t:"Вчера",g:"После урока Вы сможете рассказать, что делали вчера. В конце — контрольная за уровень A1.",
th:`<section><h2>Прошедшее время: окончание называет лицо</h2><p>Отбросьте -ć и добавьте -ł, а затем окончание лица. Мужчина и женщина говорят о себе по-разному.</p>
<table><tr><th>Кто</th><th>Мужчина</th><th>Женщина</th></tr><tr><td>ja</td><td>{robiłem}</td><td>{robiłam}</td></tr><tr><td>ty</td><td>{robiłeś}</td><td>{robiłaś}</td></tr><tr><td>on, ona</td><td>{robił}</td><td>{robiła}</td></tr><tr><td>ono</td><td colspan="2">{robiło}</td></tr></table>
<table><tr><th>Кто</th><th>Есть хотя бы один мужчина</th><th>Без мужчин</th></tr><tr><td>my</td><td>{robiliśmy}</td><td>{robiłyśmy}</td></tr><tr><td>wy</td><td>{robiliście}</td><td>{robiłyście}</td></tr><tr><td>oni, one</td><td>{robili}</td><td>{robiły}</td></tr></table>
<p>Местоимение опускают: {Wczoraj pracowałem.} Вежливо: {Co pan robił?}, {Co pani robiła?}</p></section>
<section><h2>Быть</h2><p>{byłem}, {byłam} — я был, была; {był}, {była}, {było}; {byliśmy}, {byłyśmy}; {byli}, {były}. «Не было» — {nie było} и родительный: {Nie było chleba.}</p></section>
<section><h2>Глаголы с сюрпризом</h2><table><tr><th>Инфинитив</th><th>Он</th><th>Она</th><th>Они</th></tr><tr><td>iść</td><td>{szedł}</td><td>{szła}</td><td>{szli}</td></tr><tr><td>jeść</td><td>{jadł}</td><td>{jadła}</td><td>{jedli}</td></tr><tr><td>mieć</td><td>{miał}</td><td>{miała}</td><td>{mieli}</td></tr><tr><td>chcieć</td><td>{chciał}</td><td>{chciała}</td><td>{chcieli}</td></tr><tr><td>móc</td><td>{mógł}</td><td>{mogła}</td><td>{mogli}</td></tr></table>
<p>У глаголов на -eć гласная меняется: e → a, но перед -li возвращается e: {widział}, {widzieli}.</p></section>
<section><h2>Когда это было</h2><p>{wczoraj} — вчера, {przedwczoraj} — позавчера, {w zeszłym tygodniu} — на прошлой неделе, {w zeszłym roku} — в прошлом году, {rok temu} — год назад, {dwa dni temu} — два дня назад.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>По-русски «я делал», по-польски одно слово: {robiłem}. «Ja robił» — самая узнаваемая ошибка.</p><p>В формах на -śmy и -ście ударение по норме стоит на третьем слоге от конца: {robiliśmy} — «роби́лишьмы».</p></div>`,
d:["Как прошли выходные",[["Karol","Cześć, Nadia! Co robiłaś w weekend?","Привет, Надя! Что ты делала в выходные?"],["Nadia","W sobotę byłam w Sopocie z siostrą.","В субботу я была в Сопоте с сестрой."],["Karol","Świetnie! Pogoda była ładna?","Отлично! Погода была хорошая?"],["Nadia","Tak, było ciepło. Spacerowałyśmy i jadłyśmy lody.","Да, было тепло. Мы гуляли и ели мороженое."],["Karol","A w niedzielę?","А в воскресенье?"],["Nadia","Odpoczywałam w domu i czytałam. A ty co robiłeś?","Отдыхала дома и читала. А ты что делал?"],["Karol","Pracowałem w sobotę, niestety.","Работал в субботу, к сожалению."],["Nadia","Oj, szkoda! Cały dzień?","Ой, жалко! Весь день?"],["Karol","Do trzeciej. Potem oglądałem mecz z kolegami.","До трёх. Потом смотрел матч с приятелями."]]],
ex:[
["Прошедшее время: один человек","Поставьте глагол в прошедшее время.",[
{q:"Wczoraj (ja, мужчина) ___ do ósmej. (pracować)",a:["pracowałem"],e:"Мужчина: -łem."},
{q:"(Ja, женщина) ___ książkę. (czytać)",a:["czytałam"],e:"Женщина: -łam."},
{q:"Marta ___ obiad. (gotować)",a:["gotowała"],e:"ona: -ła."},
{q:"Tomek nie ___ czasu. (mieć)",a:["miał"],e:"mieć: он miał."},
{q:"Gdzie pani ___? (być)",a:["była"],e:"pani: была — była."},
{q:"Piotr ___ zupę. (jeść)",a:["jadł"],e:"jeść: он jadł."}]],
["Прошедшее время: несколько человек","Выберите форму.",[
{q:"Anna i Ewa ___ w kinie.",o:["były","byli","była"],e:"Только женщины: były."},
{q:"Rodzice ___ w górach.",o:["byli","były","był"],e:"Есть мужчина: byli."},
{q:"My (Jan i Ola) ___ film.",o:["oglądaliśmy","oglądałyśmy","oglądali"],e:"Есть мужчина: -liśmy."},
{q:"Dzieci ___ w parku.",o:["były","byli","było"],e:"dzieci — не лично-мужская форма: były."}]],
["Контрольная A1: падежи","Поставьте слово в нужную форму.",[
{q:"Jestem ___. (nauczyciel)",a:["nauczycielem"],e:"Творительный: -em."},
{q:"Poproszę ___. (herbata)",a:["herbatę"],e:"Винительный: -ę."},
{q:"Mieszkam w dużym ___. (dom)",a:["domu"],e:"Исключение: w domu."},
{q:"Nie mam ___. (siostra)",a:["siostry"],e:"Отрицание → родительный."},
{q:"Jadę do pracy ___. (autobus)",a:["autobusem"],e:"Творительный без предлога."},
{q:"Kupuję pięć ___. (banany)",a:["bananów"],e:"После 5 — родительный множественного: -ów."},
{q:"Kawa z ___. (cukier)",a:["cukrem"],e:"z + творительный, беглое e выпадает."}]],
["Контрольная A1: реакция","Выберите уместный ответ.",[
{q:"{Przepraszam, która godzina?}",o:["Wpół do piątej.","O piątej.","Pięć lat."],e:"Który час — без предлога."},
{q:"{Ile pan ma lat?}",o:["Czterdzieści dwa.","Czterdzieści dwa złote.","O czwartej."],e:"Спрашивают о возрасте."},
{q:"{Skąd pani jest?}",o:["Z Mińska.","W Mińsku.","Do Mińska."],e:"skąd? — откуда?"},
{q:"{Kartą czy gotówką?}",o:["Kartą, proszę.","Z mlekiem, proszę.","Razem."],e:"Спрашивают о способе оплаты."},
{q:"{Jak dojść do apteki?}",o:["Prosto i w lewo.","Tramwajem jeżdżę.","Wczoraj."],e:"Спрашивают дорогу."}]],
["Контрольная A1: соберите фразу","Нажимайте на слова по порядку.",[
{q:"Вчера я был у врача. (мужчина)",w:["Wczoraj byłem u lekarza.","Byłem wczoraj u lekarza."],e:"u + родительный — у кого."},
{q:"В холодильнике не было молока.",w:["W lodówce nie było mleka.","Nie było mleka w lodówce."],e:"nie było + родительный."},
{q:"Моя сестра работает в банке.",w:["Moja siostra pracuje w banku."],e:"bank → w banku."}]]],
em:["Письмо: мой вчерашний день","Напишите другу сообщение о том, как прошёл Ваш вчерашний день. Скажите, что Вы делали утром, днём и вечером, какая была погода и что понравилось. Объём — около 50 слов.",null,null,
"Cześć, Aniu! Wczoraj miałam wolny dzień. Rano długo spałam, a potem robiłam zakupy na targu. Kupiłam warzywa i dużo owoców. Po południu byłam w parku z koleżanką. Było ciepło i słonecznie. Piłyśmy kawę i rozmawiałyśmy. Wieczorem gotowałam zupę i oglądałam polski film. Był bardzo ciekawy! A co ty robiłaś? Pozdrawiam, Lena",
["Есть обращение, вопрос к адресату и подпись","Описаны утро, день и вечер","Сказано о погоде","Глаголы стоят в прошедшем времени и в Вашем роде: -łem или -łam","Объём от 45 до 60 слов"]],
v:["wczoraj|вчера","przedwczoraj|позавчера","tydzień temu|неделю назад","w zeszłym roku|в прошлом году","weekend|выходные","pogoda|погода","ciepło|тепло","zimno|холодно","odpoczywać|отдыхать","spacerować|гулять","oglądać|смотреть","rozmawiać|разговаривать","czytać|читать","książka|книга","lody|мороженое","kolega|приятель, коллега","koleżanka|приятельница, коллега","szkoda|жаль","niestety|к сожалению","potem|потом"]}
];
