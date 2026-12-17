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
];

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}