// Her kişi için: tags (kartın sol altındaki etiketler), photo (dosya adı ya da null), photoCredit (fotoğraf künyesi).
// Kaynaklar: verified:true yalnızca kaynağın ilgili bölümü okunduysa verilir. Alıntılar kısa tutulur (15 kelimeden az).
// Fotoğraf varsa photo: "dosya.jpg" ve photoCredit: "Fotoğrafçı / Lisans" ekle; yoksa site temsili görsel gösterir.

window.GROUPS = ["Bilim insanı", "Tarihi asker", "İş insanı"];

window.PEOPLE = [
  {
    "name": "Marie Curie",
    "group": "Bilim insanı",
    "years": "1867 – 1934",
    "tagline": "İki ayrı bilim dalında Nobel kazanan tek insan.",
    "photo": null,
    "tags": [
      "bilim insanı",
      "fizikçi",
      "kimyager",
      "Nobel ödüllü"
    ],
    "paragraphs": [
      {
        "text": "Marie Curie, asıl adıyla Maria Skłodowska, 7 Kasım 1867'de Varşova'da doğdu. Babası bir lise öğretmeniydi; ailesi eğitime büyük önem veren bir öğretmenler ailesiydi. Aile, Polonya kültürünü silmeye çalışan baskıcı Çarlık yönetimi altında zorlanıyordu.",
        "src": [
          0,
          1,
          3
        ]
      },
      {
        "text": "11 yaşındayken annesi tüberkülozdan, en büyük ablası tifüsten öldü. Eğitimini sürdürmek için Paris'e gitti. 1894'te Pierre Curie'nin laboratuvarında çalışırken onunla tanıştı, ertesi yıl evlendiler; Pierre hem eşi hem de radyoaktivite alanındaki meslektaşı oldu.",
        "src": [
          3,
          1
        ]
      },
      {
        "text": "1896'da Henri Becquerel'in radyoaktiviteyi keşfetmesi Curie çiftine ilham verdi. Pek çok madde ve mineralde radyoaktivite aradılar ve bunlardan, uranyumdan daha radyoaktif iki yeni element çıkardılar: polonyum ve radyum. Polonyum, 1898'de Marie'nin doğduğu ülkenin adıyla anıldı. Radyum tuzlarını ton ton cevherden ayırmak için yıllarca havalandırması kötü bir barakada çalıştılar.",
        "src": [
          4,
          2,
          3
        ]
      },
      {
        "text": "1903'te radyasyon olayları üzerine çalışmalarıyla Pierre ve Becquerel ile birlikte Nobel Fizik Ödülü'nü aldı ve Nobel kazanan ilk kadın oldu. Fransız akademisyenler başta yalnızca Pierre ile Becquerel'i önermişti; Pierre eşinin de ödülü paylaşmasında ısrar etti. Pierre 1906'da öldü, Marie çalışmalarını sürdürdü.",
        "src": [
          2,
          4
        ]
      },
      {
        "text": "1911'de radyumun izolasyonu ve bu elementin doğasının incelenmesi nedeniyle bu kez Kimya Nobel'ini kazandı. Hâlâ iki farklı bilim kategorisinde Nobel alan tek kişi. Birinci Dünya Savaşı'nda seyyar röntgen ekipleri kurdu ve radyumun acıyı dindirmek için tıpta kullanılmasını savundu. Paris'teki Radyum Enstitüsü'nde Curie Laboratuvarı'nın direktörlüğünü yaptı.",
        "src": [
          0,
          1,
          2,
          4
        ]
      },
      {
        "text": "Curie çifti çalıştıkları maddelerin tehlikesini tam bilmiyordu; ikisi de sürekli radyasyon hastalığıyla boğuştu. Marie, 4 Temmuz 1934'te 66 yaşında öldü; ölümünün nedeni büyük olasılıkla radyasyona bağlı aplastik anemiydi. 1899-1902 arası deney defteri bile hâlâ radyoaktif ve 1.500 yıl daha öyle kalacak.",
        "src": [
          1,
          3
        ]
      }
    ],
    "sources": [
      {
        "title": "Nobel Prize – Marie Curie biyografisi (Kimya 1911)",
        "url": "https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/biographical/",
        "quote": "quiet, dignified and unassuming",
        "verified": true
      },
      {
        "title": "Nobel Prize – Marie Curie, bilgiler (Kimya 1911)",
        "url": "https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/",
        "quote": "discovery of the elements radium and polonium",
        "verified": true
      },
      {
        "title": "Nobel Prize – Bilimi değiştiren kadınlar: Marie Curie",
        "url": "https://www.nobelprize.org/stories/women-who-changed-science/marie-curie/",
        "quote": "I was taught that the way of progress was neither swift nor easy.",
        "verified": true
      },
      {
        "title": "Nobel Prize – Marie Curie makalesi (Fizik 1903)",
        "url": "https://www.nobelprize.org/prizes/physics/1903/marie-curie/article/",
        "quote": "still radioactive and will be for 1,500 years",
        "verified": true
      },
      {
        "title": "Nobel Prize – Marie Curie, bilgiler (Fizik 1903)",
        "url": "https://nobelprize.org/prizes/physics/1903/marie-curie",
        "quote": "organized mobile X-ray teams",
        "verified": true
      }
    ]
  },
  {
    "name": "Aziz Sancar",
    "group": "Bilim insanı",
    "years": "1946 –",
    "tagline": "Mardin'in Savur ilçesinden Nobel'e uzanan bir DNA onarımı hikâyesi.",
    "photo": "sancar.jpg",
    "tags": [
      "bilim insanı",
      "hekim",
      "akademisyen",
      "Nobel ödüllü"
    ],
    "paragraphs": [
      {
        "text": "Aziz Sancar 8 Eylül 1946'da Mardin'in Savur ilçesinde, sekiz çocuklu bir ailenin yedincisi olarak doğdu. Ailesi alt-orta gelirliydi; anne babası okula gitmemişti ama çocuklarının eğitimini önemsiyordu.",
        "src": [
          0,
          1,
          3
        ]
      },
      {
        "text": "İlk ve orta öğrenimini büyük ölçüde Savur'da yaptı. İlçede lise olmadığı için liseyi Mardin'de okudu. O yıllarda tek tutkusu ders değildi: lisede ve yerel takımlarda kaleciydi, refleksleriyle öne çıkıyordu.",
        "src": [
          0,
          3
        ]
      },
      {
        "text": "1969'da İstanbul Üniversitesi Tıp Fakültesi'nden mezun oldu. Sonraki yıllarda ABD'de çalışmalarını sürdürdü ve DNA'nın hasar gördüğünde hücre tarafından nasıl onarıldığını inceledi.",
        "src": [
          2
        ]
      },
      {
        "text": "2015'te Tomas Lindahl ve Paul Modrich ile birlikte Nobel Kimya Ödülü'nü aldı; ödül, hücrelerin hasarlı DNA'yı onarma mekanizmalarının haritalanması için verildi. Ödül sırasında Kuzey Karolina Üniversitesi'nde (Chapel Hill) görevliydi. Bilim alanında bu ödülü alan ilk Türk vatandaşı oldu.",
        "src": [
          1,
          2
        ]
      },
      {
        "text": "Nobel madalyasını ve sertifikasını Anıtkabir'e verdi. Bu başarıda Cumhuriyet'in eğitim devriminin payı olduğunu söyledi.",
        "src": [
          2
        ]
      }
    ],
    "sources": [
      {
        "title": "Nobel Prize – Aziz Sancar biyografisi (kendi anlatımı)",
        "url": "https://www.nobelprize.org/prizes/chemistry/2015/sancar/biographical",
        "quote": "I was very good because I had fast reflexes and was fearless.",
        "verified": true
      },
      {
        "title": "Nobel Prize – Aziz Sancar, bilgiler",
        "url": "https://www.nobelprize.org/prizes/chemistry/2015/sancar/facts/",
        "quote": "for mechanistic studies of DNA repair",
        "verified": true
      },
      {
        "title": "Üsküdar Üniversitesi – Aziz Sancar",
        "url": "https://uskudar.edu.tr/en/aziz-sancar",
        "quote": "first Turkish citizen to receive this award in the field of science",
        "verified": true
      },
      {
        "title": "TÜBİTAK Bilim ve Teknik – Aziz Sancar",
        "url": "https://bilimteknik.tubitak.gov.tr/wp-content/uploads/sites/154/2025/09/87f73ad0-7b81-411f-8789-6ecc58efac9c-1.pdf",
        "quote": "",
        "verified": true
      }
    ]
  },
  {
    "name": "Ada Lovelace",
    "group": "Bilim insanı",
    "years": "1815 – 1852",
    "tagline": "Analitik Makine için yazdığı notlarla bilgisayar tarihine geçen matematikçi.",
    "photo": null,
    "tags": [
      "bilim insanı",
      "matematikçi",
      "bilgisayar öncüsü"
    ],
    "paragraphs": [
      {
        "text": "Ada Lovelace 1815'te Londra'da Augusta Ada Byron olarak doğdu. Şair Lord Byron ile Annabella Milbanke'nin tek yasal çocuğuydu.",
        "src": [
          0,
          2
        ]
      },
      {
        "text": "1833'te, on yedi yaşındayken bir partide Charles Babbage ile tanıştı; Babbage ona makinesinin küçük, çalışan bir bölümünü gösterdi ve Ada çok etkilendi. Tanışmayı özel öğretmeni Mary Somerville sağlamıştı. 1835'te William King ile evlendi; kocası 1838'de Lovelace Kontu olunca Ada da Lovelace Kontesi oldu.",
        "src": [
          0,
          1,
          2
        ]
      },
      {
        "text": "1842-43 arasında İtalyan askerî mühendis Luigi Menabrea'nın Analitik Makine üzerine yazdığı makaleyi İngilizceye çevirdi ve çevirinin yanına \"Notlar\" adını verdiği kendi açıklamalarını ekledi. Notlar, özgün makalenin yaklaşık üç katı uzunluğundaydı. Çeviriyi yalnızca \"A.A.L.\" baş harfleriyle imzaladı. Notlardan biri (Note G), Bernoulli sayılarının delikli kartlarla nasıl hesaplanacağını ayrıntılı biçimde anlatır.",
        "src": [
          4,
          1,
          3
        ]
      },
      {
        "text": "Ada, makineyi yalnızca sayı işleyen bir araç olarak görmedi: notlarında sembolleri, harfleri ve hatta müzik notalarını da işleyebileceğini yazdı. Makineyi, Jakar dokuma tezgâhının çiçek ve yaprak dokuması gibi cebirsel desenler dokuyan bir şey olarak anlattı. Sınırını da çizdi: makinenin hiçbir şeyi kendiliğinden icat edemeyeceğini söyledi. Alan Turing bu söze ünlü makalelerinden birinde \"Lady Lovelace'in İtirazı\" adını verdi.",
        "src": [
          2,
          0,
          3
        ]
      },
      {
        "text": "Ada'ya sık sık \"ilk programcı\" denir, ancak Babbage ile iş birliği çok yakın olduğu için katkısının ne kadarının ona ait olduğu tartışılıyor. Analitik Makine hiç tamamlanmadı; Babbage ölmeden önce yalnızca küçük bir parçasını bitirebildi. Ada 1852'de öldü. 2009'da kurulan Ada Lovelace Günü, bilim ve teknolojideki kadınların başarılarını anmak için kutlanıyor.",
        "src": [
          0,
          4,
          2
        ]
      }
    ],
    "sources": [
      {
        "title": "Computer History Museum – Ada Lovelace",
        "url": "https://www.computerhistory.org/babbage/adalovelace/",
        "quote": "weaves algebraic patterns just as the Jacquard loom weaves flowers and leaves",
        "verified": true
      },
      {
        "title": "MacTutor (St Andrews) – Ada Lovelace",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Lovelace.html",
        "quote": "",
        "verified": true
      },
      {
        "title": "Science Museum Group – Ada Lovelace",
        "url": "https://collection.sciencemuseumgroup.org.uk/people/cp38764/ada-lovelace",
        "quote": "a century ahead of her time in imagining a general purpose device",
        "verified": true
      },
      {
        "title": "Bodleian Libraries – Ada Lovelace hakkında",
        "url": "https://blogs.bodleian.ox.ac.uk/adalovelace/about-ada-lovelace/",
        "quote": "no pretensions whatever to originate anything",
        "verified": true
      },
      {
        "title": "National Geographic – Ada Lovelace",
        "url": "https://www.nationalgeographic.com/history/history-magazine/article/this-countess-of-computing-wrote-the-first-computer-program",
        "quote": "",
        "verified": true
      }
    ]
  },
  {
    "name": "Hannibal Barca",
    "group": "Tarihi asker",
    "years": "MÖ 247 – MÖ 183 civarı",
    "tagline": "Alpleri savaş filleriyle aşıp İtalya'ya giren Kartacalı komutan.",
    "photo": null,
    "tags": [
      "tarihi asker",
      "komutan",
      "Kartacalı"
    ],
    "paragraphs": [
      {
        "text": "Hannibal Barca MÖ 247'de doğdu. Babası Hamilcar Barca, Birinci Pön Savaşı'nın (MÖ 264-241) büyük Kartaca komutanıydı. Hannibal'in kendisi de antik çağın en büyük generallerinden biri sayılır; taktikleri bugün hâlâ incelenir.",
        "src": [
          0
        ]
      },
      {
        "text": "MÖ 221'de Kartaca'nın İspanya'daki ordularının komutasını aldı ve Cartagena'yı (Qart Hadasht) üs yaptı. MÖ 219'da Roma'nın müttefiki Saguntum kentine saldırdı. Romalılar Hannibal'in kendilerine teslim edilmesini istedi, Kartaca reddetti ve İkinci Pön Savaşı başladı; Roma MÖ 218 martında resmen savaş ilan etti.",
        "src": [
          1,
          3,
          0
        ]
      },
      {
        "text": "MÖ 218'de İspanya'dan yola çıkıp Pireneler'i ve Alpler'i aşarak İtalya'ya girdi; ordusunda savaş fillerinin de bulunduğu anlatılır. Biography.com'daki anlatıma göre geçişin 15. gününde, Cartagena'dan beş aydan uzun süre sonra, 20.000 piyade, 6.000 süvari ve 37 filiyle Alpler'den çıktı. Bu geçiş Romalıları hazırlıksız yakaladı.",
        "src": [
          3,
          2,
          1
        ]
      },
      {
        "text": "MÖ 216 ağustosunda Roma ordusu Hannibal'in ordusunu Cannae yakınlarında sıkıştırdı; savaş 2 Ağustos'ta yapıldı ve Hannibal kazandı. Cannae, Roma tarihinin en ağır yenilgisi olarak anılır. Trasimene gibi başka zaferler de kazandı, ama Roma kentini hiçbir zaman alamadı.",
        "src": [
          1,
          2,
          3,
          4
        ]
      },
      {
        "text": "19 Ekim MÖ 202'de Zama Savaşı'nda Scipio Africanus onu yendi ve İkinci Pön Savaşı Roma'nın zaferiyle bitti. Scipio, Hannibal'in kendi taktiklerini ona karşı kullandı. Roma da bu savaştan ders aldı: süvariye ve istihbarata daha fazla önem vermeye başladı.",
        "src": [
          1,
          5
        ]
      },
      {
        "text": "Zama'dan sonra Hannibal MÖ 196'da Kartaca'da yargıç (sufet) seçildi, ardından siyasi sürgüne çıktı. MÖ 195'te Seleukos Kralı III. Antiochos'un sarayına sığındı ve danışmanı oldu; MÖ 189'da Gortyn ona sığınak verdi. Yaklaşık MÖ 183'te, 65 yaşında Libyssa'da (bugünkü Gebze) öldü.",
        "src": [
          4,
          1,
          3
        ]
      }
    ],
    "sources": [
      {
        "title": "World History Encyclopedia – Hannibal",
        "url": "https://www.worldhistory.org/Hannibal/",
        "quote": "one of the greatest generals of antiquity",
        "verified": true
      },
      {
        "title": "World History Encyclopedia – Hannibal zaman çizelgesi",
        "url": "https://worldhistory.org/timeline/hannibal",
        "quote": "worst defeat in Roman history",
        "verified": true
      },
      {
        "title": "Livius.org – Hannibal Barca",
        "url": "https://www.livius.org/articles/person/hannibal-3-barca",
        "quote": "caught the Romans off guard by crossing the Alps",
        "verified": true
      },
      {
        "title": "Biography.com – Hannibal",
        "url": "https://www.biography.com/military-figures/hannibal",
        "quote": "never taking the city itself",
        "verified": true
      },
      {
        "title": "Oxford University Press – Hannibal (bölüm özeti)",
        "url": "https://academic.oup.com/edited-volume/61673/chapter-abstract/548937899",
        "quote": "Hannibal survived Zama to be elected as one of the civic magistrates",
        "verified": true
      },
      {
        "title": "The Conversation – Hannibal kimdi?",
        "url": "https://theconversation.com/who-was-hannibal-how-one-brilliant-general-almost-brought-ancient-rome-to-its-knees-235009",
        "quote": "Scipio used Hannibal's own tactics against him",
        "verified": true
      }
    ]
  },
  {
    "name": "Steve Jobs",
    "group": "İş insanı",
    "years": "1955 – 2011",
    "tagline": "Apple'ın kurucu ortağı; şirketi ayrılıp geri dönerek yeniden ayağa kaldırdı.",
    "photo": null,
    "tags": [
      "iş insanı",
      "girişimci",
      "Apple kurucu ortağı"
    ],
    "paragraphs": [
      {
        "text": "Steve Jobs 24 Şubat 1955'te San Francisco'da doğdu. Biyolojik anne babası Wisconsin Üniversitesi'nde yüksek lisans öğrencisiydi ve onu evlatlık verdi. Jobs zekiydi ama yönsüzdü: üniversiteyi bıraktı, çeşitli işler denedi ve bir süre Atari'de teknisyen olarak çalıştı.",
        "src": [
          0,
          1,
          4
        ]
      },
      {
        "text": "1976'da Steve Wozniak ve Ronald Wayne ile Apple'ı kurdu. İlk ürünleri, Wozniak'ın elle yaptığı devre kartı olan Apple I'di; üretimi finanse etmek için Jobs Volkswagen minibüsünü sattı. Ailesinin Los Altos'taki evinin garajında başladılar ve Apple I'den yalnızca 200 adet sattılar. Wayne, hissesini kısa süre sonra 800 dolara devretti.",
        "src": [
          1,
          4,
          0
        ]
      },
      {
        "text": "1985'te Apple'daki bir güç savaşının ardından şirketten ayrıldı ve NeXT'i kurdu. 1986'da Pixar'ı George Lucas'tan 10 milyon dolardan az bir bedelle satın aldı. NeXT'in 6.500 dolarlık bilgisayarı (NeXT Cube) piyasada tutunamadı; Pixar'ın Toy Story'si ise 1995'in en çok hasılat yapan filmi oldu.",
        "src": [
          2,
          3
        ]
      },
      {
        "text": "1997'de Apple, NeXT'i satın alınca Jobs şirkete döndü ve aynı yılın temmuzunda CEO oldu. Mac OS X, NeXT'in işletim sistemine dayanıyordu. iMac ilk beş ayda yaklaşık 800.000 adet sattı. Sonraki yıllarda iPod, iPhone, MacBook Air ve iPad gibi ürünler çıktı.",
        "src": [
          3,
          4,
          0
        ]
      },
      {
        "text": "Jobs, sağlık sorunları artınca 24 Ağustos 2011'de CEO'luğu Tim Cook'a devretti ve 5 Ekim 2011'de 56 yaşında pankreas kanserinden öldü. Ulusal Mühendislik Akademisi'nin anma yazısı onu kişisel bilgisayar endüstrisinin gelişimine katkısıyla anıyor; aynı yazı, birlikte çalışması kolay biri olmadığını da not ediyor.",
        "src": [
          1,
          3,
          0
        ]
      }
    ],
    "sources": [
      {
        "title": "Biography.com – Steve Jobs",
        "url": "https://www.biography.com/technology/steve-jobs",
        "quote": "smart but directionless",
        "verified": true
      },
      {
        "title": "Ulusal Mühendislik Akademisi – Steven P. Jobs anma yazısı",
        "url": "https://www.nationalacademies.org/read/26799/chapter/36",
        "quote": "contributions to creation and development of the personal computer industry",
        "verified": true
      },
      {
        "title": "Computerworld – Steve Jobs'ın hayatındaki önemli olaylar",
        "url": "https://www.computerworld.com/?p=1476210",
        "quote": "Buys Pixar from George Lucas for less than $10 million",
        "verified": true
      },
      {
        "title": "9to5Mac – Steve Jobs",
        "url": "https://9to5mac.com/guides/steve-jobs/",
        "quote": "",
        "verified": true
      },
      {
        "title": "TechSpot – Steve Jobs zaman çizelgesi",
        "url": "https://www.techspot.com/news/45862-steve-jobs-tech-icon-timeline.html",
        "quote": "",
        "verified": true
      }
    ]
  }
];
