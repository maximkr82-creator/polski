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
**Шаг 5. Проверяем, не исключение ли это.** Полный список — [[20|исключения по падежам]], а слова вроде {dzień}, {ludzie}, {pieniądze} — [[19|особое склонение]].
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
Весь список глаголов с падежами и предлогами — [[26|управление глаголов]].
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
Около ста глаголов с тремя формами — в теме [[21|частые глаголы]].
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
Большой список пар — в теме [[25|видовые пары]].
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
`},
{g:"Исключения и списки",t:"Слова с особым склонением",s:"dzień, tydzień, rok, ręka, imię, ludzie, dzieci, pieniądze",x:`
## Как пользоваться этой темой
Здесь собраны существительные, которые нельзя просклонять по общей таблице. Их немного, но они самые частые в речи. Учите не столбец целиком, а формы в готовых сочетаниях, они даны под каждой таблицей.
## День, неделя, год, месяц
| Падеж | dzień | dni | tydzień | tygodnie |
| Mianownik | {dzień} | {dni} | {tydzień} | {tygodnie} |
| Dopełniacz | {dnia} | {dni} | {tygodnia} | {tygodni} |
| Celownik | {dniowi} | {dniom} | {tygodniowi} | {tygodniom} |
| Biernik | {dzień} | {dni} | {tydzień} | {tygodnie} |
| Narzędnik | {dniem} | {dniami} | {tygodniem} | {tygodniami} |
| Miejscownik | {dniu} | {dniach} | {tygodniu} | {tygodniach} |

| Падеж | rok | lata | miesiąc | miesiące |
| Mianownik | {rok} | {lata} | {miesiąc} | {miesiące} |
| Dopełniacz | {roku} | {lat} | {miesiąca} | {miesięcy} |
| Celownik | {rokowi} | {latom} | {miesiącowi} | {miesiącom} |
| Biernik | {rok} | {lata} | {miesiąc} | {miesiące} |
| Narzędnik | {rokiem} | {latami} | {miesiącem} | {miesiącami} |
| Miejscownik | {roku} | {latach} | {miesiącu} | {miesiącach} |
Сочетания: {w ciągu dnia} — в течение дня, {na dniach} — на днях, {w przyszłym tygodniu} — на следующей неделе, {od lat} — много лет, {przed rokiem} — год назад, {co miesiąc} — каждый месяц.
## Имя и животное: основа длиннее
| Падеж | imię | imiona | zwierzę | zwierzęta |
| Mianownik | {imię} | {imiona} | {zwierzę} | {zwierzęta} |
| Dopełniacz | {imienia} | {imion} | {zwierzęcia} | {zwierząt} |
| Celownik | {imieniu} | {imionom} | {zwierzęciu} | {zwierzętom} |
| Biernik | {imię} | {imiona} | {zwierzę} | {zwierzęta} |
| Narzędnik | {imieniem} | {imionami} | {zwierzęciem} | {zwierzętami} |
| Miejscownik | {imieniu} | {imionach} | {zwierzęciu} | {zwierzętach} |
Как {imię}: {ramię} — плечо ({ramiona}). Как {zwierzę}: {dziewczę}, {szczenię} — щенок, {kocię} — котёнок ({kocięta}). Русское сравнение: «имя — имени», «котёнок — котята».
## Рука, глаз, ухо
| Падеж | ręka | ręce | oko | oczy | ucho | uszy |
| Dopełniacz | {ręki} | {rąk} | {oka} | {oczu} | {ucha} | {uszu} |
| Biernik | {rękę} | {ręce} | {oko} | {oczy} | {ucho} | {uszy} |
| Narzędnik | {ręką} | {rękami}, {rękoma} | {okiem} | {oczami} | {uchem} | {uszami} |
| Miejscownik | {ręce}, {ręku} | {rękach} | {oku} | {oczach} | {uchu} | {uszach} |
Сочетания: {na własne oczy} — своими глазами, {pod ręką} — под рукой, {z drugiej ręki} — из вторых рук, подержанный.
## Люди, дети, братья, друзья, деньги
| Падеж | ludzie | dzieci | bracia | przyjaciele | pieniądze |
| Mianownik | {ludzie} | {dzieci} | {bracia} | {przyjaciele} | {pieniądze} |
| Dopełniacz | {ludzi} | {dzieci} | {braci} | {przyjaciół} | {pieniędzy} |
| Celownik | {ludziom} | {dzieciom} | {braciom} | {przyjaciołom} | {pieniądzom} |
| Biernik | {ludzi} | {dzieci} | {braci} | {przyjaciół} | {pieniądze} |
| Narzędnik | {ludźmi} | {dziećmi} | {braćmi} | {przyjaciółmi} | {pieniędzmi} |
| Miejscownik | {ludziach} | {dzieciach} | {braciach} | {przyjaciołach} | {pieniądzach} |
{Dziecko} в единственном числе обычное: {dziecka}, {dziecku}, {dzieckiem}. {Dzieci} — группа «без мужчин»: {Małe dzieci spały.}
## Мужчины на -a
| Падеж | mężczyzna | kolega | mężczyźni | koledzy |
| Dopełniacz | {mężczyzny} | {kolegi} | {mężczyzn} | {kolegów} |
| Celownik | {mężczyźnie} | {koledze} | {mężczyznom} | {kolegom} |
| Biernik | {mężczyznę} | {kolegę} | {mężczyzn} | {kolegów} |
| Narzędnik | {mężczyzną} | {kolegą} | {mężczyznami} | {kolegami} |
| Miejscownik | {mężczyźnie} | {koledze} | {mężczyznach} | {kolegach} |
## Слова, которые не меняются
{muzeum}, {centrum}, {liceum} — в единственном числе. Всегда: {kakao}, {menu}, {taxi}, {hobby}, {kiwi}. Женские фамилии на согласную: {pani Nowak}, {z panią Nowak}. Но {kino}, {radio}, {euro} ведут себя по-разному: {w kinie}, {w radiu}, а {pięć euro} не меняется.
`},
{g:"Исключения и списки",t:"Исключения по падежам: шпаргалка",s:"всё, что надо запомнить, на одной странице",x:`
## Именительный множественного
| Правило | Исключения |
| твёрдая: -y | {oczy}, {uszy}, {ręce}, {dni} |
| мужчины: -i, -y, -e, -owie | {bracia}, {ludzie}, {księża} — священники |
| иностранные на твёрдую: -y | с -e: {seanse}, {szanse}, {romanse} |
| мужчины на -anin | теряют -in: {Rosjanin} — {Rosjanie}, {Amerykanin} — {Amerykanie} |
| прилагательное {duży} о мужчинах | {duzi}: {duzi chłopcy} |
## Родительный
| Правило | Исключения |
| мужской неживой: -u у веществ и абстракций | -a: {chleba}, {sera}, {języka}, {kościoła}, {nosa}, {buta} |
| месяцы: -a | {lutego} |
| польские города: -a | {Sopotu} |
| множественное мужской: -ów | {ludzi}, {braci}, {przyjaciół}, {gości}, {pieniędzy}, {miesięcy}, {tygodni} |
| множественное -a, -o: без окончания | {oczu}, {uszu}, {muzeów}, {pań}, {rąk} |
| жители на -anin | {Rosjan}, {Amerykanów}, {krakowian} |
## Дательный: -u вместо -owi
{panu}, {bratu}, {ojcu}, {chłopcu}, {psu}, {kotu}, {księdzu}, {Bogu}, {światu}, {lwu}, {chłopu}. Обратная ловушка — короткие {dzień} и {rok}: они берут -owi, {dniowi}, {rokowi}.
## Винительный
| Правило | Исключения |
| женский: -ę | {panią}; без изменений {noc}, {sól}, {rzecz} |
| указательное {ta}: ожидается -ą | {tę} |
| мужской неживой: без изменений | -a: {banana}, {tenisa}, {walca}, {fiata}, {dolara}, {papierosa}, {SMS-a} |
## Творительный
Короткое -mi: {ludźmi}, {dziećmi}, {braćmi}, {przyjaciółmi}, {gośćmi}, {pieniędzmi}, {końmi}, {liśćmi}, {księżmi}. Двойные формы: {rękami} и {rękoma}.
## Предложный
| Правило | Исключения |
| твёрдая: -e | {w domu}, {o synu}, {o panu} |
| множественное: -ach | {w Niemczech}, {we Włoszech}, {na Węgrzech} |
| -um не меняется | во множественном меняется: {w muzeach} |
## Звательный
{Panie!}, {Boże!}, {synu!}, {ojcze!}, {chłopcze!}, {księże!}, {mamo!}, {tato!}, {kolego!}.
## Прилагательные и наречия
| Слово | Сравнение |
| {dobry}, {dobrze} | {lepszy}, {lepiej} |
| {zły}, {źle} | {gorszy}, {gorzej} |
| {duży}, {dużo} | {większy}, {więcej} |
| {mały}, {mało} | {mniejszy}, {mniej} |
| {lekki} — лёгкий, {lekko} | {lżejszy}, {lżej} |
| {wysoki}, {niski} | {wyższy}, {niższy} |
| {bliski}, {daleki} | {bliższy}, {dalszy} |
| {krótki}, {długi} | {krótszy}, {dłuższy} |
| {wąski} — узкий, {szeroki} — широкий | {węższy}, {szerszy} |
| {gorący} | {gorętszy}, {bardziej gorący} |
Только с {bardziej}: {chory}, {zmęczony}, {zajęty}, {słony} — солёный, {mokry} — мокрый, {interesujący}: {Jestem bardziej zmęczony niż wczoraj.}
## Глаголы, которые надо знать наизусть
Настоящее время: {jestem}, {mam}, {wiem}, {jem}, {idę}, {jadę}, {mogę}, {biorę}, {śpię}, {stoję}, {boję się}. Прошедшее: {szedł}, {jadł}, {mógł}, {wziął}, {znalazł}, {usiadł}, {niósł}. Все формы — в теме [[21|частые глаголы]].
`},
{g:"Исключения и списки",t:"Частые глаголы: три формы, по которым видно всё",s:"около ста глаголов: я, ты, они",x:`
## Как читать список
Для каждого глагола даны «я», «ты» и «они». Этого достаточно: «он» — это «ты» без последних -sz, «мы» — «он» и -my, «вы» — «он» и -cie. Проверьте: {płacisz} → {płaci}, {płacimy}, {płacicie}.
## Тип -m, -sz: без чередований
Эти глаголы надёжны, учить у них нечего, кроме значения.
| Инфинитив | Я, ты, они |
| {czytać} — читать | {czytam}, {czytasz}, {czytają} |
| {biegać} — бегать | {biegam}, {biegasz}, {biegają} |
| {czekać} — ждать | {czekam}, {czekasz}, {czekają} |
| {kochać} — любить | {kocham}, {kochasz}, {kochają} |
| {odpoczywać} — отдыхать | {odpoczywam}, {odpoczywasz}, {odpoczywają} |
| {odpowiadać} — отвечать | {odpowiadam}, {odpowiadasz}, {odpowiadają} |
| {otwierać} — открывать | {otwieram}, {otwierasz}, {otwierają} |
| {zamykać} — закрывать | {zamykam}, {zamykasz}, {zamykają} |
| {pamiętać} — помнить | {pamiętam}, {pamiętasz}, {pamiętają} |
| {pomagać} — помогать | {pomagam}, {pomagasz}, {pomagają} |
| {rozmawiać} — разговаривать | {rozmawiam}, {rozmawiasz}, {rozmawiają} |
| {sprzątać} — убирать | {sprzątam}, {sprzątasz}, {sprzątają} |
| {ubierać się} — одеваться | {ubieram się}, {ubierasz się}, {ubierają się} |
| {zaczynać} — начинать | {zaczynam}, {zaczynasz}, {zaczynają} |
| {zamawiać} — заказывать | {zamawiam}, {zamawiasz}, {zamawiają} |
| {rozumieć} — понимать | {rozumiem}, {rozumiesz}, {rozumieją} |
| {umieć} — уметь | {umiem}, {umiesz}, {umieją} |
## Тип -ę, -isz, -ysz
| Инфинитив | Я, ты, они |
| {lubić} — любить | {lubię}, {lubisz}, {lubią} |
| {mówić} — говорить | {mówię}, {mówisz}, {mówią} |
| {dzwonić} — звонить | {dzwonię}, {dzwonisz}, {dzwonią} |
| {myśleć} — думать | {myślę}, {myślisz}, {myślą} |
| {woleć} — предпочитать | {wolę}, {wolisz}, {wolą} |
| {uczyć się} — учиться | {uczę się}, {uczysz się}, {uczą się} |
| {tańczyć} — танцевать | {tańczę}, {tańczysz}, {tańczą} |
| {kończyć} — заканчивать | {kończę}, {kończysz}, {kończą} |
| {liczyć} — считать | {liczę}, {liczysz}, {liczą} |
| {słyszeć} — слышать | {słyszę}, {słyszysz}, {słyszą} |
| {patrzeć} — смотреть | {patrzę}, {patrzysz}, {patrzą} |
| {leżeć} — лежать | {leżę}, {leżysz}, {leżą} |
| {marzyć} — мечтать | {marzę}, {marzysz}, {marzą} |
С чередованием:

| Инфинитив | Я, ты, они |
| {prosić} — просить | {proszę}, {prosisz}, {proszą} |
| {nosić} — носить | {noszę}, {nosisz}, {noszą} |
| {płacić} — платить | {płacę}, {płacisz}, {płacą} |
| {lecieć} — лететь | {lecę}, {lecisz}, {lecą} |
| {chodzić} — ходить | {chodzę}, {chodzisz}, {chodzą} |
| {budzić się} — просыпаться | {budzę się}, {budzisz się}, {budzą się} |
| {siedzieć} — сидеть | {siedzę}, {siedzisz}, {siedzą} |
| {widzieć} — видеть | {widzę}, {widzisz}, {widzą} |
| {jeździć} — ездить | {jeżdżę}, {jeździsz}, {jeżdżą} |
| {czyścić} — чистить | {czyszczę}, {czyścisz}, {czyszczą} |
| {wozić} — возить | {wożę}, {wozisz}, {wożą} |
| {musieć} — быть должным | {muszę}, {musisz}, {muszą} |
| {stać} — стоять | {stoję}, {stoisz}, {stoją} |
| {bać się} — бояться | {boję się}, {boisz się}, {boją się} |
| {spać} — спать | {śpię}, {śpisz}, {śpią} |
## Тип -ę, -esz: правильные подгруппы
| Подгруппа | Примеры |
| -ować → -uję | {pracuję}, {kupuję}, {gotuję}, {dziękuję}, {kosztuje}, {próbuję}, {studiuję}, {żartuję} — шучу |
| -awać → -aję | {daję}, {wstaję}, {sprzedaję} — продаю, {dostaję} — получаю |
| короткие -ić, -yć, -uć → -ję | {piję}, {myję}, {żyję}, {biję}, {szyję} — шью, {czuję} — чувствую |
| -ywać, -iwać → -uję | {pokazywać} — {pokazuję}, {obiecywać} — {obiecuję}, обещаю |
| -nąć → -nę | {płynę}, {ciągnę} — тяну |
Исключение из четвёртой строки: {pływać} — {pływam}, {odpoczywać} — {odpoczywam}, {używać} — {używam}.
## Тип -ę, -esz: учить каждый
| Инфинитив | Я, ты, они |
| {pisać} — писать | {piszę}, {piszesz}, {piszą} |
| {płakać} — плакать | {płaczę}, {płaczesz}, {płaczą} |
| {szukać} — искать (для сравнения: без чередования) | {szukam}, {szukasz}, {szukają} |
| {brać} — брать | {biorę}, {bierzesz}, {biorą} |
| {iść} — идти | {idę}, {idziesz}, {idą} |
| {jechać} — ехать | {jadę}, {jedziesz}, {jadą} |
| {biec} — бежать | {biegnę}, {biegniesz}, {biegną} |
| {nieść} — нести | {niosę}, {niesiesz}, {niosą} |
| {wieźć} — везти | {wiozę}, {wieziesz}, {wiozą} |
| {kłaść} — класть | {kładę}, {kładziesz}, {kładą} |
| {kraść} — красть | {kradnę}, {kradniesz}, {kradną} |
| {móc} — мочь | {mogę}, {możesz}, {mogą} |
| {piec} — печь | {piekę}, {pieczesz}, {pieką} |
| {chcieć} — хотеть | {chcę}, {chcesz}, {chcą} |
| {śmiać się} — смеяться | {śmieję się}, {śmiejesz się}, {śmieją się} |
| {kąpać się} — купаться | {kąpię się}, {kąpiesz się}, {kąpią się} |
| {rosnąć} — расти | {rosnę}, {rośniesz}, {rosną} |
## Совсем особые
| Инфинитив | Я | Ты | Он | Мы | Вы | Они |
| {być} | {jestem} | {jesteś} | {jest} | {jesteśmy} | {jesteście} | {są} |
| {mieć} | {mam} | {masz} | {ma} | {mamy} | {macie} | {mają} |
| {jeść} | {jem} | {jesz} | {je} | {jemy} | {jecie} | {jedzą} |
| {wiedzieć} | {wiem} | {wiesz} | {wie} | {wiemy} | {wiecie} | {wiedzą} |
Совершенные с теми же окончаниями, но в значении будущего: {dać} — {dam}, {dasz}, {dadzą}; {powiedzieć} — {powiem}, {powiesz}, {powiedzą}; {wziąć} — {wezmę}, {weźmiesz}, {wezmą}; {zacząć} — {zacznę}, {zaczniesz}, {zaczną}; {znaleźć} — {znajdę}, {znajdziesz}, {znajdą}.
`},
{g:"Глаголы",t:"Глаголы движения и приставки",s:"iść, chodzić, pójść; wyjść, wejść, przyjść",x:`
## Три глагола на одно движение
| Сейчас, один раз | Регулярно | Результат, план |
| {iść}: {idę} | {chodzić}: {chodzę} | {pójść}: {pójdę}, {poszedłem} |
| {jechać}: {jadę} | {jeździć}: {jeżdżę} | {pojechać}: {pojadę}, {pojechałem} |
| {lecieć}: {lecę} | {latać}: {latam} | {polecieć}: {polecę}, {poleciałem} |
| {płynąć}: {płynę} | {pływać}: {pływam} | {popłynąć}: {popłynę}, {popłynąłem} |
| {biec}: {biegnę} | {biegać}: {biegam} | {pobiec}: {pobiegnę}, {pobiegłem} |
- {Idę do sklepu.} — Иду в магазин, сейчас или вот-вот.
- {Chodzę na basen dwa razy w tygodniu.} — Хожу в бассейн два раза в неделю.
- {Pójdę jutro do banku.} — Завтра схожу в банк.
Движение без цели — тоже «регулярный» глагол: {Dzieci biegają po parku.} — Дети бегают по парку. {Chodzimy po mieście.} — Ходим по городу.
## Приставки: почти как в русском
| Приставка | Значение | Регулярно | Один раз |
| {w-} | внутрь | {wchodzić} | {wejść} — войти |
| {wy-} | наружу | {wychodzić} | {wyjść} — выйти |
| {przy-} | прибытие | {przychodzić} | {przyjść} — прийти |
| {od-} | удаление | {odchodzić} | {odejść} — отойти, уйти |
| {do-} | до цели | {dochodzić} | {dojść} — дойти |
| {prze-} | через | {przechodzić} | {przejść} — перейти |
| {pod-} | близко к | {podchodzić} | {podejść} — подойти |
| {ob-} | вокруг | {obchodzić} | {obejść} — обойти |
| {z-}, {s-} | вниз | {schodzić} | {zejść} — спуститься |
| {roz-} | в стороны | {rozchodzić się} | {rozejść się} — разойтись |
## Спряжение: i превращается в j
После приставки i глагола iść становится j: {wyjdę}, {wyjdziesz}, {wyjdzie}, {wyjdziemy}, {wyjdziecie}, {wyjdą}. Так же {przyjdę}, {wejdę}, {dojdę}, {przejdę}.
| Прошедшее | Он | Она | Они |
| {wyjść} | {wyszedł} | {wyszła} | {wyszli} |
| {przyjść} | {przyszedł} | {przyszła} | {przyszli} |
| {wejść} | {wszedł} | {weszła} | {weszli} |
| {zejść} | {zszedł} | {zeszła} | {zeszli} |
| {odejść} | {odszedł} | {odeszła} | {odeszli} |
| {podejść} | {podszedł} | {podeszła} | {podeszli} |
Приставка на согласную получает e в женском роде и во множественном: {wszedł}, но {weszła}.
## На транспорте
{wyjechać} — выехать, {przyjechać} — приехать, {odjechać} — отъехать, {dojechać} — доехать, {przejechać} — проехать. Регулярно: {wyjeżdżać}, {przyjeżdżać}, {odjeżdżać}: {O której odjeżdża pociąg?} — Во сколько отправляется поезд?
## С каким предлогом
| Глагол | Пример |
| {wejść do} + родительный | {Wejdź do pokoju.} — Войди в комнату. |
| {wyjść z} + родительный | {Wychodzę z domu o ósmej.} |
| {przejść przez} + винительный | {Przejdź przez ulicę.} — Перейди улицу. |
| {dojść do} + родительный | {Jak dojść do rynku?} |
| {podejść do} + родительный | {Podejdź do okna.} |
| {zejść po schodach} | спуститься по лестнице |
!! Типичные ошибки
{Przychodzić} — приходить, а {przechodzić} — переходить. Одна буква меняет смысл.
{Wychodzi na to, że…} — выходит, что…; {Nie wychodzi mi.} — У меня не получается.
`},
{g:"Глаголы",t:"Повелительное наклонение",s:"zrób, chodź, niech pan usiądzie, proszę usiąść",x:`
## Три способа попросить
| Способ | Кому | Пример |
| {proszę} + инфинитив | незнакомым, вежливо | {Proszę usiąść.} — Садитесь. |
| {niech pan}, {niech pani} + форма «он» | незнакомым, мягче или с советом | {Niech pan usiądzie.} |
| повелительная форма | на «ты» | {Usiądź!} — Сядь! |
## Как образовать форму «ты»
**Типы -ę, -esz и -ę, -isz:** возьмите «ты» и отбросьте -esz, -isz, -ysz.
| Ты | Приказ | Что меняется |
| {piszesz} | {pisz!} | ничего |
| {idziesz} | {idź!} | dzi → dź |
| {mówisz} | {mów!} | ничего |
| {robisz} | {rób!} | o → ó |
| {stoisz} | {stój!} | o → ó, i → j |
| {płacisz} | {płać!} | ci → ć |
| {prosisz} | {proś!} | si → ś |
| {chodzisz} | {chodź!} — иди сюда | dzi → dź |
| {kupisz} | {kup!} | ничего |
**Тип -m, -sz:** возьмите «они» и отбросьте -ą: {czytają} → {czytaj!}, {czekają} → {czekaj!}, {słuchają} → {słuchaj!}
**Трудное стечение согласных** требует -ij или -yj: {zamkniesz} → {zamknij!}, {zapomnisz} → {zapomnij!}, {śpisz} → {śpij!}
## Мы, вы, они
| Кто | Как | Примеры |
| мы: «давайте» | + {-my} | {chodźmy!} — пойдём!, {zróbmy to!} |
| вы (на «ты») | + {-cie} | {chodźcie!}, {czekajcie!}, {siadajcie!} |
| он, она, они | {niech} + настоящее или будущее | {Niech Marek zadzwoni.} — Пусть Марек позвонит. |
| вежливо о многих | {niech państwo} | {Niech państwo wejdą.} — Входите. |
## Исключения
| Инфинитив | Ты | Вы |
| {być} | {bądź!} | {bądźcie!} |
| {mieć} | {miej!} | {miejcie!} |
| {wziąć} | {weź!} | {weźcie!} |
| {dać} | {daj!} | {dajcie!} |
| {dawać} | {dawaj!} | {dawajcie!} |
| {jeść}, {zjeść} | {jedz!}, {zjedz!} | {jedzcie!} |
| {powiedzieć} | {powiedz!} | {powiedzcie!} |
| {otworzyć} | {otwórz!} | {otwórzcie!} |
| {jechać} | {jedź!} | {jedźcie!} |
| {wstać} | {wstań!} | {wstańcie!} |
| {pomóc} | {pomóż!} | {pomóżcie!} |
## Просьба и запрет: вид меняется
Просят совершенным глаголом, запрещают несовершенным, как в русском «сделай — не делай».
- {Zrób to!} — {Nie rób tego!}
- {Otwórz okno!} — {Nie otwieraj okna!}
- {Kup chleb!} — {Nie kupuj chleba!} После nie — родительный.
!! Типичные ошибки
{Idź!} — «иди отсюда, туда», {chodź!} — «иди сюда, со мной». «Пойдём» — {chodźmy}.
Повелительная форма незнакомому звучит грубо. Говорите {proszę} и инфинитив или {Czy może pan…}
`},
{g:"Глаголы",t:"Условное наклонение: бы",s:"chciałbym, mogłaby pani, gdybym",x:`
## Зачем оно нужно
Для вежливой просьбы, желания и для «если бы». Русское «бы» стоит отдельно, а польское {by} приклеивается к глаголу и получает окончание лица.
= Форма «он» или «она» прошедшего времени + bym, byś, by, byśmy, byście, by.
| Кто | Мужчина | Женщина |
| ja | {chciałbym} | {chciałabym} |
| ty | {chciałbyś} | {chciałabyś} |
| on, ona | {chciałby} | {chciałaby} |
| my | {chcielibyśmy} | {chciałybyśmy} |
| wy | {chcielibyście} | {chciałybyście} |
| oni, one | {chcieliby} | {chciałyby} |
Так же {móc}: {mógłbym}, {mogłabym}, {moglibyśmy}; {być}: {byłbym}, {byłabym}, {bylibyśmy}.
## Вежливые просьбы
- {Chciałbym zarezerwować stolik.} — Я хотел бы забронировать столик.
- {Czy mógłby mi pan pomóc?} — Не могли бы Вы мне помочь? (мужчине)
- {Czy mogłaby pani powtórzyć?} — Не могли бы Вы повторить? (женщине)
- {Czy mogliby państwo zaczekać?} — Не могли бы вы подождать?
Обратите внимание: форма зависит от пола того, кого просят, а в {chciałbym} — от пола говорящего.
## Если бы
{Gdyby} — «если бы». Окончание лица переходит на него, а глагол стоит в форме на -ł.
- {Gdybym miał czas, pojechałbym nad morze.} — Если бы у меня было время, я поехал бы на море.
- {Gdybyś zadzwoniła, przyszedłbym.} — Если бы ты позвонила, я бы пришёл.
Реальное условие — {jeśli} и обычное время: {Jeśli będę miał czas, pojadę nad morze.} — Если у меня будет время, поеду на море.
## Когда by пишется отдельно
| Случай | Пример |
| перед глаголом | {Chętnie bym odpoczął.} — Я бы с удовольствием отдохнул. |
| {można}, {trzeba}, {warto} | {można by}, {trzeba by}, {warto by} |
Ударение частица {by} не сдвигает: {zrobiłbym} — «зро́билбым», {chcielibyśmy} — «хче́либышьмы».
## Чтобы
{Żeby} тоже содержит by и берёт окончания: {Chcę, żebyś przyszedł.} — Хочу, чтобы ты пришёл. {Proszę, żeby pan zaczekał.} Если подлежащее одно, достаточно инфинитива: {Uczę się, żeby zdać egzamin.} — Учусь, чтобы сдать экзамен.
`},
{g:"Исключения и списки",t:"Видовые пары: частые глаголы списком",s:"robić — zrobić, brać — wziąć",x:`
## С приставкой
| Несовершенный — совершенный | Перевод |
| {robić} — {zrobić} | делать, сделать |
| {pisać} — {napisać} | писать, написать |
| {czytać} — {przeczytać} | читать, прочитать |
| {jeść} — {zjeść} | есть, съесть |
| {pić} — {wypić} | пить, выпить |
| {gotować} — {ugotować} | готовить, приготовить |
| {czekać} — {poczekać}, {zaczekać} | ждать, подождать |
| {dzwonić} — {zadzwonić} | звонить, позвонить |
| {płacić} — {zapłacić} | платить, заплатить |
| {prosić} — {poprosić} | просить, попросить |
| {pytać} — {zapytać}, {spytać} | спрашивать, спросить |
| {dziękować} — {podziękować} | благодарить, поблагодарить |
| {uczyć się} — {nauczyć się} | учиться, научиться |
| {kończyć} — {skończyć} | заканчивать, закончить |
| {rozumieć} — {zrozumieć} | понимать, понять |
| {myć} — {umyć} | мыть, вымыть |
| {sprzątać} — {posprzątać} | убирать, убрать |
| {iść} — {pójść}, {jechać} — {pojechać} | идти, пойти; ехать, поехать |
Приставка часто не та, что в русском: «на-писать» — {napisać}, но «при-готовить» — {ugotować}, «по-звонить» — {zadzwonić}.
## С другим суффиксом
| Несовершенный — совершенный | Перевод |
| {kupować} — {kupić} | покупать, купить |
| {dawać} — {dać} | давать, дать |
| {wstawać} — {wstać} | вставать, встать |
| {sprzedawać} — {sprzedać} | продавать, продать |
| {wracać} — {wrócić} | возвращаться, вернуться |
| {otwierać} — {otworzyć} | открывать, открыть |
| {zamykać} — {zamknąć} | закрывать, закрыть |
| {zaczynać} — {zacząć} | начинать, начать |
| {pomagać} — {pomóc} | помогать, помочь |
| {spotykać} — {spotkać} | встречать, встретить |
| {zamawiać} — {zamówić} | заказывать, заказать |
| {zapraszać} — {zaprosić} | приглашать, пригласить |
| {powtarzać} — {powtórzyć} | повторять, повторить |
| {odpoczywać} — {odpocząć} | отдыхать, отдохнуть |
| {zapominać} — {zapomnieć} | забывать, забыть |
| {odpowiadać} — {odpowiedzieć} | отвечать, ответить |
## Совсем разные слова: исключения
| Несовершенный — совершенный | Перевод |
| {brać} — {wziąć} | брать, взять |
| {mówić} — {powiedzieć} | говорить, сказать |
| {widzieć} — {zobaczyć} | видеть, увидеть |
| {oglądać} — {obejrzeć} | смотреть, посмотреть |
| {kłaść} — {położyć} | класть, положить |
| {znajdować} — {znaleźć} | находить, найти |
| {siadać} — {usiąść} | садиться, сесть |
## Только несовершенные
{być}, {mieć}, {móc}, {musieć}, {woleć}, {wiedzieć}, {znać}, {mieszkać}, {pracować}, {studiować}, {żyć}. Их будущее — всегда с {będę}: {będę pracować}, {będę wiedział}, {będę musiała}.
С {móc}, {musieć}, {chcieć}, {umieć}, {woleć} в будущем берут только форму на -ł: {będę mógł}, а не «będę móc».
`},
{g:"Исключения и списки",t:"Управление глаголов: какой падеж после чего",s:"szukać czego, czekać na co, pomagać komu",x:`
## Зачем нужен этот список
Глагол сам выбирает падеж и предлог. Половина ошибок русскоговорящих — перенос русского управления в польский. Учите глагол вместе с маленьким вопросом: {szukać czego?}, {czekać na co?}
## Глагол и его падеж
| По-польски | Пример | По-русски |
| {słuchać} + родительный | {Słucham muzyki.} | слушать что |
| {szukać} + родительный | {Szukam pracy.} | искать что |
| {używać} + родительный | {Używam komputera.} | пользоваться чем |
| {potrzebować} + родительный | {Potrzebuję czasu.} | нужно что |
| {uczyć się} + родительный | {Uczę się polskiego.} | учить что |
| {zapomnieć} + родительный или {o} + предложный | {Zapomniałem telefonu.}, {Zapomniałem o spotkaniu.} | забыть что, о чём |
| {czekać na} + винительный | {Czekam na żonę.} | ждать кого |
| {dzwonić do} + родительный | {Dzwonię do mamy.} | звонить кому |
| {pisać do} + родительный | {Piszę do brata.} | писать кому |
| {prosić o} + винительный | {Proszę o pomoc.} | просить что |
| {pytać o} + винительный | {Pytam o drogę.} | спрашивать что |
| {dziękować za} + винительный | {Dziękuję za prezent.} | благодарить за что |
| {dziękować} + дательный | {Dziękuję panu.} | благодарить кого |
| {przeszkadzać} + дательный | {Nie przeszkadzaj mi.} | мешать кому |
| {uczyć} + родительный | {Uczę dzieci matematyki.} | учить кого чему |
| {gratulować} + дательный и родительный | {Gratuluję panu sukcesu!} | поздравлять кого с чем |
| {tęsknić za} + творительный | {Tęsknię za domem.} | скучать по чему |
| {śmiać się z} + родительный | {Z czego się śmiejesz?} | смеяться над чем |
| {chorować na} + винительный | {Choruję na grypę.} | болеть чем |
| {grać w} + винительный | {Gramy w karty.} | играть во что |
| {grać na} + предложный | {Gram na gitarze.} | играть на чём |
| {interesować się} + творительный | {Interesuję się sztuką.} | интересоваться чем |
| {zakochać się w} + предложный | {Zakochał się w Annie.} | влюбиться в кого |
| {wierzyć w} + винительный | {Wierzę w ciebie.} | верить в кого |
| {należeć do} + родительный | {Ten dom należy do mnie.} | принадлежать кому |
| {zależeć od} + родительный | {To zależy od pogody.} | зависеть от чего |
| {opiekować się} + творительный | {Opiekuję się synem.} | заботиться о ком |
| {myśleć o} + предложный | {Myślę o wakacjach.} | думать о чём |
| {marzyć o} + предложный | {Marzę o urlopie.} | мечтать о чём |
| {bać się} + родительный | {Boję się burzy.} | бояться чего |
## Дательный: кому
{pomagać} — помогать, {dawać} — давать, {pożyczać} — одалживать, {pokazywać} — показывать, {ufać} — доверять, {wierzyć} — верить, {życzyć} — желать, {wybaczać} — прощать, {zazdrościć} — завидовать, {podobać się} — нравиться.
- {Zazdroszczę ci!} — Завидую тебе! {Wybacz mi.} — Прости меня.
- {Pokaż mi zdjęcie.} — Покажи мне фотографию.
## Прилагательные тоже управляют
| По-польски | По-русски |
| {zadowolony z pracy} | довольный работой |
| {dumny z syna} | гордый за сына, гордится сыном |
| {zmęczony pracą} | уставший от работы |
| {podobny do ojca} | похож на отца |
| {zły na brata} | сердитый на брата |
| {chory na grypę} | болен гриппом |
| {gotowy do drogi} | готов в дорогу |
| {ciekawy świata} | любопытный, интересуется миром |
`}
];
