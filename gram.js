/* Справочник «Грамматика»: g — группа, t — название, s — о чём тема, x — текст в той же разметке, что и в th1.js. Порядок тем не менять: на номера ведут ссылки из уроков. */
const GRAM=[
{g:"Падежи",t:"Семь падежей: как выбрать нужный",s:"вопросы, карта, порядок рассуждения",x:`
## Что делает падеж
Падеж — это окончание, которое показывает роль слова. В {Anna lubi Marka} любит Анна, в {Annę lubi Marek} — Марек. Порядок слов один, а смысл разный, и видно это только по окончаниям.
## Карта семи падежей
| Падеж | Вопросы | Когда нужен | Пример |
| [[3|mianownik]] | kto? co? | подлежащее; после to jest | {To jest nowy dom.} |
| [[4|dopełniacz]] | kogo? czego? | отсутствие, количество, принадлежность; do, z, od, bez, dla, u | {Nie mam czasu.} |
| [[5|celownik]] | komu? czemu? | адресат; dzięki, przeciwko | {Pomagam bratu.} |
| [[6|biernik]] | kogo? co? | на что направлено действие; na, przez, za | {Kupuję chleb.} |
| [[7|narzędnik]] | kim? czym? | кем быть, чем, с кем; z, pod, nad, przed, za | {Jadę autobusem.} |
| [[8|miejscownik]] | o kim? o czym? | где, о чём; только с w, na, przy, o, po | {w Krakowie} |
| [[9|wołacz]] | — | обращение | {Panie Marku!} |
## Порядок рассуждения
**Шаг 1. Есть ли перед словом предлог?** Если да, падеж выбирает он: {bez} — всегда родительный, {przy} — всегда предложный. У w, na, za, pod, nad, przed два варианта, их различает вопрос «где или куда?».
**Шаг 2. Предлога нет — смотрим на глагол.** {Mam} — что? винительный. {Jestem} — кем? творительный. {Pomagam} — кому? дательный. {Szukam} — чего? родительный.
**Шаг 3. Есть ли nie?** Тогда винительный превращается в родительный.
**Шаг 4. Определяем род и последнюю согласную** и берём окончание из таблицы.
## Пример рассуждения
**«Я ищу подругу в большом парке».**
- szukam — глагол с родительным: koleżanka → {koleżanki}.
- w — где? предложный: park, после k окончание -u → {parku}.
- duży → мужской род предложного: {dużym}.
- {Szukam koleżanki w dużym parku.}
## Все окончания единственного числа
| Падеж | Мужской: dobry brat, nowy dom | Женский: nowa szkoła | Средний: małe okno |
| Mianownik | {dobry brat}, {nowy dom} | {nowa szkoła} | {małe okno} |
| Dopełniacz | {dobrego brata}, {nowego domu} | {nowej szkoły} | {małego okna} |
| Celownik | {dobremu bratu}, {nowemu domowi} | {nowej szkole} | {małemu oknu} |
| Biernik | {dobrego brata}, {nowy dom} | {nową szkołę} | {małe okno} |
| Narzędnik | {dobrym bratem}, {nowym domem} | {nową szkołą} | {małym oknem} |
| Miejscownik | {dobrym bracie}, {nowym domu} | {nowej szkole} | {małym oknie} |
| Wołacz | {dobry bracie} | {nowa szkoło} | {małe okno} |
## Все окончания множественного числа
| Падеж | Мужчины: dobrzy bracia | Остальные: nowe szkoły, małe okna |
| Mianownik | {dobrzy bracia} | {nowe szkoły}, {małe okna} |
| Dopełniacz | {dobrych braci} | {nowych szkół}, {małych okien} |
| Celownik | {dobrym braciom} | {nowym szkołom}, {małym oknom} |
| Biernik | {dobrych braci} | {nowe szkoły}, {małe okna} |
| Narzędnik | {dobrymi braćmi} | {nowymi szkołami}, {małymi oknami} |
| Miejscownik | {dobrych braciach} | {nowych szkołach}, {małych oknach} |
= Что можно сэкономить: у женского рода дательный и предложный совпадают. У неживых мужских и у среднего рода винительный равен именительному. Во множественном -om, -ami, -ach общие для всех.
!! Чем отличается от русского
В настоящем времени «быть» требует творительного: {Jestem inżynierem.}
Отрицание всегда меняет винительный на родительный.
«Слушать, искать, нуждаться» — с родительным: {słuchać radia}, {szukać pracy}, {potrzebować pomocy}.
`},
{g:"Падежи",t:"Род существительных",s:"ten, ta, to и слова-исключения",x:`
## Как узнать род
| Род | Конец слова | Примеры |
| мужской, {ten} | согласная | {ten stół}, {ten pokój}, {ten lekarz} |
| женский, {ta} | -a, -i | {ta praca}, {ta gospodyni}, {ta pani} |
| средний, {to} | -o, -e, -ę, -um | {to biuro}, {to morze}, {to zwierzę}, {to centrum} |
## Мужские слова на -a
Это люди: {tata}, {kolega}, {kierowca}, {dentysta}, {artysta}, {turysta}, {mężczyzna}. В единственном числе они склоняются по женскому образцу, а прилагательное и глагол при них мужские: {Mój kolega był zmęczony.}, {Znam dobrego dentystę.}
## Женские слова на согласную
Обычно они кончаются на мягкую или шипящую.
- все слова на -ość: {miłość} — любовь, {radość} — радость, {wiadomość} — новость
- частые: {noc} — ночь, {rzecz} — вещь, {sól} — соль, {twarz} — лицо, {część} — часть, {pomoc} — помощь, {wieś} — деревня, {jesień} — осень, {kolej} — железная дорога, {podróż} — путешествие
## Род не такой, как в русском
| По-польски | По-русски |
| {ten problem}, {ten program} | проблема — женский, программа — женский |
| {ta kawa} | кофе — мужской |
| {ten medal}, {ten ból} | медаль, боль — женские |
| {ta twarz} | лицо — средний |
| {ta kontrola} | контроль — мужской |
| {to muzeum}, {to liceum} | музей, лицей — мужские |
| {ta grypa}, {ten gips} | грипп — мужской |
## Мужской род делится ещё раз
| Подгруппа | Винительный единственного | Именительный множественного |
| люди: student | {studenta} | {studenci}, {ci studenci} |
| животные: kot | {kota} | {koty}, {te koty} |
| вещи: dom | {dom} | {domy}, {te domy} |
В единственном числе важно, живое ли это. Во множественном — мужчина ли это.
`},
{g:"Падежи",t:"Именительный падеж: mianownik",s:"подлежащее и множественное число",x:`
## Когда нужен
- подлежащее: {Pociąg odjeżdża.} — Поезд отправляется.
- после {to}, {to jest}, {to są}: {To są moje klucze.} — Это мои ключи.
- с глаголами {podobać się}, {smakować}, {boleć}: {Podoba mi się ten film.}, {Boli mnie głowa.} Подлежащее здесь — фильм и голова.
- прилагательное после быть: {Kawa jest gorąca.}
## Множественное число: не мужчины
| Конец основы | Окончание | Примеры |
| твёрдая согласная | **-y** | {stoły}, {szkoły}, {koty}, {lampy} |
| k, g | **-i** | {książki}, {ołówki}, {nogi}, {rogi} |
| мягкая, шипящая, c, l, j | **-e** | {ulice}, {klucze}, {pokoje}, {lekcje}, {hotele} |
| средний род | **-a** | {okna}, {jabłka}, {muzea}, {zdjęcia} |
| женские на -ość и часть других | **-i**, **-y** | {wiadomości}, {rzeczy}; но {noce} |
Прилагательное — всегда **-e**: {nowe stoły}, {dobre książki}, {małe okna}, {drogie hotele}.
## Множественное число: мужчины
Для групп людей, где есть мужчина, согласная смягчается, а прилагательное получает -i или -y.
| Окончание | Кто | Примеры |
| **-i** со смягчением | большинство на твёрдую | {studenci}, {sąsiedzi}, {Francuzi} |
| **-y** | на k, g, r, -ec | {Polacy}, {koledzy}, {aktorzy}, {chłopcy} |
| **-owie** | родство, титулы | {synowie}, {panowie}, {dziadkowie} |
| **-e** | на мягкую и шипящую | {nauczyciele}, {lekarze}, {kucharze} |
Прилагательные: {dobrzy lekarze}, {młodzi ludzie}, {polscy aktorzy}, {mili sąsiedzi}. Подробно — урок 20.
## Особые слова
| Один | Много | Один | Много |
| {człowiek} | {ludzie} | {dziecko} | {dzieci} |
| {brat} | {bracia} | {ręka} | {ręce} |
| {rok} | {lata} | {oko} | {oczy} |
| {tydzień} | {tygodnie} | {ucho} | {uszy} |
| {dzień} | {dni} | {zwierzę} | {zwierzęta} |
Только множественное: {drzwi} — дверь, {spodnie} — брюки, {okulary} — очки, {nożyczki} — ножницы, {urodziny} — день рождения.
`},
{g:"Падежи",t:"Родительный падеж: dopełniacz",s:"нет, сколько, чей, откуда",x:`
## Когда нужен
| Случай | Примеры |
| отсутствие | {Nie ma prądu.} — Нет электричества. |
| отрицание вместо винительного | {Nie lubię mleka.}, {Nie widzę twojej siostry.} |
| количество | {dużo ludzi}, {kilka dni}, {litr wody} |
| числа от пяти | {sześć biletów} |
| принадлежность | {samochód ojca}, {numer domu} — номер дома |
| даты | {piątego maja} — пятого мая |
| пожелания | {Miłego dnia!}, {Smacznego!}, {Wszystkiego najlepszego!} |
| предлоги | {do}, {z}, {od}, {bez}, {dla}, {u}, {obok}, {koło}, {podczas}, {zamiast} |
## Глаголы, которые его требуют
| Глагол | Пример | В русском |
| {szukać} — искать | {Szukam mieszkania.} | ищу квартиру |
| {słuchać} — слушать | {Słucham radia.} | слушаю радио |
| {potrzebować} — нуждаться | {Potrzebuję pomocy.} | мне нужна помощь |
| {używać} — использовать | {Używam telefonu.} | использую телефон |
| {uczyć się} — учиться | {Uczę się polskiego.} | учу польский |
| {bać się} — бояться | {Boję się psów.} | боюсь собак |
| {zapomnieć} — забыть | {Zapomniałem klucza.} | забыл ключ |
| {życzyć} — желать | {Życzę zdrowia.} | желаю здоровья |
| {próbować} — пробовать | {Próbuję zupy.} | пробую суп |
| {pilnować} — присматривать | {Pilnuję dziecka.} | присматриваю за ребёнком |
## Единственное число
| Род | Прилагательное | Существительное | Примеры |
| мужской, живое | -ego | -a | {małego psa}, {dobrego lekarza} |
| мужской, неживое | -ego | -u или -a | {nowego domu}, {dużego noża} |
| средний | -ego | -a | {zimnego piwa}, {dużego miasta} |
| женский, твёрдая | -ej | -y | {nowej szkoły}, {zimnej wody} |
| женский, k, g, мягкая | -ej | -i | {długiej drogi}, {małej kuchni} |
Какие слова берут -u, а какие -a, — в уроке 9.
## Множественное число
| Кто | Окончание | Примеры |
| мужской, твёрдая | -ów | {stołów}, {studentów}, {Polaków} |
| мужской, мягкая и шипящая | -i, -y, реже -ów | {nauczycieli}, {kluczy}, {pokoi}, {krajów} |
| женский на -a, средний | без окончания | {szkół}, {ulic}, {okien}, {miast} |
| женский на согласную | -i, -y | {wiadomości}, {rzeczy} |
Прилагательные -ych, -ich: {nowych stołów}, {tanich hoteli}.
Когда окончание исчезает, появляется беглое e ({matka} — {matek}) или o переходит в ó ({droga} — {dróg}).
!! Типичные ошибки
«Szukam pracę» — неверно, нужен родительный: {Szukam pracy.}
«Nie mam czas» — неверно: {Nie mam czasu.}
«Pięć złote» — неверно: {pięć złotych}.
`},
{g:"Падежи",t:"Дательный падеж: celownik",s:"кому: помогать, нравиться, холодно",x:`
## Когда нужен
| Случай | Примеры |
| адресат | {Daję córce prezent.} — Даю дочери подарок. |
| состояние человека | {Zimno mi.} — Мне холодно. {Smutno jej.} — Ей грустно. |
| нравится, вкусно, кажется | {Podoba mi się.}, {Smakuje mi.}, {Wydaje mi się, że…} |
| предлоги | {dzięki tobie} — благодаря тебе, {przeciwko wojnie} — против войны, {wbrew radom} — вопреки советам |
Частые глаголы: {dać} — дать, {pomagać} — помогать, {dziękować} — благодарить, {mówić} — говорить, {pokazać} — показать, {kupić} — купить, {życzyć} — желать, {ufać} — доверять.
## Окончания
| Род | Прилагательное | Существительное | Примеры |
| мужской | -emu | **-owi** | {dobremu lekarzowi}, {synowi}, {mężowi} |
| мужской, короткий список | -emu | **-u** | {bratu}, {ojcu}, {panu}, {chłopcu}, {psu}, {kotu} |
| средний | -emu | **-u** | {małemu dziecku}, {miastu} |
| женский | -ej | как в предложном: **-e**, **-i**, **-y** | {siostrze}, {mamie}, {córce}, {babci}, {pani} |
| множественное | -ym, -im | **-om** | {dobrym kolegom}, {dzieciom}, {rodzicom} |
У женского рода перед -e те же чередования, что в предложном: siostra → {siostrze}, córka → {córce}, koleżanka → {koleżance}.
## Местоимения
| Кто | Кому | Кто | Кому |
| ja | {mi}, {mnie} | my | {nam} |
| ty | {ci}, {tobie} | wy | {wam} |
| on, ono | {mu}, {jemu} | oni, one | {im} |
| ona | {jej} | pan, pani | {panu}, {pani} |
Короткие формы — внутри фразы: {Daj mi wodę.} Длинные — в начале и для контраста: {Mnie się podoba, a tobie?}
## Где русский и польский расходятся
| По-русски | По-польски |
| мне нужен врач | {Potrzebuję lekarza.} — я и родительный |
| мне 30 лет | {Mam trzydzieści lat.} — я имею |
| мне нужно идти | {Muszę iść.} |
| звонить маме | {dzwonić do mamy} — do и родительный |
| верить людям | {wierzyć ludziom} — совпадает |
`},
{g:"Падежи",t:"Винительный падеж: biernik",s:"что вижу, покупаю, люблю; куда",x:`
## Когда нужен
| Случай | Примеры |
| объект действия | {Czytam książkę.}, {Widzę Marka.}, {Kupuję chleb.} |
| предлоги {przez}, {na}, {za}, {o}, {po} | {przez park} — через парк, {czekać na autobus}, {płacić za obiad}, {prosić o pomoc}, {iść po chleb} |
| «куда» с {na}, {w}, {nad}, {pod}, {przed}, {za} | {na stół}, {w góry}, {nad morze} |
| дни недели | {w środę}, {w niedzielę} |
| длительность | {Czekam godzinę.} — Жду час. |
## Окончания
| Род | Прилагательное | Существительное | Примеры |
| женский на -a | -ą | -ę | {nową książkę}, {dobrą kawę} |
| женский на согласную | -ą | не меняется | {długą noc}, {dobrą wiadomość} |
| мужской, живое | -ego | -a | {dobrego lekarza}, {małego kota} |
| мужской, неживое | не меняется | не меняется | {nowy dom}, {czarny chleb} |
| средний | не меняется | не меняется | {małe dziecko}, {zimne piwo} |
| множественное, мужчины | -ych | как родительный | {dobrych lekarzy}, {moich synów} |
| множественное, остальные | -e | как именительный | {nowe książki}, {małe koty}, {dobre lekarki} |
Исключение: {pani} — {panią}. {Ta} меняется на {tę}: {tę książkę}; в разговоре говорят и {tą}.
## Глагол с предлогом
Эти сочетания учат целиком, дословный перевод подводит.
| По-польски | По-русски |
| {czekać na kogoś} | ждать кого-то |
| {prosić o rachunek} | просить счёт |
| {pytać o drogę} | спрашивать дорогу |
| {dziękować za pomoc} | благодарить за помощь |
| {przepraszać za spóźnienie} | извиняться за опоздание |
| {grać w piłkę} | играть в мяч |
| {mieć ochotę na lody} | хотеть мороженого |
| {martwić się o dzieci} | беспокоиться о детях |
## Два вопроса вместо таблицы
- Есть nie? Тогда не винительный, а родительный: {Czytam książkę.} — {Nie czytam książki.}
- Мужской род: живое? Да — -a. Нет — без изменений. Помните о группах с -a: {banana}, {tenisa}, {dolara}, {fiata}.
!! Типичные ошибки
«Czekam autobus» — неверно: {Czekam na autobus.}
«Mam brat» — неверно: {Mam brata.}
«Lubię dobrę kawę» — неверно: {dobrą kawę}, у прилагательного -ą.
`},
{g:"Падежи",t:"Творительный падеж: narzędnik",s:"кем, чем, с кем, где",x:`
## Когда нужен
| Случай | Примеры |
| кем быть, стать | {Jestem kucharzem.}, {Chcę zostać lekarką.} — Хочу стать врачом. |
| инструмент | {Piszę długopisem.} — Пишу ручкой. |
| транспорт | {Jadę pociągiem.} |
| {z} — вместе с | {z mężem}, {z cukrem} |
| {nad}, {pod}, {przed}, {za}, {między} — где? | {pod stołem}, {za domem}, {przed obiadem} — перед обедом |
| время | {wieczorem}, {latem} — летом, {zimą} — зимой |
| путь | {iść ulicą}, {jechać autostradą} — ехать по автостраде |
| глаголы | {interesować się sportem}, {zajmować się dziećmi} — заниматься детьми, {opiekować się babcią} — заботиться о бабушке |
## Окончания
| Род | Прилагательное | Существительное | Примеры |
| мужской, средний | -ym, -im | -em, после k, g -iem | {nowym domem}, {dużym oknem}, {małym ptakiem} |
| женский | -ą | -ą | {nową pracą}, {długą nocą} |
| множественное | -ymi, -imi | -ami | {nowymi domami}, {dobrymi kawami} |
С -mi: {dziećmi}, {ludźmi}, {gośćmi}, {braćmi}, {przyjaciółmi}, {końmi}, {pieniędzmi}. {Ręka} — {rękami} или {rękoma}.
## Где или куда: пять предлогов с двумя падежами
| Предлог | Где? Творительный | Куда? Винительный |
| {pod} | {Kot śpi pod stołem.} | {Kot idzie pod stół.} |
| {nad} | {Lampa wisi nad łóżkiem.} | {Jadę nad jezioro.} |
| {przed} | {Stoję przed domem.} | {Wychodzę przed dom.} |
| {za} | {Parking jest za hotelem.} | {Jadę za granicę.} |
| {między} | {między nami} | {wejść między ludzi} |
## Być: творительный или именительный
- существительное — творительный: {Ewa jest nauczycielką.}
- прилагательное одно — именительный: {Ewa jest miła.}
- прилагательное с существительным — оба в творительном: {Ewa jest miłą nauczycielką.}
- после {to} — именительный: {Ewa to miła nauczycielka.}
!! Типичные ошибки
«Jestem lekarz» — неверно: {Jestem lekarzem.}
«Jadę z autobusem» — неверно: {Jadę autobusem.}
«Ona jest zmęczoną» — неверно: {Ona jest zmęczona.}
`},
{g:"Падежи",t:"Предложный падеж: miejscownik",s:"где и о чём; смягчение согласных",x:`
## Когда нужен
Только после пяти предлогов.
| Предлог | Примеры |
| {w} | {w domu}, {w maju} — в мае, {w tym roku} — в этом году |
| {na} | {na stole}, {na wakacjach} — в отпуске |
| {o} | {mówić o pracy}, {myśleć o domu}, {o piątej} |
| {po} | {po obiedzie} — после обеда, {chodzić po mieście} — ходить по городу |
| {przy} | {przy oknie}, {przy pracy} — за работой |
## Окончания
| Основа кончается на | Мужской, средний | Женский |
| p, b, f, w, m, n, s, z | **-ie**: {sklepie}, {klubie}, {oknie}, {nosie} | **-ie**: {mapie}, {kawie}, {ścianie}, {klasie} |
| t, d | **-cie, -dzie**: {bilecie}, {obiedzie} | **-cie, -dzie**: {gazecie}, {wodzie} |
| r, ł | **-rze, -le**: {teatrze}, {stole} | **-rze, -le**: {siostrze}, {szkole} |
| k, g, ch | **-u**: {parku}, {pociągu}, {dachu} | **-ce, -dze, -sze**: {matce}, {nodze}, {musze} |
| cz, sz, ż, rz, c, dz | **-u**: {koszu}, {miesiącu}, {morzu} | **-y**: {pracy}, {podróży}, {tarczy} |
| мягкая, l, j | **-u**: {hotelu}, {kraju}, {zdjęciu} | **-i**: {babci}, {lekcji}, {jesieni} |
Исключения с -u: {w domu}, {o synu}, {o panu}. Множественное число — **-ach** у всех: {w sklepach}, {w książkach}, {na zdjęciach}. Особые: {w Niemczech}, {we Włoszech}, {na Węgrzech}.
Прилагательные: мужской и средний -ym, -im; женский -ej; множественное -ych, -ich.
## Слова на -um и имена
{muzeum}, {centrum}, {liceum} в единственном числе не меняются: {w centrum}. Во множественном меняются: {w muzeach}.
{o Ani}, {o Marku}, {o Tomku}, {o Pawle}, {o Ewie}. В Marek и Paweł гласная выпадает.
## Когда w превращается в we
Перед стечением согласных с w или f: {we Wrocławiu}, {we wtorek}, {we Francji}, {we mnie}.
## Гласные внутри слова
| Чередование | Примеры |
| a → e | {las} — {w lesie}, {świat} — {w świecie}, {lato} — {w lecie} |
| ó → o | {stół} — {na stole}, {kościół} — {w kościele} |
| ą → ę | {ząb} — {w zębie}, {mąż} — {o mężu} |
| беглое e | {palec} — {na palcu}, {dworzec} — {na dworcu} |
!! Типичные ошибки
«W sklepu» — неверно: {w sklepie}. Окончание -u только после k, g, ch, шипящих и мягких.
«Na stołe» — неверно: {na stole}, ł переходит в l.
«W domie» — неверно: {w domu}.
`},
{g:"Падежи",t:"Звательный падеж: wołacz",s:"как обратиться к человеку",x:`
## Когда нужен
При обращении: в письме, поздравлении, вежливом разговоре. В быту имя часто оставляют в именительном: {Marek, chodź!} С {pan} и в письмах звательный обязателен: {Panie Marku!}, {Droga Aniu!}
## Окончания
| Кто | Окончание | Примеры |
| женские на твёрдую + a | -o | {mamo}, {Ewo}, {Anno}, {siostro} |
| ласковые женские | -u | {Aniu}, {Kasiu}, {babciu}, {ciociu} |
| женские на -ia, -ja | -io, -jo | {Mario}, {Zofio} |
| мужские на твёрдую | как в предложном, -e | {Adamie}, {Piotrze}, {bracie}, {Janie} |
| мужские на k, g, ch и мягкие | -u | {Marku}, {Tomku}, {Andrzeju}, {synu}, {dziadku} |
| мужские на -ec | -cze | {chłopcze}, {ojcze} |
| множественное | как именительный | {Drodzy państwo!}, {Dzieci!} |
{Pan} — {panie}, {pani} — {pani}, {tata} — {tato}, {kolega} — {kolego}, {ksiądz} — {proszę księdza}.
## Официально
- {Szanowny Panie!}, {Szanowna Pani!}, {Szanowni Państwo!} — Уважаемый…
- {Panie Doktorze!}, {Pani Doktor!} — врачу
- {Panie Dyrektorze!}, {Pani Dyrektor!}
Женские названия должностей при {pani} не меняются. По фамилии вслух не обращаются: «Panie Kowalski» звучит грубо, говорят {proszę pana} или {Panie Janie}.
`},
{g:"Связи",t:"Предлоги и падежи: где, куда, откуда",s:"три вопроса и полная таблица",x:`
## Три вопроса о месте
| Тип места | Куда? | Где? | Откуда? |
| здания, города, страны | {do} + родительный: {do banku} | {w} + предложный: {w banku} | {z} + родительный: {z banku} |
| открытое место, мероприятие | {na} + винительный: {na plażę} | {na} + предложный: {na plaży} | {z} + родительный: {z plaży} |
| человек | {do} + родительный: {do Ewy} | {u} + родительный: {u Ewy} | {od} + родительный: {od Ewy} |
| вода | {nad} + винительный: {nad rzekę} | {nad} + творительный: {nad rzeką} | {znad} + родительный: {znad rzeki} |
| горы | {w} + винительный: {w góry} | {w} + предложный: {w górach} | {z} + родительный: {z gór} |
Дом: {do domu} — {w domu} — {z domu}.
## С чем употребляют na
- учреждения-исключения: {na poczcie}, {na policji}, {na dworcu}, {na lotnisku}, {na uniwersytecie}, {na basenie}
- страны и края: {na Litwie}, {na Łotwie}, {na Słowacji}, {na Węgrzech}, {na Śląsku}, {na Mazurach}
- острова: {na Cyprze}, {na Malcie}
- события: {na koncercie}, {na weselu} — на свадьбе, {na egzaminie}
## Все частые предлоги
| Падеж | Предлоги |
| родительный | {do}, {z}, {od}, {bez}, {dla}, {u}, {obok}, {koło}, {około}, {podczas}, {według}, {zamiast}, {oprócz}, {wśród} |
| дательный | {dzięki}, {przeciwko}, {wbrew}, {ku} |
| винительный | {przez}; {na}, {w}, {nad}, {pod}, {przed}, {za} — куда?; {o}, {po}, {za} с глаголами |
| творительный | {z} — вместе с; {nad}, {pod}, {przed}, {za}, {między} — где? |
| предложный | {w}, {na} — где?; {o}, {po}, {przy} |
## Предлоги времени
| По-польски | По-русски |
| {o ósmej} | в восемь |
| {w poniedziałek}, {w maju}, {w 2027 roku} | в понедельник, в мае, в 2027 году |
| {przed obiadem}, {po obiedzie} | до обеда, после обеда |
| {od poniedziałku do piątku} | с понедельника по пятницу |
| {za tydzień}, {tydzień temu} | через неделю, неделю назад |
| {przez dwa dni} | в течение двух дней |
| {na tydzień} | на неделю |
!! Сравните с русским
«Через неделю» — {za tydzień}, а {przez tydzień} значит «в течение недели».
«Письмо от брата» — {list od brata}, а «письмо брата» — {list brata}.
«По телефону» — {przez telefon}. «По-моему» — {moim zdaniem}.
`},
{g:"Связи",t:"Чередования согласных и гласных",s:"t — ci, r — rz, k — c и другие",x:`
## Зачем они нужны
Согласная меняется, когда к ней присоединяется «мягкое» окончание. Это не каприз отдельных слов: одни и те же пары работают в падежах, во множественном числе мужчин, в глаголах и при образовании слов.
## Перед -e: предложный и женский дательный
| Пара | Примеры |
| t — ci | {kobieta} — {kobiecie}, {auto} — {aucie} |
| d — dzi | {woda} — {wodzie}, {sąsiad} — {sąsiedzie} |
| r — rz | {siostra} — {siostrze}, {komputer} — {komputerze} |
| ł — l | {szkoła} — {szkole}, {artykuł} — {artykule} |
| k — c | {matka} — {matce}, {Ameryka} — {Ameryce} |
| g — dz | {noga} — {nodze}, {Praga} — {Pradze} |
| ch — sz | {mucha} — {musze} |
| st — ści, zd — ździ | {miasto} — {mieście}, {gwiazda} — {gwieździe} |
| sł — śl, sn — śni | {masło} — {maśle}, {wiosna} — {wiośnie} |
| p, b, w, m, n, s, z — добавляется i | {mapa} — {mapie}, {klasa} — {klasie} |
## Мужчины во множественном числе
| Пара | Примеры |
| t — ci, d — dzi | {student} — {studenci}, {sąsiad} — {sąsiedzi} |
| k — cy, g — dzy | {Polak} — {Polacy}, {kolega} — {koledzy} |
| r — rzy | {aktor} — {aktorzy}, {dobry} — {dobrzy} |
| ch — si, sz — si | {Czech} — {Czesi}, {starszy} — {starsi} |
| ł — li | {miły} — {mili}, {był} — {byli} |
## В глаголах: «я» против «ты»
| Пара | Примеры |
| sz — si | {proszę} — {prosisz}, прошу |
| cz — k | {płaczę}, но {płakać} — плачу, плакать |
| c — ci | {płacę} — {płacisz}, плачу деньги |
| dz — dzi | {chodzę} — {chodzisz} |
| g — ż | {mogę} — {możesz} |
| r — rz | {biorę} — {bierzesz}, беру |
| d — dzi, s — si | {jadę} — {jedziesz}, {niosę} — {niesiesz}, несу |
## Гласные
| Пара | Примеры |
| ó — o | {stół} — {stoły}, {samochód} — {samochody}, {Kraków} — {w Krakowie} |
| ą — ę | {mąż} — {męża}, {ząb} — {zęby} |
| e — выпадает | {pies} — {psa}, {ojciec} — {ojca}, {wtorek} — {we wtorki} |
| e — появляется | {okno} — {okien}, {książka} — {książek} |
| a — e | {miasto} — {w mieście}, {widział} — {widzieli} |
| o — ó | {szkoła} — {szkół}, {droga} — {dróg} |
= Учите не правило, а пару из двух форм: {stół, na stole}; {ręka, w ręce}; {mogę, możesz}. Через месяц новые слова будут изменяться сами.
`},
{g:"Связи",t:"Местоимения во всех падежах",s:"mnie, mi, mną; jego и niego",x:`
## Личные местоимения
| Падеж | ja | ty | on, ono | ona | my | wy | oni | one |
| Mianownik | {ja} | {ty} | {on}, {ono} | {ona} | {my} | {wy} | {oni} | {one} |
| Dopełniacz | {mnie} | {cię}, {ciebie} | {go}, {jego}, {niego} | {jej}, {niej} | {nas} | {was} | {ich}, {nich} | {ich}, {nich} |
| Celownik | {mi}, {mnie} | {ci}, {tobie} | {mu}, {jemu}, {niemu} | {jej}, {niej} | {nam} | {wam} | {im}, {nim} | {im}, {nim} |
| Biernik | {mnie} | {cię}, {ciebie} | {go}, {jego}, {niego}; {ono} — {je}, {nie} | {ją}, {nią} | {nas} | {was} | {ich}, {nich} | {je}, {nie} |
| Narzędnik | {mną} | {tobą} | {nim} | {nią} | {nami} | {wami} | {nimi} | {nimi} |
| Miejscownik | {mnie} | {tobie} | {nim} | {niej} | {nas} | {was} | {nich} | {nich} |
## Короткая или длинная форма
- Короткая ({cię}, {ci}, {go}, {mu}, {mi}) стоит внутри фразы без ударения: {Kocham cię.}, {Znam go.}, {Pomogę mu.}
- Длинная ({ciebie}, {tobie}, {jego}, {jemu}, {mnie}) — в начале, для контраста и в одиночном ответе: {Kocham tylko ciebie!}, {Komu? — Jemu.}
- После предлога — длинная и с n- у третьего лица: {dla ciebie}, {dla niego}, {z nią}, {o nich}, {czekam na niego}.
## Вежливые формы
| Падеж | pan | pani | państwo |
| Dopełniacz | {pana} | {pani} | {państwa} |
| Celownik | {panu} | {pani} | {państwu} |
| Biernik | {pana} | {panią} | {państwa} |
| Narzędnik | {panem} | {panią} | {państwem} |
| Miejscownik | {panu} | {pani} | {państwu} |
{Dziękuję panu.}, {Rozumiem panią.}, {Rozmawiałem z panem wczoraj.}
## Притяжательные
{mój}, {twój}, {nasz}, {wasz}, {swój} склоняются как прилагательные: {mojego brata}, {mojej siostry}, {z moim bratem}, {w naszym domu}. {jego}, {jej}, {ich}, {pana}, {pani} не меняются.
{swój} — «свой», принадлежит подлежащему: {Marek kocha swoją żonę.} — свою. {Marek zna jego żonę.} — жену другого мужчины.
## Указательные и вопросительные
| Падеж | ten | ta | to | kto | co |
| Dopełniacz | {tego} | {tej} | {tego} | {kogo} | {czego} |
| Celownik | {temu} | {tej} | {temu} | {komu} | {czemu} |
| Biernik | {ten}, {tego} | {tę} | {to} | {kogo} | {co} |
| Narzędnik | {tym} | {tą} | {tym} | {kim} | {czym} |
| Miejscownik | {tym} | {tej} | {tym} | {kim} | {czym} |
Множественное число: {ci} — о группах с мужчиной, {te} — обо всех остальных.
## Кто-то, никто
{ktoś} — кто-то, {coś} — что-то, {gdzieś} — где-то; {nikt} — никто, {nic} — ничего, {nigdzie} — нигде, {nigdy} — никогда. С отрицательными словами нужно nie: {Nikt nie wie.}, {Nic nie mam.}
`},
{g:"Связи",t:"Прилагательные и наречия",s:"окончания, сравнение, dobry и dobrze",x:`
## Окончания прилагательных
| Падеж | Мужской | Женский | Средний | Множественное |
| Mianownik | {nowy} | {nowa} | {nowe} | {nowe}, о мужчинах {nowi} |
| Dopełniacz | {nowego} | {nowej} | {nowego} | {nowych} |
| Celownik | {nowemu} | {nowej} | {nowemu} | {nowym} |
| Biernik | {nowy}, живое {nowego} | {nową} | {nowe} | {nowe}, о мужчинах {nowych} |
| Narzędnik | {nowym} | {nową} | {nowym} | {nowymi} |
| Miejscownik | {nowym} | {nowej} | {nowym} | {nowych} |
После k, g вместо y стоит i, а перед e появляется i: {drogi}, {drogiego}, {drogim}, {drogie}.
## Прилагательное или наречие
| Какой? О предмете | Как? О действии и состоянии |
| {dobry film} | {On dobrze gotuje.} |
| {zły pomysł} — плохая идея | {Czuję się źle.} — Чувствую себя плохо. |
| {szybki pociąg} | {Jedziesz za szybko.} |
| {zimna woda} | {Dziś jest zimno.} |
| {ładna sukienka} | {Ładnie wyglądasz.} — Хорошо выглядишь. |
Наречие образуют на **-o** ({szybko}, {tanio}, {drogo}, {wysoko}) или на **-e** со смягчением ({dobrze}, {źle}, {ładnie}, {smacznie}).
## Сравнение прилагательных
| Как образуется | Примеры |
| **-szy** | {młody} — {młodszy}, {stary} — {starszy}, {tani} — {tańszy} |
| **-ejszy** после двух согласных | {ładny} — {ładniejszy}, {zimny} — {zimniejszy} |
| {bardziej} — длинные | {interesujący} — {bardziej interesujący} |
| не по правилу | {dobry} — {lepszy}, {zły} — {gorszy}, {duży} — {większy}, {mały} — {mniejszy} |
Самый — приставка **naj-**: {najlepszy}, {największy}, {najtańszy}.
Чем — {niż} с именительным или {od} с родительным: {Ewa jest starsza niż Marek.}, {Ewa jest starsza od Marka.}
## Сравнение наречий
{dobrze} — {lepiej} — {najlepiej}; {źle} — {gorzej}; {dużo} — {więcej}; {mało} — {mniej}; {szybko} — {szybciej}; {tanio} — {taniej}.
!! Типичные ошибки
«Dziś jest zimny» — неверно, если речь о погоде вообще: {Dziś jest zimno.} Но {zimny dzień} — холодный день.
«Bardziej dobry» — неверно: {lepszy}.
`},
{g:"Глаголы",t:"Настоящее время: четыре типа",s:"окончания и частые глаголы",x:`
## Четыре набора окончаний
| Кто | -am, -asz | -em, -esz | -ę, -esz | -ę, -isz, -ysz |
| ja | {czytam} | {umiem} | {piszę} | {mówię} |
| ty | {czytasz} | {umiesz} | {piszesz} | {mówisz} |
| on, pani | {czyta} | {umie} | {pisze} | {mówi} |
| my | {czytamy} | {umiemy} | {piszemy} | {mówimy} |
| wy | {czytacie} | {umiecie} | {piszecie} | {mówicie} |
| oni | {czytają} | {umieją} | {piszą} | {mówią} |
= Запомните три формы: я, ты, они. «Мы» — это «он» и -my, «вы» — это «он» и -cie.
## Как угадать тип
| Инфинитив | Чаще всего | Примеры |
| -ać | -am, -asz | {pytać} — {pytam}, {czekać} — {czekam}, {słuchać} — {słucham} |
| -ować | -uję, -ujesz | {pracować} — {pracuję}, {rezerwować} — {rezerwuję} |
| -awać | -aję, -ajesz | {dawać} — {daję}, {wstawać} — {wstaję} |
| -ić, -yć (длинные) | -ę, -isz, -ysz | {robić} — {robię}, {tańczyć} — {tańczę} |
| -ić, -yć (короткие) | -ję, -jesz | {pić} — {piję}, {myć} — {myję}, {żyć} — {żyję} |
| -nąć | -nę, -niesz | {płynąć} — {płynę}, {płyniesz} |
| -eć | разные, учить | {widzieć} — {widzę}, {widzisz}; {umieć} — {umiem} |
## Неправильные, но самые нужные
| Инфинитив | Я | Ты | Они |
| {być} | {jestem} | {jesteś} | {są} |
| {mieć} | {mam} | {masz} | {mają} |
| {chcieć} | {chcę} | {chcesz} | {chcą} |
| {móc} | {mogę} | {możesz} | {mogą} |
| {musieć} | {muszę} | {musisz} | {muszą} |
| {wiedzieć} | {wiem} | {wiesz} | {wiedzą} |
| {jeść} | {jem} | {jesz} | {jedzą} |
| {iść} | {idę} | {idziesz} | {idą} |
| {jechać} | {jadę} | {jedziesz} | {jadą} |
| {brać} | {biorę} | {bierzesz} | {biorą} |
| {spać} | {śpię} | {śpisz} | {śpią} |
| {nieść} | {niosę} | {niesiesz} | {niosą} |
| {stać} | {stoję} | {stoisz} | {stoją} |
| {bać się} | {boję się} | {boisz się} | {boją się} |
## Umieć, móc, znać, wiedzieć
- {Umiem pływać.} — умею, научился.
- {Mogę pływać codziennie.} — могу, есть возможность.
- {Znam tę piosenkę.} — знаком с ней.
- {Wiem, kto śpiewa.} — знаю факт.
`},
{g:"Глаголы",t:"Прошедшее время",s:"byłem и byłam, byli и były",x:`
## Схема
Основа инфинитива + ł или l + гласная рода + окончание лица.
| Кто | Мужчина | Женщина | Средний |
| ja | {czytałem} | {czytałam} | — |
| ty | {czytałeś} | {czytałaś} | — |
| on, ona, ono | {czytał} | {czytała} | {czytało} |

| Кто | С мужчиной | Без мужчин |
| my | {czytaliśmy} | {czytałyśmy} |
| wy | {czytaliście} | {czytałyście} |
| oni, one | {czytali} | {czytały} |
Дети, животные и вещи — «без мужчин»: {Dzieci spały.}, {Psy biegały.}, {Sklepy były zamknięte.}
## Изменения в основе
| Инфинитив | Что меняется | Формы |
| -eć: {widzieć} | e → a перед ł | {widział}, {widziała}, {widzieli} |
| -ąć: {zacząć} | ą → ę, кроме мужских форм единственного | {zaczął}, {zaczęła}, {zaczęli} |
| {iść}, {pójść} | особая основа | {szedł}, {szła}, {szli} |
| {jeść} | особая основа | {jadł}, {jadła}, {jedli} |
| {móc} | ó → o | {mógł}, {mogła}, {mogli} |
| {nieść} | чередование | {niósł}, {niosła}, {nieśli} |
| {znaleźć} | особая основа | {znalazł}, {znalazła}, {znaleźli} |
## Подвижные окончания
Окончания -m, -ś, -śmy, -ście могут отрываться от глагола и переходить к другому слову. В книгах и песнях Вы встретите {Gdzieś ty był?} вместо {Gdzie ty byłeś?} Самим так говорить не обязательно, достаточно узнавать.
## Сказуемое при числах
| Подлежащее | Глагол | Пример |
| 2, 3, 4 не мужчины | множественное | {Dwie kobiety czekały.} |
| от 5 | единственное, средний род | {Pięć kobiet czekało.} |
| {dużo}, {kilka} | единственное, средний род | {Było dużo ludzi.} |
| мужчины с {dwóch}, {pięciu} | единственное, средний род | {Dwóch panów czekało.} |
!! Типичные ошибки
«Ja był» — неверно: {byłem} или {byłam}.
«My byli» в литературном языке — ошибка: {byliśmy}.
«Dzieci byli» — неверно: {dzieci były}.
`},
{g:"Глаголы",t:"Будущее время и вид",s:"będę robić, zrobię, пары глаголов",x:`
## Два вида: процесс и результат
| Несовершенный | Совершенный |
| процесс, повторение, привычка | один законченный результат |
| {Pisałem list godzinę.} — писал час | {Napisałem list.} — написал |
| три времени: было, есть, будет | два времени: было и будет |
Вид в польском работает почти как в русском, поэтому доверяйте интуиции. Разница в основном в формах.
## Будущее несовершенное: составное
Глагол {być} в будущем и второй глагол — инфинитив или форма на -ł.
| Кто | С инфинитивом | С формой на -ł (м., ж.) |
| ja | {będę czytać} | {będę czytał}, {będę czytała} |
| ty | {będziesz czytać} | {będziesz czytał}, {będziesz czytała} |
| on, ona | {będzie czytać} | {będzie czytał}, {będzie czytała} |
| my | {będziemy czytać} | {będziemy czytali}, {będziemy czytały} |
| wy | {będziecie czytać} | {będziecie czytali}, {będziecie czytały} |
| oni, one | {będą czytać} | {będą czytali}, {będą czytały} |
Обе модели верны и значат одно. С {móc}, {chcieć}, {musieć} берут форму на -ł: {będę musiał}, {będę mogła}.
## Будущее совершенное: одно слово
Совершенный глагол с окончаниями настоящего времени значит будущее: {zrobię} — сделаю, {napiszesz} — напишешь, {kupimy} — купим.
= {Będę} никогда не сочетается с совершенным глаголом. «Będę zrobić» — ошибка, как русское «буду сделать».
## Как образуются пары
| Способ | Пары |
| приставка | {robić} — {zrobić}, {pisać} — {napisać}, {czytać} — {przeczytać}, {gotować} — {ugotować}, {jeść} — {zjeść}, {pić} — {wypić} |
| суффикс | {kupować} — {kupić}, {dawać} — {dać}, {zaczynać} — {zacząć}, {otwierać} — {otworzyć} |
| разные слова | {brać} — {wziąć}, {mówić} — {powiedzieć}, {widzieć} — {zobaczyć}, {oglądać} — {obejrzeć} |
## Слова-подсказки
| Несовершенный | Совершенный |
| {codziennie}, {zawsze}, {często}, {długo}, {przez godzinę} | {nagle} — вдруг, {w końcu} — наконец, {już}, {raz}, {w godzinę} — за час |
После {zaczynać}, {kończyć}, {przestać} — только несовершенный: {Zacząłem czytać.} — Я начал читать.
`},
{g:"Числа и фраза",t:"Числа: счёт, возраст, деньги, даты",s:"dwa и dwie, pięć lat, piąty maja",x:`
## Какая форма после числа
| Число | Форма существительного | Примеры |
| 1 | именительный единственного | {jeden rok}, {jedna osoba}, {jedno piwo} |
| 2, 3, 4; 22, 23, 24… | именительный множественного | {dwa lata}, {trzy osoby}, {cztery piwa} |
| 0, 5–21, 25–31… | родительный множественного | {pięć lat}, {dziesięć osób}, {dwanaście piw} |
| слова количества | родительный | {dużo lat}, {kilka osób} |
Проверка: посмотрите на последнюю цифру. 2, 3, 4 — «лёгкая» форма, но 12, 13, 14 — исключение. 21, 31, 41 идут в третью строку: {dwadzieścia jeden osób}.
## Dwa, dwie, dwaj
- {dwa} — мужской неживой, животные, средний: {dwa domy}, {dwa psy}, {dwa okna}
- {dwie} — женский: {dwie siostry}, {dwie kawy}
- {dwaj} или {dwóch} — мужчины: {dwaj bracia}, {dwóch braci}
- {dwoje} — дети и смешанные пары: {dwoje dzieci}
## Возраст, деньги, время
| Что считаем | 1 | 2–4 | 5 и больше |
| годы | {rok} | {lata} | {lat} |
| злотые | {złoty} | {złote} | {złotych} |
| дни | {dzień} | {dni} | {dni} |
| недели | {tydzień} | {tygodnie} | {tygodni} |
| месяцы | {miesiąc} | {miesiące} | {miesięcy} |
| часы | {godzina} | {godziny} | {godzin} |
| минуты | {minuta} | {minuty} | {minut} |
## Порядковые
{pierwszy}, {drugi}, {trzeci}, {czwarty}, {piąty}, {szósty}, {siódmy}, {ósmy}, {dziewiąty}, {dziesiąty}. Дальше: {jedenasty}, {dwudziesty}, {trzydziesty}. В составном порядковыми становятся и десятки, и единицы: {dwudziesty piąty} — двадцать пятый, в русском меняется только последнее слово.
Часы — женский род: {piąta}, {o piątej}. Этажи — средний: {trzecie piętro}, {na trzecim piętrze}.
## Дата
- «Какое сегодня число?» — {Który dzisiaj jest?} — {Dzisiaj jest piąty maja.}
- «Когда?» — родительный без предлога: {piątego maja}, {dwudziestego piątego grudnia}.
- Месяцы в родительном: {stycznia}, {lutego}, {marca}, {kwietnia}, {maja}, {czerwca}, {lipca}, {sierpnia}, {września}, {października}, {listopada}, {grudnia}.
- «В мае» — {w maju}, «в январе» — {w styczniu}, «в феврале» — {w lutym}.
- Год: {w dwa tysiące dwudziestym siódmym roku} — в 2027 году. {Urodziłem się w tysiąc dziewięćset dziewięćdziesiątym roku.} — Я родился в 1990 году.
`},
{g:"Числа и фраза",t:"Как строится предложение",s:"вопросы, отрицание, порядок слов, союзы",x:`
## Вопросы
| Тип | Как строится | Пример |
| да или нет | {czy} + обычная фраза | {Czy masz czas?} |
| с вопросительным словом | слово + обычная фраза | {Gdzie mieszkasz?} |
| уточнение | …, {prawda?} | {Jesteś z Mińska, prawda?} |

| Слово | Перевод | Слово | Перевод |
| {kto?} {co?} | кто? что? | {kiedy?} {o której?} | когда? во сколько? |
| {gdzie?} | где? | {dlaczego?} {po co?} | почему? зачем? |
| {dokąd?} {skąd?} | куда? откуда? | {jak?} {jaki?} | как? какой? |
| {ile?} | сколько? | {który?} | который? какой из? |
| {czyj?} | чей? | {jak długo?} | как долго? |
{Jaki} спрашивает о свойстве: {Jaka jest ta zupa? — Dobra.} {Który} просит выбрать: {Którą zupę pan wybiera?}
## Отрицание
- {nie} — прямо перед глаголом: {Nie rozumiem.}
- В будущем составном nie перед {będę}: {Nie będę czekać.}
- Двойное отрицание обязательно, как в русском: {Nikt nic nie wie.}
- {ani… ani…} — ни… ни…: {Nie mam ani czasu, ani pieniędzy.}
- {jeszcze nie} — ещё нет, {już nie} — уже нет: {Już tu nie mieszkam.}
## Порядок слов
Он почти такой же свободный, как в русском: новое и важное ставят в конец. {Marek kupił dom.} — что купил? {Dom kupił Marek.} — кто купил?
Но есть «лёгкие» слова, которые не стоят в начале: {się}, {mi}, {ci}, {go}, {mu}, {cię}. Их место — ближе к началу фразы, но после первого слова: {Bardzo mi się podoba.}, {Wczoraj go widziałem.}
## Союзы и запятая
| Союз | Перевод | Запятая |
| {i}, {oraz} | и | нет |
| {albo}, {lub} | или | нет |
| {ale} | но | есть |
| {a} | а | есть |
| {bo}, {ponieważ} | потому что | есть |
| {więc}, {dlatego} | поэтому | есть |
| {że} | что | есть |
| {żeby} | чтобы | есть |
| {jeśli}, {kiedy} | если, когда | есть |
| {który} | который | есть |
- {Uczę się polskiego, bo mieszkam w Polsce.}
- {Myślę, że masz rację.}
- {To jest kolega, który mieszka obok.}
{Czy} внутри предложения значит «ли» или «или»: {Nie wiem, czy on jest w domu.}, {Kawa czy herbata?}
## Вежливые просьбы
| От простой к вежливой | Пример |
| {Poproszę} + винительный | {Poproszę wodę.} |
| {Proszę} + инфинитив | {Proszę zaczekać.} |
| {Czy może pan} + инфинитив | {Czy może pan powtórzyć?} |
| {Czy mógłby pan}, {Czy mogłaby pani} | {Czy mogłaby pani mi pomóc?} |
`}
];
