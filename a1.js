/* Уроки 4–10, уровень A1. Формат описан в index.html перед массивом L. */
const A1=[
{t:"Моя семья",g:"После урока Вы сможете рассказать о родных, назвать их возраст и описать характер и внешность.",
th:"",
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
th:"",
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
th:"",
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
th:"",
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
th:"",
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
th:"",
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
th:"",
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
