import type { LangCode } from '@/context/LanguageContext';

export interface GuideSection {
  heading: Record<LangCode, string>;
  paragraphs: Record<LangCode, string[]>;
}

export interface GuideItem {
  slug: string;
  category: Record<LangCode, string>;
  title: Record<LangCode, string>;
  excerpt: Record<LangCode, string>;
  readMinutes: number;
  publishedAt: string;
  updatedAt: string;
  author: Record<LangCode, string>;
  keyPoints: Record<LangCode, string[]>;
  sections: GuideSection[];
}

export const GUIDES: GuideItem[] = [
  {
    slug: 'xg-gol-beklentisi-nedir',
    category: { tr: 'İstatistik', en: 'Analytics', ru: 'Аналитика' },
    title: {
      tr: 'Futbolda xG (Gol Beklentisi) Nedir ve Nasıl Yorumlanır?',
      en: 'What Is Expected Goals (xG) in Football and How to Read It?',
      ru: 'Что такое xG (ожидаемые голы) в футболе и как его читать?',
    },
    excerpt: {
      tr: 'Gol beklentisi (xG) metriğinin şut kalitesini nasıl ölçtüğünü, tek maçlık şans faktörünü neden dengelediğini ve skor tablosundan farkını örneklerle öğrenin.',
      en: 'Learn how expected goals (xG) quantifies shot quality, separates finishing variance from chance creation, and complements final match scores.',
      ru: 'Разбираемся, как показатель ожидаемых голов (xG) оценивает качество ударов и помогает отличать качество моментов от реализации.',
    },
    readMinutes: 5,
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-17',
    author: {
      tr: 'LimonScore Editör Ekibi',
      en: 'LimonScore Editorial Team',
      ru: 'Редакция LimonScore',
    },
    keyPoints: {
      tr: [
        'xG her şuta 0 ile 1 arasında tarihsel gol olma olasılığı atar.',
        'Tek bir maçtaki yüksek xG farkı, uzun vadeli takım kalitesini skordan daha istikrarlı gösterebilir.',
        'xG yalnızca şut kalitesini ölçer; şuta dönüşmeyen tehlikeli ataklar bu hesaba girmez.',
      ],
      en: [
        'xG assigns every shot a probability between 0 and 1 based on historical conversion rates.',
        'Over multiple matches, xG difference tends to be a steadier indicator than raw scorelines alone.',
        'xG only evaluates shots taken; dangerous attacks without a shot are excluded.',
      ],
      ru: [
        'xG присваивает каждому удару вероятность гола от 0 до 1 на основе исторических данных.',
        'На дистанции разница xG часто точнее отражает силу команды, чем отдельные счета.',
        'Модель учитывает только нанесённые удары и не видит атаки без завершения.',
      ],
    },
    sections: [
      {
        heading: {
          tr: 'xG Hesaplamasında Hangi Değişkenler Kullanılır?',
          en: 'Which Variables Drive an xG Model?',
          ru: 'Какие факторы учитываются в модели xG?',
        },
        paragraphs: {
          tr: [
            'Gol beklentisi modelleri; şutun çekildiği mesafe, kaleye olan açı, topa vuruş şekli (ayak, kafa veya vole) ve hücumun türünü (açık oyun, duran top, kontra atak veya penaltı) birlikte değerlendirir.',
            'Gelişmiş modeller bunlara ek olarak şut anında kaleci konumu ve savunmacı baskısını da hesaba katar. Bu nedenle aynı mesafeden boş kaleye vurulan şut ile iki stoperin arasından atılan şut aynı xG değerini almaz.',
          ],
          en: [
            'Expected goals models combine shot distance, angle to goal, body part used, and attack context such as open play, set pieces, counter-attacks, or penalties.',
            'Advanced versions also include goalkeeper positioning and defender pressure. As a result, a clear chance from six yards carries a far higher xG value than a contested strike from the same spot.',
          ],
          ru: [
            'Модели ожидаемых голов учитывают дистанцию, угол удара, часть тела (нога или голова) и тип атаки: позиционное нападение, стандарт, контратака или пенальти.',
            'Более детальные модели добавляют позицию вратаря и давление защитников, поэтому свободный удар с ближней дистанции оценивается намного выше, чем удар под опекой.',
          ],
        },
      },
      {
        heading: {
          tr: 'Maç İstatistiklerinde xG Okurken Sık Yapılan Hatalar',
          en: 'Common Mistakes When Reading Match xG',
          ru: 'Частые ошибки при интерпретации xG',
        },
        paragraphs: {
          tr: [
            'İlk hata, bir maçtaki yüksek xG değerini mutlaka galibiyeti hak etmekle eşitlemektir. Öne geçen bir takım tempoyu düşürüp savunmaya çekildiğinde rakip çok sayıda düşük olasılıklı şutla toplam xG değerini yapay biçimde yükseltebilir.',
            'İkinci hata ise tek başına toplam şut sayısıyla xG değerini karıştırmaktır. Ceza sahası dışından atılan on adet 0.04 xG değerindeki şutun toplamı (0.40), tek bir penaltının (yaklaşık 0.76–0.79) yarısı kadar bile değildir.',
          ],
          en: [
            'A common pitfall is treating higher single-match xG as an automatic verdict on who deserved to win. A leading side often protects its margin while conceding several low-quality shots that inflate the trailing team’s cumulative figure.',
            'It is also misleading to equate shot volume with chance quality. Ten speculative attempts worth 0.04 xG each total 0.40 xG—well below a single penalty kick, which typically sits near 0.76–0.79.',
          ],
          ru: [
            'Первая ошибка — оценивать один матч исключительно по xG. Команда, ведущая в счёте, часто отходит в оборону и позволяет сопернику наносить множество дальних неопасных ударов.',
            'Вторая ошибка — путать количество ударов с качеством моментов. Десять попыток по 0.04 xG дают лишь 0.40 xG, что заметно ниже одного пенальти (около 0.76–0.79).',
          ],
        },
      },
    ],
  },
  {
    slug: 'futbol-dizilisleri-taktik-rehberi',
    category: { tr: 'Taktik', en: 'Tactics', ru: 'Тактика' },
    title: {
      tr: 'Modern Futbolda 4-3-3, 4-2-3-1 ve 3-5-2 Dizilişlerinin Farkları',
      en: 'Comparing 4-3-3, 4-2-3-1, and 3-5-2 Formations in Modern Football',
      ru: 'Сравнение схем 4-3-3, 4-2-3-1 и 3-5-2 в современном футболе',
    },
    excerpt: {
      tr: '2D saha dizilişlerinde sık gördüğünüz üç temel sistemin orta saha dengesini, kanat kullanımını ve pres tuzaklarını karşılaştırmalı olarak inceleyin.',
      en: 'A practical breakdown of how the three most common formations seen in 2D lineups shape midfield control, width, and pressing traps.',
      ru: 'Разбираем, как три популярные схемы из 2D-составов влияют на контроль центра поля, ширину атаки и прессинг.',
    },
    readMinutes: 6,
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-17',
    author: {
      tr: 'LimonScore Editör Ekibi',
      en: 'LimonScore Editorial Team',
      ru: 'Редакция LimonScore',
    },
    keyPoints: {
      tr: [
        '4-3-3 merkezde üçgen pas hatları ve yüksek ön alan presi için güçlü bir zemin sunar.',
        '4-2-3-1 çift ön libero ile geçiş savunmasını güvenceye alıp yaratıcı 10 numaraya alan açar.',
        '3-5-2 merkezi kalabalıklaştırır ve genişliği tamamen kanat beklerin koşularına bırakır.',
      ],
      en: [
        '4-3-3 encourages passing triangles and aggressive high pressing.',
        '4-2-3-1 secures transition defense with a double pivot while freeing a central playmaker.',
        '3-5-2 packs the midfield and relies on wing-backs for attacking width.',
      ],
      ru: [
        '4-3-3 формирует треугольники в центре и удобна для высокого прессинга.',
        '4-2-3-1 защищает переходы через пару опорников и освобождает атакующего хавбека.',
        '3-5-2 насыщает центр поля и требует высокой работоспособности латералей.',
      ],
    },
    sections: [
      {
        heading: {
          tr: 'Kağıt Üzerindeki Diziliş ile Saha İçi Şekil Aynı Değildir',
          en: 'Starting Shape vs. In-Possession Structure',
          ru: 'Стартовая схема и структура во владении',
        },
        paragraphs: {
          tr: [
            'Maç öncesi 2D diziliş ekranları takımların başlangıç rol dağılımını gösterir. Ancak modern futbolda bir takım topa sahipken 3-2-5 düzenine geçerken topu kaybettiğinde 4-4-2 veya 4-1-4-1 bloğuna dönebilir.',
            'Bu yüzden dizilişi değerlendirirken yalnızca rakamlara değil, beklerin merkeze mi yoksa çizgiye mi koştuğuna ve forvetin bağlantı oyununa ne kadar katıldığına dikkat etmek gerekir.',
          ],
          en: [
            'Pre-match 2D lineup boards show a team’s nominal starting positions. In practice, sides frequently morph into a 3-2-5 shape with the ball and settle into a 4-4-2 or 4-1-4-1 defensive block without it.',
            'Evaluating a formation accurately means tracking where full-backs move during build-up and whether midfielders rotate wide or stay anchored centrally.',
          ],
          ru: [
            'Предматчевые 2D-схемы показывают номинальную расстановку. Во время игры команда может перестраиваться на 3-2-5 в атаке и защищаться блоком 4-4-2 или 4-1-4-1.',
            'Чтобы точно понимать замысел тренера, важно следить за позицией крайних защитников в розыгрыше и ролью полузащитников без мяча.',
          ],
        },
      },
      {
        heading: {
          tr: 'Hangi Sistem Hangi Kadro Profiline Uyar?',
          en: 'Matching Formations to Squad Profiles',
          ru: 'Какой состав подходит под каждую схему?',
        },
        paragraphs: {
          tr: [
            '4-3-3, atletik kenar forvetlere ve geniş alanı kontrol edebilen tek bir savunma önü oyuncusuna sahip kadrolarda parlar. 4-2-3-1 ise savunmadan çıkışta iki pasör orta saha kullanıp rakip stoperlerin arasındaki boşluğa 10 numara yerleştirmek isteyen takımlar için idealdir.',
            '3-5-2 sisteminde ise savunma üçlüsünün kenar stoperleri çabuk olmalı, kanat bekler doksan dakika boyunca hem savunma hem hücum çizgisini taşıyabilmelidir.',
          ],
          en: [
            '4-3-3 thrives with dynamic wide forwards and a disciplined holding midfielder who can cover space. 4-2-3-1 suits teams preferring two balanced pivot players supporting a creative number 10 between the lines.',
            'In a 3-5-2, outside center-backs need recovery speed to defend wide channels, while wing-backs carry dual responsibility across both flanks for the full 90 minutes.',
          ],
          ru: [
            'Схема 4-3-3 эффективна при быстрых вингерах и надёжном опорнике. 4-2-3-1 подходит командам, которые строят выход из обороны через двух опорных полузащитников и используют «десятку» между линиями.',
            'В 3-5-2 крайние центральные защитники должны обладать скоростью для страховки флангов, а латерали отвечают за всю бровку от обороны до атаки.',
          ],
        },
      },
    ],
  },
  {
    slug: 'ofsayt-ve-var-kurallari-rehberi',
    category: { tr: 'Kurallar', en: 'Rules', ru: 'Правила' },
    title: {
      tr: 'Ofsayt, Yarı Otomatik Teknoloji ve VAR Müdahale Protokolü',
      en: 'Offside Rules, Semi-Automated Technology, and VAR Intervention Protocol',
      ru: 'Правило офсайда, полуавтоматическая система и протокол VAR',
    },
    excerpt: {
      tr: 'VAR sisteminin hangi dört durumda devreye girdiğini, aktif/pasif ofsayt ayrımını ve yarı otomatik ofsayt çizgilerinin çalışma mantığını sade dille öğrenin.',
      en: 'Understand the four match situations where VAR can intervene, active versus passive offside decisions, and how semi-automated offside lines work.',
      ru: 'Краткий гид по четырём случаям вмешательства VAR, активному и пассивному офсайду и принципу полуавтоматической фиксации положения вне игры.',
    },
    readMinutes: 5,
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-17',
    author: {
      tr: 'LimonScore Editör Ekibi',
      en: 'LimonScore Editorial Team',
      ru: 'Редакция LimonScore',
    },
    keyPoints: {
      tr: [
        'VAR yalnızca dört kategoride devreye girer: gol, penaltı, doğrudan kırmızı kart ve yanlış oyuncu kimliği.',
        'Sarı kartlar, kornerler ve orta sahadaki sıradan fauller VAR inceleme kapsamı dışındadır.',
        'Kendi yarı sahasından çıkan, taçtan veya kornerden doğrudan top alan oyuncu ofsayta düşmez.',
      ],
      en: [
        'VAR only reviews four areas: goals, penalties, direct red cards, and mistaken identity.',
        'Yellow cards, corner awards, and standard fouls are outside VAR jurisdiction.',
        'No offside applies in a player’s own half, directly from a throw-in, corner kick, or goal kick.',
      ],
      ru: [
        'VAR проверяет только четыре ситуации: голы, пенальти, прямые красные карточки и ошибочную идентификацию игрока.',
        'Жёлтые карточки, угловые и обычные фолы не входят в компетенцию VAR.',
        'Офсайд не фиксируется на своей половине поля, а также напрямую с аута, углового или удара от ворот.',
      ],
    },
    sections: [
      {
        heading: {
          tr: 'Açık ve Bariz Hata Eşiği Ne Anlama Gelir?',
          en: 'What Does "Clear and Obvious Error" Mean?',
          ru: 'Что означает «явная и очевидная ошибка»?',
        },
        paragraphs: {
          tr: [
            'VAR hakeminin görevi sahadaki orta hakemin yerini almak değil, sonucu doğrudan etkileyen ciddi bir gözden kaçırma olduğunda uyarı göndermektir. Öznel faul pozisyonlarında son karar her zaman saha kenarı monitörünü izleyen orta hakeme aittir.',
            'Ofsayt ve çizgi ihlalleri gibi nesnel durumlarda ise video kontrolü daha kesin kanıt sunduğundan inceleme doğrudan olgusal karara dayanır.',
          ],
          en: [
            'Video assistant referees are instructed not to re-referee subjective moments. They notify the on-field official only when a match-changing decision appears clearly wrong or missed. Final authority on subjective calls stays with the referee.',
            'For factual decisions—such as exact offside positions or whether a foul occurred inside the penalty area—video evidence is applied directly without subjective interpretation.',
          ],
          ru: [
            'Задача VAR — не заменять главного арбитра, а сигнализировать только о серьёзных пропущенных моментах. Окончательное решение по субъективным фолам всегда остаётся за судьёй на поле.',
            'В фактических эпизодах, таких как линия офсайда или место нарушения в штрафной площади, видеоповтор применяется напрямую как объективное доказательство.',
          ],
        },
      },
      {
        heading: {
          tr: 'Aktif Oyuna Müdahale Kriterleri',
          en: 'When Does an Offside Position Become an Offense?',
          ru: 'Когда офсайд считается нарушением?',
        },
        paragraphs: {
          tr: [
            'Ofsayt pozisyonunda bulunmak tek başına ihlal sayılmaz. Oyuncunun ceza alması için topa dokunması, rakibin görüş açısını kapatması, ikili mücadeleye girmesi veya direkten/kaleciden dönen toptan avantaj sağlaması gerekir.',
          ],
          en: [
            'Simply standing in an offside position is not an infraction. It becomes an offense only when the player plays the ball, obstructs an opponent’s line of vision, challenges for the ball, or gains an advantage from a rebound or deflection.',
          ],
          ru: [
            'Само по себе нахождение в положении вне игры не является нарушением. Нарушение фиксируется, когда игрок касается мяча, перекрывает обзор сопернику, вступает в борьбу или получает преимущество от отскока.',
          ],
        },
      },
    ],
  },
  {
    slug: 'puan-durumu-ve-averaj-kurallari',
    category: { tr: 'Lig Sistemi', en: 'Standings', ru: 'Таблицы' },
    title: {
      tr: 'Lig Puan Durumlarında Eşitlik Bozma ve Averaj Kuralları Nasıl İşler?',
      en: 'How League Tiebreakers and Goal Difference Rules Work',
      ru: 'Как работают правила равенства очков и разницы мячей в таблицах?',
    },
    excerpt: {
      tr: 'İkili averaj ile genel averaj arasındaki farkı, büyük Avrupa liglerinin puan eşitliğinde izlediği sıralama ölçütlerini ve lig tablosu kısaltmalarını öğrenin.',
      en: 'Understand the difference between head-to-head and overall goal difference tiebreakers across major football leagues, plus common table abbreviations.',
      ru: 'Разбираемся в отличиях личных встреч от общей разницы мячей в ведущих лигах Европы и расшифровываем обозначения в таблицах.',
    },
    readMinutes: 4,
    publishedAt: '2026-12-13',
    updatedAt: '2026-12-17',
    author: {
      tr: 'LimonScore Editör Ekibi',
      en: 'LimonScore Editorial Team',
      ru: 'Редакция LimonScore',
    },
    keyPoints: {
      tr: [
        'İngiltere Premier League ve Bundesliga önce genel gol averajına bakar.',
        'La Liga, Serie A ve Süper Lig gibi liglerde sezon sonunda iki takım eşitse önce ikili averaj uygulanır.',
        'Sezon ortasında geçici tablolar çoğunlukla genel averaj üzerinden gösterilir.',
      ],
      en: [
        'The Premier League and Bundesliga prioritize overall goal difference.',
        'La Liga, Serie A, and Süper Lig apply head-to-head records between tied teams at season’s end.',
        'Mid-season tables typically display overall goal difference before head-to-head fixtures conclude.',
      ],
      ru: [
        'АПЛ и Бундеслига в первую очередь используют общую разницу забитых и пропущенных мячей.',
        'В Ла Лиге, Серии А и Суперлиге Турции при равенстве очков учитываются личные встречи.',
        'По ходу сезона промежуточные таблицы обычно ранжируются по общей разнице мячей.',
      ],
    },
    sections: [
      {
        heading: {
          tr: 'Genel Averaj vs. İkili Averaj',
          en: 'Overall Goal Difference vs. Head-to-Head',
          ru: 'Общая разница мячей против личных встреч',
        },
        paragraphs: {
          tr: [
            'Genel averaj, takımın sezon boyunca attığı toplam golden yediği toplam golün çıkarılmasıyla bulunur ve her maçın skor katkısını eşit önemde tutar.',
            'İkili averajda ise puanı eşit olan takımların kendi aralarında oynadıkları maçlardaki puanlar ve gol farkı dikkate alınır; bu kural şampiyonluk ve küme düşme yarışındaki doğrudan düelloları daha kritik hale getirir.',
          ],
          en: [
            'Overall goal difference subtracts total goals conceded from total goals scored across the entire season, rewarding consistent attacking and defensive margins against every opponent.',
            'Head-to-head systems isolate the matches played directly between the tied clubs, making direct title or relegation clashes carry heightened importance.',
          ],
          ru: [
            'Общая разница мячей считается как разница всех забитых и пропущенных голов за сезон, поощряя стабильную игру против любого соперника.',
            'Система личных встреч оценивает только очные матчи команд с одинаковым числом очков, повышая цену ключевых дуэлей в борьбе за титул или выживание.',
          ],
        },
      },
      {
        heading: {
          tr: 'Tablo Kısaltmaları Rehberi',
          en: 'Reading Common Standings Columns',
          ru: 'Расшифровка колонок турнирной таблицы',
        },
        paragraphs: {
          tr: [
            'O (Oynanan), G (Galibiyet), B (Beraberlik), M (Mağlubiyet), A/AG (Atılan Gol), Y/YG (Yenilen Gol), AV (Averaj) ve P (Puan) sütunları bir takımın sezon performansını özetler. Son beş maçlık form şeridi ise uzun sezon ortalamasından ziyade güncel ritmi gösterir.',
          ],
          en: [
            'Standard columns cover Played (P/MP), Won (W), Drawn (D), Lost (L), Goals For (GF), Goals Against (GA), Goal Difference (GD), and Points (PTS). A five-match form strip helps distinguish recent momentum from season-long averages.',
          ],
          ru: [
            'Основные столбцы включают И (игры), В (победы), Н (ничьи), П (поражения), З (забитые голы), Пр (пропущенные), РМ (разница мячей) и О (очки). Серия из последних пяти матчей отражает текущую форму команды.',
          ],
        },
      },
    ],
  },
  {
    slug: 'avrupa-kupalari-lig-asamasi-formati',
    category: { tr: 'Turnuvalar', en: 'Competitions', ru: 'Турниры' },
    title: {
      tr: 'Avrupa Kupalarında 36 Takımlı Lig Aşaması Formatı Nasıl Çalışır?',
      en: 'How the 36-Team European League Phase Format Works',
      ru: 'Как работает формат общего этапа еврокубков на 36 команд?',
    },
    excerpt: {
      tr: 'Klasik 4 takımlı grupların yerine geçen tek puan tablosu sisteminde eleme eşleşmeleri, doğrudan son 16 bileti ve play-off turu kurallarını inceleyin.',
      en: 'A clear guide to the single-table league phase that replaced traditional four-team groups, covering direct round-of-16 slots and knockout play-offs.',
      ru: 'Разбираем единую таблицу общего этапа вместо классических групп: прямые путёвки в 1/8 финала, стыковой раунд и распределение соперников.',
    },
    readMinutes: 5,
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-17',
    author: {
      tr: 'LimonScore Editör Ekibi',
      en: 'LimonScore Editorial Team',
      ru: 'Редакция LimonScore',
    },
    keyPoints: {
      tr: [
        '36 takım tek bir genel puan tablosunda sıralanır.',
        'İlk 8 sıradaki ekipler doğrudan son 16 turuna yükselir.',
        '9 ile 24. sıralar arasındaki takımlar çift maçlı play-off oynar; 25–36 arası elenir.',
      ],
      en: [
        'All 36 clubs compete in one shared league table.',
        'The top 8 clubs advance directly to the round of 16.',
        'Teams finishing 9th to 24th contest two-legged play-offs, while 25th to 36th are eliminated.',
      ],
      ru: [
        'Все 36 клубов располагаются в одной общей турнирной таблице.',
        'Первые 8 команд выходят напрямую в 1/8 финала.',
        'Команды с 9-го по 24-е место играют стыковые матчи, места 25–36 завершают выступление.',
      ],
    },
    sections: [
      {
        heading: {
          tr: 'Maç Sayısı ve Kura Dengesi',
          en: 'Match Count and Draw Balance',
          ru: 'Количество матчей и баланс жеребьёвки',
        },
        paragraphs: {
          tr: [
            'Lig aşamasında takımlar farklı torbalardan belirlenen sekiz ayrı rakiple (Şampiyonlar Ligi ve Avrupa Ligi’nde dördü içeride, dördü deplasmanda) karşılaşır. Böylece grup maçlarına kıyasla daha fazla farklı stil ve ülkeden eşleşme ortaya çıkar.',
            'Üstelik her gol averajı doğrudan 36 takımlı sırayı etkilediği için son haftaya kadar hem ilk 8 hem de ilk 24 yarışı canlı kalır.',
          ],
          en: [
            'In the league phase, clubs face eight distinct opponents drawn from seeded pots—four at home and four away in the Champions League and Europa League—creating broader tactical variety than repeat group rematches.',
            'Because goal difference affects position across all 36 teams, both the top-8 cutoff and the 24th-place survival line typically remain competitive until the final matchday.',
          ],
          ru: [
            'На общем этапе команды проводят матчи против восьми разных соперников из разных корзин (четыре дома и четыре на выезде в ЛЧ и ЛЕ), что повышает разнообразие противостояний.',
            'Поскольку разница мячей влияет на общую таблицу из 36 клубов, интрига вокруг топ-8 и 24-го места часто сохраняется до последнего тура.',
          ],
        },
      },
      {
        heading: {
          tr: 'Seri Başlık ve Eleme Ağacı Avantajı',
          en: 'Seeding Advantage in the Knockout Bracket',
          ru: 'Преимущество посева в сетке плей-офф',
        },
        paragraphs: {
          tr: [
            'Lig aşamasını daha yukarıda bitiren kulüpler yalnızca doğrudan üst tur avantajı değil, eleme ağacında da daha dengeli eşleşme ve rövanş maçını kendi sahasında oynama şansı yakalar.',
          ],
          en: [
            'Finishing higher in the league phase does more than bypass play-offs: top seeds are paired into opposite sides of the knockout bracket and earn home-leg advantage in decisive ties.',
          ],
          ru: [
            'Высокое место в общей таблице даёт не только прямой выход в 1/8 финала, но и более выгодную позицию в сетке плей-офф, включая право ответного матча дома.',
          ],
        },
      },
    ],
  },
  {
    slug: 'mac-istatistiklerini-dogru-okuma',
    category: { tr: 'Analiz Rehberi', en: 'Analysis Guide', ru: 'Гид по анализу' },
    title: {
      tr: 'Skorun Ötesi: Topa Sahip Olma, Şut ve Pas İstatistiklerini Okuma',
      en: 'Beyond the Scoreline: Reading Possession, Shots, and Passing Stats',
      ru: 'Не только счёт: как правильно читать владение мячом, удары и пасы',
    },
    excerpt: {
      tr: 'Maç merkezindeki topa sahip olma yüzdesi, isabetli şut, korner ve kart sayılarını bağlamından koparmadan yorumlamanın pratik yolları.',
      en: 'Practical tips for interpreting possession percentages, shots on target, corners, and cards inside a match center without falling for surface-level myths.',
      ru: 'Практические советы, как анализировать владение, удары в створ, угловые и карточки в матч-центре с учётом контекста игры.',
    },
    readMinutes: 4,
    publishedAt: '2026-12-15',
    updatedAt: '2026-12-17',
    author: {
      tr: 'LimonScore Editör Ekibi',
      en: 'LimonScore Editorial Team',
      ru: 'Редакция LimonScore',
    },
    keyPoints: {
      tr: [
        'Yüksek topa sahip olma her zaman hücum üstünlüğü anlamına gelmez; erken gol yiyen takımlar topu daha fazla tutabilir.',
        'İsabetli şut oranı ve ceza sahası içi etkinlik, toplam şut sayısından daha anlamlıdır.',
        'Olay zaman çizelgesindeki kırmızı kart ve erken değişiklikler tüm maç istatistiklerini kırar.',
      ],
      en: [
        'High possession does not always equal attacking dominance—trailing teams frequently hold more of the ball.',
        'Shot accuracy and box entries tell a clearer story than raw shot counts.',
        'Red cards and early substitutions dramatically skew full-match statistical totals.',
      ],
      ru: [
        'Высокий процент владения не гарантирует преимущество в атаке: проигрывающая команда часто чаще держит мяч.',
        'Точность ударов и входы в штрафную важнее простого количества попыток.',
        'Удаления и ранние замены резко меняют статистику всего матча.',
      ],
    },
    sections: [
      {
        heading: {
          tr: 'Oyun Durumu Etkisi (Game State)',
          en: 'Accounting for Game State',
          ru: 'Учёт игрового сценария',
        },
        paragraphs: {
          tr: [
            'Bir istatistik tablosuna bakmadan önce mutlaka gollerin dakikasına göz atın. 10. dakikada 1-0 öne geçen bir takımın %38 topla oynayarak maçı rahat kazanması savunma disiplini ve geçiş verimliliğinin işaretidir.',
            'Benzer şekilde, 25. dakikada kırmızı kart gören bir ekibin ikinci yarıdaki düşük şut ve pas isabeti sayıları olağan takım performansını yansıtmaz.',
          ],
          en: [
            'Before evaluating a box score, check when each goal occurred. A club scoring in the 10th minute and winning with 38% possession may simply have executed a disciplined defensive block and sharp counter-attacks.',
            'Likewise, an early red card reshapes the remaining minutes so heavily that raw pass and shot totals no longer represent a typical eleven-versus-eleven matchup.',
          ],
          ru: [
            'Перед анализом статистики всегда проверяйте минуты забитых мячей. Команда, открывшая счёт на 10-й минуте и победившая с 38% владения, могла осознанно выбрать компактную оборону.',
            'Аналогично, раннее удаление настолько искажает цифры владения и ударов, что они перестают отражать обычную силу команд в формате 11 на 11.',
          ],
        },
      },
      {
        heading: {
          tr: 'Bütünsel Değerlendirme Kontrol Listesi',
          en: 'A Quick Match Reading Checklist',
          ru: 'Короткий чек-лист разбора матча',
        },
        paragraphs: {
          tr: [
            'Tek bir metriğe dayanmak yerine şu üç soruyu birlikte sorun: İlk gol ne zaman geldi? İsabetli şutlar hangi bölümlerde yoğunlaştı? Duran toplar (korner, serbest vuruş) ve disiplin kartları oyunu nasıl kırdı? Bu yaklaşım skorun arkasındaki hikayeyi çok daha net görmenizi sağlar.',
          ],
          en: [
            'Instead of leaning on a single figure, combine three checks: when the opening goal shifted momentum, which team produced higher-quality shots on target, and how set pieces or cards altered rhythm. Together they reveal the story behind the final score.',
          ],
          ru: [
            'Оценивайте матч комплексно: когда был забит первый гол, какая команда создавала более опасные удары в створ и как стандарты или карточки изменили темп игры. Такой подход показывает реальную картину встречи.',
          ],
        },
      },
    ],
  },
  {
    "slug": "ppda-ve-pres-yogunlugu-nedir",
    "category": {
      "tr": "İstatistik",
      "en": "Analytics",
      "ru": "Аналитика"
    },
    "title": {
      "tr": "PPDA Nedir? Futbolda Pres Yoğunluğu Nasıl Ölçülür?",
      "en": "What Is PPDA? How Pressing Intensity Is Measured in Football",
      "ru": "Что такое PPDA? Как измеряется интенсивность прессинга в футболе"
    },
    "excerpt": {
      "tr": "PPDA metriğinin savunma aksiyonu başına izin verilen pas sayısını nasıl ölçtüğünü, düşük değerin neden agresif pres anlamına geldiğini ve oyun senaryosunun etkisini inceleyin.",
      "en": "Learn how PPDA tracks passes allowed per defensive action, why lower values signal aggressive pressing, and how game state affects interpretation.",
      "ru": "Разбираем, как PPDA считает число передач соперника на одно оборонительное действие и почему этот показатель важно читать в контексте игры."
    },
    "readMinutes": 6,
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "author": {
      "tr": "LimonScore Editör Ekibi",
      "en": "LimonScore Editorial Team",
      "ru": "Редакция LimonScore"
    },
    "keyPoints": {
      "tr": [
        "PPDA, rakip takımın kendi sahasından yaptığı pasların savunma aksiyonlarına bölünmesiyle hesaplanır.",
        "Düşük PPDA yüksek ve agresif ön alan presine, yüksek PPDA ise daha sabırlı ve geride bekleyen bloğa işaret eder.",
        "Tek başına maç skoru vermez; topa sahip olma oranı ve maç içindeki skor durumu ile birlikte okunmalıdır.",
        "En sağlıklı karşılaştırma, tek bir maç yerine en az 5-10 maçlık sezon ortalamaları üzerinden yapılır."
      ],
      "en": [
        "PPDA divides opponent passes in their defensive build-up zone by the pressing team's defensive actions.",
        "A lower PPDA indicates aggressive high pressing, whereas a higher PPDA reflects a more compact mid or low block.",
        "PPDA never measures defensive quality alone; it should be paired with possession share and score state.",
        "Multi-match averages across 5 to 10 games are far more reliable than single-fixture snapshots."
      ],
      "ru": [
        "PPDA рассчитывается как отношение передач соперника в зоне розыгрыша к числу оборонительных действий команды.",
        "Низкий PPDA говорит об агрессивном высоком прессинге, высокий — о более выжидательной игре блоком.",
        "Метрику нужно рассматривать вместе с процентом владения мячом и текущим счетом в матче.",
        "Наиболее объективные выводы дают средние значения на дистанции от 5 до 10 матчей."
      ]
    },
    "sections": [
      {
        "heading": {
          "tr": "PPDA Formülü ve Ölçülen Alan",
          "en": "The PPDA Formula and Measurement Zone",
          "ru": "Формула PPDA и зона измерения"
        },
        "paragraphs": {
          "tr": [
            "PPDA (Passes Allowed Per Defensive Action), rakip takımın oyun kurulum bölgesinde yaptığı pas sayısının, pres yapan takımın aynı bölgede gerçekleştirdiği müdahale sayısına bölünmesiyle elde edilir. Hesaplamada genellikle rakip kaleye yakın yaklaşık %60'lık saha bölgesi dikkate alınır; savunma aksiyonlarına ise top kapma, pas arası, başarısız ikili mücadele girişimleri ve yapılan fauller dâhil edilir.",
            "Örneğin rakip bu alanda 60 pas tamamlamış ve pres yapan takım 10 savunma aksiyonu üretmişse PPDA değeri 6.0 olur. Bu değerin 4 veya 5 civarına inmesi rakibin neredeyse her birkaç pasta bir baskıya uğradığını, 15'in üzerine çıkması ise takımın topun arkasında beklemeyi tercih ettiğini gösterir."
          ],
          "en": [
            "PPDA (Passes Allowed Per Defensive Action) divides the number of passes completed by the opponent in their build-up area by the defensive actions recorded by the defending side in that same zone. Analysts typically track the final 60 percent of the pitch away from the defending goal, counting tackles, interceptions, challenges, and fouls as defensive actions.",
            "If an opponent completes 60 passes in that zone while the pressing team records 10 defensive actions, the PPDA equals 6.0. Figures around 4 to 6 reflect relentless pressure on the ball, while numbers above 15 generally represent a patient team choosing to hold shape deeper."
          ],
          "ru": [
            "PPDA (Passes Allowed Per Defensive Action) показывает, сколько передач соперник успевает сделать в зоне начала атаки до того, как обороняющаяся команда выполнит отбор, перехват, попытку единоборства или фол. Обычно учитывается зона, охватывающая около 60% поля ближе к воротам соперника.",
            "Если соперник выполнил 60 передач, а прессингующая команда совершила 10 оборонительных действий, значение PPDA составит 6.0. Показатель около 4–6 говорит об очень активном давлении, а значения выше 15 чаще характерны для команд, предпочитающих компактную оборону."
          ]
        }
      },
      {
        "heading": {
          "tr": "Skor Durumu ve Rakip Kalitesi Neden Sonucu Değiştirir?",
          "en": "Why Score State and Opponent Style Skew the Number",
          "ru": "Почему счет и стиль соперника искажают показатель"
        },
        "paragraphs": {
          "tr": [
            "Öne geçen takımlar enerjisini korumak ve arkada boşluk bırakmamak için çoğunlukla blok savunmasına çekilir; bu da ikinci yarıda PPDA'nın hızla yükselmesine yol açar. Tam tersine, geride olan ve gol arayan bir ekip normal oyun planından daha sert pres yaparak tek maçlık veriyi yapay biçimde düşürebilir.",
            "Benzer şekilde, uzun topla oynayan rakiplere karşı kısa pas sayısı doğal olarak azaldığından pres yoğunluğu gerçekte olduğundan daha yüksek görünebilir. Bu yüzden analistler PPDA'yı rakibin pas mesafesi ve uzun top oranıyla çapraz kontrol eder."
          ],
          "en": [
            "Teams that take an early lead often drop into a safer mid-block to protect space behind their defenders, causing their PPDA to climb steeply in the second half. Conversely, a trailing team chasing an equalizer tends to press harder than usual, artificially lowering its single-match value.",
            "Opponents that rely heavily on direct long balls also distort PPDA because they attempt fewer short passes in the build-up zone. Cross-checking PPDA alongside directness and long-ball share helps separate deliberate pressing from opponent tendencies."
          ],
          "ru": [
            "Команда, рано открывшая счет, часто опускается в средний блок, чтобы не оставлять свободные зоны за спиной защитников, из-за чего ее PPDA во втором тайме заметно растет. Проигрывающая сторона, наоборот, идет в активный отбор и занижает показатель в отдельно взятой встрече.",
            "Кроме того, соперники, играющие преимущественно длинными передачами, выполняют меньше коротких пасов в первой фазе атаки. Поэтому для точной оценки PPDA полезно сопоставлять с долей длинных передач соперника."
          ]
        }
      },
      {
        "heading": {
          "tr": "İstatistik Okurken Yapılan Yaygın Hatalar",
          "en": "Common Mistakes When Reading Pressing Metrics",
          "ru": "Типичные ошибки при чтении метрик прессинга"
        },
        "paragraphs": {
          "tr": [
            "En yaygın hata düşük PPDA'yı otomatik olarak iyi savunma sanmaktır. Plansız yapılan yüksek pres, orta saha ile savunma hattı arasında geniş boşluklar bırakarak rakibin tek pasla kaleciyle karşı karşıya kalmasına neden olabilir. Presin verimliliği yalnızca yoğunluğuyla değil, kazanılan toplardan üretilen şut kalitesiyle (xG) ölçülmelidir.",
            "Bir takımın yüksek blokla topu rakipten alması her zaman gol tehlikesi yaratmaz; önemli olan kazanılan topun ilk 5-10 saniyede kaleye ne kadar hızlı taşındığıdır. PPDA'yı rakip yarı sahadaki top kazanımlarıyla birlikte takip etmek çok daha eksiksiz bir tablo sunar."
          ],
          "en": [
            "The biggest misconception is equating a low PPDA with superior defending. Disorganized high pressing stretches the gaps between midfield and defense, inviting opponents to play straight through into open space. True pressing value depends on the chance quality generated after winning possession.",
            "Pairing PPDA with high turnovers and shot attempts created shortly after regains gives a far clearer picture of whether pressure is actually hurting the opponent or simply burning physical energy."
          ],
          "ru": [
            "Главная ошибка — считать низкий PPDA автоматическим признаком надежной обороны. Несогласованный высокий прессинг растягивает линии и позволяет сопернику быстро вскрывать пространство за спинами полузащитников.",
            "Гораздо информативнее оценивать PPDA в связке с высокими потерями мяча соперника и ударами, созданными в первые секунды после отбора."
          ]
        }
      }
    ]
  },
  {
    "slug": "xa-asist-beklentisi-ve-kilit-pas",
    "category": {
      "tr": "İstatistik",
      "en": "Analytics",
      "ru": "Аналитика"
    },
    "title": {
      "tr": "xA (Asist Beklentisi) ve Kilit Pas Arasındaki Fark Nedir?",
      "en": "Expected Assists (xA) vs Key Passes: What Is the Difference?",
      "ru": "Ожидаемые ассисты (xA) и ключевые передачи: в чем разница?"
    },
    "excerpt": {
      "tr": "Oyun kurucuların gerçek yaratıcılığını ölçen xA metriğinin klasik asist ve kilit pas sayılarından neden daha adil olduğunu pratik örneklerle keşfedin.",
      "en": "Discover why expected assists (xA) evaluates playmakers more fairly than raw assists or key pass totals, with clear match examples.",
      "ru": "Узнайте, почему показатель xA оценивает креативность плеймейкеров объективнее, чем обычные ассисты или количество ключевых пасов."
    },
    "readMinutes": 5,
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "author": {
      "tr": "LimonScore Editör Ekibi",
      "en": "LimonScore Editorial Team",
      "ru": "Редакция LimonScore"
    },
    "keyPoints": {
      "tr": [
        "Klasik asist, pası veren oyuncudan çok şutu atan takım arkadaşının bitiriciliğine bağlıdır.",
        "Kilit pas, doğrudan şutla sonuçlanan her pası sayar ancak şutun zorluk derecesini ayırt etmez.",
        "xA, tamamlanan bir pasın şuta ve ardından gole dönüşme olasılığını değerlendirerek yaratıcılığı ölçer.",
        "Asisti düşük ama xA değeri yüksek oyuncular çoğu zaman şanssız dönemden geçen verimli pasörlerdir."
      ],
      "en": [
        "Raw assists depend heavily on the finishing ability of the shooter rather than just the quality of the pass.",
        "Key passes count every pass leading to a shot, treating a 30-yard effort the same as a six-yard tap-in.",
        "xA assigns probability to how likely a pass is to become a goal assist, filtering out finishing variance.",
        "Playmakers with high xA but few actual assists often create quality chances that teammates fail to convert."
      ],
      "ru": [
        "Обычный ассист во многом зависит от реализации партнера, а не только от качества самого паса.",
        "Ключевая передача учитывает любой пас под удар, уравнивая дальний удар и момент из вратарской.",
        "xA оценивает вероятность того, что передача приведет к голу, исключая фактор случайности в завершении.",
        "Игроки с высоким xA при малом числе ассистов нередко просто сталкиваются с плохой реализацией команды."
      ]
    },
    "sections": [
      {
        "heading": {
          "tr": "Klasik Asist Neden Tek Başına Yanıltıcıdır?",
          "en": "Why Traditional Assists Can Be Misleading",
          "ru": "Почему обычная статистика ассистов может вводить в заблуждение"
        },
        "paragraphs": {
          "tr": [
            "Futbolda klasik asist yalnızca şut ağlarla buluştuğunda yazılır. Bir orta saha oyuncusu maç boyunca üç kez takım arkadaşını altı pas içinde kaleciyle baş başa bırakıp hiç asist alamazken, başka bir oyuncu orta sahada verdiği basit bir yan pasın ardından 35 metreden atılan jeneriklik golle asist sahibi olabilir.",
            "Kilit pas ise bu sorunun yalnızca yarısını çözer: şutla sonuçlanan her pası listeler ama ceza sahası dışından yapılan düşük şanslı denemelerle kale ağzındaki net fırsatları aynı kefeye koyar."
          ],
          "en": [
            "Traditional assist counts only reward passes that end in a goal. A midfielder can slip teammates through on goal three times and leave with zero assists if they miss, while a simple sideways lay-off before a 30-yard screamer counts as a full assist.",
            "Key passes only solve half the problem: they count every pass that precedes a shot, giving identical weight to a speculative long shot and an open-goal tap-in."
          ],
          "ru": [
            "Классический ассист засчитывается только в том случае, если удар партнера завершился голом. Плеймейкер может трижды вывести нападающего один на один и остаться без результативной передачи, а простой короткий пас перед дальним ударом в девятку попадет в протокол.",
            "Ключевые передачи решают задачу лишь частично: они фиксируют сам факт удара после паса, не различая степень опасности момента."
          ]
        }
      },
      {
        "heading": {
          "tr": "xA (Asist Beklentisi) Nasıl Çalışır?",
          "en": "How Expected Assists (xA) Works in Practice",
          "ru": "Как работает показатель xA на практике"
        },
        "paragraphs": {
          "tr": [
            "xA modelleri, pasın atıldığı bölge, hedef nokta, pasın türü (ara pas, orta, geri kesme) ve rakip savunmanın konumlanması gibi etkenlere bakarak bu pasın gole dönüşme ihtimalini 0 ile 1 arasında puanlar. Bir başka yaklaşımda (xAG), şutun kendi xG değeri doğrudan pası atan oyuncuya yazılır.",
            "Duran top kullanan oyuncular maç başına çok sayıda orta yaptığı için toplam xA değerleri yüksek görünebilir; gerçek oyun içi yaratıcılığı kıyaslarken duran top ve akan oyun xA verilerini ayrı incelemek en doğrusudur."
          ],
          "en": [
            "Expected assists models evaluate pass origin, destination, delivery type (through ball, cutback, cross), and defensive pressure to assign a probability between 0 and 1. Related metrics assign the resulting shot's pre-shot xG directly to the creator.",
            "Because designated corner and free-kick takers rack up crosses every week, separating open-play xA from set-piece delivery yields a much fairer comparison between midfielders and wingers."
          ],
          "ru": [
            "Модели xA оценивают точку отправки и приема мяча, тип передачи (разрезной пас, прострел, навес) и расположение защитников, присваивая моменту вероятность от 0 до 1. В смежных метриках самому автору паса засчитывается xG последующего удара.",
            "Игроки, исполняющие угловые и штрафные, накапливают больший объем подач, поэтому для честного сравнения полезно отделять xA с игры от стандартов."
          ]
        }
      },
      {
        "heading": {
          "tr": "Sezon İçi Değerlendirmede Kullanım",
          "en": "Using xA Across a Full Season",
          "ru": "Использование xA на дистанции сезона"
        },
        "paragraphs": {
          "tr": [
            "Bir oyuncunun 90 dakika başına xA değeri yüksek olmasına rağmen asist sayısı düşük kalıyorsa, takımı büyük olasılıkla kısa vadeli bir bitiricilik krizi yaşıyordur ve uzun vadede asist sayısının yükselmesi beklenir.",
            "Tersine, xA değerinin çok üzerinde asist üreten oyuncular genellikle formunun zirvesinde olan forvetlerle oynar. Bu dengeyi bilmek hem takım analizi hem de transfer karşılaştırmalarında soğukkanlı karar vermeyi sağlar."
          ],
          "en": [
            "When a creator posts a strong xA per 90 minutes but lags behind in real assists, teammates are likely underperforming their chances—meaning assist output often rebounds over a larger sample.",
            "Conversely, players drastically outperforming their xA are frequently buoyed by clinical finishing around them. Tracking the gap keeps evaluations grounded across a full campaign."
          ],
          "ru": [
            "Если игрок стабильно набирает высокий xA в пересчете на 90 минут, но отстает по реальным ассистам, вероятнее всего, партнеры временно плохо реализуют созданные моменты, и со временем статистика должна выровняться.",
            "Обратная ситуация часто объясняется выдающейся реализацией нападающих. Анализ разницы между xA и фактическими ассистами помогает точнее оценивать форму команды."
          ]
        }
      }
    ]
  },
  {
    "slug": "yuksek-pres-ve-orta-blok-savunma",
    "category": {
      "tr": "Taktik",
      "en": "Tactics",
      "ru": "Тактика"
    },
    "title": {
      "tr": "Yüksek Pres, Orta Blok ve Derin Blok Savunma Rehberi",
      "en": "High Press, Mid-Block, and Low Block Defending Explained",
      "ru": "Высокий прессинг, средний и низкий блок: руководство по обороне"
    },
    "excerpt": {
      "tr": "Takımların topsuz oyunda savunma hattını nereye kurduğunu, pres tetikleyicilerini ve her bloğun güçlü ile zayıf yönlerini yalın bir dille öğrenin.",
      "en": "Understand where teams position their defensive line without the ball, how pressing triggers work, and the trade-offs of each defensive block.",
      "ru": "Разбираем, на какой высоте команды выстраивают оборонительную линию без мяча, как работают триггеры прессинга и в чем плюсы каждого блока."
    },
    "readMinutes": 6,
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "author": {
      "tr": "LimonScore Editör Ekibi",
      "en": "LimonScore Editorial Team",
      "ru": "Редакция LimonScore"
    },
    "keyPoints": {
      "tr": [
        "Yüksek pres rakibi kendi ceza sahası civarında hataya zorlar ancak savunma arkasında geniş alan bırakır.",
        "Orta blok sahanın ortasında kompakt kalarak fiziksel enerji dengesini ve merkez güvenliğini korur.",
        "Derin blok (low block) kendi ceza sahasını kalabalık tutar; hızlı kontra ataklarla tehdit üretir.",
        "Başarılı bir blok savunmasının temeli, hatlar arası mesafeyi dar tutmak ve doğru anda baskı tetiklemektir."
      ],
      "en": [
        "A high press forces errors near the opponent box but exposes space in behind the defensive line.",
        "A mid-block stays compact in central zones, balancing physical workload with vertical protection.",
        "A low block crowds the penalty area to deny clear shots while setting up quick counter-attacks.",
        "Every defensive height relies on tight vertical spacing between lines and synchronized pressing triggers."
      ],
      "ru": [
        "Высокий прессинг вынуждает ошибаться у чужой штрафной, но оставляет пространство за спинами защитников.",
        "Средний блок сохраняет компактность в центре поля и помогает экономнее расходовать силы.",
        "Низкий блок насыщает собственную штрафную, снижая качество ударов соперника и готовя контратаки.",
        "Ключ к любому блоку — минимальные разрывы между линиями и синхронная реакция на триггеры."
      ]
    },
    "sections": [
      {
        "heading": {
          "tr": "Üç Temel Savunma Yüksekliği",
          "en": "The Three Core Defensive Heights",
          "ru": "Три основные высоты оборонительного блока"
        },
        "paragraphs": {
          "tr": [
            "Takımlar topsuz oyunda rakibi karşılayacağı yüksekliğe göre üç ana yaklaşımdan birini seçer: yüksek pres (rakip yarı alan), orta blok (orta saha çizgisi çevresi) ve derin blok (kendi ceza sahası önü). Modern futbolda güçlü ekipler bu üç düzeni maç içinde skora ve rakibin yorgunluğuna göre değiştirerek kullanır.",
            "Yüksek presin en belirgin avantajı topu rakip kaleye yakın yerde kazanmaktır; ancak ön hat baskıyı kaçırırsa savunma arkasındaki koşulara yakalanma riski doğar. Derin blok ise ceza sahası içindeki net şut açılarını kapatır fakat topu kazandıktan sonra kaleye kat edilecek mesafe uzar."
          ],
          "en": [
            "Without the ball, teams organize around three primary heights: a high press inside the opponent half, a mid-block anchored near the halfway line, and a low block protecting their own penalty area. Well-coached sides shift fluidly between them as scorelines and fatigue change.",
            "Winning the ball high creates immediate scoring danger, yet bypassing the first line leaves huge space to run into. A low block reduces clear central chances, though counter-attacks must travel much farther up the pitch."
          ],
          "ru": [
            "В игре без мяча команды используют три базовых варианта высоты: высокий прессинг на чужой половине, средний блок в районе центра поля и низкий блок у своей штрафной. Гибкие команды умеют переключаться между ними по ходу встречи.",
            "Высокий отбор сразу приближает к голу, но при его проходе возникают опасные забегания за спины. Низкий блок закрывает центр штрафной, но увеличивает дистанцию для контратак."
          ]
        }
      },
      {
        "heading": {
          "tr": "Pres Tetikleyicileri Nelerdir?",
          "en": "What Are Pressing Triggers?",
          "ru": "Что такое триггеры прессинга?"
        },
        "paragraphs": {
          "tr": [
            "Pres tetikleyicisi, tüm takımın aynı anda rakibe baskı başlatması için anlaştığı oyun içi sinyallerdir. En yaygın tetikleyiciler; kaleciye verilen geri pas, taç çizgisine sıkışmış bek oyuncusu, rakibin topu sırtı dönük alması ve ağır ya da havadan gelen kötü ilk dokunuşlardır.",
            "Oyuncular bu tetikleyicilere tek tek değil blok halinde tepki verir. Bir forvet stoperi sağa yönlendirirken, kenar oyuncusu pas açısını kapatır ve orta saha merkezi kilitler; aksi hâlde pres tek pasla kolayca delinir."
          ],
          "en": [
            "A pressing trigger is a specific match cue that tells the entire team to jump forward simultaneously. Common triggers include backward passes to the goalkeeper, passes trapped along the touchline, receiving with the back to goal, or a heavy, bouncing first touch.",
            "Crucially, teammates must react as a single unit: while a striker curves a run to cut off half the pitch, wingers jump onto fullbacks and midfielders screen the central lanes."
          ],
          "ru": [
            "Триггер прессинга — заранее оговоренный сигнал, по которому вся команда одновременно начинает давление. К классическим триггерам относятся пас назад вратарю, передача на фланг у боковой линии, прием мяча спиной к воротам или неудачное первое касание.",
            "Давление работает только синхронно: пока нападающий перекрывает обратный пас, вингер накрывает крайнего защитника, а полузащитники закрывают центр."
          ]
        }
      },
      {
        "heading": {
          "tr": "Orta Blok Neden En Dengeli Tercihtir?",
          "en": "Why the Mid-Block Is Often the Most Balanced Setup",
          "ru": "Почему средний блок считается самым сбалансированным"
        },
        "paragraphs": {
          "tr": [
            "Orta blok (örneğin 4-4-2 veya 4-1-4-1 düzeninde), stoperler ile forvet hattı arasındaki mesafeyi yaklaşık 25-30 metrede tutarak rakibin dikey paslarını engeller. Takım rakibi kanatlara itmeye çalışır; böylece hem 90 dakika boyunca yüksek tempolu koşu yükü azalır hem de top kazanıldığında hızlı hücuma çıkmak kolaylaşır.",
            "Özellikle dengeli eşleşmelerde veya iki ayaklı eleme turlarında orta blok, taktik disiplinin en sık başvurulan güvenli limanıdır."
          ],
          "en": [
            "A well-drilled mid-block—often in a 4-4-2 or 4-1-4-1—keeps roughly 25 to 30 meters between the back line and front line, choking off passes through the middle. By steering the opponent toward the flanks, teams manage physical load while staying poised to break forward on turnovers.",
            "In evenly matched fixtures and two-legged knockout ties, the mid-block provides the most reliable balance between control and threat."
          ],
          "ru": [
            "Грамотный средний блок (часто 4-4-2 или 4-1-4-1) удерживает компактность линий в коридоре около 25–30 метров, перекрывая вертикальные передачи через центр. Вытесняя соперника на фланги, команда экономит силы и сохраняет плацдарм для быстрого выхода в атаку.",
            "Именно поэтому в равных матчах и двухматчевых противостояниях плей-офф средний блок остается самым надежным компромиссом."
          ]
        }
      }
    ]
  },
  {
    "slug": "gecis-oyunu-ve-kontra-atak-taktigi",
    "category": {
      "tr": "Taktik",
      "en": "Tactics",
      "ru": "Тактика"
    },
    "title": {
      "tr": "Futbolda Geçiş Oyunu, Kontra Atak ve Karşı Pres Nedir?",
      "en": "Transitions, Counter-Attacking, and Counter-Pressing Explained",
      "ru": "Переходные фазы, контратаки и контрпрессинг в футболе"
    },
    "excerpt": {
      "tr": "Topun el değiştirdiği ilk 5-8 saniyenin neden modern futbolun en kritik anları olduğunu, karşı presi ve dinlenme savunmasını (rest defense) inceleyin.",
      "en": "See why the first 5 to 8 seconds after a turnover decide modern matches, covering counter-pressing, direct breaks, and rest defense.",
      "ru": "Разбираем, почему первые секунды после потери или отбора мяча решают исход матчей, а также понятия контрпрессинга и страховки атак."
    },
    "readMinutes": 6,
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "author": {
      "tr": "LimonScore Editör Ekibi",
      "en": "LimonScore Editorial Team",
      "ru": "Редакция LimonScore"
    },
    "keyPoints": {
      "tr": [
        "Futbol dört temel aşamadan oluşur: hücum, savunmaya geçiş, savunma ve hücuma geçiş.",
        "Hücuma geçişte rakip savunma henüz yerleşmediği için ilk dikey pas gol pozisyonunu belirler.",
        "Karşı pres (gegenpressing), top kaybından hemen sonraki 5 saniye içinde topu geri kazanmayı hedefler.",
        "Dinlenme savunması (rest defense), hücum sürerken geride bırakılan denge oyuncularının konumudur."
      ],
      "en": [
        "Football moves through four phases: possession, defensive transition, out of possession, and attacking transition.",
        "In attacking transitions, the first vertical pass exploits an unorganized opponent shape.",
        "Counter-pressing tries to win the ball back inside roughly five seconds before the opponent can reset.",
        "Rest defense refers to the defenders and holding midfielders kept behind the ball to stop counter-attacks."
      ],
      "ru": [
        "Игра делится на четыре фазы: атака, переход в оборону, оборона и переход в атаку.",
        "В быстром переходе первый вертикальный пас наказывает соперника, пока он не успел перестроиться.",
        "Контрпрессинг направлен на мгновенный возврат мяча в первые секунды после потери.",
        "Страховочная структура (rest defense) не позволяет сопернику легко убежать в контратаку."
      ]
    },
    "sections": [
      {
        "heading": {
          "tr": "Oyunun Dört Aşaması ve Geçiş Anı",
          "en": "The Four Phases and Why Turnovers Matter",
          "ru": "Четыре фазы игры и значение момента потери"
        },
        "paragraphs": {
          "tr": [
            "Modern maç analizleri futbolu yalnızca topa sahip olan ve olmayan takım olarak ikiye ayırmaz; asıl belirleyici anlar topun el değiştirdiği geçiş fazlarıdır. Bir takım topu kaybettiğinde oyuncuları hâlâ hücum pozisyonundadır ve savunma çizgileri dengesizdir.",
            "Hızlı geçiş yapan bir ekip bu kısa dağınıklık penceresini kullanarak 2-3 pasla rakip ceza sahasına ulaşabilir. Set hücumunda 10 kişilik savunma bloğunu aşmak zorken, geçiş hücumunda savunmacı sayısı genellikle hücumcularla eşitlenir veya azalır."
          ],
          "en": [
            "Modern match analysis breaks play into four phases rather than just attacking and defending, placing special weight on the moments immediately after a turnover. Right as possession flips, players are still spread out for their previous role.",
            "A team that attacks vertically inside that short window can reach the penalty area in two or three passes against retreating defenders—creating far cleaner chances than trying to break down a settled ten-man block."
          ],
          "ru": [
            "Современный анализ выделяет не две, а четыре фазы игры, уделяя особое внимание переходным моментам сразу после смены владения. В эти секунды команда, потерявшая мяч, еще не успевает занять оборонительные позиции.",
            "Используя это короткое окно, атакующая сторона за два-три паса выходит на ударную позицию против неприкрытых защитников, что намного проще позиционного взлома глубокого блока."
          ]
        }
      },
      {
        "heading": {
          "tr": "Karşı Pres (Gegenpressing) Nasıl Çalışır?",
          "en": "How Counter-Pressing Shuts Down Breaks",
          "ru": "Как работает контрпрессинг"
        },
        "paragraphs": {
          "tr": [
            "Karşı pres, top kaybedildiği anda geriye koşmak yerine topun etrafındaki 2-3 oyuncunun anında baskı uygulayıp ilk ileri pas açısını kapatmasıdır. Başarılı olduğunda takım yalnızca tehlikeyi önlemekle kalmaz, aynı zamanda dengesiz yakalanan rakip savunmaya karşı çok yüksek kaliteli bir şut şansı üretir.",
            "Ancak topun çevresinde yeterli destek yoksa ve rakip ilk baskı dalgasını tek uzun veya diyagonal pasla geçerse, takım kalabalık biçimde yakalanıp açık alan verir."
          ],
          "en": [
            "Instead of retreating after losing possession, counter-pressing instructs the nearest two or three players to swarm the ball carrier immediately and block the outlet pass. When executed properly, it turns a defensive emergency into an immediate scoring threat.",
            "The danger appears when players are too far apart at the moment of turnover: if the opponent slips one diagonal pass past the initial surge, the pitch opens up behind the entire midfield."
          ],
          "ru": [
            "Вместо немедленного отхода назад контрпрессинг требует от ближайших игроков сразу накрыть соперника с мячом и перекрыть первый пас вперед. При успехе потеря превращается в опасную атаку на неорганизованную оборону.",
            "Риск возникает при больших разрывах между игроками: если соперник одним диагональным пасом выводит мяч из-под давления, за спиной полузащиты открывается огромная зона."
          ]
        }
      },
      {
        "heading": {
          "tr": "Dinlenme Savunması (Rest Defense) Dengesi",
          "en": "Balance Through Rest Defense",
          "ru": "Баланс через страховочную структуру"
        },
        "paragraphs": {
          "tr": [
            "Topa sahip olan takımların atak sırasında geride bıraktığı genellikle 2+3 veya 3+2 dizilimli denge yapısına dinlenme savunması denir. Bu yapıdaki oyuncular rakibin tehlikeli forvetlerini markajda tutarak olası kontra atağın ilk saniyede kesilmesini sağlar.",
            "Bir maçta bir takım çok sayıda pozisyon vermeden baskılı oynuyorsa, arkasında yalnızca iyi hücum planı değil disiplinli bir dinlenme savunması vardır."
          ],
          "en": [
            "Rest defense describes the protective shape—commonly a 2-3 or 3-2 unit—maintained behind the ball while a team attacks. These players mark dangerous outlets and step into duels the moment possession is lost.",
            "Teams that sustain long spells of attacking pressure without conceding cheap breaks almost always owe that control to disciplined rest defense."
          ],
          "ru": [
            "Страховочная структура (обычно 2-3 или 3-2) — это расположение игроков позади мяча во время собственной атаки. Они контролируют быстрых форвардов соперника и готовы мгновенно погасить контратаку.",
            "Команды, способные долго давить на чужие ворота без провалов сзади, почти всегда опираются на четкий rest defense."
          ]
        }
      }
    ]
  },
  {
    "slug": "ters-bek-ve-uc-ikili-oyun-kurulumu",
    "category": {
      "tr": "Taktik",
      "en": "Tactics",
      "ru": "Тактика"
    },
    "title": {
      "tr": "Ters Bek (Inverted Fullback) ve 3-2 Oyun Kurulumu Nedir?",
      "en": "What Is an Inverted Fullback and the 3-2 Build-Up Shape?",
      "ru": "Инвертированный фулбек и схема розыгрыша 3-2"
    },
    "excerpt": {
      "tr": "Klasik çizgi beki ile merkeze katılan ters bek arasındaki farkı, orta sahada sayısal üstünlük kurmayı ve 3-2 kutu diziliminin mantığını öğrenin.",
      "en": "Learn the difference between overlapping and inverted fullbacks, how central overloads work, and why teams form a 3-2 build-up base.",
      "ru": "Разбираем, чем инвертированный крайний защитник отличается от классического и как с его помощью создается большинство в центре поля."
    },
    "readMinutes": 5,
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "author": {
      "tr": "LimonScore Editör Ekibi",
      "en": "LimonScore Editorial Team",
      "ru": "Редакция LimonScore"
    },
    "keyPoints": {
      "tr": [
        "Klasik bek çizgi boyunca ileri çıkıp orta açarken, ters bek hücumda orta sahaya (pivot yanına) kayar.",
        "Bu hareket genellikle savunmayı 3 oyuncuda bırakıp orta alanda 2 ön liberolu 3-2 taban oluşturur.",
        "Merkezde sayısal üstünlük kurmak rakibin ön alan baskısını kırmayı ve geçişleri durdurmayı kolaylaştırır.",
        "Kanat genişliği bu düzende çizgiye basan açık oyuncuları tarafından sağlanır."
      ],
      "en": [
        "Unlike overlapping fullbacks who hug the touchline, inverted fullbacks tuck inside beside the holding midfielder.",
        "The rotation typically shifts a back four into a 3-2 build-up base during possession.",
        "Extra numbers in central zones help bypass the first press and shield against counter-attacks.",
        "Width is held high by touchline wingers, stretching the opponent back line horizontally."
      ],
      "ru": [
        "В отличие от классических фулбеков на бровке, инвертированный защитник смещается в опорную зону рядом с хавбеком.",
        "Такое перестроение превращает четверку защитников в структуру розыгрыша 3-2.",
        "Лишний игрок в центре упрощает выход из-под прессинга и улучшает страховку при потерях.",
        "Ширину атаки в этом случае обеспечивают вингеры, держащие линию у самой бровки."
      ]
    },
    "sections": [
      {
        "heading": {
          "tr": "Klasik Bekten Ters Beke Evrim",
          "en": "From Overlapping Fullbacks to Inverted Roles",
          "ru": "От классического фулбека к инвертированному"
        },
        "paragraphs": {
          "tr": [
            "Geleneksel 4-4-2 ve 4-3-3 sistemlerinde bekler kanat çizgisinden bindirme yapar, kenar forvetler ise merkeze doğru hareketlenirdi. Ters bek rolünde bu görev dağılımı tersine çevrilir: takım topa sahipken beklerden biri orta sahaya kayarak pas trafiğini yönetir, kanat oyuncusu ise çizgide kalarak savunmayı genişletir.",
            "Bu dönüşüm yalnızca hücum için değil, top kaybı anında sahanın en tehlikeli bölgesi olan merkez koridoru kalabalık tutmak için de tercih edilir."
          ],
          "en": [
            "In traditional systems, fullbacks overlapped outside wingers who drifted inside toward goal. An inverted fullback flips those lanes: one defender moves centrally alongside the deep midfielder while the winger stays wide on the touchline.",
            "Coaches adopt the tweak both to control central passing angles and to guard the most dangerous middle corridor immediately if possession turns over."
          ],
          "ru": [
            "В классических схемах крайние защитники забегали по бровке, а вингеры смещались в полуфланг. Инвертированная роль меняет задачу: один из фулбеков уходит в центр поля к опорному полузащитнику, а вингер максимально растягивает оборону по краю.",
            "Такой ход помогает не только контролировать центр в атаке, но и закрывать самую опасную зону при внезапной потере мяча."
          ]
        }
      },
      {
        "heading": {
          "tr": "3-2 Oyun Kurulumunun Avantajları",
          "en": "Why Teams Build in a 3-2 Shape",
          "ru": "Преимущества структуры розыгрыша 3-2"
        },
        "paragraphs": {
          "tr": [
            "Bir bek merkeze geçtiğinde diğer üç savunmacı (örneğin iki stoper ve savunmacı diğer bek) geride üçlü hat oluşturur. Önlerinde oluşan ikili orta saha pivotu, iki forvetle pres yapan rakiplere karşı 3'e 2 ve merkezde sayısal üstünlük yaratır.",
            "Pas seçenekleri arttığı için rakip ön hattı yönlendirmede zorlanır; ön alan baskısı kırıldığında ise kanatlardaki açık oyuncular bire bir pozisyonda topla buluşturulur."
          ],
          "en": [
            "When one fullback tucks inside, the remaining three defenders form a steady back three behind a double pivot. Against a two-striker press, that 3-2 structure naturally builds diagonal passing lanes and central superiority.",
            "Once the opponent commits forward and gets bypassed, the ball can be switched rapidly to wingers isolated one-on-one against fullbacks."
          ],
          "ru": [
            "Когда один фулбек смещается внутрь, оставшиеся три защитника формируют надежную тройку с парой опорных перед ними. Против прессинга двумя форвардами такая конфигурация создает численное преимущество и удобные диагональные углы передач.",
            "После преодоления первой линии давления мяч быстро переводится на фланг, где вингер остается один в один против крайнего защитника."
          ]
        }
      },
      {
        "heading": {
          "tr": "Zayıf Nokta: Boşalan Kanat Koridoru",
          "en": "The Trade-Off: Exposed Wide Channels",
          "ru": "Уязвимое место: открытый фланг"
        },
        "paragraphs": {
          "tr": [
            "Ters bek kullanmanın en büyük maliyeti, merkeze gelen bekin arkasında bıraktığı çizgi alanıdır. Rakip takım topu kaptıktan sonra bu boşluğa hızlı bir kanat oyuncusuyla sarkabilirse, gerideki üçlü savunmacıdan birini çizgiye çekmek zorunda kalır.",
            "Bu yüzden ters bek rolünde görev yapan futbolculardan yüksek pas doğruluğu kadar oyun okuma ve hızlı geri dönüş becerisi de beklenir."
          ],
          "en": [
            "The primary risk of tucking a fullback inside is leaving open grass along their natural flank. Fast opponents look to counter into that vacated channel immediately, pulling a center-back out wide.",
            "Players suited to the role therefore need press-resistant passing, sharp positional awareness, and recovery speed to close wide threats."
          ],
          "ru": [
            "Главная плата за смещение защитника в центр — освободившийся коридор на его родном фланге. Быстрые соперники стараются сразу атаковать эту зону, вынуждая одного из центральных защитников смещаться на край.",
            "Поэтому от инвертированного фулбека требуется сочетание высокой точности передач, тактического чутья и умения быстро возвращаться в линию."
          ]
        }
      }
    ]
  },
  {
    "slug": "elle-oynama-ve-penalti-kurallari",
    "category": {
      "tr": "Kurallar",
      "en": "Rules",
      "ru": "Правила"
    },
    "title": {
      "tr": "Futbolda Elle Oynama ve Penaltı Kriterleri Nelerdir?",
      "en": "Handball and Penalty Decisions in Football: Key Criteria",
      "ru": "Игра рукой и назначение пенальти: основные критерии правил"
    },
    "excerpt": {
      "tr": "Hakemlerin ve VAR ekibinin elle oynama pozisyonlarında doğal siluet, kasıt, sekme mesafesi ve hücum avantajı ölçütlerini nasıl değerlendirdiğini öğrenin.",
      "en": "Learn how referees and VAR evaluate natural silhouette, deliberate movement, deflection proximity, and accidental handball in the box.",
      "ru": "Разбираем, как судьи и VAR оценивают естественное положение руки, умысел, рикошет и случайное касание мяча в штрафной."
    },
    "readMinutes": 5,
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "author": {
      "tr": "LimonScore Editör Ekibi",
      "en": "LimonScore Editorial Team",
      "ru": "Редакция LimonScore"
    },
    "keyPoints": {
      "tr": [
        "Vücudu doğal olmayan şekilde büyüten kol ve el temasları kasıt olmasa da ihlal sayılabilir.",
        "Kendi veya takım arkadaşının vücudundan çok yakın mesafeden seken toplarda hakem esneklik tanıyabilir.",
        "Destek eli (yere kayarken veya düşerken vücudu taşımak için konulan el) genellikle ihlal değildir.",
        "Hücum oyuncusunun eline çarptıktan hemen sonra kendi attığı goller kasıt gözetilmeksizin iptal edilir."
      ],
      "en": [
        "Arms positioned away from the body to create an unnatural barrier can be penalized even without intent.",
        "Deflections off a player's own body or a nearby opponent often weigh against awarding a handball.",
        "Supporting arms placed on the ground during a slide or fall are generally not penalized.",
        "An accidental handball by a scorer immediately before scoring still disallows the goal."
      ],
      "ru": [
        "Рука, неестественно увеличивающая площадь тела, может наказываться даже при отсутствии явного умысла.",
        "Близкий рикошет от собственного тела или другого игрока часто трактуется в пользу защищающейся стороны.",
        "Опорная рука, на которую игрок опирается при падении или подкате, как правило, не считается нарушением.",
        "Гол, забитый атакующим игроком сразу после случайного касания мяча собственной рукой, отменяется."
      ]
    },
    "sections": [
      {
        "heading": {
          "tr": "Doğal ve Doğal Olmayan Vücut Silueti",
          "en": "Natural vs Unnatural Body Silhouette",
          "ru": "Естественное и неестественное положение тела"
        },
        "paragraphs": {
          "tr": [
            "Futbolda her el teması faul değildir. Hakemler önce oyuncunun el ve kol hareketinin o anki koşu, sıçrama veya dönüş hareketiyle uyumlu olup olmadığına bakar. Kol omuz hizasının üstünde veya gövdeden açık biçimde tutuluyorsa, futbolcu şut veya orta açısı için risk almış kabul edilir.",
            "Öte yandan kolun gövdeye bitişik olması ya da doğal denge salınımının doğrudan topa yönelmemesi durumunda temas çoğunlukla oyunun akışı içinde değerlendirilir."
          ],
          "en": [
            "Not every ball-to-hand contact is a foul. Officials assess whether the arm's position is justifiable for the player's specific movement—jumping, turning, or sprinting. Holding an arm high above shoulder level or flung wide usually counts as making the body unnaturally bigger.",
            "By contrast, an arm tucked close to the torso or swinging naturally without moving toward the ball is often judged as fair play."
          ],
          "ru": [
            "Не каждое попадание мяча в руку является нарушением. Судьи оценивают, соответствует ли положение руки конкретному движению игрока в прыжке, развороте или рывке. Поднятая выше плеча или широко отведенная рука обычно считается неестественным увеличением площади тела.",
            "Если же рука прижата к корпусу или движется естественно без намерения преградить путь мячу, игра продолжается."
          ]
        }
      },
      {
        "heading": {
          "tr": "Mesafe, Sekme ve Destek Eli İstisnaları",
          "en": "Proximity, Deflections, and Supporting Arms",
          "ru": "Дистанция, рикошеты и опорная рука"
        },
        "paragraphs": {
          "tr": [
            "Ceza sahası içindeki pozisyonlarda en çok tartışılan başlık sekme ve tepki mesafesidir. Top bir savunmacının kendi ayağından veya kafasından beklenmedik biçimde koluna çarptığında, oyuncunun reaksiyon süresi yoksa genellikle penaltı verilmez.",
            "Benzer şekilde, kayarak müdahale eden bir savunmacının düşerken yere dayadığı destek eli doğal denge hareketi sayıldığı için ihlal kapsamı dışında bırakılır; ancak aynı el vücuttan uzaklaşıp topun yönünü kasten keserse penaltı kararı çıkabilir."
          ],
          "en": [
            "Deflections and reaction distance spark the fiercest debates inside the penalty area. When the ball unexpectedly ricochets off a defender's own foot or head onto their arm with no time to react, referees usually wave play on.",
            "Likewise, an arm placed on the turf to support the body during a slide tackle or fall is normally exempt—unless it blocks a pass away from the body rather than supporting the fall."
          ],
          "ru": [
            "Самые бурные споры вызывают близкие рикошеты. Если мяч неожиданно отскакивает в руку защитника от его собственной ноги или головы на минимальной дистанции, пенальти обычно не назначается.",
            "Опорная рука, которую игрок выставляет на газон при падении или подкате, также рассматривается как естественная защита тела и не наказывается, если она не выставлена в сторону для блока мяча."
          ]
        }
      },
      {
        "heading": {
          "tr": "Hücumdaki Kasıtsız Elle Oynama Kuralı",
          "en": "Accidental Handball by the Scorer",
          "ru": "Случайное касание рукой в атаке"
        },
        "paragraphs": {
          "tr": [
            "Kurallar savunma ve hücum arasında golün hemen öncesinde önemli bir ayrım yapar: golü doğrudan atan oyuncunun topa eliyle veya koluyla dokunması, hareket tamamen istemsiz ve doğal pozisyonda olsa bile golün iptal edilmesini gerektirir.",
            "Aynı durum hücumcunun topa el teması sonrası hemen gol pozisyonuna girip ağları havalandırması hâlinde de geçerlidir; böylece şans eseri elde edilen elle avantajın skoru belirlemesi önlenir."
          ],
          "en": [
            "The laws draw a stricter line for attackers right before a goal: if the ball strikes the scorer's hand or arm—even completely accidentally—and immediately results in a goal, the strike must be ruled out.",
            "This bright-line standard prevents accidental hand contact from directly deciding the scoreboard."
          ],
          "ru": [
            "Для атакующей стороны перед самым взятием ворот действует более строгое правило: если игрок забивает гол сразу после попадания мяча в собственную руку — даже абсолютно случайного — мяч не засчитывается.",
            "Это исключает ситуации, когда результат матча напрямую определяется случайным касанием рукой в штрафной."
          ]
        }
      }
    ]
  },
  {
    "slug": "dogso-ve-spa-kart-kurallari",
    "category": {
      "tr": "Kurallar",
      "en": "Rules",
      "ru": "Правила"
    },
    "title": {
      "tr": "Bariz Gol Şansı (DOGSO) ve Umut Vadeden Atak Farkı",
      "en": "DOGSO vs Stopping a Promising Attack: Card Rules Explained",
      "ru": "Лишение явной голевой возможности (DOGSO) и срыв атаки"
    },
    "excerpt": {
      "tr": "Hakemlerin bir faulde ne zaman doğrudan kırmızı kart, ne zaman sarı kart gösterdiğini belirleyen dört DOGSO ölçütünü ve ceza sahası istisnasını öğrenin.",
      "en": "Understand the four criteria that separate a red-card DOGSO foul from a yellow-card tactical foul, plus the penalty-box double jeopardy rule.",
      "ru": "Разбираем четыре критерия красной карточки за лишение явной голевой возможности (DOGSO) и правило двойного наказания в штрафной."
    },
    "readMinutes": 5,
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "author": {
      "tr": "LimonScore Editör Ekibi",
      "en": "LimonScore Editorial Team",
      "ru": "Редакция LimonScore"
    },
    "keyPoints": {
      "tr": [
        "Bariz gol şansı (DOGSO) için mesafe, yön, kontrol ihtimali ve diğer savunmacıların konumu birlikte incelenir.",
        "Ceza sahası dışında DOGSO faulü doğrudan kırmızı kartla cezalandırılır.",
        "Ceza sahası içinde topu oynama niyetiyle yapılan DOGSO faullerinde kırmızı yerine sarı kart uygulanır.",
        "Umut vadeden atağı kesme (SPA) taktik faulleri ise genellikle sarı kartla değerlendirilir."
      ],
      "en": [
        "DOGSO requires four checks: distance to goal, play direction, likelihood of control, and covering defenders.",
        "A DOGSO foul committed outside the penalty area results in a straight red card.",
        "Inside the box, a genuine attempt to win the ball downgrades a DOGSO red card to a yellow card.",
        "Stopping a promising attack (SPA) with a tactical foul carries a yellow card."
      ],
      "ru": [
        "Для DOGSO оценивают четыре фактора: дистанцию, направление атаки, шанс контроля мяча и позицию защитников.",
        "Нарушение DOGSO за пределами штрафной наказывается прямой красной карточкой.",
        "Внутри штрафной попытка сыграть именно в мяч смягчает красную карточку до желтой.",
        "Срыв перспективной атаки (SPA) в остальных случаях наказывается предупреждением (желтой карточкой)."
      ]
    },
    "sections": [
      {
        "heading": {
          "tr": "Dört Temel DOGSO Ölçütü",
          "en": "The Four DOGSO Criteria",
          "ru": "Четыре критерия DOGSO"
        },
        "paragraphs": {
          "tr": [
            "Bir faulün bariz gol şansını engelleme (DOGSO) sayılması için hakem dört soruya aynı anda evet yanıtı arar: faul kaleye ne kadar yakın, hücum doğrudan kaleye doğru mu ilerliyor, oyuncu topu kontrol altında tutabilecek mi ve yetişebilecek başka bir savunmacı var mı?",
            "Bu dört şarttan herhangi biri eksikse — örneğin top çizgiye doğru açılıyorsa veya diğer stoper kademeye yetişebiliyorsa — pozisyon kırmızı kart yerine umut vadeden atağı kesme (SPA) olarak sınıflandırılır."
          ],
          "en": [
            "For a foul to qualify as denying an obvious goal-scoring opportunity (DOGSO), referees evaluate four factors together: distance between the offense and goal, general direction of play, likelihood of keeping or gaining control, and the location and number of defenders.",
            "If even one element falls short—say the attacker is drifting toward the corner flag or a center-back can recover—the offense typically drops to a yellow-card tactical foul."
          ],
          "ru": [
            "Чтобы классифицировать фол как лишение явной голевой возможности (DOGSO), арбитр оценивает четыре условия: расстояние до ворот, общее направление атаки, вероятность сохранения контроля над мячом и количество/позицию других защитников.",
            "Если хотя бы один пункт не выполняется — например, мяч уходит во фланг или на подстраховку успевает партнер — нарушение трактуется как срыв перспективной атаки (SPA)."
          ]
        }
      },
      {
        "heading": {
          "tr": "Ceza Sahası İçindeki Çifte Ceza İndirimi",
          "en": "The Double Jeopardy Rule Inside the Box",
          "ru": "Правило двойного наказания в штрафной"
        },
        "paragraphs": {
          "tr": [
            "Takımların hem penaltı hem kırmızı kart hem de sonraki maç için ceza alarak ağır biçimde cezalandırılmasını önlemek adına kurallar önemli bir ayrım içerir. Ceza sahası içinde savunmacı topa ulaşmaya yönelik gerçek bir müdahale yaparken penaltıya sebep olursa, kırmızı yerine sarı kart görür.",
            "Buna karşılık topa oynama niyeti bulunmayan çekme, itme, tutma veya kasıtlı elle gol çizgisi engellemelerinde ceza sahası içinde de doğrudan kırmızı kart uygulanmaya devam eder."
          ],
          "en": [
            "To avoid overly harsh triple punishment—a penalty, a red card, and a suspension—a DOGSO foul inside the box is downgraded to a yellow card when the defender makes a genuine attempt to play the ball.",
            "Offenses with no possibility of playing the ball, such as pulling a shirt, pushing from behind, or deliberately handling a shot on the line, still draw an automatic red card."
          ],
          "ru": [
            "Чтобы избежать чрезмерно сурового тройного наказания (пенальти, удаление и дисквалификация), при фоле в штрафной с реальной попыткой сыграть в мяч красная карточка заменяется желтой.",
            "Однако задержка за футболку, толчок без попытки сыграть в мяч или умышленная игра рукой на линии ворот по-прежнему караются удалением."
          ]
        }
      },
      {
        "heading": {
          "tr": "Avantaj Kuralı ve Kart Rengi",
          "en": "How Playing Advantage Affects the Card",
          "ru": "Как правило преимущества влияет на цвет карточки"
        },
        "paragraphs": {
          "tr": [
            "Bariz gol şansı faulünün ardından hakem avantaj oynatır ve hücum devam edip golle sonuçlanırsa, kırmızı kart uygulanmaz; oyun disiplinini korumak adına sarı kart gösterilir. Aynı durum umut vadeden atağı durdurma (SPA) girişimlerinde de hakemin avantaj vermesi hâlinde kartın düşürülmesini sağlar.",
            "Bu ayrıntı, maç özetlerinde aynı tür faul için neden farklı renklerde kart çıktığını anlamayı kolaylaştırır."
          ],
          "en": [
            "If a referee plays advantage after a DOGSO foul and the attacking side scores or maintains the obvious chance, the offender receives a yellow card rather than a red. Similarly, allowing advantage on a promising attack typically waives the caution for stopping the move.",
            "Understanding this rule clarifies why nearly identical fouls can produce different card outcomes during live broadcasts."
          ],
          "ru": [
            "Если после фола последней надежды арбитр дает преимущество и атака сохраняет явную голевую остроту или завершается голом, вместо удаления показывается желтая карточка.",
            "Знание этого нюанса объясняет, почему внешне похожие нарушения в трансляциях получают разные дисциплинарные решения."
          ]
        }
      }
    ]
  },
  {
    "slug": "lig-dusme-ve-play-off-sistemleri",
    "category": {
      "tr": "Lig Sistemi",
      "en": "Standings",
      "ru": "Таблицы"
    },
    "title": {
      "tr": "Yükselme, Küme Düşme ve Play-Off Formatları Nasıl Çalışır?",
      "en": "How Promotion, Relegation, and Playoff Formats Work",
      "ru": "Как устроены форматы повышения, вылета и плей-офф в лигах"
    },
    "excerpt": {
      "tr": "Doğrudan çıkış/düşüş kontenjanları, play-off eleme ağaçları, bölünmüş lig (split) sistemleri ve küme düşme hattı hesaplarının temel mantığını öğrenin.",
      "en": "Learn the mechanics behind automatic promotion, knockout playoff brackets, split-league seasons, and two-legged relegation ties.",
      "ru": "Разбираем механику прямого повышения и вылета, сеток плей-офф, разделения таблицы на группы и стыковых матчей."
    },
    "readMinutes": 5,
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "author": {
      "tr": "LimonScore Editör Ekibi",
      "en": "LimonScore Editorial Team",
      "ru": "Редакция LimonScore"
    },
    "keyPoints": {
      "tr": [
        "Çoğu ligde ilk sıralar doğrudan üst lige çıkar, sonraki belirli sıralar tek veya çift ayaklı play-off oynar.",
        "Bölünmüş lig (split) sistemlerinde takımlar şampiyonluk ve düşme gruplarına ayrılarak rekabeti sürdürür.",
        "Alt ve üst lig takımlarının karşılaştığı baraj maçları (relegation playoff) ligdeki son bileti belirler.",
        "Puan tablosu bölge şeritleri yalnızca resmi lig sezonlarını yansıtır; kupa veya geçici tablolarda kullanılmaz."
      ],
      "en": [
        "Most divisions combine automatic promotion spots with a knockout playoff bracket for the next tier of finishers.",
        "Split-league formats divide the table mid-season into championship and relegation groups to raise stakes.",
        "Promotion/relegation playoffs pit a top-flight struggler directly against a second-tier contender.",
        "Color-coded zone stripes belong strictly to official league standings rather than cups or provisional tables."
      ],
      "ru": [
        "Большинство лиг сочетает прямые путевки наверх с турниром плей-офф для команд, занявших следующие места.",
        "В форматах с разделением таблицы (split) клубы во второй части сезона делятся на чемпионскую группу и группу вылета.",
        "Стыковые матчи сводят команду из нижней части высшей лиги с претендентом из дивизиона ниже.",
        "Цветовая маркировка зон уместна только в официальных таблицах чемпионатов, а не в кубках."
      ]
    },
    "sections": [
      {
        "heading": {
          "tr": "Doğrudan Kontenjan ve Play-Off Dengesi",
          "en": "Automatic Spots vs Playoff Brackets",
          "ru": "Прямые путевки и турниры плей-офф"
        },
        "paragraphs": {
          "tr": [
            "Birçok Avrupa liginde normal sezon sonunda ilk iki takım doğrudan üst lige yükselirken, üçüncü ila altıncı sıralar arasındaki takımlar son bilet için play-off elemesi oynar. Bu yapı ligin son haftalarına kadar orta sıralardaki takımların da hedef kaybetmeden mücadele etmesini sağlar.",
            "Yarı finaller çoğunlukla çift maçlı oynanırken, tarafsız sahadaki tek maçlık final mücadelesi yüksek gerilim ve büyük mali değer taşır."
          ],
          "en": [
            "Many national pyramids award automatic promotion to the top two finishers while pitting places three through six in a playoff bracket for the final berth. Keeping multiple mid-table clubs in contention keeps late-season fixtures meaningful.",
            "Semifinals often span two legs home and away, culminating in a single high-stakes final at a neutral venue."
          ],
          "ru": [
            "Во многих национальных лигах первые две команды выходят напрямую, а клубы с третьего по шестое место разыгрывают последнюю путевку в плей-офф. Это поддерживает интригу для середины таблицы до самого финиша сезона.",
            "Полуфиналы часто состоят из двух встреч (дома и в гостях), а победитель определяется в финале на нейтральном поле."
          ]
        }
      },
      {
        "heading": {
          "tr": "Bölünmüş Lig (Split) ve Baraj Maçları",
          "en": "Split Leagues and Relegation Playoffs",
          "ru": "Разделение таблицы и стыковые матчи"
        },
        "paragraphs": {
          "tr": [
            "Takım sayısı daha az olan bazı ulusal liglerde normal sezon çift devreli bittikten sonra tablo üst (şampiyonluk) ve alt (düşme) gruplarına ayrılır. Bazı ülkeler normal sezon puanlarını aynen taşırken, bazıları rekabeti sıkılaştırmak için puanları yarıya bölerek final etabını başlatır.",
            "Baraj maçları ise üst ligde son sıraların hemen üstündeki takım ile alt ligin en güçlü adayını doğrudan karşı karşıya getirir."
          ],
          "en": [
            "Smaller domestic leagues frequently split the table after a regular round-robin into championship and relegation groups. Points either carry over completely or get halved to compress the gap before the closing rounds.",
            "Relegation playoffs pit a struggling top-division club directly against a promoted contender from the league below over one or two legs."
          ],
          "ru": [
            "В лигах с меньшим числом клубов после основного этапа таблицу нередко делят на верхнюю и нижнюю группы. Очки при этом либо сохраняются полностью, либо делятся пополам ради дополнительной интриги.",
            "Стыковые матчи напрямую сталкивают борца за выживание из элиты с одним из лидеров второго дивизиона."
          ]
        }
      },
      {
        "heading": {
          "tr": "Puan Tablolarındaki Renk Şeritlerini Okuma",
          "en": "Reading Zone Stripes Correctly",
          "ru": "Как правильно читать цветовые зоны в таблице"
        },
        "paragraphs": {
          "tr": [
            "Resmi sezon puan tablolarında yeşil üst sıra şeridi genellikle şampiyonluk veya üst lige doğrudan çıkışı, mavi şerit kıta kupaları/play-off hattını, kırmızı şerit ise küme düşme tehlikesini simgeler.",
            "LimonScore'da yalnızca resmi API puan tablolarında bu şeritler gösterilir; tek maçlı eleme kupalarında veya sınırlı maçtan oluşan geçici tablolarda yanıltıcı olmaması için bölge şeridi çizilmez."
          ],
          "en": [
            "On official league standings, green bands typically mark title or automatic promotion spots, blue marks continental or playoff berths, and red highlights the relegation zone.",
            "LimonScore restricts zone stripes exclusively to official league tables, hiding them on knockout cups and provisional match-derived rankings so readers never see misleading context."
          ],
          "ru": [
            "В официальных таблицах чемпионатов зеленая полоса обычно обозначает лидерство или прямой выход, синяя — еврокубки или плей-офф, а красная — зону вылета.",
            "На LimonScore цветовые зоны отображаются только для официальных таблиц лиг, чтобы не вводить в заблуждение в кубках и предварительных расчетах."
          ]
        }
      }
    ]
  },
  {
    "slug": "psxg-ve-kaleci-performans-olcumu",
    "category": {
      "tr": "Analiz Rehberi",
      "en": "Analysis Guide",
      "ru": "Гид по анализу"
    },
    "title": {
      "tr": "PSxG (xGOT) Nedir? Kaleci Performansı Nasıl Ölçülür?",
      "en": "What Is PSxG (xGOT)? Measuring Goalkeeper Performance",
      "ru": "Что такое PSxG (xGOT)? Как объективно оценивать вратарей"
    },
    "excerpt": {
      "tr": "Klasik kurtarış yüzdesinin neden eksik kaldığını, isabetli şut sonrası gol beklentisinin (PSxG) kalecinin engellediği golleri nasıl hesapladığını keşfedin.",
      "en": "See why raw save percentage falls short and how post-shot expected goals (PSxG) isolates a goalkeeper's true shot-stopping impact.",
      "ru": "Разбираем, почему простой процент сейвов неточен и как ожидаемые голы после удара (PSxG) измеряют реальный вклад вратаря."
    },
    "readMinutes": 6,
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "author": {
      "tr": "LimonScore Editör Ekibi",
      "en": "LimonScore Editorial Team",
      "ru": "Редакция LimonScore"
    },
    "keyPoints": {
      "tr": [
        "Pre-shot xG şut çekilmeden önceki pozisyon kalitesini, PSxG (xGOT) ise şutun kaleye gidiş açısını ve hızını ölçer.",
        "PSxG eksi yenilen gol (PSxG - GA) değeri pozitifse kaleci beklentinin üzerinde gol önlemiş demektir.",
        "Auta giden şutlar kalecinin kurtarış görevine girmediği için PSxG hesaplamasında yer almaz.",
        "Kaleci istatistikleri yüksek varyansa sahiptir; tek sezonluk zirve veya düşüşler dikkatli yorumlanmalıdır."
      ],
      "en": [
        "Pre-shot xG evaluates the chance before contact, while PSxG (xGOT) grades shot placement and speed on target.",
        "A positive PSxG minus goals allowed means the goalkeeper prevented more goals than an average keeper would.",
        "Off-target shots are excluded from PSxG because the goalkeeper has no save to make.",
        "Shot-stopping stats carry high variance; multi-season trends are safer than short hot streaks."
      ],
      "ru": [
        "Обычный xG оценивает момент до удара, а PSxG (xGOT) учитывает траекторию, силу и угол попадания мяча в створ.",
        "Положительная разница PSxG минус пропущенные голы говорит о том, что вратарь спасал команду чаще среднего.",
        "Удары мимо створа не входят в расчет PSxG, так как они не требуют сейва.",
        "Вратарские метрики подвержены сильным колебаниям, поэтому важна длинная дистанция наблюдений."
      ]
    },
    "sections": [
      {
        "heading": {
          "tr": "Klasik Kurtarış Yüzdesinin Sınırları",
          "en": "Limits of Traditional Save Percentage",
          "ru": "Ограничения классического процента сейвов"
        },
        "paragraphs": {
          "tr": [
            "Geleneksel kurtarış yüzdesi yalnızca tutulan şutları toplam isabetli şuta böler; ancak ceza sahası dışından yavaşça kalecinin üstüne gelen bir şutla doksana giden sert bir plase aynı ağırlıkta sayılır. Bu durum derin blokla oynayıp rakibi hep uzaktan şuta zorlayan takımların kalecilerini yapay biçimde öne çıkarır.",
            "Öte yandan açık oyun oynayan ve sık sık karşı karşıya kalan bir kaleci, çok kritik kurtarışlar yapsa bile maç sonunda daha düşük kurtarış yüzdesiyle görünebilir."
          ],
          "en": [
            "Standard save percentage treats every shot on target equally—a tame long-range effort straight at the keeper carries the same weight as a curling strike headed into the top corner. Goalkeepers behind deep defensive blocks often look artificially strong as a result.",
            "Conversely, a keeper facing close-range one-on-ones every week can post a lower raw save percentage even while pulling off remarkable stops."
          ],
          "ru": [
            "Обычный процент сейвов приравнивает слабый дальний удар прямо в руки к мощному выстрелу в девятку. В результате вратари команд с глубокой обороной часто выглядят статистически лучше, чем есть на самом деле.",
            "Голкипер же, регулярно остающийся один на один с форвардами, может иметь более низкий процент сейвов при выдающейся реальной игре."
          ]
        }
      },
      {
        "heading": {
          "tr": "PSxG - GA (Önlenen Goller) Nasıl Yorumlanır?",
          "en": "How to Read Goals Prevented (PSxG minus GA)",
          "ru": "Как читать показатель предотвращенных голов"
        },
        "paragraphs": {
          "tr": [
            "PSxG (Post-Shot Expected Goals), top ayaktan çıktıktan sonra kalenin hangi köşesine ve hangi hızda gittiğini hesaba katar. Eğer bir sezonda bir kaleciye gelen şutların toplam PSxG değeri 42.0 ise ve o kaleci 36 gol yemişse, +6.0 önlenen gol değeriyle ortalama bir kaleciden altı gol daha az yemiş demektir.",
            "Tam tersine -5.0 gibi negatif bir fark, kalecinin kurtarılması beklenen şutları kaçırdığına işaret eder. Bu değer kendi kalesine atılan goller dışarıda bırakılarak hesaplanır."
          ],
          "en": [
            "Post-shot expected goals (PSxG) evaluates every on-target shot based on trajectory, speed, and exact placement. If a goalkeeper faces 42.0 total PSxG across a campaign and concedes 36 goals, a +6.0 figure means they prevented six more goals than an average keeper.",
            "A negative figure such as -5.0 signals below-average shot-stopping across that sample, typically excluding own goals."
          ],
          "ru": [
            "PSxG анализирует уже состоявшийся удар в створ: куда именно и с какой скоростью летит мяч. Если сумма PSxG по воротам составила 42.0, а вратарь пропустил 36 голов, его результат +6.0 предотвращенных мячей сверх среднего уровня.",
            "Отрицательная разница (например, -5.0) говорит о том, что голкипер пропускал больше, чем ожидалось от среднего вратаря лиги."
          ]
        }
      },
      {
        "heading": {
          "tr": "Modern Kalecinin Diğer Boyutları",
          "en": "Beyond Shot-Stopping Alone",
          "ru": "Что еще важно помимо сейвов"
        },
        "paragraphs": {
          "tr": [
            "PSxG mükemmel bir çizgi kaleciliği ölçütüdür ancak modern bir kalecinin tüm görevini kapsamaz. Yan toplara çıkıp hava topu alma, ceza sahası dışına çıkıp savunma arkası topları süpürme (sweeping) ve baskı altında ayakla oyun kurma becerisi ayrı metriklerle değerlendirilmelidir.",
            "En dengeli değerlendirme; çizgi performansı (PSxG - GA), kesilen orta yüzdesi ve baskı altındaki pas başarısını birlikte okumakla elde edilir."
          ],
          "en": [
            "While PSxG isolates shot-stopping superbly, it does not capture claiming crosses, sweeping balls behind a high line, or distributing calmly under press.",
            "A complete goalkeeper profile combines goals prevented with aerial claim rates and pass completion under pressure."
          ],
          "ru": [
            "PSxG отлично отражает игру на линии, но не учитывает выходы на навесы, страховку высокой линии обороны и качество игры ногами под прессингом.",
            "Объективный портрет современного вратаря строится на сочетании предотвращенных голов, успешных выходов и точности передач."
          ]
        }
      }
    ]
  },
];

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}