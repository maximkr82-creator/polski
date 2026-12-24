/* Уроки 11–20, уровень A2. Формат описан в index.html перед массивом L. */
const A2=[
{t:"Планы",g:"После урока Вы сможете говорить о будущем, приглашать, соглашаться и вежливо отказываться.",
th:`<section><h2>Будущее время с będę</h2><p>О том, чем Вы будете заниматься, говорят с глаголом {być} в будущем времени.</p>
<table><tr><th>Единственное число</th><th>Множественное число</th></tr><tr><td>{będę}</td><td>{będziemy}</td></tr><tr><td>{będziesz}</td><td>{będziecie}</td></tr><tr><td>on, pan, pani {będzie}</td><td>oni, państwo {będą}</td></tr></table>
<p>После него возможны две формы, и обе верны. С инфинитивом — как в русском: {Jutro będę pracować.} С формой прошедшего времени третьего лица: {Jutro będę pracował} (мужчина), {będę pracowała} (женщина), {będziemy pracowali}, {będziemy pracowały}.</p></section>
<section><h2>Одно слово вместо двух</h2><p>Если действие будет закончено, используют совершенный вид без będę: {Jutro kupię bilety.} — Завтра куплю билеты. {Zadzwonię wieczorem.} — Позвоню вечером. {Napiszę do ciebie.} — Напишу тебе. Виды подробно разберём в уроке 16.</p></section>
<section><h2>Планы и намерения</h2><p>{Planuję wyjazd nad morze.} — Планирую поездку на море. {Zamierzam zmienić pracę.} — Собираюсь сменить работу. {Mam zamiar uczyć się codziennie.} — Намерен учиться каждый день. {Chciałbym} (мужчина) и {chciałabym} (женщина) — хотел бы, хотела бы: {Chciałabym pojechać w góry.}</p>
<p>Когда: {jutro} — завтра, {pojutrze} — послезавтра, {za tydzień} — через неделю, {za dwa dni} — через два дня, {w przyszłym miesiącu} — в следующем месяце, {w przyszłym roku} — в будущем году.</p></section>
<section><h2>Приглашение и ответ</h2><table><tr><th>Пригласить</th><th>Согласиться</th><th>Отказаться</th></tr><tr><td>{Zapraszam cię na urodziny.}</td><td>{Dziękuję, chętnie przyjdę.}</td><td>{Niestety, nie mogę.}</td></tr><tr><td>{Może pójdziemy do kina?}</td><td>{Świetny pomysł!}</td><td>{Przykro mi, jestem zajęty.}</td></tr><tr><td>{Masz ochotę na kawę?}</td><td>{Z przyjemnością.}</td><td>{Może innym razem.}</td></tr></table></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Нельзя сказать «będę kupić»: после będę стоит только несовершенный вид. Либо {będę kupować}, либо {kupię}.</p><p>{Zapraszam na} требует винительного: {na kolację}, {na wesele}. {Zajęty} — занятый, {zajęta} — занятая.</p></div>`,
d:["Приглашение на день рождения",[["Magda","Cześć, Roman! Co będziesz robił w sobotę?","Привет, Роман! Что будешь делать в субботу?"],["Roman","Jeszcze nie wiem. Chyba będę odpoczywał. A co?","Ещё не знаю. Наверное, буду отдыхать. А что?"],["Magda","Mam urodziny i zapraszam cię na kolację.","У меня день рождения, и я приглашаю тебя на ужин."],["Roman","Dziękuję, chętnie przyjdę! O której?","Спасибо, с удовольствием приду! Во сколько?"],["Magda","O siódmej u mnie w domu. Będzie około dziesięciu osób.","В семь у меня дома. Будет около десяти человек."],["Roman","Czy mogę przyjść z żoną?","Можно прийти с женой?"],["Magda","Oczywiście, będzie mi bardzo miło.","Конечно, мне будет очень приятно."],["Roman","Co mamy przynieść? Może ciasto?","Что нам принести? Может, пирог?"],["Magda","Nie trzeba, ciasto upiekę sama. Przynieście dobry humor!","Не нужно, пирог испеку сама. Приносите хорошее настроение!"],["Roman","Świetnie. Zadzwonię w piątek. Do zobaczenia!","Отлично. Позвоню в пятницу. До встречи!"]]],
ex:[
["Глагол być в будущем","Впишите нужную форму.",[
{q:"Jutro (ja) ___ w pracy do szóstej.",a:["będę"],e:"ja będę."},
{q:"Czy pani ___ jutro w biurze?",a:["będzie"],e:"pani będzie."},
{q:"W lipcu (my) ___ nad morzem.",a:["będziemy"],e:"my będziemy."},
{q:"Goście ___ o siódmej.",a:["będą"],e:"oni będą."},
{q:"Co (ty) ___ robić wieczorem?",a:["będziesz"],e:"ty będziesz."}]],
["Что говорит кто?","Выберите правильную форму.",[
{q:"Anna: «W niedzielę będę ___».",o:["odpoczywała","odpoczywał","odpocząć"],e:"Женщина о себе: -ła."},
{q:"Jan: «Jutro będę ___ egzamin».",o:["zdawał","zdać","zdawała"],e:"После będę — только несовершенный вид, мужчина: -ł."},
{q:"Rodzice: «Będziemy ___ dom».",o:["budowali","zbudować","budowały"],e:"Есть мужчина: -li."},
{q:"Jutro ___ bilety, są już tanie.",o:["kupię","będę kupić","kupowałem"],e:"Законченное действие: одно слово kupię."}]],
["Когда это будет?","Выберите перевод.",[
{q:"{za tydzień}",o:["через неделю","неделю назад","каждую неделю"],e:"za + винительный — через."},
{q:"{pojutrze}",o:["послезавтра","позавчера","утром"],e:"Позавчера — przedwczoraj."},
{q:"{w przyszłym roku}",o:["в будущем году","в прошлом году","в этом году"],e:"przyszły — будущий, zeszły — прошлый."},
{q:"{innym razem}",o:["в другой раз","ещё раз","один раз"],e:"Ещё раз — jeszcze raz."}]],
["Согласие или отказ?","Прослушайте ответ на приглашение.",[
{hear:"Bardzo chętnie, dziękuję za zaproszenie!",q:"Человек…",o:["соглашается","отказывается","ещё думает"],e:"chętnie — охотно."},
{hear:"Przykro mi, ale w sobotę jestem zajęta.",q:"Человек…",o:["отказывается","соглашается","переносит встречу"],e:"Przykro mi — мне жаль."},
{hear:"Nie wiem jeszcze, zadzwonię jutro.",q:"Человек…",o:["даст ответ завтра","отказывается","приглашает в гости"],e:"zadzwonię — позвоню."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Может, пойдём в кино?",w:["Może pójdziemy do kina?"],e:"pójdziemy — пойдём."},
{q:"Приглашаю Вас на ужин. (к женщине)",w:["Zapraszam panią na kolację."],e:"pani → panią."},
{q:"В следующем месяце я буду искать работу.",w:["W przyszłym miesiącu będę szukać pracy.","Będę szukać pracy w przyszłym miesiącu."],e:"szukać требует родительного: pracy."}]]],
em:["Письмо: приглашение","Вы отмечаете новоселье ({parapetówka}). Напишите друзьям приглашение: когда и где праздник, как доехать, что будет, попросите подтвердить приход. Объём — около 40 слов.",null,null,
"Kochani! W sobotę, 15 maja, o godzinie 18.00 zapraszam Was na parapetówkę. Mój nowy adres to ulica Lipowa 8, mieszkanie 12. Najlepiej dojechać tramwajem numer 7. Będzie pizza, muzyka i dobre towarzystwo. Dajcie znać do czwartku, czy przyjdziecie. Do zobaczenia! Ola",
["Указаны день, час и адрес","Объяснено, как доехать","Сказано, что будет на празднике","Есть просьба подтвердить приход и срок","Объём от 35 до 50 слов"]],
v:["plan|план","zamierzać|намереваться","jutro|завтра","pojutrze|послезавтра","za tydzień|через неделю","w przyszłym roku|в будущем году","zapraszać na|приглашать на","zaproszenie|приглашение","urodziny|день рождения","chętnie|охотно","z przyjemnością|с удовольствием","mieć ochotę na|хотеть чего-либо","zajęty|занятый","przykro mi|мне жаль","pomysł|идея","chyba|наверное","wyjazd|поездка","gość|гость","przynieść|принести","do zobaczenia|до встречи"]},

{t:"У врача",g:"После урока Вы сможете записаться на приём, описать симптомы и понять рекомендации врача.",
th:`<section><h2>Что болит: boli и bolą</h2><p>По-польски «меня болит голова»: человек стоит в винительном падеже. {Boli mnie głowa.} — У меня болит голова. {Bolą mnie plecy.} — У меня болит спина (слово plecy — множественное число).</p>
<p>Тело: {głowa} — голова, {gardło} — горло, {brzuch} — живот, {ręka} — рука, {noga} — нога, {oko}, {oczy} — глаз, глаза, {ucho}, {uszy} — ухо, уши, {ząb}, {zęby} — зуб, зубы, {serce} — сердце, {plecy} — спина.</p></section>
<section><h2>Кого: местоимения в винительном</h2><table><tr><th>Именительный</th><th>Винительный</th><th>Пример</th></tr><tr><td>ja</td><td>mnie</td><td>{Boli mnie ucho.}</td></tr><tr><td>ty</td><td>cię, ciebie</td><td>{Boli cię gardło?}</td></tr><tr><td>on</td><td>go, jego</td><td>{Boli go brzuch.}</td></tr><tr><td>ona</td><td>ją</td><td>{Boli ją noga.}</td></tr><tr><td>my, wy</td><td>nas, was</td><td>{Lekarz nas zbada.}</td></tr><tr><td>oni</td><td>ich</td><td>{Bolą ich nogi.}</td></tr><tr><td>one</td><td>je</td><td>{Bolą je zęby.}</td></tr></table>
<p>Полные формы {ciebie}, {jego} ставят в начале фразы и после предлога, причём jego после предлога превращается в {niego}: {czekam na niego}.</p></section>
<section><h2>Симптомы</h2><p>{Mam gorączkę.} — У меня температура. {Mam katar i kaszel.} — У меня насморк и кашель. {Źle się czuję.} — Я плохо себя чувствую. {Jestem przeziębiony}, {przeziębiona} — я простужен, простужена. {Kręci mi się w głowie.} — У меня кружится голова. {Jestem uczulony na penicylinę.} — У меня аллергия на пенициллин.</p></section>
<section><h2>Советы и обязанность</h2><p>{musieć} — быть должным: {muszę}, {musisz}, {musi}, {musimy}, {musicie}, {muszą}. {Nie musisz} — «не обязан», а не «нельзя».</p>
<p>{powinien} (он) и {powinna} (она) — следует: {Powinien pan odpoczywać.}, {Powinna pani pić dużo wody.} О себе: {powinienem}, {powinnam}.</p>
<p>Врач часто говорит {proszę} и инфинитив: {Proszę oddychać głęboko.}, {Proszę brać tabletki trzy razy dziennie.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Recepta} — рецепт на лекарство, а кулинарный — {przepis}. {Lekarstwo} и {lek} — лекарство.</p><p>«Записаться к врачу» — {umówić się do lekarza} или {zapisać się na wizytę}. {Wizyta} — приём, а не только визит в гости.</p></div>`,
d:["Запись и приём",[["Pacjentka","Dzień dobry, chciałabym umówić się do lekarza.","Добрый день, я хотела бы записаться к врачу."],["Rejestracja","Dzień dobry. Na dzisiaj jest wolny termin o czternastej.","Добрый день. На сегодня есть свободное время в четырнадцать."],["Pacjentka","Świetnie. Nazywam się Irina Kowal.","Отлично. Меня зовут Ирина Коваль."],["Lekarz","Co pani dolega?","Что Вас беспокоит?"],["Pacjentka","Od trzech dni boli mnie gardło i mam gorączkę.","Три дня у меня болит горло и температура."],["Lekarz","Czy ma pani też kaszel?","Кашель тоже есть?"],["Pacjentka","Tak, szczególnie w nocy.","Да, особенно ночью."],["Lekarz","Proszę otworzyć usta. Gardło jest czerwone. To angina.","Откройте рот. Горло красное. Это ангина."],["Pacjentka","Czy muszę brać antybiotyk?","Мне нужно принимать антибиотик?"],["Lekarz","Tak. Jedną tabletkę dwa razy dziennie po jedzeniu, przez siedem dni.","Да. По одной таблетке два раза в день после еды, семь дней."],["Lekarz","Powinna pani też zostać w domu. Wystawię zwolnienie.","Вам также следует остаться дома. Я выпишу больничный."]]],
ex:[
["Boli или bolą?","Выберите форму.",[
{q:"___ mnie głowa.",f:["Boli","Bolą"],c:0,e:"głowa — единственное число."},
{q:"___ go oczy.",f:["Boli","Bolą"],c:1,e:"oczy — множественное число."},
{q:"___ cię brzuch?",f:["Boli","Bolą"],c:0,e:"brzuch — единственное число."},
{q:"___ mnie plecy.",f:["Boli","Bolą"],c:1,e:"plecy бывает только во множественном числе."}]],
["Кого болит?","Впишите краткую форму местоимения.",[
{q:"Tomek jest u dentysty. Boli ___ ząb. (on)",a:["go"],e:"on → go."},
{q:"Ewa nie biega. Boli ___ noga. (ona)",a:["ją"],e:"ona → ją."},
{q:"Jesteś chory? Boli ___ gardło? (ty)",a:["cię"],e:"ty → cię."},
{q:"Dużo pracujemy. Bolą ___ ręce. (my)",a:["nas"],e:"my → nas."},
{q:"Czekam na lekarza. Czekam na ___. (on)",a:["niego"],e:"После предлога: niego."}]],
["Musieć и powinien","Впишите нужную форму.",[
{q:"(Ja) ___ iść do apteki. (musieć)",a:["muszę"],e:"ja muszę."},
{q:"Pacjenci ___ czekać. (musieć)",a:["muszą"],e:"oni muszą."},
{q:"Pani ___ więcej spać. (powinien)",a:["powinna"],e:"Женщине: powinna."},
{q:"Pan ___ pić dużo wody. (powinien)",a:["powinien"],e:"Мужчине: powinien."}]],
["Как принимать лекарство?","Прослушайте рекомендации.",[
{hear:"Proszę brać jedną tabletkę trzy razy dziennie przed jedzeniem.",q:"Когда принимать?",o:["три раза в день до еды","один раз в день после еды","три таблетки сразу"],e:"przed jedzeniem — до еды."},
{hear:"Syrop dwa razy dziennie, rano i wieczorem, przez pięć dni.",q:"Сколько дней пить сироп?",o:["пять","два","пятнадцать"],e:"przez pięć dni — в течение пяти дней."},
{hear:"Następna wizyta za dwa tygodnie, w środę o dziewiątej trzydzieści.",q:"Когда следующий приём?",o:["через две недели в среду","в эту среду","через два дня"],e:"za dwa tygodnie — через две недели."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Я плохо себя чувствую.",w:["Źle się czuję.","Czuję się źle."],e:"czuć się — чувствовать себя."},
{q:"Я хотел бы записаться к врачу. (мужчина)",w:["Chciałbym umówić się do lekarza.","Chciałbym się umówić do lekarza."],e:"Мужчина: chciałbym."},
{q:"У меня три дня болит спина.",w:["Od trzech dni bolą mnie plecy.","Bolą mnie plecy od trzech dni."],e:"od trzech dni — уже три дня."}]]],
em:["Чтение: листовка к лекарству","Прочитайте фрагмент инструкции и оцените утверждения. На экзамене часто дают такие информационные тексты.",[
{q:"Lek można kupić bez recepty.",f:["TAK","NIE"],c:0,e:"«Lek dostępny bez recepty»."},
{q:"Dorosły może wziąć dziesięć tabletek dziennie.",f:["TAK","NIE"],c:1,e:"«Nie więcej niż sześć tabletek na dobę»."},
{q:"Lek jest odpowiedni dla pięcioletniego dziecka.",f:["TAK","NIE"],c:1,e:"«Nie podawać dzieciom poniżej 12 lat»."},
{q:"Tabletkę trzeba popić wodą.",f:["TAK","NIE"],c:0,e:"«Tabletkę należy popić szklanką wody»."},
{q:"Po trzech dniach bólu trzeba iść do lekarza.",f:["TAK","NIE"],c:0,e:"«Jeśli ból trwa dłużej niż trzy dni, należy skontaktować się z lekarzem»."}],
"Lek przeciwbólowy i przeciwgorączkowy, dostępny bez recepty. Dorośli i młodzież powyżej 12 lat: jedna lub dwie tabletki co 6–8 godzin, nie więcej niż sześć tabletek na dobę. Nie podawać dzieciom poniżej 12 lat. Tabletkę należy popić szklanką wody. Nie pić alkoholu podczas leczenia. Jeśli ból trwa dłużej niż trzy dni, należy skontaktować się z lekarzem."],
v:["boli mnie|у меня болит","głowa|голова","gardło|горло","brzuch|живот","plecy|спина","ząb|зуб","gorączka|температура, жар","kaszel|кашель","katar|насморк","lek|лекарство","recepta|рецепт (врача)","przepis|рецепт (блюда); правило","wizyta|приём; визит","umówić się|договориться, записаться","zwolnienie|больничный","chory|больной","zdrowy|здоровый","czuć się|чувствовать себя","trzy razy dziennie|три раза в день","powinien|должен, следует"]},

{t:"Одежда и покупки",g:"После урока Вы сможете выбрать и примерить одежду, описать вещи и вернуть товар.",
th:`<section><h2>Множественное число: предметы и женщины</h2><p>Для всех, кроме групп с мужчинами, действует одна схема.</p>
<table><tr><th>Окончание</th><th>Когда</th><th>Пример</th></tr><tr><td>-y</td><td>твёрдая основа</td><td>{swetry}, {buty}, {kobiety}</td></tr><tr><td>-i</td><td>после k, g</td><td>{sukienki}, {kurtki}, {szaliki}</td></tr><tr><td>-e</td><td>мягкая основа и шипящие</td><td>{koszule}, {spodnie}, {płaszcze}</td></tr><tr><td>-a</td><td>средний род</td><td>{ubrania}, {okna}</td></tr></table>
<p>Прилагательное всегда на -e: {nowe buty}, {czarne spodnie}, {ładne sukienki}. Винительный совпадает с именительным: {Kupuję nowe buty.}</p></section>
<section><h2>Этот, эта, это, эти</h2><table><tr><th></th><th>Он</th><th>Она</th><th>Оно</th><th>Они</th></tr><tr><td>именительный</td><td>{ten}</td><td>{ta}</td><td>{to}</td><td>{te}</td></tr><tr><td>винительный</td><td>{ten sweter}</td><td>{tę kurtkę}</td><td>{to ubranie}</td><td>{te buty}</td></tr></table><p>{tamten} — тот, {taki} — такой, {który} — который, какой по счёту, {jaki} — какой по качеству.</p></section>
<section><h2>Носить, надеть, примерить</h2><p>{Nosić} — носить обычно: {Noszę okulary.} {Mieć na sobie} — быть одетым сейчас: {Mam na sobie czarną kurtkę.} {Przymierzyć} — примерить: {Czy mogę przymierzyć?} {Gdzie jest przymierzalnia?} — Где примерочная?</p>
<p>{Pasuje mi} — мне подходит, {jest za duży} — слишком большой, {za mała} — слишком маленькая. {Jaki ma pan rozmiar?} — Какой у Вас размер?</p>
<p>Цвета: {biały}, {czarny}, {czerwony}, {niebieski} (синий и голубой), {zielony}, {żółty}, {szary}, {brązowy}, {różowy}.</p></section>
<section><h2>Возврат и рекламация</h2><p>{Chciałabym zwrócić tę kurtkę.} — Хочу вернуть куртку. {Chciałbym wymienić na większy rozmiar.} — обменять на больший размер. {Zamek jest zepsuty.} — Молния сломана. {Chcę złożyć reklamację.} — подать претензию. {Oto paragon.} — Вот чек.</p>
<p>{Zwrot} исправного товара в обычном магазине — добрая воля продавца; {reklamacja} брака — Ваше право по закону. При покупке через интернет вернуть товар обычно можно в течение 14 дней.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Rozmiar} — размер. {Zamek} — и замок, и молния. {Sukienka} — платье, а {płaszcz} — пальто, не плащ. {Krawat} — галстук, не кровать.</p><p>{Spodnie}, {dżinsy}, {okulary}, {drzwi} бывают только во множественном числе: {Te spodnie są drogie.}</p></div>`,
d:["Куртка со сломанной молнией",[["Klientka","Dzień dobry. Tydzień temu kupiłam tu tę kurtkę.","Добрый день. Неделю назад я купила здесь эту куртку."],["Sprzedawca","Tak, pamiętam ten model. Coś jest nie tak?","Да, помню эту модель. Что-то не так?"],["Klientka","Zamek się zepsuł. Chciałabym złożyć reklamację.","Молния сломалась. Я хотела бы подать претензию."],["Sprzedawca","Rozumiem. Ma pani paragon?","Понимаю. У Вас есть чек?"],["Klientka","Mam, proszę. Czy mogę dostać nową kurtkę?","Есть, вот. Могу я получить новую куртку?"],["Sprzedawca","Zaraz sprawdzę. Jaki to rozmiar?","Сейчас проверю. Какой это размер?"],["Klientka","Trzydzieści osiem.","Тридцать восьмой."],["Sprzedawca","Są tylko niebieskie. Czerwonych już nie mamy.","Есть только синие. Красных уже нет."],["Klientka","Niebieska też mi się podoba. Mogę przymierzyć?","Синяя мне тоже нравится. Можно примерить?"],["Sprzedawca","Oczywiście. Przymierzalnia jest po prawej stronie.","Конечно. Примерочная справа."],["Klientka","Pasuje idealnie. Dziękuję za pomoc.","Подходит идеально. Спасибо за помощь."]]],
ex:[
["Множественное число","Поставьте во множественное число.",[
{q:"nowa kurtka → nowe ___",a:["kurtki"],e:"После k: -i."},
{q:"czarny but → czarne ___",a:["buty"],e:"Твёрдая основа: -y."},
{q:"biała koszula → białe ___",a:["koszule"],e:"Мягкое l: -e."},
{q:"długi płaszcz → długie ___",a:["płaszcze"],e:"После cz: -e."},
{q:"zielona sukienka → ___ sukienki",a:["zielone"],e:"Прилагательное: -e."},
{q:"drogie ubranie → drogie ___",a:["ubrania"],e:"Средний род: -a."}]],
["Ten, ta, to, te","Выберите форму.",[
{q:"Podoba mi się ___ sweter.",f:["ten","ta","to","te"],c:0,e:"sweter — мужской род."},
{q:"Ile kosztują ___ spodnie?",f:["ten","ta","to","te"],c:3,e:"spodnie — множественное число."},
{q:"___ sukienka jest za droga.",f:["Ten","Ta","To","Te"],c:1,e:"sukienka — женский род."},
{q:"Poproszę ___ kurtkę.",f:["ta","tę","te","ten"],c:1,e:"Винительный женского рода: tę."}]],
["Нужное слово","Подберите слово по смыслу.",[
{q:"Buty są za małe. Potrzebuję większego ___.",o:["rozmiaru","paragonu","zamka"],e:"rozmiar — размер."},
{q:"Codziennie ___ okulary.",o:["noszę","mam na sobie","przymierzam"],e:"Привычка — nosić."},
{q:"Sweter jest zepsuty, chcę złożyć ___.",o:["reklamację","reklamę","rozmiar"],e:"reklama — реклама, reklamacja — претензия."},
{q:"Gdzie mogę to przymierzyć? W ___.",o:["przymierzalni","kasie","szafie"],e:"przymierzalnia — примерочная."}]],
["Напишите фразу целиком","Измените число: из единственного во множественное.",[
{q:"Ta kurtka jest droga. → Te kurtki…",a:["Te kurtki są drogie"],e:"jest → są, droga → drogie."},
{q:"To jest nowy sweter. → To są…",a:["To są nowe swetry"],e:"nowy sweter → nowe swetry."},
{q:"Mam czarny but. → Mam…",a:["Mam czarne buty"],e:"Винительный совпадает с именительным."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Можно примерить эту юбку?",w:["Czy mogę przymierzyć tę spódnicę?"],e:"spódnica → tę spódnicę."},
{q:"Эти брюки мне слишком велики.",w:["Te spodnie są na mnie za duże.","Te spodnie są za duże na mnie."],e:"za duży na mnie — мне велик."},
{q:"Я хотел бы вернуть эти ботинки.",w:["Chciałbym zwrócić te buty."],e:"Мужчина: chciałbym."}]]],
em:["Слушание: разговор в магазине","Прослушайте диалог два раза и выберите ответ.",[
{q:"Czego szuka klient?",o:["kurtki zimowej","butów","garnituru"],e:"«Szukam ciepłej kurtki na zimę»."},
{q:"Jaki kolor wybiera?",o:["szary","czarny","niebieski"],e:"«Wezmę szarą»."},
{q:"Dlaczego nie bierze rozmiaru M?",o:["bo jest za mały","bo jest za duży","bo jest za drogi"],e:"«Emka jest trochę za mała»."},
{q:"Ile płaci?",o:["240 zł","300 zł","420 zł"],e:"«Po rabacie dwieście czterdzieści złotych»."}],
{hear:"W czym mogę pomóc?|Szukam ciepłej kurtki na zimę.|Mamy czarne, niebieskie i szare. Jaki rozmiar?|Chyba M.|Proszę, tam jest przymierzalnia.|Hm, emka jest trochę za mała. Czy jest L?|Jest, ale tylko szara i czarna.|Wezmę szarą. Ile kosztuje?|Kosztowała trzysta, ale po rabacie dwieście czterdzieści złotych."}],
v:["ubranie|одежда","kurtka|куртка","spodnie|брюки","sukienka|платье","spódnica|юбка","koszula|рубашка","buty|обувь, ботинки","płaszcz|пальто","sweter|свитер","rozmiar|размер","przymierzyć|примерить","przymierzalnia|примерочная","zwrócić|вернуть","wymienić|обменять","reklamacja|претензия по качеству","paragon|чек","rabat|скидка","zepsuty|сломанный","niebieski|синий, голубой","czerwony|красный"]},

{t:"Работа",g:"После урока Вы сможете рассказать об обязанностях, опыте и о том, кому помогаете и отвечаете.",
th:`<section><h2>Дательный падеж: кому?</h2><table><tr><th>Род</th><th>Окончание</th><th>Пример</th></tr><tr><td>мужской</td><td>-owi</td><td>{klientowi}, {synowi}, {lekarzowi}</td></tr><tr><td>несколько коротких мужских</td><td>-u</td><td>{panu}, {bratu}, {ojcu}, {psu}</td></tr><tr><td>средний</td><td>-u</td><td>{dziecku}, {miastu}</td></tr><tr><td>женский</td><td>-e, -i, -y, как в предложном</td><td>{mamie}, {siostrze}, {koleżance}, {pani}</td></tr><tr><td>множественное</td><td>-om</td><td>{klientom}, {dzieciom}, {koleżankom}</td></tr></table>
<p>Прилагательное: {nowemu klientowi}, {nowej koleżance}, {nowym klientom}.</p></section>
<section><h2>Мне, тебе, ему</h2><p>{mi} — мне, {ci} — тебе, {mu} — ему, {jej} — ей, {nam} — нам, {wam} — вам, {im} — им. С ударением: {mnie}, {tobie}, {jemu}. Вежливо: {panu}, {pani}, {państwu}.</p></section>
<section><h2>После каких слов нужен дательный</h2><p>{pomagać} — помогать: {Pomagam klientom.} {dziękować} — благодарить: {Dziękuję pani za pomoc.} Здесь русский требует «кого», а польский — «кому». {podobać się}: {Podoba mi się ta praca.} — Мне нравится эта работа. {odpowiadać}, {tłumaczyć}, {pokazywać}, {płacić}, {ufać} — тоже «кому».</p>
<p>{Potrzebuję} (мне нужно) — с родительным: {Potrzebuję urlopu.}</p></section>
<section><h2>Слова о работе</h2><p>{pracownik} — работник, {pracodawca} — работодатель, {szef}, {szefowa} — начальник, начальница, {umowa o pracę} — трудовой договор, {umowa zlecenie} — договор поручения, {pensja} — зарплата, {urlop} — отпуск, {doświadczenie} — опыт, {obowiązki} — обязанности, {rozmowa kwalifikacyjna} — собеседование.</p>
<p>{Zajmuję się obsługą klientów.} — Я занимаюсь обслуживанием клиентов. {Odpowiadam za zamówienia.} — Отвечаю за заказы. {Pracuję na pełny etat.} — Работаю на полную ставку.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Dziękuję panu}, а не «dziękuję pana». {Podoba mi się} — о том, что видим и оцениваем, {lubię} — о привычном: {Lubię swoją pracę}, но {Podoba mi się to biuro}.</p><p>{Urlop} — отпуск, {emerytura} — пенсия, а {pensja} — зарплата, не пенсия.</p></div>`,
d:["Собеседование",[["Rekruterka","Dzień dobry, proszę usiąść. Proszę powiedzieć kilka słów o sobie.","Добрый день, садитесь. Расскажите немного о себе."],["Denis","Mam na imię Denis, z zawodu jestem logistykiem.","Меня зовут Денис, по профессии я логист."],["Rekruterka","Jakie ma pan doświadczenie?","Какой у Вас опыт?"],["Denis","Przez pięć lat pracowałem w firmie transportowej.","Пять лет я работал в транспортной компании."],["Rekruterka","Czym się pan tam zajmował?","Чем Вы там занимались?"],["Denis","Odpowiadałem za zamówienia i pomagałem klientom.","Отвечал за заказы и помогал клиентам."],["Rekruterka","Dlaczego chce pan u nas pracować?","Почему Вы хотите работать у нас?"],["Denis","Podoba mi się państwa firma i chcę się rozwijać.","Мне нравится Ваша компания, и я хочу развиваться."],["Rekruterka","Oferujemy umowę o pracę i pracę zmianową. Pasuje to panu?","Мы предлагаем трудовой договор и сменную работу. Вам это подходит?"],["Denis","Tak. A jaka jest pensja na początek?","Да. А какая зарплата для начала?"],["Rekruterka","Sześć tysięcy brutto. Zadzwonimy do pana w piątek.","Шесть тысяч брутто. Мы позвоним Вам в пятницу."]]],
ex:[
["Кому?","Поставьте слово в дательный падеж.",[
{q:"Pomagam ___. (klient)",a:["klientowi"],e:"Мужской род: -owi."},
{q:"Dziękuję ___. (pan)",a:["panu"],e:"pan → panu."},
{q:"Kupuję prezent ___. (brat)",a:["bratu"],e:"Короткое исключение: bratu."},
{q:"Tłumaczę zadanie ___. (koleżanka)",a:["koleżance"],e:"k → c: koleżance."},
{q:"Pokazuję biuro nowym ___. (pracownicy)",a:["pracownikom"],e:"Множественное: -om."},
{q:"Daję jabłko ___. (dziecko)",a:["dziecku"],e:"Средний род: -u."}]],
["Мне, тебе, ему","Впишите краткую форму.",[
{q:"Podoba ___ się ta oferta. (ja)",a:["mi"],e:"ja → mi."},
{q:"Czy mogę ___ pomóc? (ty)",a:["ci"],e:"ty → ci."},
{q:"Szef ___ ufa. (ona)",a:["jej"],e:"ona → jej."},
{q:"Dajemy ___ czas. (oni)",a:["im"],e:"oni → im."},
{q:"Marek ma problem. Pomożesz ___? (on)",a:["mu"],e:"on → mu."}]],
["Какой падеж?","Выберите форму после глагола.",[
{q:"Dziękuję ___ za pomoc. (женщине, вежливо)",o:["pani","panią","pana"],e:"dziękować komu? — pani."},
{q:"Potrzebuję ___.",o:["urlopu","urlop","urlopowi"],e:"potrzebować + родительный."},
{q:"Zajmuję się ___.",o:["reklamą","reklamę","reklamie"],e:"zajmować się + творительный."},
{q:"Odpowiadam za ___.",o:["dokumenty","dokumentom","dokumentów"],e:"odpowiadać za + винительный."},
{q:"Szukam ___.",o:["pracy","pracę","pracą"],e:"szukać + родительный."}]],
["Слова о работе","Выберите значение.",[
{q:"{pensja}",o:["зарплата","пенсия","премия"],e:"Пенсия — emerytura."},
{q:"{umowa o pracę}",o:["трудовой договор","расписание","заявление"],e:"umowa — договор."},
{q:"{praca zmianowa}",o:["сменная работа","замена сотрудника","временная работа"],e:"zmiana — смена."},
{q:"{pełny etat}",o:["полная ставка","полный этаж","полный отпуск"],e:"etat — ставка."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Мне нравится эта работа.",w:["Podoba mi się ta praca.","Ta praca mi się podoba."],e:"podobać się + дательный."},
{q:"Чем Вы занимаетесь? (к мужчине)",w:["Czym się pan zajmuje?","Czym pan się zajmuje?"],e:"zajmować się czym?"},
{q:"Я помогаю новым коллегам.",w:["Pomagam nowym kolegom."],e:"-ym … -om."}]]],
em:["Чтение: объявления о работе","Прочитайте объявления A–D и подберите подходящее каждому человеку. Одно объявление лишнее. На экзамене задания на подбор всегда содержат лишний вариант.",[
{q:"Pani Ola studiuje i może pracować tylko w weekendy.",f:["A","B","C","D"],c:1,e:"B: «praca w soboty i niedziele»."},
{q:"Pan Siergiej ma prawo jazdy kategorii C i lubi podróże.",f:["A","B","C","D"],c:0,e:"A: kierowca, prawo jazdy kategorii C."},
{q:"Pani Daria zna trzy języki i chce pracować w biurze.",f:["A","B","C","D"],c:3,e:"D: «znajomość języków obcych», «praca w biurze»."}],
"A. Firma transportowa zatrudni kierowcę. Prawo jazdy kategorii C, trasy po całej Europie, umowa o pracę. — B. Kawiarnia w centrum szuka kelnerki lub kelnera. Praca w soboty i niedziele, mile widziani studenci. — C. Szukamy opiekunki do dwójki dzieci, od poniedziałku do piątku w godzinach 7–15. — D. Biuro podróży zatrudni pracownika do obsługi klientów zagranicznych. Wymagana znajomość języków obcych, praca w biurze na pełny etat."],
v:["praca|работа","pracownik|работник","pracodawca|работодатель","szef|начальник","umowa|договор","pensja|зарплата","urlop|отпуск","doświadczenie|опыт","obowiązek|обязанность","zajmować się|заниматься","odpowiadać za|отвечать за","pomagać|помогать","dziękować|благодарить","podobać się|нравиться","potrzebować|нуждаться","szukać|искать","rozmowa kwalifikacyjna|собеседование","zatrudnić|принять на работу","na pełny etat|на полную ставку","firma|компания"]},

{t:"В учреждении",g:"После урока Вы сможете заполнить анкету, вежливо попросить о помощи и написать простое заявление.",
th:`<section><h2>Вежливая просьба</h2><table><tr><th>Форма</th><th>Пример</th></tr><tr><td>czy mógłby pan, czy mogłaby pani</td><td>{Czy mogłaby mi pani pomóc?}</td></tr><tr><td>chciałbym, chciałabym</td><td>{Chciałbym złożyć wniosek.}</td></tr><tr><td>proszę + инфинитив</td><td>{Proszę wypełnić formularz.}</td></tr><tr><td>czy mogę, czy można</td><td>{Czy można tu usiąść?}</td></tr></table>
<p>Если не поняли: {Czy może pan powtórzyć?} — Можете повторить? {Czy może pani mówić wolniej?} — Можете говорить медленнее? {Co to znaczy?} — Что это значит?</p></section>
<section><h2>Анкета: слова из формуляра</h2><table><tr><th>В бланке</th><th>Что писать</th></tr><tr><td>{imię i nazwisko}</td><td>имя и фамилия</td></tr><tr><td>{data i miejsce urodzenia}</td><td>дата и место рождения</td></tr><tr><td>{obywatelstwo}</td><td>гражданство</td></tr><tr><td>{stan cywilny}</td><td>семейное положение</td></tr><tr><td>{adres zamieszkania}</td><td>адрес проживания</td></tr><tr><td>{adres do korespondencji}</td><td>адрес для писем</td></tr><tr><td>{seria i numer paszportu}</td><td>серия и номер паспорта</td></tr><tr><td>{podpis}</td><td>подпись</td></tr></table>
<p>{żonaty} — женат, {zamężna} — замужем, {kawaler}, {panna} — холост, не замужем, {rozwiedziony}, {rozwiedziona} — разведён, разведена.</p></section>
<section><h2>Дата рождения</h2><p>Дата стоит в родительном: {Urodziłem się piątego maja} (мужчина), {Urodziłam się dwudziestego marca} (женщина). Месяцы в родительном: {stycznia}, {lutego}, {marca}, {kwietnia}, {maja}, {czerwca}, {lipca}, {sierpnia}, {września}, {października}, {listopada}, {grudnia}.</p></section>
<section><h2>Заявление: podanie</h2><p>Структура неизменна: место и дата справа вверху, Ваши данные слева, адресат справа ниже, просьба, обоснование, подпись.</p><p>Опорные фразы: {Zwracam się z prośbą o…} — Обращаюсь с просьбой о…; {Proszę o wydanie zaświadczenia.} — Прошу выдать справку; {Prośbę swoją uzasadniam tym, że…} — Свою просьбу обосновываю тем, что…; {Z poważaniem} — С уважением; {W załączeniu przesyłam…} — Прилагаю…</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Urząd} — учреждение, {urzędnik} — служащий. {Wniosek} — заявление по форме, {podanie} — в свободной форме, {zaświadczenie} — справка.</p><p>{Prosić o} требует винительного: {proszę o pomoc}, {proszę o informację}. {Nazwisko} — фамилия, а название — {nazwa}.</p></div>`,
d:["В отделе по делам иностранцев",[["Urzędnik","Numer sto dwanaście, stanowisko trzecie. Dzień dobry.","Номер сто двенадцать, окно три. Добрый день."],["Natalia","Dzień dobry. Chciałabym złożyć wniosek o kartę pobytu.","Добрый день. Я хотела бы подать заявление на карту побыту."],["Urzędnik","Czy ma pani wypełniony formularz?","У Вас есть заполненный бланк?"],["Natalia","Tak, ale nie rozumiem punktu szóstego. Czy mógłby mi pan pomóc?","Да, но я не понимаю пункт шесть. Не могли бы Вы мне помочь?"],["Urzędnik","Oczywiście. Tu trzeba wpisać adres zamieszkania w Polsce.","Конечно. Здесь надо вписать адрес проживания в Польше."],["Natalia","A stan cywilny? Jestem zamężna.","А семейное положение? Я замужем."],["Urzędnik","Proszę zaznaczyć drugą kratkę. Czy ma pani zdjęcia?","Отметьте вторую клетку. Фотографии у Вас есть?"],["Natalia","Mam cztery zdjęcia i kopię paszportu.","Есть четыре фотографии и копия паспорта."],["Urzędnik","Dobrze. Brakuje jeszcze potwierdzenia opłaty.","Хорошо. Не хватает ещё подтверждения оплаты."],["Natalia","Gdzie mogę zapłacić?","Где я могу заплатить?"],["Urzędnik","W kasie na parterze albo przelewem. Potem proszę wrócić do mnie.","В кассе на первом этаже или переводом. Потом вернитесь ко мне."]]],
ex:[
["Анкета","Что вписать в эту строку?",[
{q:"{stan cywilny}",o:["zamężna","Białoruś","inżynier"],e:"Семейное положение."},
{q:"{obywatelstwo}",o:["ukraińskie","lekarka","ulica Długa 5"],e:"Гражданство — прилагательное среднего рода."},
{q:"{miejsce urodzenia}",o:["Grodno","12.03.1990","kawaler"],e:"miejsce — место."},
{q:"{nazwisko}",o:["Kowalenko","Anna","kobieta"],e:"nazwisko — фамилия, imię — имя."}]],
["Вежливые формы","Выберите форму.",[
{q:"Czy ___ mi pani powiedzieć, gdzie jest kasa?",o:["mogłaby","mógłby","mogłabym"],e:"К женщине: mogłaby."},
{q:"Mężczyzna: «___ odebrać dokumenty».",o:["Chciałbym","Chciałabym","Chciałby"],e:"Мужчина о себе: chciałbym."},
{q:"Proszę ___ tutaj.",o:["podpisać","podpisz","podpisze"],e:"proszę + инфинитив."},
{q:"Czy ___ pan powtórzyć?",o:["mógłby","mogłaby","mógłbym"],e:"К мужчине: mógłby."}]],
["Дата","Напишите месяц в родительном падеже.",[
{q:"Urodziłam się 8 ___. (marzec)",a:["marca"],e:"marzec → marca."},
{q:"Termin mija 30 ___. (wrzesień)",a:["września"],e:"wrzesień → września."},
{q:"Wizyta jest 1 ___. (luty)",a:["lutego"],e:"luty склоняется как прилагательное: lutego."},
{q:"Umowa trwa do 31 ___. (grudzień)",a:["grudnia"],e:"grudzień → grudnia."},
{q:"Przyjechałem 3 ___. (maj)",a:["maja"],e:"maj → maja."}]],
["Официальные обороты","Впишите одно слово.",[
{q:"Zwracam się z ___ o wydanie zaświadczenia. (prośba)",a:["prośbą"],e:"z + творительный: z prośbą."},
{q:"Proszę o ___. (informacja)",a:["informację"],e:"prosić o + винительный."},
{q:"Z ___, Jan Lis. (С уважением)",a:["poważaniem"],e:"Стандартная концовка официального письма."},
{q:"W ___ przesyłam kopię umowy. (Прилагаю)",a:["załączeniu"],e:"w załączeniu — в приложении."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Не могли бы Вы говорить медленнее? (к женщине)",w:["Czy mogłaby pani mówić wolniej?","Czy pani mogłaby mówić wolniej?"],e:"wolniej — медленнее."},
{q:"Заполните этот бланк, пожалуйста.",w:["Proszę wypełnić ten formularz."],e:"wypełnić — заполнить."},
{q:"Я хочу подать заявление.",w:["Chcę złożyć wniosek."],e:"złożyć wniosek — подать заявление."}]]],
em:["Письмо: podanie","Напишите начальнику заявление на отпуск: на какие дни, по какой причине, поблагодарите. Соблюдайте структуру. Объём — около 45 слов.",null,null,
"Wrocław, 10 czerwca 2027 r. Paweł Sawicki, dział logistyki. Szanowna Pani Dyrektor, zwracam się z prośbą o udzielenie mi urlopu w dniach od 5 do 16 lipca. Prośbę swoją uzasadniam tym, że moja siostra bierze ślub na Białorusi i chciałbym pomóc rodzinie w przygotowaniach. Dziękuję za pozytywne rozpatrzenie mojej prośby. Z poważaniem, Paweł Sawicki",
["Указаны место, дата и Ваши данные","Обращение начинается с Szanowny Panie или Szanowna Pani","Просьба выражена оборотом zwracam się z prośbą o…","Есть причина и благодарность","В конце — z poważaniem и подпись"]],
v:["urząd|учреждение","urzędnik|служащий","wniosek|заявление (по форме)","podanie|заявление (свободное)","formularz|бланк","wypełnić|заполнить","złożyć|подать","podpis|подпись","zaświadczenie|справка","załącznik|приложение","nazwisko|фамилия","obywatelstwo|гражданство","miejsce urodzenia|место рождения","stan cywilny|семейное положение","żonaty|женатый","zamężna|замужняя","karta pobytu|вид на жительство","opłata|плата, сбор","prośba|просьба","z poważaniem|с уважением"]},

{t:"Совершенный вид",g:"После урока Вы сможете различать процесс и результат и правильно строить будущее время.",
th:`<section><h2>Процесс и результат</h2><p>Логика та же, что в русском: «писал» и «написал». Это одно из больших преимуществ русскоговорящих.</p>
<table><tr><th>Время</th><th>Процесс: robić</th><th>Результат: zrobić</th></tr><tr><td>прошедшее</td><td>{Robiłem obiad.} — готовил</td><td>{Zrobiłem obiad.} — приготовил</td></tr><tr><td>настоящее</td><td>{Robię obiad.} — готовлю</td><td>не бывает</td></tr><tr><td>будущее</td><td>{Będę robić obiad.} — буду готовить</td><td>{Zrobię obiad.} — приготовлю</td></tr></table></section>
<section><h2>Как образуются пары</h2><table><tr><th>Способ</th><th>Примеры</th></tr><tr><td>приставка</td><td>{robić — zrobić}, {pisać — napisać}, {czytać — przeczytać}, {gotować — ugotować}, {płacić — zapłacić}, {uczyć się — nauczyć się}</td></tr><tr><td>другой суффикс</td><td>{kupować — kupić}, {dawać — dać}, {wracać — wrócić}, {otwierać — otworzyć}, {zapraszać — zaprosić}</td></tr><tr><td>другой корень</td><td>{brać — wziąć}, {mówić — powiedzieć}, {widzieć — zobaczyć}, {oglądać — obejrzeć}</td></tr></table></section>
<section><h2>Будущее от трудных глаголов</h2><table><tr><th>Глагол</th><th>Я</th><th>Ты</th><th>Они</th></tr><tr><td>wziąć — взять</td><td>{wezmę}</td><td>{weźmiesz}</td><td>{wezmą}</td></tr><tr><td>dać — дать</td><td>{dam}</td><td>{dasz}</td><td>{dadzą}</td></tr><tr><td>powiedzieć — сказать</td><td>{powiem}</td><td>{powiesz}</td><td>{powiedzą}</td></tr><tr><td>zacząć — начать</td><td>{zacznę}</td><td>{zaczniesz}</td><td>{zaczną}</td></tr><tr><td>wrócić — вернуться</td><td>{wrócę}</td><td>{wrócisz}</td><td>{wrócą}</td></tr></table></section>
<section><h2>Слова-подсказки</h2><p>Процесс и повторение: {zawsze} — всегда, {często} — часто, {codziennie} — ежедневно, {zwykle} — обычно, {długo} — долго, {przez godzinę} — в течение часа.</p><p>Результат: {już} — уже, {nagle} — вдруг, {w końcu} — наконец, {w godzinę} — за час, {raz} — однажды.</p><p>{Czytałam tę książkę przez tydzień i w końcu ją przeczytałam.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>После {zaczynać}, {kończyć}, {przestać} и {będę} — только несовершенный вид: {Zacząłem pracować.}, {Przestał palić.}</p><p>В запретах обычно тоже: {Nie otwieraj okna!}, но в просьбе {Otwórz okno!}</p><p>Приставки не всегда совпадают с русскими: «выучить» — {nauczyć się}, «посмотреть» фильм — {obejrzeć}, «позвонить» — {zadzwonić}.</p></div>`,
d:["Кто что сделал",[["Mama","Kuba, odrobiłeś już lekcje?","Куба, ты уже сделал уроки?"],["Kuba","Jeszcze nie. Odrabiam matematykę od godziny.","Ещё нет. Я уже час делаю математику."],["Mama","A kiedy skończysz?","А когда закончишь?"],["Kuba","Za chwilę. Potem przeczytam jeden rozdział i będę wolny.","Скоро. Потом прочитаю одну главу и буду свободен."],["Mama","Dobrze. Tata robił zakupy, ale nie kupił chleba.","Хорошо. Папа делал покупки, но не купил хлеб."],["Kuba","Znowu zapomniał? Pójdę do sklepu, chcesz?","Опять забыл? Схожу в магазин, хочешь?"],["Mama","Dziękuję. Weź parasol, zaczęło padać.","Спасибо. Возьми зонт, начался дождь."],["Kuba","Wezmę. Coś jeszcze kupić?","Возьму. Ещё что-нибудь купить?"],["Mama","Kup masło. Kiedy wrócisz, zjemy kolację.","Купи масло. Когда вернёшься, поужинаем."],["Kuba","A co ugotowałaś?","А что ты приготовила?"],["Mama","Jeszcze gotuję. Zobaczysz!","Ещё готовлю. Увидишь!"]]],
ex:[
["Найдите пару","Выберите глагол совершенного вида.",[
{q:"{czytać}",o:["przeczytać","napisać","czytywać"],e:"czytać — przeczytać."},
{q:"{brać}",o:["wziąć","wybierać","zabrać się"],e:"Другой корень: brać — wziąć."},
{q:"{kupować}",o:["kupić","wykupywać","sprzedać"],e:"Меняется суффикс."},
{q:"{mówić}",o:["powiedzieć","rozmawiać","opowiadać"],e:"mówić — powiedzieć."},
{q:"{oglądać}",o:["obejrzeć","wyglądać","widzieć"],e:"oglądać — obejrzeć."}]],
["Процесс или результат?","Выберите глагол.",[
{q:"Wczoraj cały wieczór ___ list.",o:["pisałam","napisałam","napiszę"],e:"cały wieczór — процесс."},
{q:"W końcu ___ ten list!",o:["napisałam","pisałam","piszę"],e:"w końcu — результат."},
{q:"Codziennie ___ gazetę.",o:["kupuję","kupię","kupiłem"],e:"Повторение — несовершенный вид."},
{q:"Zacząłem ___ polskiego.",o:["uczyć się","nauczyć się","nauczę się"],e:"После zacząć — несовершенный."},
{q:"Obiad jest gotowy. Mama już go ___.",o:["ugotowała","gotowała","gotuje"],e:"już и готовый обед — результат."}]],
["Будущее совершенное","Поставьте глагол в форму будущего.",[
{q:"Jutro (ja) ___ ci książkę. (dać)",a:["dam"],e:"ja dam."},
{q:"(Ja) ___ taksówkę. (wziąć)",a:["wezmę"],e:"ja wezmę."},
{q:"Kiedy (ty) ___ do domu? (wrócić)",a:["wrócisz"],e:"ty wrócisz."},
{q:"Oni ___ nam prawdę. (powiedzieć)",a:["powiedzą"],e:"oni powiedzą."},
{q:"Film ___ się o ósmej. (zacząć)",a:["zacznie"],e:"on zacznie."}]],
["От процесса к результату","Перепишите фразу целиком: действие закончено.",[
{q:"Robiłem zadanie. → Już…",a:["Już zrobiłem zadanie"],e:"robić — zrobić."},
{q:"Płaciła rachunek. → Już…",a:["Już zapłaciła rachunek"],e:"płacić — zapłacić."},
{q:"Oglądaliśmy film. → Już…",a:["Już obejrzeliśmy film"],e:"oglądać — obejrzeć."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Когда я вернусь, я приготовлю ужин.",w:["Kiedy wrócę, zrobię kolację."],e:"Оба действия завершены: wrócę, zrobię."},
{q:"Не открывай окно!",w:["Nie otwieraj okna!"],e:"Отрицание: несовершенный вид и родительный."},
{q:"Я уже прочитала эту книгу.",w:["Już przeczytałam tę książkę.","Przeczytałam już tę książkę."],e:"Результат: przeczytałam."}]]],
em:["Грамматика: вид глагола в рассказе","Прочитайте рассказ целиком и выберите глагол для каждого пропуска.",[
{q:"(1)",o:["wstał","wstawał","wstanie"],e:"Однократное действие в рассказе."},
{q:"(2)",o:["pił","wypił","wypije"],e:"Шло одновременно с другим: пока пил, зазвонил телефон."},
{q:"(3)",o:["zadzwonił","dzwonił","zadzwoni"],e:"nagle — вдруг: завершённое действие."},
{q:"(4)",o:["szukał","poszukał","znalazł"],e:"przez dwadzieścia minut — процесс."},
{q:"(5)",o:["znalazł","znajdował","znajdzie"],e:"w końcu — результат."},
{q:"(6)",o:["spóźnił się","spóźniał się","spóźnia się"],e:"Итог одного утра."}],
"Dzisiaj rano Adam (1)… o siódmej. Kiedy (2)… kawę, nagle (3)… telefon. Szef prosił, żeby przyjechał wcześniej. Adam przez dwadzieścia minut (4)… kluczy do samochodu i w końcu (5)… je w lodówce! Niestety i tak (6)… do pracy."],
v:["zrobić|сделать","napisać|написать","przeczytać|прочитать","kupić|купить","wziąć|взять","dać|дать","powiedzieć|сказать","zobaczyć|увидеть","obejrzeć|посмотреть (фильм)","zapłacić|заплатить","wrócić|вернуться","zacząć|начать","skończyć|закончить","zapomnieć|забыть","już|уже","jeszcze nie|ещё нет","nagle|вдруг","w końcu|наконец","zwykle|обычно","za chwilę|через минуту, сейчас"]},

{t:"Путешествие",g:"После урока Вы сможете купить билет, понять объявление на вокзале и рассказать о поездке.",
th:`<section><h2>Приставка показывает направление</h2><table><tr><th>Приставка</th><th>Смысл</th><th>Пешком</th><th>На транспорте</th></tr><tr><td>przy-</td><td>при-</td><td>{przyjść}</td><td>{przyjechać}</td></tr><tr><td>wy-</td><td>вы-, у-</td><td>{wyjść}</td><td>{wyjechać}</td></tr><tr><td>po-</td><td>по-</td><td>{pójść}</td><td>{pojechać}</td></tr><tr><td>do-</td><td>до-</td><td>{dojść}</td><td>{dojechać}</td></tr><tr><td>prze-</td><td>пере-, через</td><td>{przejść}</td><td>{przejechać}</td></tr><tr><td>w-, we-</td><td>в-</td><td>{wejść}</td><td>{wjechać}</td></tr><tr><td>od-</td><td>от-</td><td>{odejść}</td><td>{odjechać}</td></tr></table></section>
<section><h2>Пары видов</h2><p>Несовершенный вид — с -chodzić и -jeżdżać: {przychodzić — przyjść}, {wychodzić — wyjść}, {przyjeżdżać — przyjechać}, {wyjeżdżać — wyjechać}, {odjeżdżać — odjechać}.</p>
<p>Будущее: {przyjdę}, {przyjdziesz}; {wyjdę}; {pójdę}; {pojadę}, {pojedziesz}; {przyjadę}. Прошедшее: {przyszedł}, {przyszła}, {przyszli}; {pojechał}, {pojechała}, {pojechali}.</p></section>
<section><h2>Откуда и куда</h2><p>{wyjść z domu} — выйти из дома, {wejść do sklepu} — войти в магазин, {przejść przez ulicę} — перейти улицу, {wyjechać na urlop} — уехать в отпуск, {pojechać nad morze} — поехать на море, {w góry} — в горы, {za granicę} — за границу.</p><p>Где: {nad morzem}, {w górach}, {za granicą}.</p></section>
<section><h2>На вокзале</h2><p>{Poproszę bilet do Krakowa w obie strony.} — Билет в Краков туда и обратно. {w jedną stronę} — в одну сторону. {Z którego peronu odjeżdża pociąg?} — С какой платформы отходит поезд? {Pociąg jest opóźniony o dziesięć minut.} — Поезд опаздывает на десять минут. {Czy muszę się przesiadać?} — Мне нужно делать пересадку?</p>
<p>{przyjazd} — прибытие, {odjazd} — отправление, {przesiadka} — пересадка, {tor} — путь, {peron} — платформа, {bagaż} — багаж, {nocleg} — ночлег.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Pójść} — пойти, но прошедшее {poszedł}, {poszła} — без ó. «Уехать» и «выехать» — одно слово {wyjechać}.</p><p>Платформа состоит из путей: {peron drugi, tor czwarty}. Смотрите на оба числа.</p></div>`,
d:["Билет в Закопане",[["Wiktor","Dzień dobry. Poproszę bilet do Zakopanego na piątek rano.","Добрый день. Билет до Закопане на утро пятницы, пожалуйста."],["Kasjerka","W jedną stronę czy w obie?","В одну сторону или в обе?"],["Wiktor","W obie. Wracam w niedzielę wieczorem.","В обе. Возвращаюсь в воскресенье вечером."],["Kasjerka","Jest pociąg o szóstej czterdzieści, z przesiadką w Krakowie.","Есть поезд в шесть сорок, с пересадкой в Кракове."],["Wiktor","A coś bez przesiadki?","А без пересадки?"],["Kasjerka","O ósmej dziesięć. Przyjeżdża na miejsce o czternastej.","В восемь десять. Прибывает на место в четырнадцать."],["Wiktor","Wolę ten. Poproszę miejsce przy oknie.","Предпочитаю этот. Место у окна, пожалуйста."],["Kasjerka","Proszę bardzo. Sto osiemdziesiąt cztery złote.","Пожалуйста. Сто восемьдесят четыре злотых."],["Wiktor","Z którego peronu odjeżdża?","С какой платформы отправляется?"],["Kasjerka","Z peronu trzeciego. Proszę sprawdzić na tablicy.","С третьей платформы. Проверьте на табло."],["Wiktor","Dziękuję, do widzenia.","Спасибо, до свидания."]]],
ex:[
["Приставки","Выберите глагол по смыслу.",[
{q:"Muszę ___ z domu o siódmej.",o:["wyjść","wejść","przyjść"],e:"z domu — выйти."},
{q:"Goście ___ do nas wczoraj wieczorem.",o:["przyszli","wyszli","odeszli"],e:"do nas — пришли."},
{q:"Pociąg do Łodzi właśnie ___.",o:["odjechał","przyszedł","odeszła"],e:"Отправился: odjechał."},
{q:"Proszę uważać, kiedy pan ___ przez ulicę.",o:["przechodzi","wychodzi","dochodzi"],e:"przez ulicę — перейти."},
{q:"Czy można ___ do środka?",o:["wejść","wyjść","odejść"],e:"do środka — внутрь."}]],
["Прошедшее время","Поставьте глагол в прошедшее время.",[
{q:"Anna ___ do domu o ósmej. (przyjść)",a:["przyszła"],e:"ona przyszła."},
{q:"Rodzice ___ w góry. (pojechać)",a:["pojechali"],e:"oni pojechali."},
{q:"Marek ___ do sklepu. (pójść)",a:["poszedł"],e:"on poszedł, без ó."},
{q:"Koleżanki ___ z kina. (wyjść)",a:["wyszły"],e:"one wyszły."}]],
["Будущее время","Поставьте глагол в будущее время.",[
{q:"W sobotę (my) ___ nad morze. (pojechać)",a:["pojedziemy"],e:"my pojedziemy."},
{q:"Jutro (ja) ___ do ciebie. (przyjść)",a:["przyjdę"],e:"ja przyjdę."},
{q:"Kiedy państwo ___? (wyjechać)",a:["wyjadą"],e:"oni wyjadą."},
{q:"(Ty) ___ ze mną do parku? (pójść)",a:["pójdziesz"],e:"ty pójdziesz."}]],
["Объявления на вокзале","Прослушайте и выберите ответ.",[
{hear:"Pociąg do Gdańska odjedzie z toru drugiego przy peronie czwartym.",q:"С какой платформы?",o:["с четвёртой","со второй","с двадцать четвёртой"],e:"peron czwarty — четвёртая платформа, tor drugi — второй путь."},
{hear:"Pociąg z Katowic jest opóźniony o około dwadzieścia minut.",q:"Что случилось с поездом?",o:["опаздывает на 20 минут","отменён","отправится в 20:00"],e:"opóźniony — опаздывающий."},
{hear:"Uwaga, pociąg pospieszny do Szczecina został odwołany.",q:"Что с поездом в Щецин?",o:["его отменили","он прибывает","он задерживается"],e:"odwołany — отменённый."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Билет до Гданьска туда и обратно, пожалуйста.",w:["Poproszę bilet do Gdańska w obie strony."],e:"w obie strony — в обе стороны."},
{q:"С какой платформы отправляется поезд?",w:["Z którego peronu odjeżdża pociąg?"],e:"z + родительный."},
{q:"Летом мы поедем в горы.",w:["Latem pojedziemy w góry.","Pojedziemy latem w góry.","Pojedziemy w góry latem."],e:"в горы — w góry, в горах — w górach."}]]],
em:["Чтение: верните предложения на место","Из текста вынули предложения. Выберите, какое подходит к каждому пропуску. Одно лишнее. Ищите подсказки: местоимения, время, повтор темы. Варианты: A. Na szczęście hotel był blisko dworca. B. Padał deszcz i było bardzo zimno. C. Następnego dnia obudziło nas słońce. D. Mój brat nie lubi kawy.",[
{q:"Пропуск (1)",f:["A","B","C","D"],c:1,e:"Перед этим сказано о плохой погоде: «pogoda nas nie ucieszyła»."},
{q:"Пропуск (2)",f:["A","B","C","D"],c:0,e:"Дальше: «Doszliśmy tam w pięć minut»."},
{q:"Пропуск (3)",f:["A","B","C","D"],c:2,e:"Дальше начинается новый, хороший день."}],
"W maju pojechaliśmy z żoną do Zakopanego. Podróż trwała sześć godzin. Kiedy wysiedliśmy z pociągu, pogoda nas nie ucieszyła. (1)… Nie mieliśmy parasola, a nasze walizki były ciężkie. (2)… Doszliśmy tam w pięć minut, zjedliśmy gorącą zupę i poszliśmy spać. (3)… Zobaczyliśmy z okna góry i od razu wyszliśmy na długi spacer."],
v:["podróż|путешествие","przyjechać|приехать","wyjechać|уехать, выехать","pojechać|поехать","przyjść|прийти","wyjść|выйти","pójść|пойти","odjazd|отправление","przyjazd|прибытие","peron|платформа","tor|путь (рельсы)","przesiadka|пересадка","opóźniony|опаздывающий","odwołany|отменённый","w obie strony|туда и обратно","bagaż|багаж","walizka|чемодан","nad morzem|на море (где)","za granicą|за границей","nocleg|ночлег"]},

{t:"Аренда и ремонт",g:"После урока Вы сможете понять объявление об аренде, позвонить хозяину и вызвать мастера.",
th:`<section><h2>Объявление: сокращения</h2><table><tr><th>В тексте</th><th>Значение</th></tr><tr><td>{do wynajęcia}</td><td>сдаётся</td></tr><tr><td>{kawalerka}</td><td>однокомнатная квартира-студия</td></tr><tr><td>{czynsz}</td><td>квартплата</td></tr><tr><td>{kaucja}</td><td>залог</td></tr><tr><td>{media, opłaty według liczników}</td><td>коммунальные услуги, оплата по счётчикам</td></tr><tr><td>{umeblowane}</td><td>с мебелью</td></tr><tr><td>{od zaraz}</td><td>свободно сейчас</td></tr><tr><td>{bezpośrednio, bez pośredników}</td><td>от хозяина, без агентства</td></tr></table>
<p>{Wynająć mieszkanie} — и снять, и сдать. Чтобы не путаться: {wynajmuję komuś} (сдаю кому-то), {wynajmuję od kogoś} (снимаю у кого-то).</p></section>
<section><h2>Повелительное наклонение</h2><p>Форма «ты» получается из он-формы без окончания: robi — {rób!}, pisze — {pisz!}, idzie — {idź!}, czeka — {czekaj!} (от oni czekają), kupi — {kup!}.</p>
<table><tr><th>Кому</th><th>Форма</th><th>Пример</th></tr><tr><td>ty</td><td>основа</td><td>{Zadzwoń do hydraulika!}</td></tr><tr><td>my</td><td>-my</td><td>{Zadzwońmy!} — Давай позвоним!</td></tr><tr><td>wy</td><td>-cie</td><td>{Zadzwońcie!}</td></tr><tr><td>pan, pani</td><td>niech или proszę</td><td>{Niech pan zadzwoni.}, {Proszę zadzwonić.}</td></tr></table>
<p>Особые: {bądź} — будь, {miej} — имей, {weź} — возьми, {jedz} — ешь, {powiedz} — скажи, {daj} — дай.</p></section>
<section><h2>Который: связываем фразы</h2><p>{Który} согласуется с предметом в роде и числе, а падеж берёт из своей части предложения.</p><p>{To jest mieszkanie, które chcę wynająć.} {Szukam pokoju, w którym jest biurko.} {To pan, do którego dzwoniłem.} {Znam panią, która sprząta.}</p></section>
<section><h2>Что сломалось</h2><p>{Zepsuła się pralka.} — Сломалась стиральная машина. {Cieknie kran.} — Течёт кран. {Nie działa ogrzewanie.} — Не работает отопление. {Nie ma prądu.} — Нет электричества. {Zatkał się zlew.} — Засорилась раковина.</p><p>Мастера: {hydraulik} — сантехник, {elektryk} — электрик, {ślusarz} — слесарь. {Kiedy może pan przyjechać?} — Когда Вы можете приехать? {Ile będzie kosztowała naprawa?} — Сколько будет стоить ремонт?</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Naprawa} — починка вещи, {remont} — ремонт квартиры или дома. {Kran} — кран с водой, {prąd} — электрический ток.</p><p>{Czynsz} и {opłaty} часто указаны отдельно. Спросите прямо: {Czy opłaty są wliczone w cenę?} — Включена ли оплата услуг в цену?</p></div>`,
d:["Звонок по объявлению",[["Lidia","Dzień dobry, dzwonię w sprawie mieszkania na Mokotowie.","Добрый день, я звоню насчёт квартиры на Мокотове."],["Właściciel","Dzień dobry. Tak, jest jeszcze aktualne.","Добрый день. Да, ещё актуально."],["Lidia","Czy mieszkanie jest umeblowane?","Квартира с мебелью?"],["Właściciel","Tak, są meble, pralka i lodówka, którą kupiłem w tym roku.","Да, есть мебель, стиральная машина и холодильник, который я купил в этом году."],["Lidia","A ile wynoszą opłaty?","А сколько составляют платежи?"],["Właściciel","Wynajem trzy tysiące, do tego czynsz pięćset i prąd według licznika.","Аренда три тысячи, плюс квартплата пятьсот и электричество по счётчику."],["Lidia","Czy jest kaucja?","Есть залог?"],["Właściciel","Tak, w wysokości jednego miesiąca.","Да, в размере одного месяца."],["Lidia","Rozumiem. Kiedy mogę obejrzeć mieszkanie?","Понятно. Когда можно посмотреть квартиру?"],["Właściciel","Niech pani przyjedzie jutro o osiemnastej. Wyślę adres SMS-em.","Приезжайте завтра в восемнадцать. Пришлю адрес в SMS."],["Lidia","Świetnie, dziękuję. Do zobaczenia.","Отлично, спасибо. До встречи."]]],
ex:[
["Повелительное наклонение","Скажите это другу на «ты».",[
{q:"___ do właściciela! (zadzwonić)",a:["zadzwoń"],e:"zadzwoni → zadzwoń."},
{q:"___ klucze! (wziąć)",a:["weź"],e:"Особая форма: weź."},
{q:"___ chwilę! (poczekać)",a:["poczekaj"],e:"-aj у глаголов на -ać, -am."},
{q:"___ mi prawdę! (powiedzieć)",a:["powiedz"],e:"Особая форма: powiedz."},
{q:"Nie ___ tego okna! (otwierać)",a:["otwieraj"],e:"Запрет — несовершенный вид."}]],
["Вежливо","Выберите вежливую форму.",[
{q:"К мужчине: «Приезжайте завтра».",o:["Niech pan przyjedzie jutro.","Przyjedź jutro.","Niech pan przyjechać jutro."],e:"niech pan + третье лицо."},
{q:"К женщине: «Подождите, пожалуйста».",o:["Proszę poczekać.","Poczekaj.","Proszę poczekaj pani."],e:"proszę + инфинитив."},
{q:"Друзьям: «Давайте позвоним сантехнику».",o:["Zadzwońmy do hydraulika.","Zadzwońcie do hydraulika.","Zadzwonić do hydraulika."],e:"«Давайте» — форма на -my."}]],
["Który","Впишите нужную форму слова który.",[
{q:"To jest pralka, ___ się zepsuła.",a:["która"],e:"Именительный женского рода."},
{q:"Szukam mieszkania, ___ ma balkon.",a:["które"],e:"mieszkanie — средний род."},
{q:"To pan, u ___ mieszkam.",a:["którego"],e:"u + родительный."},
{q:"Podoba mi się pokój, w ___ jest duże okno.",a:["którym"],e:"w + предложный."},
{q:"To lampa, ___ kupiłam wczoraj.",a:["którą"],e:"Винительный женского рода."}]],
["Кого вызвать?","Выберите мастера или действие.",[
{q:"{Cieknie kran w łazience.}",o:["hydraulik","elektryk","fryzjer"],e:"Течёт кран — сантехник."},
{q:"{W całym mieszkaniu nie ma prądu.}",o:["elektryk","hydraulik","listonosz"],e:"Нет электричества — электрик."},
{q:"{Zgubiłem klucze i nie mogę otworzyć drzwi.}",o:["ślusarz","malarz","elektryk"],e:"Замки — слесарь."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Я звоню насчёт объявления.",w:["Dzwonię w sprawie ogłoszenia."],e:"w sprawie + родительный."},
{q:"В квартире не работает отопление.",w:["W mieszkaniu nie działa ogrzewanie.","Ogrzewanie nie działa w mieszkaniu."],e:"działać — работать (о технике)."},
{q:"Коммунальные услуги включены в цену?",w:["Czy opłaty są wliczone w cenę?"],e:"wliczony w cenę — включён в цену."}]]],
em:["Чтение: объявление об аренде","Прочитайте объявление и выберите ответ.",[
{q:"Ile razem trzeba zapłacić na początku za wynajem, czynsz i kaucję?",o:["5900 zł","2500 zł","3400 zł"],e:"2500 + 900 + 2500 = 5900."},
{q:"Kto może wynająć to mieszkanie?",o:["osoba bez zwierząt","rodzina z psem","palacz"],e:"«Bez zwierząt, tylko dla niepalących»."},
{q:"Od kiedy mieszkanie jest wolne?",o:["od pierwszego marca","od zaraz","od maja"],e:"«Dostępne od 1 marca»."},
{q:"Czego nie ma w mieszkaniu?",o:["zmywarki","pralki","windy w budynku"],e:"О посудомойке не сказано «есть»: «zmywarki brak»."}],
"Do wynajęcia dwupokojowe mieszkanie, 46 m², trzecie piętro z windą, Kraków, ulica Długa. Dostępne od 1 marca, minimum na rok. Mieszkanie jest umeblowane, w kuchni nowa lodówka i kuchenka (zmywarki brak), w łazience pralka. Cena: 2500 zł miesięcznie, czynsz 900 zł, prąd według licznika. Kaucja 2500 zł. Bez zwierząt, tylko dla niepalących. Bezpośrednio od właściciela."],
v:["wynająć|снять; сдать","do wynajęcia|сдаётся","właściciel|владелец","ogłoszenie|объявление","czynsz|квартплата","kaucja|залог","opłaty|платежи","prąd|электричество","ogrzewanie|отопление","umeblowany|с мебелью","pralka|стиральная машина","klucz|ключ","hydraulik|сантехник","zepsuć się|сломаться","działać|работать (о технике)","cieknąć|течь","naprawa|починка","remont|ремонт","w sprawie|по поводу","który|который"]},

{t:"Сравнения",g:"После урока Вы сможете сравнивать людей, вещи и города и говорить о погоде.",
th:`<section><h2>Больше, меньше: сравнительная степень</h2><table><tr><th>Способ</th><th>Пример</th></tr><tr><td>-szy</td><td>{nowy — nowszy}, {stary — starszy}, {tani — tańszy}, {młody — młodszy}</td></tr><tr><td>-ejszy после двух согласных</td><td>{ładny — ładniejszy}, {łatwy — łatwiejszy}, {zimny — zimniejszy}</td></tr><tr><td>-k-, -ok- выпадают</td><td>{wysoki — wyższy}, {niski — niższy}, {krótki — krótszy}, {szeroki — szerszy}</td></tr><tr><td>чередования</td><td>{drogi — droższy}, {długi — dłuższy}, {ciepły — cieplejszy}</td></tr><tr><td>bardziej + слово</td><td>{bardziej zmęczony}, {bardziej interesujący}</td></tr></table>
<p>Особые: {dobry — lepszy}, {zły — gorszy}, {duży — większy}, {mały — mniejszy}.</p></section>
<section><h2>Самый: naj-</h2><p>Приставка {naj-} к сравнительной степени: {najnowszy}, {najładniejszy}, {najlepszy}, {największy}. {To najstarsze miasto w regionie.} «Из» — {z} и родительный: {najlepszy z nas}.</p></section>
<section><h2>Чем: niż или od</h2><p>{Kraków jest starszy niż Łódź.} — после niż именительный. {Kraków jest starszy od Łodzi.} — после od родительный. {Jestem wyższy od ciebie}, но {wyższy niż ty}.</p><p>«Такой же, как» — {taki sam jak}. «Не такой… как» — {nie taki… jak}. «Чем… тем» — {im… tym…}: {Im więcej czytam, tym lepiej rozumiem.} «Гораздо» — {dużo} или {o wiele}: {o wiele tańszy}.</p></section>
<section><h2>Наречия и погода</h2><p>Наречие отвечает на вопрос «как»: {dobrze — lepiej — najlepiej}, {źle — gorzej}, {dużo — więcej}, {mało — mniej}, {szybko — szybciej}, {ciepło — cieplej}, {drogo — drożej}.</p>
<p>О погоде: {Jest ciepło.}, {Jest pochmurno.} — Облачно. {Pada deszcz.} — Идёт дождь. {Pada śnieg.} — Идёт снег. {Wieje wiatr.} — Дует ветер. {Świeci słońce.} — Светит солнце. {Jest minus pięć stopni.} — Минус пять градусов.</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>Нельзя смешивать: «bardziej lepszy» — ошибка. Либо суффикс, либо bardziej.</p><p>{Lepiej} — лучше (как?), {lepszy} — лучший, лучше (какой?): {Ten hotel jest lepszy}, но {Tu śpi się lepiej}.</p></div>`,
d:["Где жить лучше",[["Sylwia","Podobno chcesz się przeprowadzić do Gdańska?","Говорят, ты хочешь переехать в Гданьск?"],["Anton","Tak, myślę o tym. Jest mniejszy niż Warszawa i spokojniejszy.","Да, думаю об этом. Он меньше Варшавы и спокойнее."],["Sylwia","Ale pogoda jest tam gorsza. Częściej pada i wieje.","Но погода там хуже. Чаще дождь и ветер."],["Anton","Może i tak, ale powietrze jest czystsze. I jest morze!","Может, и так, но воздух чище. И там море!"],["Sylwia","A mieszkania? Są tańsze?","А квартиры? Они дешевле?"],["Anton","Trochę. Wynajem kosztuje o trzysta złotych mniej.","Немного. Аренда стоит на триста злотых меньше."],["Sylwia","W Warszawie łatwiej znaleźć pracę.","В Варшаве легче найти работу."],["Anton","To prawda, ale mogę pracować zdalnie.","Это правда, но я могу работать удалённо."],["Sylwia","No to masz najlepsze rozwiązanie!","Ну, тогда у тебя лучшее решение!"],["Anton","Im dłużej o tym myślę, tym bardziej chcę wyjechać.","Чем дольше об этом думаю, тем больше хочу уехать."]]],
ex:[
["Сравнительная степень","Поставьте прилагательное в сравнительную степень.",[
{q:"Mój brat jest ___ ode mnie. (stary)",a:["starszy"],e:"stary → starszy."},
{q:"Ta zupa jest ___ niż wczorajsza. (dobry)",a:["lepsza"],e:"dobry → lepszy, женский род: lepsza."},
{q:"Pociąg jest ___ od samolotu. (tani)",a:["tańszy"],e:"tani → tańszy."},
{q:"Zima w Suwałkach jest ___ niż we Wrocławiu. (zimny)",a:["zimniejsza"],e:"После двух согласных: -iejsza."},
{q:"Wisła jest ___ niż Odra. (długi)",a:["dłuższa"],e:"długi → dłuższy, женский род."},
{q:"Twoje mieszkanie jest ___ od mojego. (duży)",a:["większe"],e:"duży → większy, средний род."}]],
["Niż или od?","Выберите правильное продолжение.",[
{q:"Ola jest młodsza ___.",o:["od siostry","od siostra","niż siostry"],e:"od + родительный."},
{q:"Kawa jest droższa ___.",o:["niż herbata","niż herbaty","od herbata"],e:"niż + именительный."},
{q:"Mam taki sam telefon ___ ty.",o:["jak","niż","od"],e:"taki sam jak — такой же, как."},
{q:"Im szybciej jedziesz, ___ większe ryzyko.",o:["tym","niż","to"],e:"im… tym… — чем… тем…"}]],
["Прилагательное или наречие?","Выберите слово.",[
{q:"Dzisiaj czuję się ___.",o:["lepiej","lepszy","najlepszy"],e:"Как? — lepiej."},
{q:"To jest ___ film roku.",o:["najlepszy","najlepiej","lepiej"],e:"Какой? — najlepszy."},
{q:"Mów ___, proszę!",o:["wolniej","wolniejszy","wolny"],e:"Как? — wolniej."},
{q:"W tym sklepie jest ___.",o:["drożej","droższy","droga"],e:"Как? — drożej."}]],
["Прогноз погоды","Прослушайте и выберите ответ.",[
{hear:"Jutro na północy będzie padał deszcz, a na południu zaświeci słońce.",q:"Где завтра солнечно?",o:["на юге","на севере","везде"],e:"południe — юг, północ — север."},
{hear:"W nocy temperatura spadnie do minus siedmiu stopni.",q:"Какая температура ночью?",o:["−7 °C","−17 °C","+7 °C"],e:"minus siedmiu — после do нужен родительный."},
{hear:"W weekend będzie cieplej niż dzisiaj, ale pochmurno.",q:"Какими будут выходные?",o:["теплее, но облачно","холоднее и солнечно","теплее и солнечно"],e:"pochmurno — облачно."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Это самый красивый город в Польше.",w:["To najładniejsze miasto w Polsce."],e:"naj- + ładniejsze."},
{q:"Чем больше я говорю, тем лучше понимаю.",w:["Im więcej mówię, tym lepiej rozumiem."],e:"im… tym…"},
{q:"Этот дом гораздо дороже.",w:["Ten dom jest o wiele droższy."],e:"o wiele — гораздо."}]]],
em:["Грамматика: степени сравнения в тексте","Такое задание есть на экзамене B1. Прочитайте текст и выберите форму для каждого пропуска.",[
{q:"(1)",o:["większy","duży","najwięcej"],e:"Дальше стоит niż: нужна сравнительная степень."},
{q:"(2)",o:["tańsze","taniej","tani"],e:"mieszkania какие? — tańsze."},
{q:"(3)",o:["szybciej","szybszy","szybkie"],e:"dojeżdżam как? — szybciej."},
{q:"(4)",o:["najlepsza","najlepiej","dobrze"],e:"decyzja какая? — najlepsza."},
{q:"(5)",o:["tym","niż","więc"],e:"im… tym…"}],
"Rok temu przeprowadziliśmy się na wieś. Dom jest (1)… niż nasze stare mieszkanie, a ceny są tu niższe: mieszkania są (2)… niż w mieście. Do pracy dojeżdżam pociągiem (3)… niż wcześniej samochodem. Żona mówi, że to była (4)… decyzja w naszym życiu. Im dłużej tu mieszkamy, (5)… bardziej się z nią zgadzam."],
v:["lepszy|лучший, лучше","gorszy|худший, хуже","większy|больший, больше","mniejszy|меньший, меньше","tańszy|дешевле","droższy|дороже","starszy|старший, старше","młodszy|младший, моложе","niż|чем","taki sam jak|такой же, как","o wiele|гораздо","deszcz|дождь","śnieg|снег","wiatr|ветер","słońce|солнце","pochmurno|облачно","stopień|градус; степень","północ|север; полночь","południe|юг; полдень","powietrze|воздух"]},

{t:"Лично-мужская форма",g:"После урока Вы сможете правильно говорить о группах людей. В конце — контрольная за уровень A2.",
th:`<section><h2>Два множественных числа</h2><p>Польский делит всё на две группы: люди, среди которых есть хотя бы один мужчина ({oni}), и все остальные — женщины, дети, животные, предметы ({one}). От этого зависят прилагательное, глагол, местоимение и числительное.</p>
<table><tr><th></th><th>oni</th><th>one</th></tr><tr><td>указательное</td><td>{ci panowie}</td><td>{te panie}</td></tr><tr><td>прилагательное</td><td>{dobrzy lekarze}</td><td>{dobre lekarki}</td></tr><tr><td>глагол</td><td>{studenci pracowali}</td><td>{studentki pracowały}</td></tr><tr><td>числительное</td><td>{dwaj synowie}, {dwóch synów}</td><td>{dwie córki}</td></tr><tr><td>винительный</td><td>{Znam tych panów.}</td><td>{Znam te panie.}</td></tr></table></section>
<section><h2>Существительные</h2><table><tr><th>Окончание</th><th>Пример</th></tr><tr><td>-i, -y с чередованием</td><td>{student — studenci}, {sąsiad — sąsiedzi}, {Polak — Polacy}, {kolega — koledzy}, {kierowca — kierowcy}, {aktor — aktorzy}</td></tr><tr><td>-e после мягких и шипящих</td><td>{lekarz — lekarze}, {nauczyciel — nauczyciele}, {gość — goście}</td></tr><tr><td>-owie: родство, титулы</td><td>{syn — synowie}, {pan — panowie}, {ojciec — ojcowie}, {mąż — mężowie}</td></tr></table>
<p>Особые: {brat — bracia}, {człowiek — ludzie}, {rodzice}, {Rosjanin — Rosjanie}, {Ukrainiec — Ukraińcy}, {Białorusin — Białorusini}.</p></section>
<section><h2>Прилагательные</h2><p>Согласная перед окончанием меняется: {miły — mili}, {dobry — dobrzy}, {wysoki — wysocy}, {drogi — drodzy}, {młody — młodzi}, {bogaty — bogaci}, {duży — duzi}, {starszy — starsi}, {zmęczony — zmęczeni}, {mój — moi}, {nasz — nasi}, {który — którzy}, {jaki — jacy}.</p></section>
<section><h2>Винительный = родительный</h2><p>О мужчинах во множественном числе винительный совпадает с родительным: {Zapraszam moich kolegów.}, {Widzę wysokich studentów.} О женщинах — с именительным: {Zapraszam moje koleżanki.}</p></section>
<div class="trap"><h3>Ловушка для русскоговорящих</h3><p>{Dzieci} — группа one, даже если это мальчики: {Dzieci były zmęczone.}</p><p>С числами два способа: {Dwaj panowie przyszli} или {Dwóch panów przyszło}. Во втором глагол в единственном числе среднего рода, как после пяти.</p></div>`,
d:["Соседи по дому",[["Beata","Poznałeś już nowych sąsiadów?","Ты уже познакомился с новыми соседями?"],["Leon","Tak, bardzo mili ludzie. Przyjechali z Ukrainy.","Да, очень приятные люди. Приехали из Украины."],["Beata","Mają dzieci?","У них есть дети?"],["Leon","Dwóch synów i córkę. Chłopcy są już duzi, chodzą do liceum.","Два сына и дочь. Мальчики уже большие, ходят в лицей."],["Beata","A czym się zajmują rodzice?","А чем занимаются родители?"],["Leon","Oboje są lekarzami. Pracują w szpitalu na Bielanach.","Оба врачи. Работают в больнице на Белянах."],["Beata","Nasi poprzedni sąsiedzi byli strasznie głośni.","Наши прежние соседи были ужасно шумными."],["Leon","Pamiętam! Ci są spokojni i uprzejmi.","Помню! Эти спокойные и вежливые."],["Beata","Może zaprosimy ich na kawę?","Может, пригласим их на кофе?"],["Leon","Dobry pomysł. Zaprośmy też Nowaków z trzeciego piętra.","Хорошая идея. Пригласим и Новаков с третьего этажа."]]],
ex:[
["Oni или one?","Выберите местоимение для группы.",[
{q:"Anna, Ewa i Tomek",f:["oni","one"],c:0,e:"Есть мужчина — oni."},
{q:"matka i córka",f:["oni","one"],c:1,e:"Только женщины — one."},
{q:"dzieci",f:["oni","one"],c:1,e:"dzieci — всегда one."},
{q:"rodzice",f:["oni","one"],c:0,e:"rodzice — oni."},
{q:"psy i koty",f:["oni","one"],c:1,e:"Животные — one."}]],
["Прилагательные","Поставьте слово в лично-мужскую форму.",[
{q:"To są bardzo ___ ludzie. (miły)",a:["mili"],e:"ł → l: mili."},
{q:"Moi bracia są ___. (wysoki)",a:["wysocy"],e:"k → c: wysocy."},
{q:"To ___ lekarze. (dobry)",a:["dobrzy"],e:"r → rz: dobrzy."},
{q:"Panowie są ___. (zmęczony)",a:["zmęczeni"],e:"-ony → -eni."},
{q:"___ synowie już pracują. (nasz)",a:["nasi"],e:"nasz → nasi."}]],
["Существительные","Выберите множественное число.",[
{q:"{student}",o:["studenci","studenty","studentowie"],e:"t → ci."},
{q:"{Polak}",o:["Polacy","Polaki","Polakowie"],e:"k → cy."},
{q:"{brat}",o:["bracia","braty","bratowie"],e:"Особая форма."},
{q:"{pan}",o:["panowie","pany","pani"],e:"-owie."},
{q:"{człowiek}",o:["ludzie","człowieki","człowiekowie"],e:"Как в русском: люди."}]],
["Контрольная A2: формы","Поставьте слово в нужную форму.",[
{q:"Dziękuję ___ za pomoc. (pan)",a:["panu"],e:"dziękować + дательный."},
{q:"Jutro ___ do lekarza. (ja, pójść)",a:["pójdę"],e:"Будущее совершенное."},
{q:"Ten samochód jest ___ od mojego. (drogi)",a:["droższy"],e:"drogi → droższy."},
{q:"To jest sklep, w ___ kupiłam buty. (który)",a:["którym"],e:"w + предложный."},
{q:"Znam tych ___. (student)",a:["studentów"],e:"Винительный о мужчинах равен родительному."},
{q:"Boli ___ głowa. (ona)",a:["ją"],e:"boli kogo? — ją."}]],
["Контрольная A2: выбор","Выберите правильный вариант.",[
{q:"Wczoraj cały dzień ___ mieszkanie.",o:["sprzątałem","posprzątałem","posprzątam"],e:"cały dzień — процесс."},
{q:"Kobiety ___ na przystanku.",o:["czekały","czekali","czekało"],e:"Группа one: -ły."},
{q:"Czy ___ pan mówić głośniej?",o:["mógłby","mogłaby","mogłeś"],e:"Вежливо к мужчине."},
{q:"Pięciu mężczyzn ___ w biurze.",o:["pracuje","pracują","pracujemy"],e:"После числа — единственное число."},
{q:"Proszę o ___.",o:["pomoc","pomocy","pomocą"],e:"prosić o + винительный."},
{q:"Marek, nie ___ tego pić!",o:["możesz","powinna","mogła"],e:"Обращение на «ты»: nie możesz."}]],
["Соберите фразу","Нажимайте на слова по порядку.",[
{q:"Мои коллеги были очень вежливы.",w:["Moi koledzy byli bardzo uprzejmi."],e:"Всё в лично-мужской форме."},
{q:"Эти женщины работают в больнице.",w:["Te kobiety pracują w szpitalu.","W szpitalu pracują te kobiety."],e:"te, а не ci."},
{q:"У меня два брата.",w:["Mam dwóch braci."],e:"Винительный = родительный: dwóch braci."}]]],
em:["Чтение: контрольный текст A2","Прочитайте письмо и оцените утверждения.",[
{q:"Dorota pisze do koleżanki z dawnej pracy.",f:["TAK","NIE"],c:0,e:"«Brakuje mi naszych rozmów w biurze»."},
{q:"W nowej firmie pracują tylko kobiety.",f:["TAK","NIE"],c:1,e:"«Moi nowi koledzy» и «trzech informatyków»."},
{q:"Dorota zarabia teraz więcej.",f:["TAK","NIE"],c:0,e:"«Pensja jest wyższa»."},
{q:"Do pracy Dorota jeździ samochodem.",f:["TAK","NIE"],c:1,e:"«Jeżdżę metrem»."},
{q:"Dorota zaprasza Halinę do siebie w czerwcu.",f:["TAK","NIE"],c:0,e:"«Przyjedź do mnie w czerwcu»."}],
"Droga Halino! Od miesiąca pracuję w nowej firmie w Warszawie. Moi nowi koledzy są bardzo mili i zawsze mi pomagają. W naszym zespole jest trzech informatyków, dwie księgowe i ja. Pensja jest wyższa niż w Radomiu, ale życie też jest tu droższe. Mieszkam daleko od centrum, więc do pracy jeżdżę metrem. Brakuje mi naszych rozmów w biurze i wspólnych obiadów. Przyjedź do mnie w czerwcu! Pokażę ci miasto i pójdziemy do teatru. Napisz, kiedy masz urlop. Ściskam, Dorota"],
v:["ludzie|люди","człowiek|человек","sąsiad|сосед","sąsiedzi|соседи","bracia|братья","synowie|сыновья","panowie|господа, мужчины","koledzy|коллеги, приятели","chłopiec|мальчик","dziewczyna|девушка","dorosły|взрослый","uprzejmy|вежливый","głośny|громкий","zmęczony|усталый","spokojny|спокойный","szpital|больница","oboje|оба (мужчина и женщина)","zaprosić|пригласить","poznać|познакомиться; узнать","brakuje mi|мне не хватает"]}
];
