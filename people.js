// TASLAK VERİ: kaynak bağlantıları ve alıntılar henüz tek tek kontrol edilmedi.
// Her kaynak için verified:true yapmadan önce sayfayı açıp bilgiyi doğrula, alıntıyı quote alanına yaz.
// Fotoğraf varsa photo: "dosya.jpg" ve photoCredit: "Sanatçı / Lisans" ekle; yoksa site temsili görsel gösterir.
// tags: kişinin kartında sol altta küçük etiket olarak görünür (birden fazla olabilir).

window.GROUPS = ["Bilim insanı", "Tarihi asker", "İş insanı"];

window.PEOPLE = [
  {
    name: "Marie Curie",
    group: "Bilim insanı",
    years: "1867 – 1934",
    tagline: "İki farklı bilim dalında Nobel kazanan ilk kişi.",
    photo: Marie.jpg,
    tags: ["bilim insanı", "fizikçi", "kimyager", "Nobel ödüllü"],
    paragraphs: [
      { text: "Polonya doğumlu Curie, radyoaktivite üzerine yaptığı çalışmalarla tanındı ve 1903'te fizik alanında Nobel Ödülü'nü paylaştı.", src: [0, 1] },
      { text: "1911'de kimya alanında ikinci Nobel'ini aldı; polonyum ve radyum elementlerinin keşfi bu çalışmanın merkezindeydi.", src: [0, 1, 2] }
    ],
    sources: [
      { title: "Nobel Prize – Marie Curie biyografisi", url: "https://www.nobelprize.org/prizes/physics/1903/marie-curie/biographical/", quote: "", verified: false },
      { title: "Britannica – Marie Curie", url: "https://www.britannica.com/biography/Marie-Curie", quote: "", verified: false },
      { title: "Nobel Prize – Kimya 1911", url: "https://www.nobelprize.org/prizes/chemistry/1911/summary/", quote: "", verified: false }
    ]
  },
  {
    name: "Aziz Sancar",
    group: "Bilim insanı",
    years: "1946 –",
    tagline: "Mardin'in Savur ilçesinden Nobel'e uzanan bir DNA onarımı hikâyesi.",
    photo: "sancar.jpg",
    tags: ["bilim insanı", "hekim", "akademisyen", "Nobel ödüllü"],
    paragraphs: [
      { text: "Aziz Sancar 8 Eylül 1946'da Mardin'in Savur ilçesinde, sekiz çocuklu bir ailenin yedincisi olarak doğdu. Ailesi alt-orta gelirliydi; anne babası okula gitmemişti ama çocuklarının eğitimini önemsiyordu.", src: [0, 1, 3] },
      { text: "İlk ve orta öğrenimini büyük ölçüde Savur'da yaptı. İlçede lise olmadığı için liseyi Mardin'de okudu. O yıllarda tek tutkusu ders değildi: lisede ve yerel takımlarda kaleciydi, refleksleriyle öne çıkıyordu.", src: [0, 3] },
      { text: "1969'da İstanbul Üniversitesi Tıp Fakültesi'nden mezun oldu. Sonraki yıllarda ABD'de çalışmalarını sürdürdü ve DNA'nın hasar gördüğünde hücre tarafından nasıl onarıldığını inceledi.", src: [2] },
      { text: "2015'te Tomas Lindahl ve Paul Modrich ile birlikte Nobel Kimya Ödülü'nü aldı; ödül, hücrelerin hasarlı DNA'yı onarma mekanizmalarının haritalanması için verildi. Ödül sırasında Kuzey Karolina Üniversitesi'nde (Chapel Hill) görevliydi. Bilim alanında bu ödülü alan ilk Türk vatandaşı oldu.", src: [1, 2] },
      { text: "Nobel madalyasını ve sertifikasını Anıtkabir'e verdi. Bu başarıda Cumhuriyet'in eğitim devriminin payı olduğunu söyledi.", src: [2] }
    ],
    sources: [
      { title: "Nobel Prize – Aziz Sancar biyografisi (kendi anlatımı)", url: "https://www.nobelprize.org/prizes/chemistry/2015/sancar/biographical", quote: "I was very good because I had fast reflexes and was fearless.", verified: true },
      { title: "Nobel Prize – Aziz Sancar, bilgiler", url: "https://www.nobelprize.org/prizes/chemistry/2015/sancar/facts/", quote: "for mechanistic studies of DNA repair", verified: true },
      { title: "Üsküdar Üniversitesi – Aziz Sancar", url: "https://uskudar.edu.tr/en/aziz-sancar", quote: "first Turkish citizen to receive this award in the field of science", verified: true },
      { title: "TÜBİTAK Bilim ve Teknik – Aziz Sancar", url: "https://bilimteknik.tubitak.gov.tr/wp-content/uploads/sites/154/2025/09/87f73ad0-7b81-411f-8789-6ecc58efac9c-1.pdf", quote: "", verified: true }
    ]
  },
  {
    name: "Ada Lovelace",
    group: "Bilim insanı",
    years: "1815 – 1852",
    tagline: "Analitik Makine için yazılmış ilk algoritmayla anılan matematikçi.",
    photo: null,
    tags: ["bilim insanı", "matematikçi"],
    paragraphs: [
      { text: "Charles Babbage'ın tasarladığı Analitik Makine üzerine yaptığı çeviri ve notlarla tanındı.", src: [0, 1] },
      { text: "Notlarında makinenin sayı hesabının ötesinde sembolleri de işleyebileceğini öngördü; bu yüzden bilgisayar tarihinde önemli bir yeri var.", src: [0, 2] }
    ],
    sources: [
      { title: "Britannica – Ada Lovelace", url: "https://www.britannica.com/biography/Ada-Lovelace", quote: "", verified: false },
      { title: "Science Museum – Ada Lovelace", url: "https://www.sciencemuseum.org.uk/objects-and-stories/ada-lovelace-and-first-computer-programme", quote: "", verified: false },
      { title: "Computer History Museum – Ada Lovelace", url: "https://computerhistory.org/profile/ada-lovelace/", quote: "", verified: false }
    ]
  },
  {
    name: "Hannibal Barca",
    group: "Tarihi asker",
    years: "MÖ 247 – MÖ 183 civarı",
    tagline: "Alpleri filleriyle aşıp Roma'ya saldıran Kartaca komutanı.",
    photo: hannibal.jpg,
    tags: ["komutan", "devlet adamı"],
    paragraphs: [
      { text: "İkinci Pön Savaşı'nda Hannibal, İber Yarımadası'ndan yola çıkıp Alpler üzerinden İtalya'ya girdi.", src: [0, 1] },
      { text: "MÖ 216'daki Cannae Muharebesi'nde Roma ordusunu kuşatarak ağır bir yenilgiye uğrattı; savaş taktikleri bugün hâlâ okutulur.", src: [0, 1, 2] }
    ],
    sources: [
      { title: "Britannica – Hannibal", url: "https://www.britannica.com/biography/Hannibal-Carthaginian-general", quote: "", verified: false },
      { title: "World History Encyclopedia – Hannibal", url: "https://www.worldhistory.org/hannibal/", quote: "", verified: false },
      { title: "Britannica – Battle of Cannae", url: "https://www.britannica.com/event/Battle-of-Cannae", quote: "", verified: false }
    ]
  },
  {
    name: "Steve Jobs",
    group: "İş insanı",
    years: "1955 – 2011",
    tagline: "Apple'ın kurucu ortağı ve uzun yıllar CEO'su.",
    photo: null,
    tags: ["iş insanı", "girişimci"],
    paragraphs: [
      { text: "Jobs, 1976'da Steve Wozniak ile Apple'ı kurdu; 1985'te şirketten ayrıldı, 1997'de geri döndü.", src: [0, 1] },
      { text: "Dönüşünden sonra şirket iMac, iPod, iPhone ve iPad gibi ürünlerle yeniden büyüdü. Pixar'ın da yönetiminde yer almıştı.", src: [0, 1, 2] }
    ],
    sources: [
      { title: "Britannica – Steve Jobs", url: "https://www.britannica.com/biography/Steve-Jobs", quote: "", verified: false },
      { title: "Apple Newsroom – Steve Jobs", url: "https://www.apple.com/newsroom/2011/10/05Apple-Statement-on-the-Passing-of-Steve-Jobs/", quote: "", verified: false },
      { title: "Stanford – Jobs 2005 konuşması", url: "https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says", quote: "", verified: false }
    ]
  }
];
