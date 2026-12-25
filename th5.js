/* Дополнения к урокам 51–69, устройство то же, что в th3.js. Порядок записей и групп не менять */
TH1.push(
{g:[26,4,11],add:`
## Как образовать имя действия: пять шагов
Возьмём {zgłosić} — сообщить, заявить.
- Форма «я» совершенного вида: {zgłoszę}. Согласный уже изменился: s → sz.
- Глагол на -ić, значит суффикс -enie: {zgłoszenie}.
- Род — средний, склоняется как {pytanie}: {zgłoszenia}, {zgłoszeniu}, {zgłoszeniem}.
- Бывшее дополнение ставим в родительный: {zgłoszenie kradzieży}.
- Предлог глагола сохраняем: {zgłosić się do lekarza} — {zgłoszenie się do lekarza}.
## Чередования: таблица
| Глагол | Я | Существительное | Что меняется |
| {prosić} | {proszę} | {proszenie} | s → sz |
| {grozić} — угрожать | {grożę} | {grożenie} | z → ż |
| {oczyścić} | {oczyszczę} | {oczyszczenie} | ść → szcz |
| {stracić} | {stracę} | {stracenie}, {strata} | ci → c |
| {prowadzić} | {prowadzę} | {prowadzenie} | dzi → dz |
| {znaleźć} | {znajdę} | {znalezienie} | исключение: не от «я» |
| {przynieść} | {przyniosę} | {przyniesienie} | исключение: si, а не sz |
| {zjeść} | {zjem} | {zjedzenie} | исключение: dz |
| {przyjść} | {przyjdę} | {przyjście} | -ście |
| {wziąć} | {wezmę} | {wzięcie} | ą → ę |
| {ciąć} | {tnę} | {cięcie} | корень меняется |
| {mleć} — молоть | {mielę} | {mielenie}, {mlenie} | исключение |
## Вид сохраняется и в существительном
{czytanie} — чтение как процесс, {przeczytanie} — прочтение, завершённое. {Badanie trwa.} — исследование идёт. {Zbadanie sprawy zajęło miesiąc.} — на то, чтобы изучить дело, ушёл месяц.
= Процесс — от несовершенного глагола, результат или срок — от совершенного.
## Краткие имена: расширенный список исключений
| Глагол | Имя | Глагол | Имя |
| {odkryć} | {odkrycie} | {upaść} | {upadek} |
| {wzrosnąć} | {wzrost} | {wypaść} | {wypadek} |
| {spaść} | {spadek} | {napaść} | {napad}, {napaść} |
| {rozpaść się} | {rozpad} | {przebiec} | {przebieg} — ход |
| {pochodzić} | {pochodzenie} | {zniknąć} | {zniknięcie} |
| {przepisać} | {przepis} | {dotknąć} | {dotyk}, {dotknięcie} |
| {zapisać} | {zapis} | {obrócić} | {obrót} |
| {odpocząć} | {odpoczynek} | {podejrzewać} | {podejrzenie} |
| {ocenić} | {ocena} | {strzec} | {straż} |
| {naprawić} | {naprawa} | {opiekować się} | {opieka} |
| {uprawiać} | {uprawa} | {rozmawiać} | {rozmowa} |
| {zdobyć} | {zdobycz}, {zdobycie} | {wykopać} | {wykop}, {wykopaliska} |
Два имени от одного глагола различаются смыслом: {zapis} — запись, {zapisanie} — процесс записывания; {ocena} — оценка, {ocenianie} — оценивание.
## Управление у существительного
| Глагол | Имя | Что сохранилось |
| {ufać komu} | {zaufanie do kogo} | предлог появляется |
| {wierzyć w co} | {wiara w co} | предлог сохраняется |
| {interesować się czym} | {zainteresowanie czym} | творительный |
| {tęsknić za kim} | {tęsknota za kim} | предлог сохраняется |
| {pomagać komu} | {pomoc komu}, {dla kogo} | два варианта |
| {szanować kogo} | {szacunek dla kogo}, {do kogo} | вместо винительного |
| {nienawidzić kogo} | {nienawiść do kogo} | предлог появляется |
| {kochać kogo} | {miłość do kogo} | предлог появляется |
| {krytykować co} | {krytyka czego} | родительный |
## Археология: слова находки
{wykopaliska} — раскопки, {znalezisko} — находка, {szczątki} — останки, {grób}, {grobowiec} — гробница, {osada} — поселение, {warstwa} — слой, {datować na} + винительный — датировать, {zabytek} — памятник, {konserwacja} — реставрация. {Przedmioty datuje się na trzeci wiek przed naszą erą.} — Предметы датируют третьим веком до н. э.
## Образец книжного стиля
{Odnalezienie osady umożliwiły zdjęcia lotnicze. Rozpoczęcie prac opóźniło wprawdzie pojawienie się wody, lecz po osuszeniu terenu badacze przystąpili do usuwania kolejnych warstw ziemi. Do najcenniejszych znalezisk należą narzędzia, których wykonanie wymagało dużej znajomości metalu.}
Прочитайте и найдите шесть существительных от глаголов. Потом восстановите глагол к каждому.
`,ex:[
["Имя действия: исключения","Впишите существительное.",[
XA("przyjść → ___ gości","-ście: przyjście.","przyjście"),
XA("wzrosnąć → ___ cen (коротко)","wzrost.","wzrost"),
XA("odpocząć → ___ nad morzem","odpoczynek.","odpoczynek"),
XA("prowadzić → ___ samochodu","dzi → dz: prowadzenie.","prowadzenie"),
XA("znaleźć → ___ skarbu","znalezienie.","znalezienie"),
XA("ocenić → ___ pracy (коротко)","ocena.","ocena")]],
["Управление существительного","Выберите правильный вариант.",[
XO("Ma pełne zaufanie ___.","zaufanie do + родительный.","do lekarza","lekarzowi","na lekarza"),
XO("Czuje ogromną tęsknotę ___.","tęsknota za + творительный.","za domem","do domu","o dom"),
XO("Miłość ___ była silniejsza.","miłość do + родительный.","do ojczyzny","ojczyzny za","na ojczyznę"),
XO("Wiara ___ pomogła mu przetrwać.","wiara w + винительный.","w siebie","do siebie","sobie na"),
XO("Szacunek ___ to podstawa.","szacunek dla kogo.","dla innych","innym na","za innych")]],
["Вид в существительном","Выберите подходящее слово.",[
XO("___ książki zajęło mi dwa dni. (завершённое)","Результат: przeczytanie.","Przeczytanie","Czytanie się","Czytelnia"),
XO("Lubię ___ książek w pociągu. (процесс)","Процесс: czytanie.","czytanie","przeczytanie","czytelnika"),
XO("Przedmioty datuje się ___.","datować na + винительный.","na trzeci wiek","w trzecim wieku","od trzeci wiek")]]]},
{g:[13,11,19],add:`
## Как выбрать суффикс
Сначала найдите значение, потом суффикс. Одно слово даёт несколько прилагательных с разным смыслом.
| Основа | Суффикс -owy | Другой | Разница |
| {praca} | — | {pracowity} | качество: трудолюбивый |
| {dom} | {domowy} — домашний | — | — |
| {ręka} | — | {ręczny} | ручной |
| {czas} | {czasowy} — временный | {doczesny} — земной, преходящий | стиль |
| {kolor} | {kolorowy} — цветной | {kolorystyczny} — цветовой | качество и тип |
| {rok} | — | {roczny}, {coroczny} | годовой, ежегодный |
| {serce} | {sercowy} — сердечный (о болезни) | {serdeczny} — радушный | {serdeczne życzenia} |
| {dzień} | {dzienny} — дневной | {codzienny} — ежедневный | — |
| {słowo} | {słowny} — словесный; держащий слово | {słowniczy} — словарный | — |
| {śmierć} | — | {śmiertelny} | смертельный |
## Чередования перед суффиксом
| Слово | Прилагательное | Что меняется |
| {noga} | {nożny} | g → ż |
| {ręka} | {ręczny} | k → cz |
| {ucho} | {uszny} | ch → sz |
| {książka} | {książkowy} | без изменения |
| {Praga} | {praski} | g + ski → ski |
| {Francja} | {francuski} | исключение |
| {Norwegia} | {norweski} | g выпадает |
| {Paryż} | {paryski} | ż + ski → ski |
| {student} | {studencki} | t + ski → cki |
| {sąsiad} | {sąsiedzki} | d + ski → dzki |
| {Kraków} | {krakowski} | ó → o |
| {Rzym} | {rzymski} | по правилу |
| {las} | {leśny} | a → e, исключение |
| {lato} | {letni} | a → e, исключение |
| {wiosna} | {wiosenny} | беглое e |
| {biuro} | {biurowy} | по правилу |
## Приставки-конструкторы
| Приставка | Смысл | Примеры |
| {bez-} | без | {bezpłatny}, {beztroski} — беззаботный |
| {wielo-} | много | {wieloletni} — многолетний |
| {jedno-}, {dwu-} | одно-, двух- | {jednodniowy}, {dwuosobowy} — двухместный |
| {współ-} | со- | {współczesny} — современный |
| {ponad-} | сверх | {ponadprzeciętny} — выше среднего |
| {przed-}, {po-} | до, после | {przedświąteczny}, {powojenny} |
| {pro-}, {anty-} | за, против | {antywirusowy} |
| {super-}, {ultra-} | сверх | {superszybki}, {ultralekki} |
| {samo-} | само- | {samowystarczalny} — самодостаточный |
| {równo-} | равно- | {równoległy} — параллельный |
| {pół-} | полу- | {półprzezroczysty} — полупрозрачный |
## Паронимы: слова-ловушки
| Слово | Смысл | Слово | Смысл |
| {efektowny} — эффектный | броский | {efektywny} — эффективный | результативный |
| {techniczny} | технический | {technologiczny} | технологический |
| {ekonomiczny} | экономичный и экономический | {gospodarczy} | хозяйственный, экономический |
| {praktyczny} | практичный | {praktykowany} | применяемый |
| {etyczny} | этический | {estetyczny} | эстетический |
| {dostępny} | доступный | {dostateczny} | достаточный; «три» в школе |
| {naukowy} | научный | {nauczony} | наученный |
| {ostatni} | последний | {ostateczny} | окончательный |
| {tani} | дешёвый | {taneczny} | танцевальный |
| {wspólny} | общий | {społeczny} | общественный |
{Efektowna sukienka} — эффектное платье, {efektywna metoda} — эффективный метод.
## Дефис или слитно
| Слитно, подчинение | Через дефис, равноправие |
| {jasnoniebieski} — светло-голубой | {niebiesko-biały} — сине-белый |
| {ciemnozielony} | {czarno-biały} |
| {północnoeuropejski} | {polsko-czeski} |
| {zachodniosłowiański} | {słodko-kwaśny} — кисло-сладкий |
Проверка: можно ли поставить {i}? {biały i czarny} — дефис. {Jasny i niebieski} — другой смысл, значит слитно.
## Место прилагательного и смысл
{Ostatni tydzień} — последняя неделя, {tydzień ostatni} — книжно. {Drogi samochód} — дорогая машина. {Czarna kawa} и {kawa czarna}: оба верны. Тип всегда после: {język polski}, {tlen atmosferyczny}, {komisja egzaminacyjna}. {Stary przyjaciel} — давний друг, {stary człowiek} — старый человек. {Zwykły dzień} — обычный день, {dzień powszedni} — будний день.
`,ex:[
["Прилагательное: чередования","Образуйте прилагательное.",[
XA("ręka → praca ___","k → cz: ręczna.","ręczna"),
XA("student → życie ___","t + ski → cki.","studenckie"),
XA("las → droga ___","a → e: leśna.","leśna"),
XA("lato → sukienka ___","a → e: letnia.","letnia"),
XA("Paryż → moda ___","ż + ski → ski.","paryska"),
XA("dwa dni → wycieczka ___ (dwu-)","dwudniowa.","dwudniowa")]],
["Паронимы","Выберите точное слово.",[
XO("Ta metoda jest bardzo ___, daje szybkie wyniki.","Результативная.","efektywna","efektowna","estetyczna"),
XO("Miała na sobie ___ suknię, wszyscy się oglądali.","Броская.","efektowną","efektywną","ekonomiczną"),
XO("To moja ___ decyzja, nie zmienię jej.","Окончательная.","ostateczna","ostatnia","dostateczna"),
XO("Mamy ___ znajomych.","Общие.","wspólnych","społecznych","współczesnych"),
XO("Serdecznie dziękuję, to bardzo ___ przyjęcie.","Радушный.","serdeczne","sercowe","serdecznie")]],
["Слитно, через дефис, порядок","Выберите правильный вариант.",[
XO("бело-синий флаг","Равноправные цвета.","biało-niebieska flaga","białoniebieska flaga","biało niebieska flaga"),
XO("светло-зелёная стена","Оттенок: слитно.","jasnozielona ściana","jasno-zielona ściana","jasna zielono ściana"),
XO("польский язык","Тип — после существительного.","język polski","polski język zawsze","polskiego języka"),
XO("разговор без забот, беззаботный","bez- + troska.","beztroski","niebezpieczny","troskliwy")]]]},
{g:[13,15,18],add:`
## Три вопроса, которые дают нужную форму
| Вопрос | Форма | Пример |
| какой? он сам делает | {-ący} | {klient czekający w kolejce} |
| какой? с ним сделали | {-ny}, {-ty} | {towar zwrócony wczoraj} |
| какой? стал таким | {-ły} | {pożółkłe zdjęcie}, {zardzewiały klucz} |
| что делая? | {-ąc} | {porównując ceny, oszczędzasz} |
| что сделав? | {-wszy} | {porównawszy ceny, wybrała tańszy} |
## Трудные основы
| Глагол | Страдательное | Одновременность | Предшествование |
| {kupować}, {kupić} | {kupiony} | {kupując} | {kupiwszy} |
| {szyć}, {uszyć} | {uszyty} | {szyjąc} | {uszywszy} |
| {prać}, {wyprać} | {wyprany} | {piorąc} | {wyprawszy} |
| {nieść}, {przynieść} | {przyniesiony} | {niosąc} | {przyniósłszy} |
| {brać}, {wziąć} | {wzięty} | {biorąc} | {wziąwszy} |
| {pleść}, {spleść} | {spleciony} | {plotąc} | {splótłszy} |
| {gryźć}, {ugryźć} | {ugryziony} | {gryząc} | {ugryzłszy} |
| {ciąć}, {przeciąć} | {przecięty} | {tnąc} | {przeciąwszy} |
| {strzyc}, {ostrzyc} | {ostrzyżony} | {strzygąc} | {ostrzygłszy} |
| {zaprzeć się} | — | {zapierając się} | {zaparłszy się} |
Нерегулярность даёт не суффикс, а основа: берите форму «они» или «он».
## Действительное и страдательное: на что влияет выбор
| Существительное | Активно | Пассивно |
| {sprzedawca} | {sprzedawca oferujący rabat} | — |
| {rabat} | — | {rabat oferowany przez sprzedawcę} |
| {marka} | {marka dbająca o jakość} | {marka znana na całym świecie} |
| {ubrania} | {ubrania wyróżniające się krojem} | {ubrania szyte ręcznie} |
| {konsument} | {konsument świadomy} | {konsument wprowadzony w błąd} |
От {wprowadzić w błąd} — ввести в заблуждение: {wprowadzony w błąd}. Словосочетание сохраняется целиком.
## Уже прилагательные: список
Эти слова потеряли связь с действием. {wymagający} — требовательный, {porywający} — захватывающий, {przekonujący} — убедительный, {wzruszający} — трогательный, {irytujący} — раздражающий, {zaskakujący} — неожиданный, {odpowiadający} — соответствующий, {oszałamiający} — ошеломительный; {zadbany} — ухоженный, {wybrany} — избранный, {niewyszukany} — незатейливый, {wytarty} — потёртый, {zużyty} — изношенный, {używany} — подержанный, {nieużywany}.
От таких слов образуется сравнение: {bardziej wymagający}, {coraz bardziej irytujący}. От обычных причастий — нет: «bardziej czekający» невозможно.
## Не со причастиями и деепричастиями
| Форма | Написание |
| {nieużywany}, {niesprzedany towar} | слитно с причастием-определением |
| {nie sprzedany, lecz zwrócony} | раздельно при противопоставлении |
| {nie wiedząc}, {nie sprawdziwszy} | с деепричастиями всегда раздельно |
## Стиль: сколько причастий терпит фраза
Два причастных оборота подряд — предел. {Sklep, położony w centrum i oferujący używane ubrania, cieszy się popularnością.} Дальше ставьте точку или {który}.
Скрытая ошибка: причастие оторвано от своего слова. «Kupiłam torebkę od pani wyprodukowaną we Włoszech» — кого изготовили? Нужно {Kupiłam od pani torebkę wyprodukowaną we Włoszech.} Ставьте определение рядом с тем, что оно определяет.
## Бережливое потребление: слова темы
{drugi obieg} — вторичный оборот, {lumpeks}, {sklep z używaną odzieżą} — секонд-хенд, {przeróbka} — переделка, {tkanina} — ткань, {zakupy pod wpływem impulsu} — импульсивные покупки, {metka}, {skład} — состав, {trwałość} — долговечность, {nadprodukcja}, {wyprzedaż}, {zwrot towaru}, {żyć oszczędnie} — жить экономно, {marnować} — расточать, {pozbyć się} + родительный — избавиться.
`,ex:[
["Образуйте деепричастие -wszy","Впишите форму.",[
XA("___ sukienkę, pokazała ją siostrze. (uszyć)","uszyć → uszywszy.","Uszywszy"),
XA("___ koszulę, powiesiła ją na balkonie. (wyprać)","wyprać → wyprawszy.","Wyprawszy"),
XA("___ torbę do domu, rozpakowała zakupy. (przynieść)","przyniósł → przyniósłszy.","Przyniósłszy"),
XA("___ rabat, dopłaciła tylko resztę. (dostać)","dostał → dostawszy.","Dostawszy"),
XA("___ na promocję, kupiła trzy koszule. (trafić)","trafił → trafiwszy.","Trafiwszy")]],
["Активно, пассивно, уже прилагательное","Выберите слово.",[
XO("Rabat ___ przez sklep kończy się dziś.","Скидку предлагают: пассив.","oferowany","oferujący","oferując"),
XO("Marka ___ o jakość zdobywa klientów.","Сама заботится: актив.","dbająca","dbana","dbając"),
XO("To bardzo ___ dowód.","Убедительный: przekonujący.","przekonujący","przekonany","przekonując"),
XO("Kupiłam ___ kurtkę z lat osiemdziesiątych.","Подержанная.","używaną","używającą","używając"),
XO("Wróciła w zupełnie ___ płaszczu.","Промокший.","przemokniętym","przemakając","przemoknięto")]],
["Ошибка или нет?","Выберите правильную фразу.",[
XO("Я купила у продавщицы сумку, сделанную в Италии.","Определение рядом с сумкой.","Kupiłam od sprzedawczyni torbę wykonaną we Włoszech.","Kupiłam torbę od sprzedawczyni wykonaną we Włoszech.","Wykonana we Włoszech, kupiłam torbę."),
XO("Не зная состава, я не покупаю.","nie с деепричастием раздельно.","Nie znając składu, nie kupuję.","Nieznając składu, nie kupuję.","Nie znający składu, nie kupuję."),
XO("товар, который никто не купил","Слитно: niesprzedany.","niesprzedany towar","nie sprzedający towar","niesprzedając towar")]]]},
{g:[16,24,23],add:`
## Как решить задачу «выберите форму глагола»
Три вопроса по порядку, и каждый сокращает варианты вдвое.
- Есть деятель? Если нет, а рядом винительный — форма на -no, -to; если предмет в именительном — пассив.
- Завершено, повторяется или идёт сейчас? Это вид.
- Есть {gdyby}, {żeby}, {oby}? Тогда форма на -ł.
Пример: {W ubiegłym roku ___ przepisy dotyczące danych. (zmieniać / zmienić)} Деятеля нет, есть дополнение, событие завершено: {zmieniono}.
## Слова, которые требуют определённого вида
| Слово | Вид | Пример |
| {zdążyć}, {udać się}, {zdołać} | сов. | {Zdołano porozumieć się.} — Удалось договориться. |
| {zacząć}, {przestać}, {kontynuować} | несов. | {Zaczęto kontrolować platformy.} |
| {zwykle}, {na ogół}, {regularnie} | несов. | {Na ogół stosuje się te zasady.} |
| {nagle}, {natychmiast}, {od razu} | сов. | {Natychmiast zablokowano konto.} |
| {ilekroć}, {za każdym razem} | несов. | {Ilekroć zmieniano regulamin, protestowano.} |
| {ostatecznie}, {w końcu} | сов. | {Ostatecznie odrzucono projekt.} |
| {wciąż}, {nadal} | несов. | {Nadal analizuje się skutki.} |
| {w ciągu godziny} — за час | сов. | {Rozpatrzono wniosek w ciągu godziny.} |
| {przez godzinę} — в течение часа | несов. | {Dyskutowano przez godzinę.} |
## Условное в официальном тексте
| Значение | Форма |
| гипотеза | {Ustawa weszłaby w życie w maju.} |
| пожелание | {Należałoby rozważyć inną drogę.} |
| осторожное мнение | {Można by uznać, że…} |
| требование | {Domagano się, aby operator usunął dane.} |
| вежливая просьба | {Byłbym wdzięczny, gdyby zechcieli Państwo…} |
| упущенная возможность | {Można było to przewidzieć.} — Это можно было предвидеть. |
{Aby} и {by} требуют той же формы, что и {żeby}: {by operator chronił dane}.
## Книжные пары глаголов: с управлением
| Пара | Управление | Перевод |
| {rozstrzygać} / {rozstrzygnąć} | винительный | решать, разрешать |
| {uzgadniać} / {uzgodnić} | винительный, {z kim} | согласовать |
| {uchylać} / {uchylić} | винительный | отменить, приоткрыть |
| {wprowadzać} / {wprowadzić} | винительный | ввести |
| {znosić} / {znieść} | винительный | отменить; терпеть |
| {naruszać} / {naruszyć} | винительный | нарушить |
| {ulegać} / {ulec} | дательный | подвергнуться |
| {sprostać} (сов.) | дательный | справиться: {sprostać wymaganiom} |
| {ponosić} / {ponieść} | винительный | нести: {ponieść odpowiedzialność} |
| {przysługiwać} | дательный, несов. | полагаться |
| {stosować się do} | родительный | соблюдать |
| {powoływać się na} / {powołać się na} | винительный | ссылаться на |
| {zastrzegać} / {zastrzec} | {sobie co} | оговорить |
| {obowiązywać} | винительный, несов. | действовать, быть обязательным: {przepisy obowiązują wszystkich} |
Глагол {ulec} неправильный: {ulegnie}, {uległ}, {uległa}. {Znieść}: {zniosę}, {zniesie}, {zniósł}, {zniosła}, {zniesiono}.
## Безличные формы: полный набор
| Форма | Пример | Стиль |
| {-no}, {-to} | {uchylono zakaz} | книжное, прошлое |
| {się} | {zakaz się uchyla} | нейтральное |
| {można}, {trzeba}, {należy} | {należy zgłosić} | правило |
| {można było}, {trzeba było} | {trzeba było zapytać} — надо было спросить | прошлое |
| {da się} | {nie da się tego ustalić} | разговорное |
| {wolno} | {nie wolno udostępniać} | запрет |
| {uważa się} | {uważa się, że…} | общее мнение |
{Uznano by}, {wprowadzono by}: {by} к форме на -no пишется отдельно. К форме на -ł — слитно: {wprowadziłby}.
## Искусственный интеллект: лексика
{sztuczna inteligencja} — искусственный интеллект, {uczenie maszynowe} — машинное обучение, {dane osobowe} — персональные данные, {algorytm}, {stronniczość} — предвзятость, {przejrzystość} — прозрачность, {odpowiedzialność za} + винительный — ответственность за, {zastąpić człowieka} — заменить человека, {wykorzystywać} — использовать, {nadużycie} — злоупотребление, {zgoda na przetwarzanie danych} — согласие на обработку данных.
Осторожные формулы: {Narzędzie to nie zastąpi lekarza, lecz może wspomagać jego pracę.} — Этот инструмент не заменит врача, но может поддерживать его работу.
`,ex:[
["Сигнал и вид","Выберите форму.",[
XO("Ilekroć ___ regulamin, użytkownicy protestowali.","Каждый раз: несовершенный.","zmieniano","zmieniono","zmienią"),
XO("Natychmiast ___ konto podejrzanego użytkownika.","Сразу, один раз.","zablokowano","blokowano","blokuje"),
XO("Zdołano ___ porozumienie.","После zdołać — совершенный.","osiągnąć","osiągać","osiągano"),
XO("Dyskutowano o tym ___ godzinę.","Длительность: przez.","przez","w ciągu","za"),
XO("Należałoby ___ inne rozwiązanie.","Разовый результат.","rozważyć","rozważać się","rozważył")]],
["Книжные глаголы","Впишите слово в нужной форме.",[
XA("Plan ___ zmianie. (ulec, прошедшее)","uległ.","uległ"),
XA("Rząd ___ zakaz w 2020 roku. (znieść)","zniósł.","zniósł"),
XA("Zakaz ___ w ubiegłym miesiącu. (uchylić, безлично)","-no: uchylono.","uchylono"),
XA("Nikt nie sprostał tym ___. (wymaganie)","sprostać + дательный.","wymaganiom"),
XA("Prawnik powołał się na ___. (ustawa)","powołać się na + винительный.","ustawę")]],
["Реальность и условие","Выберите правильный вариант.",[
XO("Это можно было предвидеть.","Прошедшее от można.","Można było to przewidzieć.","Można by to przewidywało.","Mogło się to przewidzieć."),
XO("Признали бы, что закон нарушен.","by отдельно от -no.","Uznano by, że naruszono prawo.","Uznanoby, że naruszono prawo.","By uznano, że naruszono prawo."),
XO("Требовали, чтобы оператор удалил данные.","aby + форма на -ł.","Domagano się, aby operator usunął dane.","Domagano się, aby operator usuwa dane.","Domagano się usunąć dane operatorowi.")]]]},
{g:[17,20,11],add:`
## Чтение больших чисел: шаг за шагом
Число 1 254 380: разбиваем на группы — миллион, двести пятьдесят четыре тысячи, триста восемьдесят. {milion dwieście pięćdziesiąt cztery tysiące trzysta osiemdziesiąt}. Каждая группа считается по обычным правилам: 254 — «четыре», значит {tysiące}; 380 — {trzysta osiemdziesiąt}.
| Число | Форма слова тысяча |
| 1 000 | {tysiąc} |
| 2 000, 3 000, 4 000 | {dwa}, {trzy}, {cztery tysiące} |
| 5 000 – 21 000 | {pięć}, {dwadzieścia jeden tysięcy} |
| 22 000, 34 000 | {dwadzieścia dwa}, {trzydzieści cztery tysiące} |
| 100 000 | {sto tysięcy} |
21 тысяча — {dwadzieścia jeden tysięcy}: родительный, как при пяти.
## Склонение больших чисел в тексте
| Падеж | Пример |
| родительный | {około trzystu pięćdziesięciu eksponatów} |
| дательный | {dzięki czterdziestu dwóm wolontariuszom} |
| творительный | {z dwustu osiemdziesięcioma gośćmi} |
| предложный | {w stu dwudziestu salach} |
В составном числе по-настоящему склоняются десятки и единицы, сотни часто остаются в форме на -u. В устной речи избегайте сложностей: {ponad dwieście osób} вместо {z dwustu trzydziestoma sześcioma osobami}.
## Год и дата: самые частые ошибки
| По-русски | По-польски |
| в 1989 году | {w tysiąc dziewięćset osiemdziesiątym dziewiątym roku} |
| в 2000 году | {w dwutysięcznym roku} |
| в 2005 году | {w dwa tysiące piątym roku} |
| в 2025 году | {w dwa tysiące dwudziestym piątym roku} |
| с 1990 по 1995 | {od tysiąc dziewięćset dziewięćdziesiątego do tysiąc dziewięćset dziewięćdziesiątego piątego roku} |
| 3 мая | {trzeciego maja}: месяц всегда в родительном |
| к 1 июня | {do pierwszego czerwca} |
| 11 ноября было холодно | {jedenasty listopada był zimny}: здесь именительный дня |
Склоняются только десятки и единицы года. {W roku tysiąc dziewięćset trzydziestym dziewiątym}: слово {rok} может стоять и впереди.
## Десятилетия и века
| Фраза | Перевод |
| {lata trzydzieste} | тридцатые годы |
| {w latach trzydziestych} | в тридцатых |
| {na początku lat czterdziestych} | в начале сороковых |
| {pod koniec lat osiemdziesiątych} | в конце восьмидесятых |
| {w połowie dwudziestego wieku} | в середине двадцатого века |
| {na przełomie dziewiętnastego i dwudziestego wieku} | на рубеже XIX и XX веков |
| {druga połowa osiemnastego stulecia} | вторая половина XVIII столетия |
| {z szesnastego wieku} | из XVI века |
{Przełom} — рубеж, перелом. {Na przełomie lat} — на рубеже лет.
## Dwoje, troje: таблица косвенных падежей
| Падеж | dwoje | troje | czworo | pięcioro |
| родительный | {dwojga} | {trojga} | {czworga} | {pięciorga} |
| дательный | {dwojgu} | {trojgu} | {czworgu} | {pięciorgu} |
| творительный | {dwojgiem} | {trojgiem} | {czworgiem} | {pięciorgiem} |
| предложный | {dwojgu} | {trojgu} | {czworgu} | {pięciorgu} |
{Rozmawiałem z dwojgiem artystów.} — мужчина и женщина. {Z dwoma artystami} — двое мужчин.
Нельзя сказать «dwoje kobiet»: для женщин — {dwie kobiety}.
## Приблизительность в музейном тексте
{kilkaset eksponatów} — несколько сотен, {kilkanaście tysięcy} — полтора-два десятка тысяч, {rzędu miliona złotych} — порядка миллиона злотых, {szacuje się na} + винительный — оценивается: {Wartość szacuje się na dwa miliony.} {W przybliżeniu} — приблизительно, {co do sztuki} — до одного.
Слова {tysiąc}, {milion} дают родительный: {tysiąc zwiedzających}, {milion odwiedzin}. {Zwiedzający} — причастие, ставшее существительным: {tysiąca zwiedzających}.
## Точность: словарь коллекций
{zbiór} — коллекция, собрание; {kolekcjoner} — коллекционер; {eksponat} — экспонат; {wystawa stała} — постоянная выставка, {wystawa czasowa} — временная; {zwiedzać} + винительный — осматривать; {darczyńca} — даритель; {autentyk} — подлинник, {kopia} — копия, {falsyfikat} — подделка; {wypożyczyć} — взять, выдать напрокат. {Zawdzięczać} + дательный — быть обязанным: {Muzeum zawdzięcza kolekcję prywatnemu darczyńcy.}
`,ex:[
["Тысячи и миллионы","Впишите слово в нужной форме.",[
XA("dwadzieścia jeden ___ zwiedzających (tysiąc)","21: родительный: tysięcy.","tysięcy"),
XA("trzydzieści dwa ___ książek (tysiąc)","32: как 2: tysiące.","tysiące"),
XA("cztery ___ złotych (milion)","miliony.","miliony"),
XA("Wartość szacuje się na dwa ___. (milion)","Винительный: miliony.","miliony")]],
["Год, век, рубеж","Выберите правильный вариант.",[
XO("в 2005 году","Склоняется только последняя часть.","w dwa tysiące piątym roku","w dwutysięcznym piątym roku","w dwóch tysiącach piątym roku"),
XO("11 ноября было холодно.","День — именительный, если он подлежащее.","Jedenasty listopada był zimny.","Jedenastego listopada był zimny.","Jedenasty listopad był zimny."),
XO("на рубеже XIX и XX веков","na przełomie.","na przełomie dziewiętnastego i dwudziestego wieku","na połowie dwóch wieków","w przełomie dziewiętnasty i dwudziesty wiek"),
XO("в конце восьмидесятых","pod koniec + родительный.","pod koniec lat osiemdziesiątych","na koniec ósmych lat","pod końcem lat osiemdziesiąt"),
XO("к 1 июня","do + родительный дня и месяца.","do pierwszego czerwca","do pierwszy czerwiec","na pierwszego czerwca")]],
["Смешанные группы и точность","Впишите одно слово.",[
XA("Rozmawiałem z ___ artystów: malarką i rzeźbiarzem. (2)","Он и она: dwojgiem.","dwojgiem"),
XA("Zabrakło ___ uczestników, kobiet i mężczyzn. (4)","Смешанная группа, родительный.","czworga"),
XA("Kolekcję zawdzięczamy anonimowemu ___. (darczyńca)","Дательный: darczyńcy.","darczyńcy"),
XA("Zatrudniono ___ przewodniczek: Ewę, Olę i Magdę. (3, женщины)","Женщины: trzy.","trzy")]]]},
{g:[20,19,8],add:`
## Латинские и греческие слова: пять групп
| Группа | Единственное | Множественное | Пример |
| {-um} | не склоняется | {-a}, {-ów}, {-om} | {gimnazjum — gimnazja} |
| {-us} мужской | по правилу | по правилу | {wirus}, {kaktus} |
| {-ys} мужской | по правилу: {-u} | {-y}, {-ów} | {kryzys — kryzysu — kryzysy} |
| {-mat} мужской, по-русски -ма | {-u} | {-y}, {-ów} | {temat}, {schemat} |
| {-a} женский | по правилу | {-y}, {-i} | {diagnoza — diagnozy} |
{Laboratorium} — {laboratoria}, {laboratoriów}; {forum} — {fora}, {forów}; {konsorcjum}, {medium} — {media}, {mediów}: {media} часто употребляют как множественное: {media podają, że…}
Неизменяемые: {atelier}, {menu}, {jury}, {kakao}. Но {rondo} — кольцевая развязка — склоняется: {ronda}. {Studio} — {studia}, {studiów}; {radio} — {radia}, {radiu}; {kino} — {kina}, {kin}.
## Народы: названия и суффиксы
| Народ | Один | Много | Родительный мн. |
| греки | {Grek} | {Grecy} | {Greków} |
| римляне | {Rzymianin} | {Rzymianie} | {Rzymian} |
| египтяне | {Egipcjanin} | {Egipcjanie} | {Egipcjan} |
| евреи, иудеи | {Żyd} | {Żydzi} | {Żydów} |
| арабы | {Arab} | {Arabowie} | {Arabów} |
| норвежцы | {Norweg} | {Norwegowie} | {Norwegów} |
| шведы | {Szwed} | {Szwedzi} | {Szwedów} |
| австрийцы | {Austriak} | {Austriacy} | {Austriaków} |
| голландцы | {Holender} | {Holendrzy} | {Holendrów} |
| французы | {Francuz} | {Francuzi} | {Francuzów} |
| турки | {Turek} | {Turcy} | {Turków} |
Чередования те же, что в [[20|исключениях по падежам]]: k → c, d → dzi, z → zi, r → rz.
## Врачи и пациенты: трудные множественные
| Слово | Много | Родительный мн. |
| {chirurg} | {chirurdzy}, {chirurgowie} | {chirurgów} |
| {lekarz} | {lekarze} | {lekarzy} |
| {okulista} | {okuliści} | {okulistów} |
| {psycholog} | {psycholodzy}, {psychologowie} | {psychologów} |
| {pacjent} | {pacjenci} | {pacjentów} |
| {położna} — акушерка | {położne} | {położnych} |
| {pielęgniarka} | {pielęgniarki} | {pielęgniarek} |
| {farmaceuta} | {farmaceuci} | {farmaceutów} |
| {chory} — больной | {chorzy} | {chorych} |
| {zdrowy} | {zdrowi} | {zdrowych} |
g → dz: {chirurdzy}, {psycholodzy}. Обе формы, на -dzy и на -owie, верны. {Chory} — прилагательное: {opieka nad chorymi} — уход за больными.
## Беглый гласный: список, который нужно узнавать
{igła} — {igieł}, {łyżka} — {łyżek}, {szczotka} — {szczotek}, {wieś} — {wsi}, {mgła} — {mgieł}, {drzwi} — {drzwi}, {córka} — {córek}, {mięsień} — {mięśni}. Рядом o меняется на ó: {siostra} — {sióstr}, {pole} — {pól}. Особые формы: {ucho} — {uszu}, {ramię} — {ramion}.
## Страны: na или w
| Предлог | Где употребляют |
| {na} | {na Węgrzech}, {na Litwie}, {na Łotwie}, {na Słowacji}, {na Malcie}, {na Cyprze}, {na Kubie} |
| {w} | {w Polsce}, {w Czechach}, {w Austrii}, {we Włoszech}, {w Niemczech}, {w Japonii} |
| оба | {na Ukrainie} и {w Ukrainie}, {na Białorusi} и {w Białorusi} |
Куда: {na Węgry}, {na Litwę}, {do Włoch}, {do Niemiec}. Откуда: {z Węgier}, {z Litwy}, {z Włoch}. Острова — всегда {na}: {na Sycylii}.
## Книжные местоимения на -ń
В книжном тексте встречаются короткие формы: {doń} — к нему, {zeń} — из него, {nań} — на него, {dlań} — для него, {przezeń} — через него. В речи говорят {do niego}, {na niego}.
Падеж слова {który} задаёт глагол придаточного: {narzędzia, których używano} — {używać} берёт родительный, поэтому не «które».
## Древняя медицина: словарь темы
{szpital polowy} — полевой госпиталь, {rana} — рана, {opatrunek} — повязка, {ziołolecznictwo} — лечение травами, {znieczulenie} — обезболивание, {zabieg} — процедура, операция, {ropieć} — гноиться, {zakażenie} — заражение, {dezynfekować} — дезинфицировать, {wierzyć w zabobony} — верить в суеверия, {przysięga Hipokratesa} — клятва Гиппократа.
`,ex:[
["Народы и врачи","Впишите слово во множественном или нужном падеже.",[
XA("Ci ___ przeprowadzili trudny zabieg. (chirurg, на -dzy)","g → dz: chirurdzy.","chirurdzy","chirurgowie"),
XA("Na kongresie było wielu ___. (Szwed)","Родительный: Szwedów.","Szwedów"),
XA("Dawni ___ znali wiele ziół. (Grek)","k → c: Grecy.","Grecy"),
XA("Opieka nad ___ trwała miesiąc. (chory, мн. ч.)","Как прилагательное.","chorymi"),
XA("Zapasy ___ szybko się skończyły. (igła)","Беглое ie: igieł.","igieł")]],
["Предлог и страна","Выберите правильный вариант.",[
XO("Был в Венгрии: Był ___.","na Węgrzech.","na Węgrzech","w Węgrzech","na Węgry"),
XO("Поехал в Литву: Pojechał ___.","na Litwę.","na Litwę","do Litwy na","w Litwie"),
XO("Вернулся из Италии: Wrócił ___.","z Włoch.","z Włoch","od Włoch","z Włochy"),
XO("На Сицилии: Leczył się ___.","Остров: na.","na Sycylii","w Sycylii","do Sycylii")]],
["Книжные местоимения","Выберите правильную форму.",[
XO("Narzędzia, ___ używali lekarze","używać + родительный.","których","które","którym"),
XO("Zwrócił się ___ z prośbą. (короткая книжная форма)","do niego = doń.","doń","dla","zeń na"),
XO("W ___ szpitalach nie było łóżek.","Предложный множественного: tych.","tych","tymi","tym"),
XO("Media ___, że odkryto grób lekarza.","media — множественное.","podają","podaje","podała")]]]},
{g:[18,10,24],add:`
## Место связки: три позиции
| Место | Слова | Пример |
| в начале части | {ponieważ}, {zatem}, {jednak}, {tymczasem}, {ponadto} | {Tymczasem badacze odkryli coś innego.} |
| на втором месте | {bowiem}, {zaś}, {natomiast}, {jednak} | {Linie te bowiem widać tylko z góry.} |
| внутри, с запятыми | {rzecz jasna}, {co ciekawe}, {jak wiadomo} | {Linie te, co ciekawe, przetrwały wieki.} |
{Jednak} может стоять в обеих позициях: {Jednak nikt nie uwierzył} и {Nikt jednak nie uwierzył}. {Bowiem} и {zaś} — только вторые. {Gdyż} и {ponieważ} — открывают придаточное.
## Связки причины и следствия: тонкие отличия
| Слово | Оттенок | Конструкция |
| {bowiem} | объяснение к сказанному | второе место |
| {gdyż} | книжное «потому что» | перед придаточным |
| {albowiem} | высокий, архаичный стиль | в начале придаточного |
| {wobec tego} | вследствие этого | начало предложения |
| {w związku z tym} | в связи с этим | начало предложения |
| {toteż} | поэтому, мягко | после запятой |
| {stąd} | отсюда | {stąd wniosek, że…} — отсюда вывод, что… |
| {wskutek}, {na skutek} | вследствие | родительный: {wskutek suszy} |
| {za sprawą} | благодаря, из-за | родительный: {za sprawą mediów} |
| {ze względu na} | ввиду | винительный |
| {skoro} | раз | {Skoro linie są stare, nikt ich nie pamięta.} |
| {zatem}, {a zatem} | итак | вывод |
## Уступка и контраст
| Связка | Пример |
| {wprawdzie…, ale} | {Wprawdzie brakuje dowodów, ale hipoteza kusi.} |
| {mimo że}, {chociaż} | {Mimo że dowodów brakuje…} |
| {niemniej jednak} | {Dowodów brak, niemniej jednak hipoteza kusi.} |
| {przy czym} | {Linie zachowały się, przy czym najdłuższe mają ponad pięćdziesiąt kilometrów.} — причём |
| {podczas gdy} | {Jedni wierzą w kosmitów, podczas gdy inni szukają prostych wyjaśnień.} |
| {wbrew pozorom} | вопреки видимости: {Wbrew pozorom sprawa jest prosta.} |
| {o ile…, o tyle…} | {O ile fakty są znane, o tyle ich znaczenie budzi spory.} |
{O ile} и {o tyle} работают парой: первая часть признаёт одно, вторая — другое.
## Оговорки: как учёный снижает категоричность
| Слово | Смысл |
| {prawdopodobnie}, {zapewne} | вероятно |
| {być może}, {może} | возможно |
| {najwyraźniej} | по-видимому |
| {ponoć}, {podobno} | говорят |
| {rzekomo}, {jakoby} | якобы, автор не верит |
| {na pozór}, {pozornie} | на первый взгляд |
| {w pewnym sensie} | в некотором смысле |
| {jak się zdaje} | как кажется |
| {niewykluczone, że} | не исключено, что |
Читая статью, отмечайте такие слова: они меняют ответ TAK на BI или NIE. {Linie rzekomo wskazywały drogę kosmitom} — автор иронизирует, но не утверждает.
## Запятые при связках
Перед {bowiem} и {zaś} запятой нет, если они внутри части. {Jednak} и {natomiast} — запятая только перед всей частью: {Był zmęczony, jednak pracował.} {Mimo że}, {podczas gdy}, {chyba że}, {tak że}: внутри нет запятой. {Ponieważ} закрывают запятой после придаточного: {Ponieważ padało, wykopaliska przerwano.}
## Относительные: co, czego, czemu, czym
Когда продолжение относится ко всему предыдущему, выбирайте падеж по глаголу. {co mnie zdziwiło} — именительный; {czego nie rozumiem} — родительный после отрицания; {czemu się przyglądam} — дательный; {czym się martwię} — творительный; {o czym piszę} — предложный. Запятая обязательна: {Nie odpowiedział, czym mnie obraził.}
## Абзац-образец
{Linie w pustyni odkryto dopiero w dwudziestym wieku. Wcześniej nikt się nimi nie interesował, bowiem z ziemi niemal ich nie widać. Wprawdzie niektórzy dopatrują się w nich znaków dla przybyszów z kosmosu, badacze są jednak zgodni, że służyły obrzędom. O ile jednak funkcja linii jest dość jasna, o tyle nadal nie wiadomo, jak je wytyczono.}
`,ex:[
["Связка на своём месте","Выберите правильную фразу.",[
XO("Он опоздал: пробки ведь были огромные.","bowiem — на втором месте.","Spóźnił się, korki były bowiem ogromne.","Spóźnił się, bowiem korki były ogromne bo.","Bowiem korki były ogromne spóźnił się."),
XO("Однако с земли линий почти не видно.","jednak внутри части.","Z ziemi linii jednak niemal nie widać.","Jednak z ziemi, niemal, linii nie widać jednak.","Z ziemi linii niemal nie widać bowiem jednak."),
XO("…, причём самые длинные — 50 км","przy czym — причём.","przy czym najdłuższe mają pięćdziesiąt kilometrów","podczas gdy najdłuższe mają","o ile najdłuższe mają"),
XO("Вопреки видимости, всё просто.","wbrew pozorom.","Wbrew pozorom wszystko jest proste.","Pozornie nie wszystko proste.","Na skutek pozorów wszystko jest proste.")]],
["Относительное слово","Впишите co, czego, czemu, czym или o czym.",[
XA("Wyszedł bez słowa, ___ mnie zaskoczyło.","Именительный.","co"),
XA("Spóźnia się, ___ nie toleruję.","nie toleruję + родительный.","czego"),
XA("Nie powiedział, ___ się martwi.","martwić się + творительный.","czym"),
XA("Napisała, ___ marzy.","marzyć o.","o czym")]],
["Отношение автора к факту","Выберите смысл.",[
XO("{Linie rzekomo miały wskazywać drogę kosmitom.}","rzekomo — автор не верит.","Автор сомневается.","Автор это доказал.","Автор согласен с учёными."),
XO("{Pozornie to prosty rysunek.}","pozornie — на первый взгляд.","На самом деле не всё просто.","Рисунок действительно прост.","Рисунка не существует."),
XO("{O ile fakty są znane, o tyle ich znaczenie budzi spory.}","Контраст двух частей.","Факты ясны, их смысл — нет.","Не ясно ни то ни другое.","Смысл ясен, а факты — нет."),
XO("{Niewykluczone, że plan się zmieni.}","Осторожная возможность.","План может измениться.","План точно изменится.","План не изменится.")]]]},
{g:[26,5,6],add:`
## Пример от начала до конца
Дано: {Kierownictwo ma nadzieję, że pracownicy będą zadowoleni z nowego systemu.} Глагол: {liczyć}.
- {Liczyć} требует {na} + винительный.
- {będą zadowoleni} превращаем в {zadowolenie}: {na zadowolenie}.
- Подлежащее {pracownicy} — родительный: {pracowników}.
- Дополнение {z nowego systemu} остаётся.
- Время глагола: {ma nadzieję} — настоящее, значит {liczy}. Итог: {Kierownictwo liczy na zadowolenie pracowników z nowego systemu.}
Проверка: нет ни {że}, ни второго глагола.
## Подлежащее: родительный или przez
| Действие | Пример |
| у действия один участник | {powrót dyrektora}, {wzrost cen} |
| есть и деятель, и объект | {zamknięcie fabryki przez zarząd} |
| объект без деятеля | {zamknięcie fabryki} |
| имя человека + притяжательное | {jego odejście}, {ich rozstanie} |
{Zamknięcie dyrektora} двусмысленно: он закрыл или его закрыли? Чтобы не было двух смыслов, выбирайте {przez}.
## Глаголы преобразования: управление полностью
| Глагол | Управление | Пример |
| {cieszyć się z} | родительный | {cieszyć się ze wzrostu sprzedaży} |
| {zależeć na} | предложный | {Zależy nam na podpisaniu umowy.} |
| {zrezygnować z} | родительный | {zrezygnować z reklamy} |
| {dopuścić do} | родительный | {dopuścić do opóźnienia} |
| {skutkować} | творительный | {skutkować spadkiem zysków} |
| {wynikać z} | родительный | {wynikać z braku ludzi} |
| {sprowadzać się do} | родительный | {sprowadzać się do oszczędności} |
| {przekonać do} | родительный | {przekonać do zmiany} |
| {opowiadać się za} | творительный | {opowiadać się za podwyżką} |
| {skłonić do} | родительный | {skłonić do rezygnacji} |
| {zabronić}, {zakazać} | родительный | {zakazać używania telefonów} |
| {zapewnić} | дательный, винительный | {zapewnić pracownikom szkolenie} |
| {ograniczyć się do} | родительный | {ograniczyć się do minimum} |
| {uniemożliwić} | дательный, винительный | {uniemożliwić firmie rozwój} |
| {poddać} | винительный, дательный | {poddać ofertę analizie} |
## Имена-превращения для бизнеса
| Фраза | Имя |
| {firma się rozwija} | {rozwój firmy} |
| {firma upadła} | {upadłość}, {upadek firmy} |
| {firma zarabia mniej} | {spadek zysków} |
| {zatrudniono więcej osób} | {wzrost zatrudnienia} |
| {koszty są za wysokie} | {nadmierne koszty} |
| {klienci są lojalni} | {lojalność klientów} |
| {konkurencja jest silna} | {siła konkurencji} |
| {mało kto się zna na tym} | {brak znajomości tematu} |
| {szefowie się spierają} | {spór szefów} |
| {towar jest dobrej jakości} | {wysoka jakość towaru} |
| {klient może odstąpić od umowy} | {prawo klienta do odstąpienia od umowy} |
| {nikt nie wiedział} | {brak informacji} |
## Ещё один способ: предлог вместо придаточного
| Придаточное | Предлог |
| {gdy podpisano umowę} | {po podpisaniu umowy} |
| {jeśli klient zrezygnuje} | {w przypadku rezygnacji klienta} |
| {choć były trudności} | {pomimo trudności} |
| {żeby zwiększyć zysk} | {w celu zwiększenia zysku} |
| {ponieważ brakuje pracowników} | {z powodu braku pracowników} |
| {dzięki temu, że zainwestowano} | {dzięki inwestycji} |
| {zanim otwarto oddział} | {przed otwarciem oddziału} |
| {tak jak obiecano} | {zgodnie z obietnicą} |
| {bez tego, żeby konsultować} | {bez konsultacji} |
| {im więcej reklam} | {wraz ze wzrostem liczby reklam} |
## Время и вид: что сохранить
Исходный глагол говорит, что было: прошлое, настоящее или будущее. {Szef pozwolił} — прошедшее, значит {zgodził się}. {Szef pozwoli} — {zgodzi się}. Нельзя менять время ради красоты: за это снимают балл. Вид именной формы: процесс — {inwestowanie}, результат — {zainwestowanie}.
## Когда существительное хуже
«Доведение до сведения осуществления…» — канцелярит. В деловом письме в меру: одно-два имени на предложение. {Zarząd dąży do obniżenia kosztów} хорошо, {Zarząd dąży do osiągnięcia obniżenia poziomu kosztów} — плохо.
`,ex:[
["Имена для бизнеса","Впишите существительное.",[
XA("Firma się rozwija. → ___ firmy","rozwój.","rozwój"),
XA("Zatrudniono więcej osób. → wzrost ___","zatrudnić → zatrudnienie, родительный.","zatrudnienia"),
XA("Szefowie się spierają. → ___ szefów","spór.","spór"),
XA("Klient może zrezygnować. → w przypadku ___ klienta","zrezygnować → rezygnacja, родительный.","rezygnacji"),
XA("Tak jak obiecano. → zgodnie z ___","obiecać → obietnica, творительный.","obietnicą")]],
["Управление глагола-преобразователя","Выберите правильную форму.",[
XO("Zmiany skutkują ___.","skutkować + творительный.","spadkiem zysków","spadku zysków","na spadek zysków"),
XO("Zarząd nie dopuścił ___.","dopuścić do + родительный.","do opóźnienia","opóźnienie","na opóźnieniu"),
XO("Kryzys uniemożliwił ___ rozwój.","uniemożliwić komu co.","firmie","firmę","firmy"),
XO("Problem sprowadza się ___.","sprowadzać się do + родительный.","do pieniędzy","na pieniądze","pieniędzmi"),
XO("Klienci opowiadają się ___.","opowiadać się za + творительный.","za niższymi cenami","na niższe ceny","o niższych cenach")]],
["Преобразование целиком","Выберите вариант с тем же смыслом и временем.",[
XO("Pracownicy mieli nadzieję, że dostaną premię. (liczyć)","Прошедшее сохраняется.","Pracownicy liczyli na premię.","Pracownicy liczą na premię.","Pracownicy liczyli premię."),
XO("Kiedy podpisano umowę, zaczęto prace.","po + предложный.","Po podpisaniu umowy zaczęto prace.","Przed podpisaniem umowy zaczęto prace.","Mimo podpisania umowy zaczęto prace."),
XO("Zarząd zakazał, żeby pracownicy używali prywatnych telefonów.","zakazać + дательный лица + родительный.","Zarząd zakazał pracownikom używania prywatnych telefonów.","Zarząd zakazał pracowników używanie prywatnych telefonów.","Zarząd zakazał pracownikom używać się prywatne telefony.")]]]},
{g:[18,12],add:`
## Частица меняет фразу: одно предложение, шесть смыслов
Возьмём {Zapłacił rachunek.} — Он оплатил счёт.
| Фраза | Смысл |
| {Przecież zapłacił rachunek.} | Ведь заплатил, ты же знаешь. |
| {Chyba zapłacił rachunek.} | Наверное, заплатил. |
| {Podobno zapłacił rachunek.} | Говорят, заплатил. |
| {Rzekomo zapłacił rachunek.} | Якобы заплатил, я не верю. |
| {Nawet zapłacił rachunek.} | Даже заплатил, неожиданно. |
| {Akurat zapłacił rachunek.} | Как раз заплатил; или «так он и заплатил!» |
## Словарь частиц: уточняющие
| Частица | Перевод | Пример |
| {właśnie} | именно, только что | {Właśnie to miałam na myśli.} |
| {zwłaszcza} | особенно | {zwłaszcza zimą} |
| {szczególnie} | особенно | {szczególnie ważny} |
| {jedynie} | лишь, книжное | {jedynie pięć osób} |
| {ledwie} | едва, лишь | {Ledwie zdążył.} |
| {zaledwie} | всего лишь | {zaledwie godzina} |
| {aż} | целых; настолько, что | {aż do rana} — до самого утра |
| {wręcz} | прямо-таки | {wręcz niemożliwe} |
| {zgoła} | совершенно, книжное | {zgoła inny} — совсем другой |
| {poniekąd} | отчасти | {To poniekąd prawda.} |
| {bądź co bądź} | как-никак | {Bądź co bądź to twój brat.} |
| {jakkolwiek} | хотя, как бы ни | {jakkolwiek trudno} |
| {bodaj} | кажется; хоть бы | {bodaj w piątek} |
| {oby} | лишь бы | {Oby się udało.} |
## Bynajmniej, wcale nie, ani trochę
| Слово | Стиль | Пример |
| {bynajmniej nie} | книжное | {Bynajmniej nie żałuję.} — Отнюдь не жалею. |
| {wcale nie} | нейтральное | {Wcale nie żałuję.} |
| {ani trochę} | разговорное | {Ani trochę nie żałuję.} |
| {przynajmniej} | хотя бы | {Mogłeś przynajmniej zadzwonić.} |
| {co najmniej} | не менее | {co najmniej godzinę} |
{Bynajmniej!} отдельной репликой значит «Нисколько!»: — {Jesteś zmęczony?} — {Bynajmniej!}
## Слова отношения: что думает говорящий
{niestety} — к сожалению, {na szczęście} — к счастью, {o dziwo} — как ни странно, {co gorsza} — что ещё хуже, {co więcej} — более того, {przyznaję} — признаюсь, {szkoda, że} — жаль, что, {jakby nigdy nic} — как ни в чём не бывало, {rzecz jasna} — разумеется, {ma się rozumieć} — само собой разумеется, {łaskawie} — с иронией «милостиво»: {Szef łaskawie odpisał po tygodniu.} — Начальник милостиво ответил через неделю.
## Ирония: как её услышать
| Приём | Пример | Смысл |
| преувеличение | {No, rewelacja!} | плохо |
| хвала вместо порицания | {Świetna robota!} о провале | насмешка |
| вопрос без ответа | {A niby jak mam to zrobić?} — и как я, по-твоему, это сделаю? | невозможно |
| кавычки | {«wielki znawca»} | не знаток |
| уменьшительное | {pieniążki}, {malutki problemik} | презрение или снижение |
| вежливость невпопад | {Szanowny pan raczył zapomnieć.} | упрёк |
Подсказка интонации: слово, которое растягивают или выделяют, обычно и говорит обратное.
## Порядок слов как интонация письма
| Порядок | Что подчёркнуто |
| {Janek stłukł wazon.} | нейтрально: что случилось |
| {Wazon stłukł Janek.} | кто виноват |
| {Stłukł go Janek.} | о вазе уже говорили |
| {To Janek stłukł wazon.} | именно он |
| {Wazon to Janek stłukł, ale talerze ja.} | контраст |
| {Stłukł wazon Janek, a nie pies.} | уточнение: не кто-то другой |
{Się}, {go}, {mi}, {ci}, {by} не начинают предложение. {Nie} ставят прямо перед отрицаемым словом: {Nie wszyscy przyszli} — пришли не все; {Wszyscy nie przyszli} — никто не пришёл. Разница существенная.
## Разговорные реплики-эмоции
| Реплика | Смысл |
| {No proszę!} | вот видите! |
| {Też coś!}, {Też mi coś!} | подумаешь! |
| {Ależ skąd!} | да что вы, нет! |
| {Daj spokój!} | брось, перестань |
| {Nie ma mowy!} | и речи быть не может |
| {A jakże!} | а как же! |
| {Bez przesady!} | не преувеличивай |
| {Coś takiego!} | надо же! |
| {Szkoda gadać.} | лучше не говорить |
На письме в газетном фельетоне они обычно передают голос персонажа, а не самого автора.
`,ex:[
["Частица по смыслу","Выберите слово.",[
XO("Przyszło ___ dziesięć osób, liczyliśmy na sto.","Всего лишь.","zaledwie","aż","zwłaszcza"),
XO("Czekałem ___ trzy godziny! (целых)","aż.","aż","ledwie","bodaj"),
XO("To jest ___ inna sprawa. (совсем)","zgoła — книжное.","zgoła","poniekąd","ledwo"),
XO("Lubię góry, ___ zimą.","Особенно.","zwłaszcza","jedynie nie","bynajmniej"),
XO("Mogłeś ___ zadzwonić. (хотя бы)","przynajmniej.","przynajmniej","bynajmniej","co najmniej nie")]],
["Ирония или серьёзно?","Выберите истинный смысл.",[
XO("{Szef łaskawie odpisał po tygodniu.}","łaskawie — иронично.","Говорящий недоволен задержкой.","Говорящий восхищён начальником.","Начальник ответил быстро."),
XO("{Też mi problem!}","Подумаешь, проблема.","Это мелочь.","Это большая беда.","Проблем две."),
XO("{A niby jak mam to zrobić?}","Риторический вопрос.","Это невозможно.","Мне интересно как.","Я уже это сделал.")]],
["Место nie и порядок слов","Выберите смысл или вариант.",[
XO("{Nie wszyscy przyszli.}","nie относится к wszyscy.","Кто-то пришёл, но не все.","Никто не пришёл.","Все пришли."),
XO("{Wszyscy nie przyszli.}","nie относится к глаголу.","Никто не пришёл.","Пришло большинство.","Пришли не все сразу."),
XO("Вазу разбил Янек, а не я. — подчеркните Янека.","to + Janek.","To Janek stłukł wazon.","Wazon to stłukł.","Stłukł Janek go wazon."),
XO("Как ответить: «Да что Вы, вовсе нет!»","ależ skąd.","Ależ skąd!","A jakże!","No proszę!")]]]},
{g:[13,18,26],add:`
## Как работать с контрольной
Контрольная собирает девять тем. Решайте блок целиком, затем смотрите пояснения. Ошибка полезна, только если Вы назвали её причину.
| Причина ошибки | Что делать |
| не знал слова | выписать пару «слово — сочетание» |
| спутал падеж | вернуть глагол к вопросу: {komu?}, {czego?} |
| не увидел сигнал времени | подчеркнуть слово-подсказку в тексте |
| не узнал форму | назвать инфинитив и тип: {-no}, {-ąc}, {-wszy} |
| спешил | прочитать фразу вслух после ответа |
## Именные формы темы: сон, стресс, привычки
| Глагол | Имя | Пример |
| {zasypiać} | {zasypianie} | {trudności z zasypianiem} |
| {budzić się} | {przebudzenie}, {pobudka} | {po przebudzeniu} |
| {odpocząć} | {odpoczynek} | {brak odpoczynku} |
| {wypalić się} | {wypalenie} | {wypalenie zawodowe} |
| {uzależnić się} | {uzależnienie} | {uzależnienie od telefonu} |
| {przyzwyczaić się} | {przyzwyczajenie} | {siła przyzwyczajenia} |
| {zmęczyć się} | {zmęczenie} | {uczucie zmęczenia} |
| {przeżyć} | {przeżycie} | {trudne przeżycia} |
| {wspierać} | {wsparcie} | {wsparcie bliskich} |
| {leczyć} | {leczenie}, {lek} | {długotrwałe leczenie} |
| {dolegać} | {dolegliwość} | {uciążliwe dolegliwości} — изнурительные недомогания |
## Управление: психология и здоровье
| Слово | Падеж | Пример |
| {uzależniony od} | родительный | {uzależniony od kawy} |
| {odporny na} | винительный | {odporny na stres} |
| {podatny na} | винительный | {podatny na choroby} — восприимчивый |
| {radzić sobie z} | творительный | {radzić sobie ze stresem} |
| {zmagać się z} | творительный | {zmagać się z lękiem} — бороться со страхом |
| {wpływać na} | винительный | {wpływać na sen} |
| {skłonność do} | родительный | {skłonność do przesady} |
| {rezygnować z} | родительный | {rezygnować z kofeiny} |
| {wyleczyć z} | родительный | {wyleczyć z grypy} |
| {zapobiegać} | дательный | {zapobiegać nawrotom} — рецидивам |
| {dbać o} | винительный | {dbać o higienę snu} |
| {przyzwyczaić się do} | родительный | {przyzwyczaić się do hałasu} |
| {brakować} | родительный | {brakuje mi energii} |
## Исключения, которые встречаются в контрольной
| Правило | Исключение |
| {bez} + существительное → прилагательное | {sen} — {bezsenny}, но {praca} — {bezrobotny} |
| {choroba} и предлог | {chorować na grypę}, но {umrzeć z głodu}, {umrzeć na zawał} |
| орган | {boli mnie ręka}, но {mam ból gardła} |
| {ból} | {ból głowy}, {bóle kręgosłupa}: место — в родительном |
| {czuć się} + наречие | {czuję się dobrze}, но {czuję się zmęczony}: прилагательное |
| {śnić się} | {śniło mi się morze} — мне снилось море: море в именительном |
| {sen} | {snu}, {o śnie}: беглый гласный и мягкость |
| {ludzie z depresją} | {osoby cierpiące na depresję} — вежливее |
## Осторожная наука: градация уверенности
| Уверенность | Фразы |
| высокая | {dowiedziono, że…}, {nie ulega wątpliwości, że…} |
| средняя | {wiele wskazuje na to, że…}, {badania sugerują, że…} |
| низкая | {można przypuszczać, że…}, {niewykluczone, że…} |
| отрицание | {nie znaleziono dowodów na to, że…}, {brak podstaw, by twierdzić…} |
{Dowód na} + винительный: {dowód na istnienie}. {Wskazywać na} + винительный. Если в статье {sugerują}, а в утверждении {dowiedziono}, ответ — NIE или BI, но не TAK.
## Мини-образец для пересказа
{Autorka artykułu twierdzi, że brak snu pogarsza nie tylko samopoczucie, lecz także pamięć. Powołuje się przy tym na badania, w których wzięło udział kilkaset osób cierpiących na bezsenność. Zastrzega jednak, że wyniki nie dowodzą związku przyczynowego. Zdaniem badaczki najskuteczniejszą metodą jest stała pora zasypiania.}
Перескажите своими словами в двух предложениях. Не добавляйте своё мнение: {moim zdaniem} здесь не нужно.
`,ex:[
["Управление: здоровье","Впишите слово в нужной форме.",[
XA("Jest uzależniony od ___. (telefon)","uzależniony od + родительный.","telefonu"),
XA("Nauczył się radzić sobie ze ___. (stres)","radzić sobie z + творительный.","stresem"),
XA("Organizm staje się podatny na ___. (choroba, мн. ч.)","podatny na + винительный.","choroby"),
XA("Trzeba zapobiegać ___. (nawrót, мн. ч.)","zapobiegać + дательный.","nawrotom"),
XA("Szybko przyzwyczaiłem się do ___. (hałas)","przyzwyczaić się do + родительный.","hałasu"),
XA("Ma ból ___. (gardło)","Место боли — родительный.","gardła")]],
["Степень уверенности","Выберите, насколько уверен автор.",[
XO("{Nie ulega wątpliwości, że sen jest potrzebny.}","Нет сомнений.","уверен","предполагает","отрицает"),
XO("{Badania sugerują, że ruch pomaga.}","sugerują — осторожно.","предполагает на основе данных","доказал окончательно","считает ошибкой"),
XO("{Nie znaleziono dowodów na to, że metoda działa.}","Доказательств нет.","доказательств нет","метод работает","метод вреден")]],
["Исключения и точность","Выберите правильный вариант.",[
XO("Мне снилось море.","śniło mi się + именительный.","Śniło mi się morze.","Śniłem morze.","Śniło mnie morzem."),
XO("Я чувствую себя усталым.","После czuć się — прилагательное.","Czuję się zmęczony.","Czuję się zmęczenie.","Czuję zmęczonym się."),
XO("Он умер от голода.","umrzeć z głodu.","Umarł z głodu.","Umarł na głód się.","Umarł od głodem."),
XO("Доказательство существования","dowód na + винительный.","dowód na istnienie","dowód do istnienia","dowód istnieniem")]]]},
{g:[26,18,20],add:`
## Как устроена идиома
Идиома — готовый блок. Меняется только то, что положено менять: лицо, время, иногда падеж.
| Что меняется | Пример |
| лицо и время глагола | {wziął}, {wzięli}, {weźmiemy sprawy w swoje ręce} |
| местоимение «свой» | {dopiąłem swego}, {dopięła swego} — не меняется |
| кто пострадал | {nabić klienta w butelkę}: винительный |
| вид | {owijać w bawełnę}, но не «owinąć w bawełnę» |
| число | {robić z igły widły}, а не «z igieł widły» |
Прилагательное внутрь идиомы не вставляют: «wziąć ważne sprawy w swoje silne ręce» разрушает её.
## Прессе нужны сильные глаголы
| Идиома | Дословно | Смысл |
| {postawić kropkę nad i} | поставить точку над i | завершить, прояснить |
| {grać na zwłokę} | играть на промедление | тянуть время |
| {trzymać rękę na pulsie} | держать руку на пульсе | следить за событиями |
| {mydlić komuś oczy} | мылить глаза | пускать пыль в глаза |
| {wpuścić kogoś w maliny} | пустить в малину | завести в тупик, обмануть |
| {chować głowę w piasek} | прятать голову в песок | избегать проблемы |
| {odwracać kota ogonem} | повернуть кота хвостом | переворачивать всё с ног на голову |
| {dać się złapać na haczyk} | попасться на крючок | клюнуть на обман |
| {pójść na rękę} + дательный | пойти на руку | пойти навстречу |
| {przejść do porządku dziennego nad} + творительный | перейти к повестке дня | оставить без внимания |
| {wyjść na jaw} | выйти на явь | обнаружиться |
| {zejść na drugi plan} | сойти на второй план | отойти на второй план |
{Pójść na rękę}: {Bank poszedł nam na rękę.} — Банк пошёл нам навстречу. Русское «играть на руку» — {sprzyjać komuś}.
## Библия, мифы, литература
| Выражение | Перевод |
| {wieża Babel} | вавилонская башня, путаница |
| {sól ziemi} | соль земли |
| {umyć ręce jak Piłat} | умыть руки, как Пилат |
| {stajnia Augiasza} | авгиевы конюшни |
| {nić Ariadny} | нить Ариадны |
| {węzeł gordyjski} | гордиев узел |
| {koszula Dejaniry} | роковой дар, источник мучений |
| {róg obfitości} | рог изобилия |
| {walczyć z wiatrakami} | бороться с ветряными мельницами |
| {chłopski rozum} | здравый смысл |
| {odcinać kupony} | жить за счёт прошлых заслуг |
{Walczyć z wiatrakami} — из «Дон Кихота». {Nić Ariadny}: {znaleźć nić Ariadny} — найти путеводную нить.
## Идиомы с цветами, числами и животными
{czarna owca} — белая ворона, дословно «чёрная овца»; {biały kruk} — редкая книга, дословно «белый ворон»; {zielone światło} — зелёный свет; {złoty środek} — золотая середина; {szara eminencja} — серый кардинал; {mieć nosa} — иметь нюх, чутьё; {czuć się jak ryba w wodzie}; {uparty jak osioł}; {za pięć dwunasta} — в последний момент.
Осторожно: {czarna owca} — «белая ворона», а {biały kruk} — о редкости. Цвета и птицы меняются.
## Заголовки: как их читать
| Приём | Пример |
| глагол в настоящем | {Rząd umywa ręce} |
| без глагола | {Ogień pod Krakowem. Trzy ofiary} |
| каламбур | {Piekarze mają twardy orzech do zgryzienia} |
| цитата как приговор | {„To nie moja wina”. Minister odpowiada} |
| вопрос | {Koniec tanich lotów?} |
Кавычки в польской печати — «нижняя» открывающая и «верхняя» закрывающая: {„tak”}. Вопрос в заголовке обычно значит, что подтверждения нет.
## Куда ставить идиому в тексте
В рассуждении — в довод или вывод: {Nie można chować głowy w piasek, gdy…}. Чтобы не звучать как словарь, добавляйте вводное: {jak to się mówi}, {mówiąc obrazowo} — говоря образно, {co tu ukrywać} — что скрывать.
`,ex:[
["Смысл идиомы прессы","Выберите значение.",[
XO("{Minister gra na zwłokę.}","Тянет время.","тянет время","играет в кости","выигрывает спор"),
XO("{Skandal wyszedł na jaw.}","Обнаружился.","стал известен","закончился","был скрыт"),
XO("{Bank poszedł nam na rękę.}","Пошёл навстречу.","помог нам","обманул нас","вышел из бизнеса"),
XO("{On chowa głowę w piasek.}","Избегает проблемы.","избегает проблемы","отдыхает на пляже","ищет клад"),
XO("{To prawdziwy biały kruk.}","Большая редкость, особенно о книге.","редкость","белая ворона среди людей","хищная птица")]],
["Верная форма идиомы","Выберите вариант, где идиома не искажена.",[
XO("Он переворачивает всё с ног на голову.","odwracać kota ogonem.","Odwraca kota ogonem.","Odwraca ogon kotem.","Odwraca koty ogonami."),
XO("Мы держим руку на пульсе.","trzymać rękę na pulsie.","Trzymamy rękę na pulsie.","Trzymamy ręce na pulsach.","Trzymamy pulsu ręką."),
XO("Нашёл золотую середину.","złoty środek.","Znalazł złoty środek.","Znalazł złotą środę.","Znalazł środek złota.")]],
["Библия и мифы","Впишите слово.",[
XA("To prawdziwa ___ Augiasza. (авгиевы конюшни, ед. ч.)","stajnia.","stajnia"),
XA("Szukamy nici ___. (Ариадна)","Родительный: Ariadny.","Ariadny"),
XA("Walczy z ___, a nie z problemem. (ветряные мельницы)","walczyć z + творительный.","wiatrakami"),
XA("Rozwiązał ten węzeł ___. (гордиев)","węzeł gordyjski.","gordyjski")]]]},
{g:[14,15,17,26],add:`
## Почему поляки ошибаются
Большинство ошибок возникает по трём причинам: действует аналогия, сокращается произношение или проникает разговорная форма. Если знать причину, правило запоминается быстрее.
| Ошибка | Причина | Верно |
| «poszłem» | аналогия с {poszła} | {poszedłem} |
| «wzięłem» | аналогия с {wzięła} | {wziąłem} |
| «pisze» вместо «jest napisane» | ускорение речи | {Jest napisane na drzwiach.} |
| «tą książkę» | сближение с -ą | {tę książkę}: в письме только так |
| «dwóm osobą» | оглушение, письмо по слуху | {dwóm osobom} |
| «na przeciwko» | неверное разбиение | {naprzeciwko} |
| «conajmniej» | слитно по звучанию | {co najmniej} |
| «narazie» | то же | {na razie} |
| «z pośród» | неверное разбиение | {spośród} |
| «niema» вместо «nie ma» | глагол и отрицание | {nie ma} |
| «umię», «rozumię» | аналогия с {widzę} | {umiem}, {rozumiem} |
| «lubiałem» | лишняя -a- | {lubiłem} |
| «mi się podoba» в начале | разговорный порядок | {Podoba mi się.}, {Mnie się podoba.} |
## Орфография: слитно и раздельно
| Слитно | Раздельно |
| {naprawdę} — действительно | {na pewno} — точно |
| {niestety} | {na razie} — пока |
| {ponadto} | {poza tym} |
| {naprzeciwko} | {co najmniej} |
| {bezbłędny} | {bez błędu} |
| {stąd}, {dotąd} | {do tej pory} |
| {niedaleko} | {nie dalej niż} |
{Naprawdę} и {na pewno} путают чаще всего: первое — слитно, второе — раздельно.
## Дублирование: плеоназмы
{cofnąć się}, а не «cofnąć się do tyłu»; {spadać}, а не «spadać w dół»; {wracać}, а не «wracać z powrotem»; {akwen}, а не «akwen wodny»; {fakt}, а не «fakt autentyczny»; {dzień}, а не «dzień dzisiejszy»; {mieć}, а не «posiadać» по любому поводу; {kontynuować}, а не «kontynuować dalej»; {w tył} и {do przodu} — осмысленно только с нейтральным глаголом: {iść do przodu}.
Проверка: если лишнее слово убрать и смысл не изменился, его не нужно было.
## Скрытые русизмы: уровень B2–C1
| Калька | По-польски |
| «zrobić ocenę» | {ocenić}, {wystawić ocenę} |
| «postawić pytanie» | {zadać pytanie} — задать; {postawić pytanie} — поставить, книжное |
| «na praktyce» | {w praktyce} |
| «na przestrzeni roku» | {w ciągu roku}: {na przestrzeni} — о долгом сроке |
| «w pierwszej połowie dnia» | {przed południem} |
| «czekać kogoś» | {czekać na kogoś} |
| «szukać za kimś» | {szukać kogoś} |
| «pytać u nauczyciela» | {pytać nauczyciela} |
| «chory na głowę» | {boli mnie głowa} |
| «w poniedziałek ranem» | {w poniedziałek rano} |
| «grać w pianino» | {grać na pianinie} |
## Ложные друзья: опасные пары
| Польское слово | Значит | А «это» по-польски |
| {krzesło} | стул | кресло — {fotel} |
| {czaszka} | череп | чашка — {filiżanka} |
| {list} | письмо | лист — {arkusz}, {liść} |
| {magazyn} | склад, журнал | магазин — {sklep} |
| {kawior} | икра | ковёр — {dywan} |
| {sklep} | магазин | склеп — {grobowiec} |
| {zapamiętać} | запомнить | забыть — {zapomnieć} |
| {obraz} | картина | образ — {postać}, {wizerunek} |
| {owoce} | фрукты | овощи — {warzywa} |
| {rok} | год | рок — {los} |
## Норма меняется: как говорить об этом
{Norma językowa} — языковая норма, {uzus} — узус, распространённое употребление, {forma potoczna} — разговорная форма, {błąd} — ошибка, {dopuszczalny} — допустимый, {zalecany} — рекомендуемый, {Rada Języka Polskiego} — Совет по польскому языку. {Forma ta jest dopuszczalna w mowie potocznej, lecz niezalecana w piśmie.} — Эта форма допустима в разговоре, но не рекомендуется на письме.
`,ex:[
["Слитно или раздельно?","Выберите правильное написание.",[
XO("не менее","Раздельно.","co najmniej","conajmniej","co-najmniej"),
XO("действительно","Слитно.","naprawdę","na prawdę","naprawde"),
XO("наверняка","Раздельно.","na pewno","napewno","na-pewno"),
XO("напротив","Слитно.","naprzeciwko","na przeciwko","na-przeciwko"),
XO("из числа","Слитно.","spośród","z pośród","s pośród")]],
["Убрать лишнее слово","Выберите точный вариант.",[
XO("cofnąć się do tyłu","Назад уже есть в глаголе.","cofnąć się","cofnąć do tyłu się","cofnąć tyłem"),
XO("dzień dzisiejszy","Достаточно dzisiaj.","dzisiaj","dzisiejszy dzień dzisiaj","w dniu dzisiaj"),
XO("fakt autentyczny","Факт и так подлинный.","fakt","autentyk faktu","autentyczny fakt faktycznie")]],
["Исправьте форму","Впишите правильный вариант.",[
XA("«wzięłem» → ___","О себе, мужчина.","wziąłem"),
XA("«lubiałem» → ___","О себе, мужчина.","lubiłem"),
XA("«umię» → ___","umiem.","umiem"),
XA("Czekam ___ siostrę. (на)","czekać na + винительный.","na"),
XA("Gra na ___. (фортепиано)","grać na + предложный.","pianinie")]]]},
{g:[26,19],add:`
## Почему одни сочетания возможны, а другие нет
Слово притягивает конкретных соседей, даже если смысл похож. {Silny} — сильный, но о дожде {ulewny}, о запахе {intensywny}, о ветре {silny}, {porywisty}, о критике {ostra}, о доводе {mocny}, {przekonujący}. Запоминайте прилагательное с существительным.
| Существительное | Сильный | Слабый |
| {deszcz} | {ulewny} | {drobny} |
| {wiatr} | {silny}, {porywisty} | {lekki} |
| {ból} | {silny}, {ostry} | {lekki}, {tępy} — тупой |
| {krytyka} | {ostra}, {miażdżąca} — разгромная | {łagodna} |
| {argument} | {mocny}, {przekonujący} | {słaby} |
| {wrażenie} | {ogromne}, {niezatarte} — неизгладимое | {nikłe} |
| {spadek} | {gwałtowny}, {znaczny} | {nieznaczny} |
| {błąd} | {rażący} — грубый | {drobny} |
## Глаголы с абстрактными существительными
| Сочетание | Перевод |
| {sformułować tezę} | сформулировать тезис |
| {podważyć wiarygodność} | подорвать доверие, поставить под сомнение |
| {potwierdzić podejrzenia} | подтвердить подозрения |
| {rozwiać wątpliwości} | рассеять сомнения |
| {naruszyć prawo} | нарушить закон |
| {spełnić obietnicę} | выполнить обещание |
| {dotrzymać słowa} | сдержать слово |
| {złożyć wniosek} | подать заявление |
| {wnieść skargę} | подать жалобу |
| {sprawować władzę} | осуществлять власть |
| {prowadzić badania} | проводить исследования |
| {zachować umiar} | соблюдать меру |
| {odgrywać rolę} | играть роль |
| {ujść uwadze} | ускользнуть от внимания |
| {doznać szoku} | испытать шок |
Исключения: {dotrzymać} берёт родительный: {słowa}, {terminu}, а {spełnić} — винительный: {obietnicę}, {marzenie}.
## Синонимы, которые не взаимозаменяемы
| Пара | В чём разница |
| {wzrost}, {rozwój} | рост показателя — развитие |
| {metoda}, {sposób} | научный метод — повседневный способ |
| {zakaz}, {ograniczenie} | полный запрет — частичное ограничение |
| {przyczyna}, {powód} | объективная причина — повод, мотив |
| {skutek}, {efekt} | последствие — результат усилий |
| {cel}, {zadanie} | цель — задача |
| {zmienić}, {wymienić} | изменить — заменить |
| {używać}, {korzystać} | расходовать, применять — пользоваться (услугой) |
| {część}, {dział} | доля — отдел |
| {wypadek}, {przypadek} | авария — случай |
| {przekonać}, {namówić} | убедить — уговорить |
| {oszczędzać}, {odkładać} | экономить — откладывать |
{Korzystać} + {z} + родительный: {korzystać z biblioteki}. {Używać} + родительный: {używać telefonu}. {Przypadek} — ещё и падеж.
## Предложные обороты: рабочий список
| Оборот | Перевод |
| {w ramach} + родительный | в рамках |
| {na mocy} + родительный | на основании, в силу |
| {z inicjatywy} + родительный | по инициативе |
| {pod kierunkiem} + родительный | под руководством |
| {pod wpływem} + родительный | под влиянием |
| {na rzecz} + родительный | в пользу |
| {w zakresie} + родительный | в области |
| {za zgodą} + родительный | с согласия |
| {z uwagi na} + винительный | принимая во внимание |
| {w obliczu} + родительный | перед лицом |
| {na wypadek} + родительный | на случай |
| {pod warunkiem} + родительный | при условии |
| {w trybie} + родительный | в порядке (юр.) |
| {za pomocą} + родительный | с помощью |
| {w przeciwieństwie do} + родительный | в отличие от |
## Ремесло и производство: слова рядом
{surowiec wtórny} — вторичное сырьё, {półprodukt} — полуфабрикат, {hodować owce}, {uprawiać zboże}: животных {hodować}, растения {uprawiać}. {Prowadzić gospodarstwo}, {założyć firmę}, {zlecić wykonanie}, {wyrób ręczny}, {na zamówienie} — на заказ, {wytwarzać} — производить. Исключение из русской привычки: «разводить пчёл» — {hodować pszczoły}, «выращивать кур» — {hodować kury}.
## Алгоритм для задания «слово из четырёх»
- Прочитайте фразу до конца, а не до пропуска.
- Определите часть речи и форму.
- Посмотрите на соседа слева: предлог решает половину случаев.
- Подставьте варианты и вычеркните те, что звучат как перевод с русского.
- Сомневаетесь между двумя: вспомните, с каким словом Вы его уже видели.
`,ex:[
["Прилагательное к слову","Выберите естественное сочетание.",[
XO("Od rana pada ___ deszcz.","О сильном дожде: ulewny.","ulewny","ostry","tępy"),
XO("Autor popełnił ___ błąd.","Грубая ошибка: rażący.","rażący","ulewny","porywisty"),
XO("Film zrobił na nas ___ wrażenie.","Неизгладимое.","niezatarte","porywiste","ulewne"),
XO("Recenzja była ___, krytyk nie oszczędził nikogo.","Разгромная.","miażdżąca","łagodna","lekka")]],
["Синонимы: точный выбор","Выберите слово.",[
XO("Policja szuka ___ pożaru.","Причина объективная: przyczyna.","przyczyny","zadania","efektu"),
XO("Muszę ___ żarówkę w lampie.","Заменить: wymienić.","wymienić","namówić","przekonać"),
XO("Często ___ z biblioteki.","korzystać z + родительный.","korzystam","używam","stosuję"),
XO("Na autostradzie doszło do ___.","Авария.","wypadku","przypadku","zadania"),
XO("Na wsi moi rodzice ___ kury.","Животных разводят: hodować.","hodują","uprawiają","sadzą")]],
["Сочетания: впишите слово","Одно слово.",[
XA("Zawsze dotrzymuje ___. (слово)","dotrzymać + родительный.","słowa"),
XA("Warsztaty odbywają się pod ___ rzemieślnika. (руководство)","pod kierunkiem.","kierunkiem"),
XA("Klient wniósł ___ do sądu. (жалоба)","wnieść + винительный.","skargę"),
XA("Zebrano pieniądze na ___ schroniska. (в пользу)","na rzecz.","rzecz")]]]},
{g:[15,17,18],add:`
## Как рассказывать о прошлом: стиль учебника
| Стиль | Пример |
| разговорный | {W 1980 roku ludzie zaczęli strajkować.} |
| учебный | {W 1980 roku w kraju wybuchły strajki.} |
| книжный | {W sierpniu 1980 roku doszło do fali strajków.} |
| настоящее время | {W 1980 roku robotnicy podejmują strajk.} |
События: {wybuchnąć} — о войне, восстании, стачке; {dojść do} + родительный — о событии; {odbyć się} — о мероприятии; {zostać podpisanym}, {zawrzeć} — о договоре; {upaść} — о режиме; {stłumić} — подавить восстание; {ustanowić} — установить.
{Wybuchła wojna.}, но {doszło do wojny}: глагол выбирает подлежащее и падеж.
## Историческая лексика: склонение и исключения
| Слово | Кого? | Множественное |
| {powstaniec} — повстанец | {powstańca} | {powstańcy}, {powstańców} |
| {żołnierz} — солдат | {żołnierza} | {żołnierze}, {żołnierzy} |
| {król} | {króla} | {królowie}, {królów} |
| {obywatel} — гражданин | {obywatela} | {obywatele}, {obywateli} |
| {uchodźca} — беженец | {uchodźcy} | {uchodźcy}, {uchodźców} |
| {działacz} — деятель | {działacza} | {działacze}, {działaczy} |
| {więzień} — заключённый | {więźnia} | {więźniowie}, {więźniów} |
| {jeniec} — военнопленный | {jeńca} | {jeńcy}, {jeńców} |
| {imperium} — империя | не меняется | {imperia}, {imperiów} |
| {pokój} — мир | {pokoju} | — |
| {ustrój} — строй | {ustroju} | {ustroje}, {ustrojów} |
{Pokój} — и «комната», и «мир». Женские формы: {uchodźczyni}, {obywatelka}.
## Пять эпох: словарь для чтения
| Эпоха | Что нужно узнавать |
| {Pierwsza Rzeczpospolita} | {szlachta} — шляхта, {sejm walny}, {rozbiory}, {wolna elekcja} — выборы короля |
| {zabory} | {zaborca} — захватчик, {zesłanie} — ссылка, {emigracja}, {praca organiczna} — созидательный труд |
| {dwudziestolecie międzywojenne} | {odrodzenie państwa}, {reforma}, {granice}, {Gdynia} |
| {druga wojna światowa} | {okupacja}, {ruch oporu} — сопротивление, {getto}, {powstanie} |
| {PRL} | {cenzura}, {strajk}, {bezpieka}, {drugi obieg} — подпольные издания |
| {po 1989 roku} | {transformacja}, {samorząd}, {Unia Europejska}, {migracja} |
{Dwudziestolecie międzywojenne} — двадцатилетие между войнами. {Trzecia Rzeczpospolita} — Третья Речь Посполитая, период после 1989 года.
## Даты вслух: исключения
{w 1791 roku} — {w tysiąc siedemset dziewięćdziesiątym pierwszym roku}; {od XVIII wieku} — {od osiemnastego wieku}. Веки читаются порядковыми: {w szesnastym wieku}. {Dnia 11 listopada} — {dnia jedenastego listopada}: и число, и месяц в родительном.
{Rocznica} — годовщина: {setna rocznica}, {sto dwudziesta piąta rocznica}. {Obchodzić rocznicę} — отмечать годовщину: винительный.
## О памяти: осторожно и точно
| Нейтрально | Оценочно |
| {wydarzenie} — событие | {tragedia}, {zdrada}, {klęska} |
| {przesiedlenie} — переселение | {wypędzenie} — изгнание |
| {uczestnik} | {bohater}, {ofiara} — жертва |
| {zmiana władzy} | {przewrót} — переворот, {rewolucja} |
| {spór historyków} | {kłamstwo} |
Выбрали слово из правого столбца — дали оценку. Если не хотите спорить, берите левое и добавьте: {ocena tych wydarzeń bywa różna} — оценка этих событий бывает разной.
{Jak wspominają świadkowie…} — как вспоминают свидетели; {zdaniem historyków} — по мнению историков; {w pamięci zbiorowej} — в коллективной памяти.
## Рассказ о семейной истории: каркас
{Moja prababcia urodziła się w 1920 roku pod Lwowem. W czasie wojny została wywieziona do pracy przymusowej. Po wojnie zamieszkała na Śląsku, bo do rodzinnej wsi nie miała już dokąd wracać. Mówiła o tym niechętnie, ale zawsze podkreślała, że przeżyła dzięki sąsiadom.}
Три момента: место, перелом, личная деталь. Не пытайтесь рассказать историю страны.
`,ex:[
["Событие и глагол","Выберите глагол.",[
XO("W 1939 roku ___ wojna.","О войне: wybuchnąć.","wybuchła","odbyła się","stanęła"),
XO("W kraju ___ do fali strajków.","dojść do + родительный.","doszło","wybuchło","zawarło"),
XO("Powstanie zostało ___ po kilku tygodniach.","Подавлено: stłumione.","stłumione","podpisane","ustanowione"),
XO("Co roku uroczyście ___ rocznicę odzyskania niepodległości.","obchodzić + винительный.","obchodzimy","odbywamy","trwamy")]],
["Трудные формы","Впишите слово в нужной форме.",[
XA("Rozmawialiśmy z byłym ___. (więzień)","więźniem: беглое e.","więźniem"),
XA("Po wojnie wielu ___ nie wróciło do domu. (jeniec)","Родительный: jeńców.","jeńców"),
XA("Pomagano ___ z całego kraju. (uchodźca, мн. ч.)","Дательный: uchodźcom.","uchodźcom"),
XA("Zapanował długo oczekiwany ___. (мир)","pokój — мир.","pokój"),
XA("Mieszkańcy domagali się zmiany ___. (ustrój)","ó → o: ustroju.","ustroju")]],
["Нейтрально или оценочно?","Выберите нейтральное слово.",[
XO("Нейтрально: о перемене власти","przewrót — уже оценка.","zmiana władzy","przewrót","zdrada"),
XO("Нейтрально: о человеке в событии","uczestnik.","uczestnik","bohater","ofiara"),
XO("Как смягчить спор о прошлом?","Оценки бывают разными.","Ocena tych wydarzeń bywa różna.","Tylko moja wersja jest prawdziwa.","Nikt nic nie wie.")]]]},
{g:[18,15,17],add:`
## Почему с одного раза трудно
Второе прослушивание исправляет пропуски. Без него нужно заранее знать, что пропустить можно. Не всё, что звучит, нужно для ответа.
| Звучит | Нужно? |
| имена всех участников | обычно нет |
| число в начале новости | часто приманка |
| отрицание и глагол | почти всегда |
| слова {jednak}, {mimo}, {dopiero} | всегда: после них — ответ |
| причина после {bo}, {ponieważ} | если вопрос о причине |
| реклама и приветствие | нет |
## Новости: как устроено сообщение
| Место | Что говорит диктор | Вопрос |
| первая фраза | главный факт | что случилось? |
| вторая | кто и где | кто, где? |
| третья | подробность, число | сколько, когда? |
| последняя | последствие или прогноз | что дальше? |
Ответ на вопрос «о чём» обычно в первой фразе, но она часто сформулирована иначе, чем вариант ответа.
## Перефразирование: расширенная таблица
| В записи | В ответе |
| {wzrost o dwadzieścia procent} | {wyraźnie więcej} |
| {po raz pierwszy w historii} | {nigdy wcześniej} |
| {mieszkańcy skarżą się na} | {mieszkańcy są niezadowoleni} |
| {jak na razie bez zmian} | {nic się nie zmieniło} |
| {pod znakiem zapytania} | {niepewne} |
| {w grę wchodzi tylko jedno wyjście} | {jest tylko jedna możliwość} |
| {spotkało się z krytyką} | {źle przyjęto} |
| {odbiło się echem} | {wzbudziło zainteresowanie} |
| {w ostatniej chwili} | {tuż przed terminem} |
| {bez względu na pogodę} | {niezależnie od pogody} |
| {lada chwila} | {bardzo niedługo} |
| {znalazł się pod ostrzałem krytyki} | {ostro go krytykowano} |
## Отрицание, которое легко пропустить
| Фраза | Смысл |
| {nie bez znaczenia} | важно |
| {nic dziwnego, że} | неудивительно, что: событие произошло |
| {nie ukrywa, że} | признаёт |
| {nie da się ukryć, że} | очевидно |
| {nie sposób nie zauważyć} | очевидно |
| {bynajmniej} | отнюдь нет |
| {trudno się nie zgodzić} | согласен |
| {nie dość, że…, to jeszcze…} | мало того, что…, ещё и… |
| {o mało co} | чуть не |
| {nikt nie wątpi} | все уверены |
| {wcale się nie dziwię} | мне понятно, почему |
Два отрицания дают утверждение; {nikt}, {nic}, {nigdy} с {nie} — нет, это одно отрицание по-польски.
## Открытые ответы: форма
| Вопрос | Как отвечать | Пример |
| {Kim jest?} | творительный без глагола | {dziennikarką} |
| {Czego się obawia?} | родительный | {porażki} |
| {Czym się zajmuje?} | творительный | {architekturą} |
| {O czym pisze?} | {o} + предложный | {o dzieciństwie} |
| {Z czego jest dumny?} | {z} + родительный | {z syna} |
| {Dla kogo?} | {dla} + родительный | {dla uczniów} |
| {Na co zbiera?} | {na} + винительный | {na podróż} |
| {Kiedy?} | {w}, {po}, {przed} | {po wojnie} |
| {Jak długo?} | {przez} + винительный | {przez dwa lata} |
| {Dlaczego?} | {bo} или {z powodu} | {z powodu burzy} |
Исключение: {Ile?} требует только числа и существительного: {trzy lata}, {około stu osób}.
## Кому принадлежит мнение
Соотнести мнение с говорящим помогает след. {Moim zdaniem}, {jak dla mnie} — говорящий. {Niektórzy uważają}, {podobno} — чужое. {Zgadzam się z panią, ale…} — соглашается и меняет направление. Записывайте инициалы: M+ — «за», K− — «против».
Осторожно с иронией: {Oczywiście, zakaz rozwiąże wszystko} в споре обычно значит «не решит».
## Тренировка за неделю
| День | Задание |
| 1 | одна новость, один раз, один вопрос: что случилось |
| 2 | та же, но с отрицаниями: выписать все {nie} |
| 3 | интервью: кто за, кто против |
| 4 | открытые ответы в правильном падеже |
| 5 | пересказать услышанное вслух тремя фразами |
| 6 | другая запись с начала |
| 7 | повторить самое трудное место |
`,ex:[
["Новости с одного раза","Нажмите «Прослушать» один раз и выберите верный вариант.",[
{hear:"Mieszkańcy od miesięcy skarżą się na hałas z budowy, ale prace nie zostaną przerwane.",q:"Что известно?",o:["Работы продолжатся.","Стройку остановят.","Жителям шум нравится."],e:"prace nie zostaną przerwane."},
{hear:"Nie ukrywam, że liczyliśmy na lepszy wynik, jednak gramy dalej.",q:"Что говорит спортсмен?",o:["Результат разочаровал.","Результат превзошёл ожидания.","Команда прекращает играть."],e:"liczyliśmy na lepszy wynik — рассчитывали на лучший."},
{hear:"Decyzja w sprawie mostu wciąż stoi pod znakiem zapytania.",q:"Что с мостом?",o:["Решение ещё не принято.","Мост закрыт.","Мост построен."],e:"pod znakiem zapytania — под вопросом."},
{hear:"O mało co nie doszło do wypadku, kierowca zahamował w ostatniej chwili.",q:"Была ли авария?",o:["Нет, чуть не случилась.","Да, и серьёзная.","Да, но без пострадавших."],e:"o mało co nie — чуть не."}]],
["Отрицание: смысл","Выберите значение.",[
XO("{Trudno się nie zgodzić.}","Два отрицания дают согласие.","Говорящий согласен.","Говорящий против.","Говорящий не решил."),
XO("{To nie bez znaczenia.}","Это имеет значение.","Это важно.","Это неважно.","Это непонятно."),
XO("{Nie dość, że zimno, to jeszcze pada.}","Мало того, что холодно…","И холодно, и дождь.","Не холодно и сухо.","Только дождь."),
XO("{Nikt nie wątpi w jego talent.}","Одно отрицание с nikt.","Все уверены в таланте.","Все сомневаются.","Талант никто не видел.")]],
["Форма открытого ответа","Впишите ответ в нужной форме.",[
XA("Kim jest z zawodu? — ___. (lekarka)","Творительный: lekarką.","Lekarką"),
XA("Czego się obawia? — ___. (ból)","Родительный: bólu.","Bólu"),
XA("O czym opowiada? — O ___. (podróż)","Предложный: podróży.","podróży"),
XA("Dla kogo gotuje? — Dla ___. (goście)","dla + родительный: gości.","gości")]]]},
{g:[18,15,26],add:`
## Как читать длинную статью: три прохода
| Проход | Цель | Время |
| 1 | общий смысл: заголовок, первый и последний абзац | 1–2 минуты |
| 2 | роль каждого абзаца: тезис, пример, возражение, вывод | 5–6 минут |
| 3 | детали: ответы на конкретные вопросы | остаток |
После второго прохода запишите рядом с каждым абзацем одно слово. Это готовая карта для вопросов «в каком абзаце».
## Роли абзацев: по каким словам узнать
| Роль | Сигналы |
| проблема | {coraz częściej}, {problem polega na tym, że} |
| история вопроса | {jeszcze w ubiegłym wieku}, {dawniej} |
| мнение эксперта | {zdaniem}, {jak twierdzi} |
| данные | числа, {badania}, {ankieta} |
| возражение | {krytycy}, {tymczasem}, {jednak} |
| пример | {weźmy choćby} — возьмём хотя бы, {na przykład} |
| обобщение | {wniosek jest prosty}, {jedno jest pewne} |
| ирония | {łaskawie}, кавычки, преувеличение |
## Вставка фрагментов: логика связок
Каждый фрагмент имеет хвосты. Проверьте начало вставки и предложение после пропуска.
| Начало фрагмента | Перед ним должно быть |
| {Ten sam lekarz…} | врач уже назван |
| {Jego zdaniem…} | человек назван |
| {Co więcej, …} | первый довод |
| {Mimo to…} | препятствие |
| {Dlatego…} | причина |
| {Tymczasem…} | ожидание |
| {Podobnie…} | сходный случай |
| {W rezultacie…} | действие |
| {Tę decyzję…} | решение |
| {Pierwsza z nich…} | список из нескольких |
Два лишних фрагмента часто повторяют слово из текста, но логически не подходят. Исключайте их последними.
## Темы абзацев: обобщение
| Содержание абзаца | Обобщённая тема |
| {ceny mieszkań, kredyty, czynsz} | {koszty utrzymania} — стоимость жизни |
| {hałas, korki, tłum} | {uciążliwości miasta} — тяготы города |
| {dziadkowie, rodzice, dzieci pod jednym dachem} | {rodzina wielopokoleniowa} |
| {badanie, ankieta, statystyka} | {dowody liczbowe} |
| {wspomnienia autora} | {perspektywa osobista} |
| {przepisy, kary, kontrole} | {regulacje prawne} — правовое регулирование |
| {obawy, strach, niepewność} | {lęk przed zmianą} |
| {korzyści, zysk, inwestycja} | {opłacalność} — выгодность |
Тема в задании всегда шире, чем конкретные слова абзаца. Ищите не совпадение, а «зонтик».
## Точка зрения: автор, герой, эксперт
| Маркер | Чьё мнение |
| {uważam}, {moim zdaniem} | автор |
| {jak twierdzi profesor…} | эксперт |
| {zdaniem przeciwników} | противники |
| {podobno} | общественное, ничьё |
| {rzekomo} | кого-то, автор не верит |
| {autor przytacza opinię} | не автор |
Вопрос «согласен ли автор?» требует прямого сигнала: {słusznie zauważa} — справедливо замечает, {trudno się z tym zgodzić} — трудно согласиться, {jest w błędzie} — ошибается. Если сигнала нет — BI.
## Слово из четырёх: признаки верного
| Проверка | Пример |
| предлог после пропуска | {przyczynić się do} + родительный |
| падеж существительного | {domagać się} + родительный |
| сочетание | {podjąć} + {decyzję} |
| стиль | в официальном тексте не {fajny} |
| смысл | {zmniejszyć} — {obniżyć} — {ograniczyć}: цену {obniżyć}, расходы {ograniczyć} |
Близкие слова: {obniżyć cenę}, {ograniczyć wydatki}, {zmniejszyć liczbę}, {skrócić czas}, {złagodzić skutki} — смягчить последствия.
## Если времени не хватает
Сначала задания, где один ответ не зависит от других: выбор и TAK/NIE/BI. Потом темы. Вставку оставьте на время, когда уверены, что успеете сверить фрагменты целиком. Пустых клеток быть не должно: угаданный ответ иногда верен, пустой — никогда.
`,ex:[
["Начало фрагмента","Что должно стоять перед этим предложением?",[
XO("{Mimo to projekt zrealizowano.}","mimo to указывает на препятствие.","Рассказ о трудностях проекта.","Похвала проекту.","Список участников."),
XO("{Dlatego liczba chętnych spadła.}","Причина стоит раньше.","Причина: цены выросли.","Прогноз на будущее.","Фамилия эксперта."),
XO("{Jego zdaniem to zbyt wcześnie.}","Человек уже назван.","Предложение, где назван человек.","Предложение о погоде.","Любое предложение."),
XO("{Tymczasem nikt nie zadzwonił.}","Контраст с ожиданием.","Предложение об ожидании.","Предложение о результате звонка.","Список телефонов.")]],
["Тема абзаца","Выберите обобщение.",[
XO("{Rosną raty kredytów, a rodziny odkładają zakup mieszkania.}","Деньги.","koszty życia","rodzina wielopokoleniowa","regulacje prawne"),
XO("{Babcia, rodzice i dzieci mieszkają w jednym domu.}","Поколения.","rodzina wielopokoleniowa","opłacalność","lęk przed zmianą"),
XO("{Nowa ustawa wprowadza kary i kontrole.}","Законы.","regulacje prawne","koszty życia","perspektywa osobista")]],
["Точка зрения и лексика","Выберите правильный вариант.",[
XO("{Autor słusznie zauważa…}","Одобрение пишущего.","Пишущий согласен с автором.","Пишущий сомневается.","Пишущий сердится."),
XO("Sklepy ___ ceny o dziesięć procent.","О цене: obniżyć.","obniżyły","skróciły","złagodziły"),
XO("Firma ___ czas pracy.","О времени: skrócić.","skróciła","obniżyła","złagodziła"),
XO("Lek ma ___ skutki choroby.","О последствиях: złagodzić.","złagodzić","ograniczyć się","skrócić"),
XO("{Rzekomo ten zawód zniknie.}","rzekomo — автор не верит.","Автор сомневается.","Автор уверен.","Автор согласен.")]]]},
{g:[15,13,26],add:`
## Рецензия: что отличает её от пересказа
Пересказ отвечает на вопрос «что произошло?», рецензия — «стоит ли читать и почему?». Содержание — не больше трети текста, и без развязки.
| Элемент | Фразы |
| представить | {Autorem powieści jest…}, {Film w reżyserii} + родительный |
| место, время действия | {Akcja toczy się w…}, {Wydarzenia rozgrywają się…} |
| главный герой | {Głównym bohaterem jest…} |
| конфликт | {Musi zmierzyć się z…} + творительный |
| сильная сторона | {Na szczególną uwagę zasługuje…}, {Atutem filmu jest…} |
| слабая сторона | {Nieco rozczarowuje…}, {Zabrakło mi…} + родительный |
| актёры | {wcielił się w rolę} + родительный — сыграл роль |
| вывод | {Bez wątpienia warto…}, {Gorąco polecam} + дательный |
Падежи: {w reżyserii Agnieszki Holland}, {wcielił się w rolę ojca}, {zabrakło mi humoru}. Исключение: {polecam} — кому? {czytelnikom}, а не «dla czytelników».
## Прилагательные оценки: от слабых к сильным
| Плохо | Средне | Хорошо |
| {nudny}, {męczący} | {przeciętny}, {poprawny} | {interesujący}, {udany} |
| {płytki} — поверхностный | {nierówny} — неровный | {błyskotliwy}, {porywający} |
| {przewidywalny} — предсказуемый | {letni} — ни рыба ни мясо | {poruszający} — трогательный |
| {przegadany} — затянутый | {zwyczajny} | {mistrzowski}, {znakomity} |
| {tandetny} — безвкусный | {niezły} — неплохой | {oszałamiający} |
Градус сдерживайте: рядом с восторгом поставьте довод. {Znakomita gra aktorska} — потому что…
## Официальное ходатайство: каркас с образцом
{Szanowna Pani Dyrektor, zwracam się z uprzejmą prośbą o udostępnienie sali na zajęcia językowe dla seniorów. Grupa liczy piętnaście osób i spotykałaby się raz w tygodniu, we wtorki od szesnastej do osiemnastej. Pragnę podkreślić, że zajęcia są bezpłatne, a prowadzą je wolontariusze. Państwa wsparcie pozwoliłoby nam rozpocząć kurs już we wrześniu. Będę wdzięczna za pozytywne rozpatrzenie prośby. Z wyrazami szacunku, Anna Wrona}
| Шаг | Проверка |
| кому | {Szanowna Pani Dyrektor}, а не «Dzień dobry» |
| что | одно конкретное существительное: {o udostępnienie sali} |
| детали | количество, время, условия |
| польза | {pozwoliłoby nam}, {umożliwiłoby} |
| заключение | {Będę wdzięczna za…} + винительный |
## Мотивационное письмо
| Абзац | Задача | Начало |
| 1 | зачем пишу | {W odpowiedzi na ogłoszenie…} |
| 2 | опыт | {Od pięciu lat pracuję jako…} |
| 3 | почему именно эта фирма | {Szczególnie cenię…} |
| 4 | что я дам | {Moje doświadczenie pozwoli mi…} |
| 5 | встреча | {Chętnie odpowiem na pytania podczas rozmowy.} |
Не «jestem bardzo dobry w pracy zespołowej», а факт: {kierowałem pięcioosobowym zespołem}.
## Прощальное письмо коллегам
Тон тёплый, без слёз. {Z żalem, ale i z wdzięcznością żegnam się z Wami.} — С сожалением, но и с благодарностью прощаюсь. {Zawsze będę wspominać nasze poranne kawy.} {Zostawiam Wam mój numer} и {Do zobaczenia!}, а не {Żegnajcie na zawsze}.
## Где теряют баллы за язык
| Ошибка | Верно |
| «Książka opowiada się o wojnie» | {Książka opowiada o wojnie.} |
| «Film mi się bardzo spodobał się» | {Film bardzo mi się spodobał.} |
| «autor pokazuje na problem» | {autor pokazuje problem}, {zwraca uwagę na problem} |
| «polecam wszystkim dla przeczytania» | {polecam wszystkim} |
| «zwracam się o prośbę» | {zwracam się z prośbą o} + винительный |
| «ta powieść jest napisana Prusem» | {napisana przez Prusa} |
| «akcja dzieje w Krakowie» | {akcja dzieje się w Krakowie} |
Названия: {w „Lalce”} — склоняется, {w powieści „Lalka”} — не склоняется. Автор: {powieść Prusa}, {powieść Bolesława Prusa}: родительный.
`,ex:[
["Формулы рецензии","Впишите слово в нужной форме.",[
XA("Aktor wcielił się w ___ ojca. (rola)","wcielić się w + винительный.","rolę"),
XA("Film w ___ młodej reżyserki. (reżyseria)","w reżyserii.","reżyserii"),
XA("Zabrakło mi ___. (humor)","zabraknąć + родительный.","humoru"),
XA("Bohater musi zmierzyć się z ___. (strata)","zmierzyć się z + творительный.","stratą"),
XA("Gorąco polecam tę książkę ___. (nauczyciele)","polecać + дательный.","nauczycielom")]],
["Исправьте предложение","Выберите правильный вариант.",[
XO("Книга рассказывает о войне.","opowiadać o + предложный, без się.","Książka opowiada o wojnie.","Książka opowiada się o wojnie.","Książka opowiada wojnę."),
XO("Обращаюсь с просьбой о помощи.","zwracać się z prośbą o.","Zwracam się z prośbą o pomoc.","Zwracam się o prośbę pomocy.","Zwracam z prośby o pomoc."),
XO("Автор обращает внимание на проблему.","zwracać uwagę na.","Autor zwraca uwagę na problem.","Autor pokazuje na problem uwagę.","Autor obraca uwagę problemowi."),
XO("Действие происходит в Кракове.","dziać się.","Akcja dzieje się w Krakowie.","Akcja dzieje w Krakowie.","Akcja robi się w Krakowie.")]],
["Оценка: оттенок","Выберите слово.",[
XO("Финал фильма угадывается с первой минуты.","przewidywalny.","przewidywalny","nieprzewidziany","przeciętnie"),
XO("Книга слишком затянута, герои много говорят.","przegadana.","przegadana","błyskotliwa","mistrzowska"),
XO("Фильм трогательный, все плакали.","poruszający.","poruszający","letni","tandetny")]]]},
{g:[18,13,15],add:`
## Вступление рассуждения: четыре хода
| Ход | Пример |
| обратиться к цитате | {Autor tych słów sugeruje, że uprzejmość bywa formą kłamstwa.} |
| истолковать | {Rozumiem to jako pytanie o granice szczerości.} |
| признать сложность | {Sprawa nie jest jednak tak prosta, jak się wydaje.} |
| сформулировать тезис | {Postaram się pokazać, że…} |
Не начинайте с «С давних времён люди…»: это пустая фраза. {Od zawsze ludzie…} — её аналог.
## Как расширить довод до 90 слов
Каждый довод получает четыре кирпичика: мысль, объяснение, пример, вывод. Образец.
{Po pierwsze, uprzejmość chroni relacje. W codziennych kontaktach rzadko mówimy dokładnie to, co myślimy, i nikt nie ma o to pretensji. Kiedy koleżanka pyta, czy podoba mi się jej nowa fryzura, nie prosi o ekspertyzę, lecz o ciepłe słowo. Gdyby wszyscy odpowiadali z brutalną szczerością, biuro zamieniłoby się w pole bitwy. Tego rodzaju drobne ustępstwa nie są więc oszustwem, ale umową społeczną, na którą zgadzamy się bez słów.}
Объясните каждую часть себе: мысль, пояснение, живая сцена, вывод.
## Возражение: честная сила
| Ход | Пример |
| изложить сильно | {Trudno zaprzeczyć, że brak szczerości bywa groźny.} |
| признать | {W relacjach bliskich takie uniki rzeczywiście ranią.} |
| ограничить | {Dotyczy to jednak spraw ważnych, a nie fryzury.} |
| вернуться | {Dlatego nadal uważam, że…} |
Слабое возражение («некоторые думают иначе») не приносит баллов. Изложите противника лучше, чем он сам.
## Рассказ: чего требует экзамен
| Элемент | Что сделать |
| первая фраза дана | сохранить лицо, время, тон |
| герой | одно желание и одно препятствие |
| место | два-три звука или запаха, не описание целиком |
| перелом | событие, которое меняет план |
| последняя фраза | возвращает к первой: предмет, реплика, погода |
Счёт слов: завязка — 80, развитие — 120, перелом — 70, развязка — 50.
## Время рассказа: два вида работают вместе
| Роль | Вид | Пример |
| фон | несов. | {Na dworze padał śnieg.} |
| привычка героя | несов. | {Co wieczór zamykał okno.} |
| шаг сюжета | сов. | {Nagle ktoś zapukał.} |
| быстрая цепочка | сов. | {Wstał, otworzył drzwi i zamarł.} |
| прерванное действие | несов. + сов. | {Czytałam, gdy zgasło światło.} |
Напряжённую сцену можно дать в настоящем времени: {Otwiera drzwi. Na progu stoi dziecko.} Но нельзя скакать между временами в одном абзаце.
## Диалог по-польски
| Правило | Пример |
| каждая реплика — с тире | {— Kto tam?} |
| авторские слова после реплики | {— Kto tam? — zapytała cicho.} |
| после точки слова автора | {— Nikogo nie ma. — Zamknęła drzwi.} |
| слова автора внутри | {— Wejdź — powiedział — i usiądź.} |
Слова, вводящие речь: {szepnąć} — прошептать, {krzyknąć}, {odburknąć} — буркнуть, {zawołać}, {mruknąć}, {wyjąkać} — пробормотать с запинкой. Не повторяйте {powiedział} пять раз.
Исключение: если глагол речи стоит раньше реплики, ставят двоеточие и тире: {Zapytała: — Kto tam?}
## Богатство языка в большом тексте
| Приём | Пример |
| уступка | {Choćby był najlepszy…} — пусть он и был лучшим |
| ограничение | {Nie tyle…, ile…} |
| сдвоенные | {ani…, ani…}, {zarówno…, jak i…} |
| риторический вопрос | {Czy warto mówić prawdę za wszelką cenę?} |
| метафора | {słowa jak drzwi, które można zamknąć} |
| краткая фраза после длинной | {Milczałam. To wystarczyło.} |
{Za wszelką cenę} — любой ценой, {bez względu na wszystko} — несмотря ни на что, {w głębi duszy} — в глубине души, {krok po kroku} — шаг за шагом.
## Проверка по чек-листу
- Каждый абзац начинается с новой мысли, а не с {Też}, {I}?
- В каждом абзаце есть глагол, отличный от {być}?
- Нет ли двух одинаковых связок подряд?
- Совпадает ли вывод с тезисом по смыслу?
- Проверены {się}, {ą}, {ę}, {ó}, запятые перед {że}, {gdy}, {który}?
- Объём в пределах нормы: недостача отнимает баллы, большой перебор тоже.
`,ex:[
["Структура текста","Какую роль играет фраза?",[
XO("{Postaram się pokazać, że uprzejmość bywa pożyteczna.}","Обещание доказать.","тезис","возражение","вывод"),
XO("{Trudno zaprzeczyć, że brak szczerości bywa groźny.}","Признание чужой правоты.","возражение","пример","тезис"),
XO("{Kiedy koleżanka pyta o fryzurę, nie prosi o ekspertyzę.}","Конкретная сцена.","пример","вывод","цитата"),
XO("{Dlatego nadal uważam, że szczerość ma swoje granice.}","Возврат к тезису.","возврат к тезису","возражение","описание")]],
["Время рассказа","Выберите форму.",[
XO("Na dworze ___ śnieg.","Фон: несовершенный.","padał","spadł","upadł"),
XO("Nagle ktoś ___ do drzwi.","Шаг сюжета.","zapukał","pukał","puka"),
XO("Czytałam, gdy ___ światło.","Прерванное действие: завершение.","zgasło","gasło","gaśnie"),
XO("___, otworzył drzwi i zamarł.","Быстрая цепочка: совершенный.","Wstał","Wstawał","Wstaje")]],
["Диалог и краткость","Выберите правильный вариант.",[
XO("Верное оформление диалога","Тире и строчная буква.","— Kto tam? — zapytała cicho.","Kto tam? Zapytała cicho,","— Kto tam? Zapytała Cicho."),
XO("любой ценой","za wszelką cenę.","za wszelką cenę","na każdej cenie","za każde ceny"),
XO("буркнул в ответ","Глагол речи.","odburknął","zaśpiewał","wysłuchał"),
XO("не столько…, сколько…","nie tyle…, ile….","nie tyle… ile…","nie tak… jak…","nie tyle… tym…")]]]},
{g:[18,24,26],add:`
## Десять минут подготовки: план
| Минуты | Что сделать |
| 1–2 | прочитать обе темы и выбрать порядок ответов |
| 3–5 | монолог: толкование, два довода, пример, вывод |
| 6–8 | текст для пересказа: тезис автора, два аргумента, вывод |
| 9–10 | мнение: согласен, частично, не согласен; своё возражение |
На листе — слова-опоры и связки. Записанные целиком предложения заставляют читать, а комиссия оценивает речь.
## Задание 1: толкование, а не описание
| Материал | Полезный ход | Фраза |
| изображение | символ, контраст, настроение | {Obraz ten kojarzy mi się z…} + творительный |
| цитата | что автор имел в виду | {Autor zdaje się mówić, że…} |
| лозунг | кому и зачем | {Hasło to jest skierowane do…} + родительный |
| график | тенденция, а не все числа | {Z wykresu wynika, że…} |
Схема четырёх минут: толкование — 40 секунд, довод с примером — минута, второй довод — минута, возражение — 40 секунд, вывод — 30 секунд.
Начало: {Punktem wyjścia jest dla mnie…}, {Zdanie to można rozumieć na dwa sposoby.} Конец: {Zmierzam do tego, że…}, {Innymi słowy, …}
## Пересказ за минуту
| Нужно | Нельзя |
| назвать тему и тезис | цитировать длиннее двух слов |
| передать два главных довода | перечислять все примеры |
| сохранить вывод автора | добавлять {moim zdaniem} |
| опираться на порядок текста | вставлять свою историю |
Образец: {Tekst dotyczy zanikania rękopisów. Autor stawia tezę, że listy pisane ręcznie uczyły cierpliwości. Na poparcie przytacza wspomnienia z dzieciństwa oraz badania nad pamięcią. Dochodzi do wniosku, że szybkość odbiera nam skupienie.}
Глаголы пересказа: {twierdzi}, {zauważa}, {podkreśla}, {przytacza}, {sugeruje}, {porównuje}, {przestrzega}. {Przytaczać} + винительный: {przytacza badania}. {Powoływać się na} + винительный: {powołuje się na badania}.
## Мнение: поймать то, чего автор не сказал
| Приём | Фраза |
| добавить другую сторону | {Autor pomija jednak…} + винительный |
| уточнить | {To prawda, ale tylko pod warunkiem, że…} |
| привести контрпример | {Znam osobę, która…} |
| согласиться частично | {Zgadzam się z diagnozą, nie z receptą.} — с диагнозом, но не с рецептом |
| обобщить | {Problem jest szerszy, niż sugeruje autor.} |
Пять баллов за мнение ставят за самостоятельность, а не за согласие.
## Произношение: что слышит комиссия
| Звук или место | Как проверить |
| {sz}, {ż}, {cz}, {dż} твёрдые | {szyba}, {życie}, {czysty}: язык дальше от зубов, чем при {ś}, {ź}, {ć} |
| {ś}, {ź}, {ć}, {dź} мягкие | {siedem}, {zima}, {ciepły} |
| {ę} в конце | {idę} — почти «иде» |
| {ą} в конце | {są} — «сон» с носовым |
| {rz} после глухого | {przy}, {trzy}: «пшы», «тшы» |
| ударение | второй слог с конца |
| исключения ударения | {matematyka} — на третий с конца: ma-te-MA-ty-ka |
Твёрдые шипящие русскому даются трудно: русское «ч» всегда мягкое, а польское {cz} твёрдое.
## Беглость: чем заполнить паузу
| Функция | Фразы |
| подумать | {Jak to ująć…}, {Zastanówmy się…} |
| переформулировать | {to znaczy…}, {innymi słowy…}, {inaczej rzecz ujmując…} |
| поправиться | {przepraszam, chciałam powiedzieć…} |
| обозначить переход | {Przejdźmy do drugiej kwestii.} |
| закончить | {Na tym chciałabym zakończyć.} |
Длинное {yyy} и «ну» снижают оценку сильнее, чем короткая тишина.
## Вопрос комиссии: четыре реакции
- Понял, согласен: {Tak, zwłaszcza że…} — особенно потому, что…
- Понял, не согласен: {Widzę to inaczej: …}
- Не понял: {Czy mogłabym prosić o powtórzenie pytania?}
- Нужно время: {To pytanie wymaga chwili zastanowienia.}
{Prosić o} + винительный: {o powtórzenie}, {o przykład}.
## За неделю до экзамена
| День | Дело |
| 1–2 | две цитаты, по четыре минуты вслух, с таймером |
| 3–4 | два текста: пересказ и мнение, запись на телефон |
| 5 | прослушать запись, выписать три повторяющиеся ошибки |
| 6 | график или изображение, одна тема на выбор |
| 7 | лёгкая беседа, без новых слов |
Слушая себя, отмечайте не акцент, а ошибки: пропущенные {się}, спутанные падежи, одинаковые связки.
`,ex:[
["Глагол для пересказа","Выберите подходящий глагол.",[
XO("Автор ссылается на исследования.","powoływać się na + винительный.","Autor powołuje się na badania.","Autor przytacza na badania.","Autor powołuje badań."),
XO("Автор приводит данные.","przytaczać + винительный.","Autor przytacza dane.","Autor przytacza się na dane.","Autor powołuje dane."),
XO("Автор предостерегает от спешки.","przestrzegać przed + творительный.","Autor przestrzega przed pośpiechem.","Autor przestrzega pośpiechu nam.","Autor przestrzega od pośpiechem."),
XO("Текст касается писем.","dotyczyć + родительный.","Tekst dotyczy listów.","Tekst dotyczy listy.","Tekst dotyczy o listach.")]],
["Реакция на вопрос","Выберите лучшую фразу.",[
XO("Вам нужна минута подумать.","chwila zastanowienia.","To pytanie wymaga chwili zastanowienia.","Nie mam czasu.","Zastanów się pan!"),
XO("Вы не согласны с собеседником.","widzę to inaczej.","Widzę to inaczej.","Pan się nie zna.","Nic nie widzę."),
XO("Вы дополняете согласие.","zwłaszcza że — особенно потому, что.","Tak, zwłaszcza że mam własne doświadczenia.","Tak, zwłaszcza doświadczenia.","Zwłaszcza tak, doświadczenia.")]],
["Формулы ответа","Впишите слово.",[
XA("Obraz ten kojarzy mi się z ___. (dzieciństwo)","kojarzyć się z + творительный.","dzieciństwem"),
XA("Hasło to jest skierowane do ___. (młodzież)","skierowany do + родительный.","młodzieży"),
XA("Czy mogłabym prosić o ___ pytania? (powtórzyć → имя действия)","prosić o + винительный.","powtórzenie"),
XA("Punktem ___ jest dla mnie cytat. (отправная точка)","punkt wyjścia.","wyjścia"),
XA("Zgadzam się z ___, nie z receptą. (diagnoza)","zgadzać się z + творительный.","diagnozą")]]]}
);
