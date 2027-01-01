// v3 시험판 콘텐츠. 터키어는 원어민 검수 전 초안. 디자인과 분리해서 3개 시안이 같은 내용을 씀
const PHOTO = f => `ph/${f}.jpg`;
const POSTS = {
  // 1. 호칭 (오빠·언니·형·누나)
  h: [
    { t: 'cover', photo: 'couple_neon', pos: '55% 50%', kicker: 'Dil', q: 'Dizide neden kızlar “oppa”, erkekler “hyung” diyor?', dek: 'Korecede “abi” ve “abla” demenin dört yolu var.' },
    { t: 'text', photo: 'seoul_neon', kicker: 'Kural', title: 'Önce konuşana bak', body: 'Korecede ağabey ve abla için kullanılan kelime, <b>konuşan kişinin cinsiyetine</b> göre değişir. “Oppa” ve “noona”da bu kural kesin; “unnie” ve “hyung”da çoğunlukla böyle.' },
    { t: 'table', kicker: 'Dört kelime', title: 'Kim, kime ne der?', groups: [
      ['Konuşan kadınsa', [['oppa', '오빠', 'abi'], ['unnie', '언니', 'abla']]],
      ['Konuşan erkekse', [['hyung', '형', 'abi'], ['noona', '누나', 'abla']]]] },
    { t: 'text', photo: 'couple_winter', kicker: 'Peki sevgili?', title: '“Oppa” sevgili demek değil', body: 'Kadınlar, kendinden büyük ve yakın hissettiği erkeklere de <b>oppa</b> der. Dizide sevgiliye “oppa” denmesi bu yüzden: kelimenin anlamı “sevgili” değil, “yakın, büyük erkek”.' },
    { t: 'text', photo: 'istanbul', kicker: 'Türkçede', title: 'Herkes aynı kelimeyi kullanır', body: 'Türkçede kadın da erkek de <b>abi</b> ve <b>abla</b> der. Korecede ise bir erkek “oppa” demez; o, “hyung” der.' },
    { t: 'end', ko: '오빠', rom: 'oppa', mean: 'Bir kadının ağabeyi ya da kendinden büyük, yakın bir erkek.', src: 'Kaynak: Standart Kore Dili Sözlüğü (Ulusal Kore Dili Enstitüsü) · TDK Güncel Türkçe Sözlük' },
  ],
  // 2. 김장
  k: [
    { t: 'cover', photo: 'p10_cabbage', pos: '50% 50%', kicker: 'Kasım', q: 'Kasımda Kore\'de neden herkes onlarca lahana alıyor?', dek: 'Cevap tek kelime: kimjang.' },
    { t: 'text', photo: 'p10_kimjang', kicker: 'Kimjang', title: 'Kışlık kimchi, tek seferde', body: 'Kış boyunca yenecek kimchi, tek seferde ve bol miktarda hazırlanır. Buna <b>kimjang</b> denir.' },
    { t: 'steps', photo: 'p10_cabbage2', kicker: 'Nasıl?', title: 'Üç aşama', items: ['Lahanalar ikiye bölünür ve tuzlanır', 'Kırmızı biber ve sarımsakla bir harç hazırlanır', 'Harç yaprakların arasına sürülür, kimchi saklanır'] },
    { t: 'text', photo: 'p12_autumn', kicker: 'Neden şimdi?', title: 'Sonbaharın sonu', body: 'Kimjang, kış gelmeden yapılır. Eskiden takvimde kışın başlangıcı sayılan <b>ipdong</b> (7 Kasım civarı) zamanında yapılırdı; bugün ise çoğunlukla kasım ayında yapılıyor.' },
    { t: 'num', kicker: 'UNESCO', num: '2013', unit: 'İnsanlığın mirası', body: 'Kimjang sadece yemek yapmak değil. Geleneksel olarak aileler ve komşular sırayla birbirine yardım eder ve kimchiyi paylaşır. UNESCO bu geleneği 2013\'te listesine aldı.' },
    { t: 'end', ko: '김장', rom: 'kimjang', mean: 'Kış için kimchiyi topluca hazırlama ve paylaşma geleneği.', src: 'Kaynak: UNESCO (2013) · Kore Halk Kültürü Ansiklopedisi (Ulusal Halk Müzesi)' },
  ],
};

// 2주차: 수능
POSTS.s = [
  { t: 'cover', photo: 'p9_plane', pos: '50% 60%', kicker: 'Sınav', q: 'Kore\'de bir sınav için neden uçaklar bekletiliyor?', dek: '19 Kasım: Kore\'nin üniversite sınavı Suneung.' },
  { t: 'text', photo: 'p9_desk', kicker: 'Suneung', title: 'Yılda bir gün, tek sınav', body: 'Kore\'de üniversiteye girişte kullanılan bu sınav yılda bir kez yapılır. Bu yıl tarih <b>19 Kasım</b>; yaklaşık <b>552 bin</b> kişi başvurdu. Sınav sabah 8.40\'ta başlar, akşam 17.45\'e kadar sürer.' },
  { t: 'steps', photo: 'p9_commute', kicker: 'O gün', title: 'Ülke sınava göre ayarlanır', items: ['Kurum ve şirketlerden mesaiyi 10.00\'da başlatmaları istenir; adaylar trafiğe takılmasın diye', 'İngilizce dinleme bölümünde (13.10–13.35) uçakların iniş ve kalkışı ayarlanır', 'Geç kalan adayları polis sınav yerine yetiştirir'] },
  { t: 'num', kicker: 'Geçen yıl', num: '140', unit: 'uçuşun saati değişti', body: '2025 sınavında dinleme bölümü boyunca 35 dakika iniş ve kalkış yapılmadı. Havadaki uçaklar 3 km\'nin üzerinde bekledi.' },
  { t: 'text', photo: 'p9_police', kicker: 'Polis', title: 'Sabah saatlerinde 234 yardım', body: 'Geçen yılki sınav günü, sabah saatlerinde polis adaylara 234 kez yardım etti. Bunların 134\'ü, adayı devriye arabasıyla sınav yerine götürmekti.' },
  { t: 'end', ko: '수능', rom: 'suneung', mean: 'Kore\'de üniversiteye girişte kullanılan ulusal sınav. Uzun adının kısaltması.', src: 'Kaynak: Kore Eğitim Bakanlığı, korea.kr (2026-10-20) · Kyunghyang Shinmun (2025-11-11) · Seoul Economic Daily (2025-11-13)' },
];

// 2주차: 팁
POSTS.t = [
  { t: 'cover', photo: 'tip_table', pos: '50% 50%', kicker: 'Seyahat', q: 'Kore\'de restoranda bahşiş bırakılır mı?', dek: 'Kısa cevap: genellikle hayır.' },
  { t: 'text', photo: 'tip_pay', kicker: 'Kural', title: 'Bahşiş beklenmez', body: 'Kore Turizm Örgütü\'ne göre Kore\'de bahşiş zorunlu değildir ve beklenmez. Hesapta yazan tutarı ödemen yeterli.' },
  { t: 'text', photo: 'tip_price', kicker: 'Fiyat', title: 'Menüdeki fiyat, ödenen fiyat', body: 'Restoran ve kafeler, KDV dahil, müşterinin gerçekten ödeyeceği fiyatı göstermek zorunda. Bu, gıda hijyeni mevzuatındaki bir kural.' },
  { t: 'num', kicker: 'İstisna: büyük oteller', num: '%10', unit: 'servis ücreti', body: 'Bazı büyük oteller ve lüks restoranlar hesaba %10 servis ücreti ekler. Bu durumda ayrıca bahşiş vermene gerek yok; ücret zaten hesapta.' },
  { t: 'text', photo: 'tip_cafe', kicker: 'Tartışma', title: 'Kafede bahşiş ekranı?', body: '2023\'te Seul\'de bir kafede ödeme ekranında %5–10 bahşiş seçenekleri görülmesi Kore\'de tartışma yarattı. Bahşiş hâlâ isteğe bağlı.' },
  { t: 'end', ko: '계산해 주세요', rom: 'gyesanhae juseyo', kind: 'ifade', mean: '“Hesap lütfen.” Restoranda ödemek istediğinde söylenir.', src: 'Kaynak: Kore Turizm Örgütü (VisitKorea, 2023) · Gıda Hijyeni Yasası Uygulama Yönetmeliği (Ek 17) · Visit Seoul · YTN (2023-08-21)' },
];

// 3주차: 한국 나이
POSTS.a = [
  { t: 'cover', photo: 'age_jan', pos: '50% 40%', kicker: 'Günlük hayat', q: 'Kore\'de bebekler neden doğar doğmaz 1 yaşında sayılırdı?', dek: 'Ve 2023\'te ne değişti?' },
  { t: 'text', photo: 'age_calendar', pos: '50% 78%', kicker: 'Eski usul', title: '“Sayılan yaş”', body: 'Doğduğun yıl 1 yaş sayılır ve her <b>1 Ocak\'ta</b> herkes aynı anda bir yaş büyür. Yani 31 Aralık\'ta doğan bir bebek, ertesi gün “2 yaşında” olur.' },
  { t: 'num', kicker: 'Yeni kural', num: '2023', unit: '28 Haziran: uluslararası yaş', body: 'O günden beri kanunlarda ve resmî işlerde yaş, doğum gününe göre hesaplanır (Kore Medeni Kanunu, 158. madde).' },
  { t: 'steps', kicker: 'Ama istisnalar var', title: 'Hâlâ doğum yılına bakılan yerler', items: ['Alkol ve sigara: 19 yaşına girdiğin yılın 1 Ocak\'ından itibaren serbest', 'Askerlik: içinde bulunulan yıl eksi doğum yılı', 'İlkokula başlama: doğum gününe değil, doğum yılına göre'] },
  { t: 'num', kicker: 'Peki günlük hayatta?', num: '%60,8', unit: 'hâlâ eski usul', body: '2024\'te özel bir araştırma şirketinin anketinde (1.200 kişi) katılımcıların %60,8\'i günlük hayatta hâlâ “sayılan yaşı” kullandığını söyledi. Dizilerde yaş konuşmalarının kafa karıştırması bu yüzden.' },
  { t: 'end', ko: '나이', rom: 'nai', mean: 'Yaş. Kibarca yaş sormak için: “Nai-ga eotteoke doeseyo?”', src: 'Kaynak: Kore Medeni Kanunu md. 158 · korea.kr (2022-12-08, 2023-06-22, 2023-06-26) · Kore Mevzuat Bakanlığı (2024-06-27) · Embrain anketi, iNews24 (2024-11-21)' },
];
// 3주차: 미역국
POSTS.m = [
  { t: 'cover', photo: 'miyeok_soup', pos: '50% 50%', kicker: 'Mutfak', q: 'Kore\'de doğum gününde neden yosun çorbası içilir?', dek: 'Adı miyeokguk.' },
  { t: 'text', photo: 'miyeok_dried', kicker: 'Miyeokguk nedir?', title: 'Deniz yosunu çorbası', body: '<b>Miyeok</b> bir tür deniz yosunu; <b>guk</b> çorba demek. Miyeokguk, Kore\'de en yaygın çorbalardan biri.' },
  { t: 'text', photo: 'meal_table', kicker: 'Önce anneler için', title: 'Doğumdan sonra', body: 'Kore\'de doğum yapan anneye ilk olarak beyaz pilav ve miyeokguk verilir. Ansiklopediye göre sebebi, yosundaki iyot ve kalsiyum.' },
  { t: 'text', photo: 'bday_cake', kicker: 'Sonra herkes için', title: 'Doğum günü sofrası', body: 'Zamanla miyeokguk doğum günlerinin de yemeği oldu. Doğum günü sofrasında beyaz pilav ve miyeokguk eksik edilmez.' },
  { t: 'text', photo: 'miyeok_soup2', kicker: 'Ama sınavdan önce değil', title: '“Miyeokguk yemek”', body: 'Korecede bu deyimin mecaz anlamı <b>“sınavda kalmak”</b> (Standart Kore Dili Sözlüğü). Bu yüzden sınavdan önce bu çorbayı yemeyenler olduğu söylenir.' },
  { t: 'end', ko: '미역국', rom: 'miyeokguk', mean: 'Deniz yosunu çorbası. Doğum günlerinin çorbası.', src: 'Kaynak: Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Miyeokguk”, “Saengil”, “Miyeok”) · Standart Kore Dili Sözlüğü' },
];
// 4주차: 인사말 (릴스 원고 재활용)
POSTS.g = [
  { t: 'cover', photo: 'seoul_winter', pos: '50% 40%', kicker: 'Dil', q: 'Korecede neden üç farklı “merhaba” var?', dek: 'Kime selam verdiğine göre değişir.' },
  { t: 'text', photo: 'p8_hanriver', kicker: 'Kural', title: 'Önce karşındakine bak', body: 'Korecede selamın biçimi, <b>kime selam verdiğine</b> göre değişir: yakın bir arkadaşa, bir yetişkine ya da resmî bir ortamda farklı bir kelime kullanılır.' },
  { t: 'trio', kicker: 'Üç selam', title: 'Kime hangisi?', rows: [
    ['안녕', 'annyeong', 'Samimi', 'Yakın arkadaşlar arasında ve çocuklara'],
    ['안녕하세요', 'annyeonghaseyo', 'Kibar', 'Yetişkinler arasında günlük selam'],
    ['안녕하십니까', 'annyeonghasimnikka', 'Daha resmî', 'İş yerinde, büyüklere']] },
  { t: 'text', photo: 'market_vendor', kicker: 'Günlük hayatta', title: 'En çok duyacağın: annyeonghaseyo', body: 'Mağazada, restoranda, yeni tanıştığın biriyle: yetişkinler arasındaki kibar, günlük selam <b>annyeonghaseyo</b>.' },
  { t: 'text', photo: 'p8_picnic', kicker: 'Bir de şu var', title: '“Annyeong” hem merhaba hem hoşça kal', body: 'Sözlüğe göre samimi ortamda <b>annyeong</b>, karşılaşırken de ayrılırken de söylenir. Kelimenin kendi anlamı “esenlik, huzur”.' },
  { t: 'end', ko: '안녕하세요', rom: 'annyeonghaseyo', kind: 'selam', mean: '“Merhaba.” Yetişkinler arasında kibar, günlük selam.', src: 'Kaynak: Ulusal Kore Dili Enstitüsü, Standart Dil Görgü Kuralları (2011) · Standart Kore Dili Sözlüğü' },
];
// 4주차: 식사 인사 (릴스 원고 재활용)
POSTS.y = [
  { t: 'cover', photo: 'tip_table2', pos: '50% 50%', kicker: 'Günlük hayat', q: 'Bir Koreli “Yemek yedin mi?” diye sorarsa ne demek istiyor?', dek: 'Çoğu zaman sadece selam veriyor.' },
  { t: 'text', photo: 'p8_ramen', kicker: 'Selam', title: 'Yemek saatinde bir selam', body: 'Ulusal Kore Dili Enstitüsü\'nün görgü kuralları kitabı, yemek saatinde karşılaşınca verilen selamlar arasında <b>“Yemek yedin mi?”</b> sorusunu da sayar.' },
  { t: 'trio', kicker: 'Üç hâli', title: 'Kime nasıl sorulur?', rows: [
    ['밥 먹었어?', 'bap meogeosseo?', 'Samimi', 'Arkadaşa: “Yemek yedin mi?”'],
    ['식사하셨어요?', 'siksahasyeosseoyo?', 'Kibar', '“Yemek yediniz mi?”'],
    ['점심 잡수셨습니까?', 'jeomsim japsusyeosseumnikka?', 'En saygılı', 'Büyüklere: “Öğle yemeğini yediniz mi?”']] },
  { t: 'text', photo: 'p10_kimchi', kicker: 'Kelimeler', title: '“Bap” ve “siksa”', body: '<b>Bap</b> günlük dilde “yemek”; kibar konuşurken <b>siksa</b> denir. Büyüklere konuşurken fiil de değişir: “meokda” (yemek) yerine saygı bildiren <b>“japsusida”</b>.' },
  { t: 'text', photo: 'meal_table', kicker: 'Saat önemli', title: 'Öğlen “jeomsim”, akşam “jeonyeok”', body: 'En saygılı örnekte öğünün adı da geçer: <b>jeomsim</b> öğle yemeği, <b>jeonyeok</b> akşam yemeği demek.' },
  { t: 'end', ko: '밥 먹었어?', rom: 'bap meogeosseo?', kind: 'ifade', mean: '“Yemek yedin mi?” Yakın arkadaşlar arasında hem soru hem selam.', src: 'Kaynak: Ulusal Kore Dili Enstitüsü, Standart Dil Görgü Kuralları (2011), s. 172–173 · Standart Kore Dili Sözlüğü' },
];
// 5주차: 수저 (2026-10-30 작성, 컨펌 대기)
POSTS.su = [
  { t: 'cover', photo: 'sujeo_stew', pos: '50% 72%', kicker: 'Sofra', q: 'Kore sofrasında neden hem kaşık hem çubuk var?', dek: 'İkisinin ayrı bir işi var.' },
  { t: 'text', photo: 'banchan_spread', kicker: 'Kore sofrası', title: 'Pilav, çorba ve yan yemekler', body: 'Bir Kore sofrasında genellikle pilav, çorba ve küçük tabaklarda yan yemekler (<b>banchan</b>) bulunur. Kaşık ve çubuk bu yüzden birlikte gelir.' },
  { t: 'trio', kicker: 'Sözlükte', title: 'Hangisi ne için?', rows: [
    ['숟가락', 'sutgarak', 'Kaşık', 'Pilav ve çorba gibi şeyleri almak için'],
    ['젓가락', 'jeotgarak', 'Çubuk', 'Yemeği tutup almak için'],
    ['수저', 'sujeo', 'İkisi birden', 'Kaşık ile çubuğun ortak adı']] },
  { t: 'steps', kicker: 'Sofra adabı', title: 'Büyüklerle yemekte', items: ['Büyükler kaşığını alıp yemeğe başlamadan başlanmaz', 'İlk olarak kaşıkla çorbadan bir yudum alınır', 'Büyüklerin yeme hızına uyulur'] },
  { t: 'text', photo: 'sujeo_flat', kicker: 'Bir ayrıntı', title: 'Kaşık masada = “Bitirdim”', body: 'Kaşığı masaya bırakmak, yemeğin bittiği anlamına gelir. Bu yüzden yemek sürerken kaşık, pilav ya da çorba kasesinin içine konur.' },
  { t: 'end', ko: '수저', rom: 'sujeo', mean: 'Kaşık ve yemek çubuğu; ikisinin birlikte adı.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“sujeo”, “sutgarak”, “jeotgarak”) · Kore Ulusal Miras İdaresi, “Hansik sofra adabı” (2024-10-04)' },
];
// 6주차: 동지 팥죽 (2026-10-31 작성, 컨펌 대기, 12월 시기)
POSTS.dj = [
  { t: 'cover', photo: 'dongji_pat', pos: '50% 55%', kicker: 'Gelenek', q: 'Kore\'de yılın en uzun gecesinde neden kırmızı lapa yenir?', dek: 'Adı patjuk. Günün adı dongji.' },
  { t: 'text', photo: 'dongji_night', pos: '50% 60%', kicker: 'Dongji', title: 'Yılın en uzun gecesi', body: 'Geleneksel takvimde yıl 24 döneme ayrılır. Bunların 22\'ncisi <b>dongji</b>: gecenin en uzun, gündüzün en kısa olduğu gün. Bu yıl <b>22 Aralık</b>.' },
  { t: 'text', photo: 'dongji_snow', pos: '50% 62%', kicker: 'Halk arasında', title: '“Küçük yeni yıl”', body: 'Dongjiden sonra günler yeniden uzar. Bu yüzden halk bu güne <b>“küçük yeni yıl”</b> dedi ve onu Seollal\'den (yeni yıl bayramı) sonra gelen önemli bir gün saydı.' },
  { t: 'trio', kicker: 'Patjuk', title: 'Kasede ne var?', rows: [
    ['팥죽', 'patjuk', 'Lapa', 'Fasulye suyu ve pirinçle pişen lapa'],
    ['팥', 'pat', 'Fasulye', 'Küçük, kırmızı adzuki fasulyesi'],
    ['새알심', 'saealsim', 'Toplar', 'Yapışkan pirinç unundan küçük toplar']] },
  { t: 'steps', kicker: 'Neden kırmızı?', title: 'Gelenekteki anlamı', items: ['Kırmızı rengin kötü ruhları uzak tuttuğuna inanılırdı', 'Yemeden önce biraz lapa evin kapısına ya da yanındaki duvara serpilirdi', 'Bazı evlerde lapaya herkesin yaşı kadar top konur', '“Dongjide patjuk yemeden bir yaş büyümüş sayılmazsın” diye bir söz vardır'] },
  { t: 'end', ko: '동지', rom: 'dongji', mean: 'Yılın en uzun gecesinin olduğu gün; 24 mevsim döneminin 22\'ncisi.', src: 'Kaynak: Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Dongji”, “Dongji patjuk”) · Kore Ulusal Halk Müzesi (2016-12-20) · Kore Astronomi ve Uzay Bilimi Enstitüsü (KASI)' },
];
// 7주차: 수고하세요 (2026-11-01 작성, 컨펌 대기)
POSTS.sg = [
  { t: 'cover', photo: 'sugo_subway', pos: '50% 50%', kicker: 'Dil', q: 'Kore\'de işten çıkarken neden patrona “sugohaseyo” denmez?', dek: 'Çalışan birine söylenen bir söz. Ama herkese değil.' },
  { t: 'text', photo: 'sugo_tr', pos: '50% 35%', kicker: 'Türkçede', title: '“Kolay gelsin”', body: 'TDK\'ye göre <b>kolay gelsin</b>, “bir iş yapmakta olanlara söylenen iyi dilek sözü”. Korecede de çalışan birine söylenen bir söz var.' },
  { t: 'text', photo: 'sugo_metro', pos: '50% 50%', kicker: 'Korecede', title: '“Sugo”: emek, zahmet', body: 'Sözlükte <b>sugo</b>, “bir işi yaparken güç harcayıp emek verme” demek. İşten önce çıkan biri, kalan iş arkadaşına <b>“Meonjeo gamnida. Sugohaseyo.”</b> diyebilir: “Ben çıkıyorum. Kolay gelsin.”' },
  { t: 'trio', kicker: 'İşten çıkarken', title: 'Kime ne denir?', rows: [
    ['수고하세요', 'sugohaseyo', 'Akrana, astına', 'Çıkan kişi, kalanlara söyler'],
    ['수고했습니다', 'sugohaesseumnida', 'Astına', 'Kalan kişi, çıkan astına söyler'],
    ['먼저 가겠습니다', 'meonjeo gagetseumnida', 'Üstüne', '“Önce ben çıkıyorum”']] },
  { t: 'steps', kicker: 'Neden?', title: 'Üstlere neden söylenmez?', items: ['Ulusal Kore Dili Enstitüsü\'ne göre bu söz üstlere sık söylenir, ama dinleyenin canı sıkılabilir', 'Söz, karşıdakinin emeğini değerlendiriyormuş gibi duyulabilir', 'Yerine “Önce ben çıkıyorum” ya da “Yarın görüşürüz” (naeil boepgetseumnida) önerilir', 'Enstitü 2025\'te ekledi: algılar değişir; bu sözü artık kurala aykırı görmeyenler de var'] },
  { t: 'end', ko: '수고하세요', rom: 'sugohaseyo', kind: 'ifade', mean: 'Çalışmaya devam eden birine söylenen iyi dilek. Akrana ve astına.', src: 'Kaynak: Ulusal Kore Dili Enstitüsü, Standart Dil Görgü Kuralları (2011), s. 171–172 · Enstitü\'nün çevrim içi yanıtı (2025-09-18) · Standart Kore Dili Sözlüğü (“sugo”) · TDK Güncel Türkçe Sözlük' },
];
// 8주차: 온돌 (2026-11-03 작성, 컨펌 대기)
POSTS.od = [
  { t: 'cover', photo: 'hanok_floor', pos: '50% 70%', kicker: 'Günlük hayat', q: 'Kore\'de evde neden yere oturulur?', dek: 'Cevap yerin altında: ondol.' },
  { t: 'text', photo: 'ondol_room', pos: '50% 100%', kicker: 'Ondol', title: 'Oda yerden ısınır', body: 'Sözlüğe göre <b>ondol</b>, ateşin sıcaklığının odanın altından geçip bütün odayı ısıttığı düzenek; Kore\'nin geleneksel ısıtma yöntemi. Ansiklopediye göre evde ayakkabıyı çıkarıp yere oturma ve uzanma alışkanlığının başlıca sebebi de bu.' },
  { t: 'steps', photo: 'ondol_agungi', pos: '50% 76%', kicker: 'Nasıl çalışır?', title: 'Ateşten yere', items: ['Ocakta (<b>agungi</b>) ateş yakılır; aynı ateşle yemek de pişer', 'Sıcak hava yerin altındaki kanallardan (<b>gorae</b>) geçer ve üstteki taşları (<b>gudeuljang</b>) ısıtır', 'Isınan yer, odanın havasını da ısıtır; duman bacadan çıkar'] },
  { t: 'text', kicker: 'Bugün', title: 'Ateş yok, sıcak su var', body: 'Ansiklopediye göre zamanla yakıt, kömür briketinden (<b>yeontan</b>) gaza, petrole ve elektriğe geçti. Yerin altına kanal yerine <b>sıcak su boruları</b> ya da elektrik panelleri döşendi; ocak ortadan kalktı.<br><br>Yani evler bugün de yerden ısınıyor.' },
  { t: 'num', kicker: 'Ulusal miras', num: '2018', unit: 'ulusal somut olmayan miras', body: 'Kore, ondol kültürünü 2018\'de ulusal miras listesine aldı. Gerekçe: sert kışlara akıllıca uyum sağlayan Korelilerin yaratıcılığı. Belirli bir ustası yok; çünkü bütün Kore\'de paylaşılan bir yaşam kültürü sayıldı.' },
  { t: 'end', ko: '온돌', rom: 'ondol', mean: 'Odayı yerin altından ısıtan düzenek; Kore\'nin geleneksel ısıtma yöntemi.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“ondol”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Ondol munhwa”) · Kore Resmî Gazetesi, sayı 19252 (2018-05-09)' },
];
// 9주차: 쓰레기 종량제 (2026-11-08 작성, 컨펌 대기)
POSTS.jr = [
  { t: 'cover', photo: 'cop_seoul', pos: '50% 88%', kicker: 'Günlük hayat', q: 'Kore\'de çöp atmak için neden torba satın alınır?', dek: 'Çünkü çöpün ücreti torbanın içinde.' },
  { t: 'text', kicker: 'Jongnyangje', title: 'Attığın kadar ödersin', body: 'Kore\'de ev çöpü, ilçenin <b>standart çöp torbasına</b> konur. Torbanın parası, çöpün toplanıp işlenmesinin ücretidir. Çok çöp atan çok torba alır, çok öder.<br><br>Bu düzen <b>1 Ocak 1995</b>\'ten beri bütün ülkede uygulanıyor. Amaç: daha az çöp, daha çok geri dönüşüm.' },
  { t: 'trio', kicker: 'Çöp üçe ayrılır', title: 'Hangisi nereye?', rows: [
    ['종량제 봉투', 'jongnyangje bongtu', 'Genel çöp', 'Satın alınan torbaya konur'],
    ['음식물 쓰레기', 'eumsingmul sseuregi', 'Yemek artığı', 'Suyu süzülüp ayrı atılır'],
    ['재활용품', 'jaehwaryongpum', 'Geri dönüşüm', 'Şeffaf poşete konur ya da bağlanır']] },
  { t: 'num', kicker: 'Bir örnek', num: '490', unit: 'won · 20 litrelik torba', body: 'Seul\'ün Jung-gu ilçesinde 20 litrelik genel çöp torbasının fiyatı (ilçe belediyesinin sitesi). Torba ve fiyat ilçeden ilçeye değişir. Torbalar süpermarketlerde ve <b>pyeonuijeom</b> denen küçük marketlerde satılır.' },
  { t: 'steps', kicker: 'Seul, Jung-gu', title: 'Ne zaman, nereye?', items: ['Konut bölgelerinde çöp akşam <b>19:00 ile 24:00</b> arasında çıkarılır', 'Torba evin ya da dükkânın önüne bırakılır; cadde kenarına değil', 'Saatinden önce ya da yanlış yere bırakana <b>100 bin – 300 bin won</b> para cezası', 'Gün ve saat ilçeden ilçeye değişir'] },
  { t: 'end', ko: '종량제', rom: 'jongnyangje', mean: 'Ağırlığa, uzunluğa ya da hacme göre vergi veya ücret alınan düzen.', src: 'Kaynak: Kore Ulusal Arşivi, Politika Tarihi (“Çöp ücreti jongnyangje”) · Seul Jung-gu Belediyesi, çöp çıkarma rehberi · İncheon Büyükşehir Belediyesi, yabancılar için rehber · Standart Kore Dili Sözlüğü (“jongnyangje”)' },
];
// 10주차: 파이팅/화이팅 (2026-11-08 작성, 컨펌 대기)
POSTS.pt = [
  { t: 'cover', photo: 'fight_goyang', pos: '50% 50%', kicker: 'Dil', q: 'Kore\'de neden “hwaiting!” diye bağırılır?', dek: 'İngilizce “fighting” kelimesinden gelen bir tezahürat.' },
  { t: 'text', kicker: 'Sözlükte', title: '“İyi mücadele edelim!”', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>paiting</b> (파이팅), İngilizce <i>fighting</i> kelimesinden gelen bir ünlemdir.<br><br>Anlamı: spor karşılaşmasında oyuncuların birbirine “iyi mücadele edelim” diye bağırdığı söz. Ya da seyircinin oyunculara “iyi mücadele edin” diye bağırdığı söz.' },
  { t: 'trio', kicker: 'Üç yazılış', title: 'Hangisi doğru?', rows: [
    ['파이팅', 'paiting', 'Doğru yazım', 'Sözlükte ve kurallarda bu yazılış var'],
    ['화이팅', 'hwaiting', 'Yanlış yazım', 'Kurala uymayan yazılış'],
    ['홧팅', 'hwatting', 'Kısaltma', '“Hwaiting”in kısaltılmış hâli']] },
  { t: 'steps', kicker: 'Neden “p”?', title: 'Korecede “f” harfi yok', items: ['Kore alfabesinde “f” sesi için ayrı bir harf yoktur', 'Yabancı kelime yazım kuralına göre ünlüden önceki f, <b>p</b> harfiyle yazılır', 'Bu yüzden “file” <b>pail</b> (파일), “fry pan” <b>peuraipaen</b> (프라이팬) olur', 'Kore Dili Enstitüsü 2000 ve 2004 raporlarında “hwaiting”i yanlış yazım örneği olarak gösterdi; 2024\'te de doğrusunun 파이팅 olduğunu yazdı'] },
  { t: 'text', kicker: 'Türkçede', title: 'Bizde: “Haydi!”', body: 'TDK\'ye göre <b>haydi</b>, “isteklendirmek, çabukluk belirtmek için kullanılan bir söz”. Korecede tribünden yükselen bu söz için İngilizceden gelen bir kelime kullanılır: <b>paiting</b>.' },
  { t: 'end', ko: '파이팅', rom: 'paiting', kind: 'ünlem', mean: 'Spor karşılaşmasında “iyi mücadele edelim” ya da “iyi mücadele edin” diye bağırılan söz.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“paiting”) · Ulusal Kore Dili Enstitüsü, Çevrim İçi Ganada yanıtı (2024-11-22) · Enstitü duyuruları (2000-12-18, 2004-03-22) · TDK Güncel Türkçe Sözlük (“haydi”)' },
];
// 11주차: 제야의 종 (2026-11-09 작성, 컨펌 대기, 12월 말 시기)
POSTS.jy = [
  { t: 'cover', photo: 'jeya_bosingak', pos: '50% 40%', kicker: 'Gelenek', q: 'Kore\'de yılbaşı gece yarısı neden bir çan çalınır?', dek: 'Seul\'de, Bosingak\'ta, tam 33 kez.' },
  { t: 'text', kicker: 'Jeya', title: 'Yılın son gecesi', body: 'Sözlükte <b>jeya</b>, eski takvime göre yılın son günü gecesi demek. Bu gece çalınan çana <b>jeyaui jong</b> denir: “yılın son gecesinin çanı”.<br><br>Seul Belediyesi her yıl 31 Aralık gecesi, şehrin merkezindeki <b>Bosingak</b> çan köşkünde bu çanı <b>33 kez</b> çaldırır. Eski yıl uğurlanır, yeni yıl karşılanır.' },
  { t: 'num', kicker: 'Yeni yıl karşılaması', num: '1953', unit: 'yılından beri her yıl', body: 'Seul Belediyesi\'ne göre bu tören 1953\'ten beri süren bir yeni yıl etkinliği. 2005\'ten beri çanı, halkın önerdiği örnek vatandaşlar da çalıyor. 2025\'in son gecesi için 11 vatandaş temsilcisi seçildi.' },
  { t: 'steps', photo: 'jeya_gate', pos: '50% 42%', kicker: 'Eskiden', title: 'Şehrin saati bu çandı', items: ['Joseon döneminde başkentin (bugünkü Seul) ortasındaki çan kulesinde büyük bir çan asılıydı', 'Şafakta, saat 4 civarında çan <b>33 kez</b> çalınırdı: şehrin 8 kapısı açılır, gece yasağı biterdi', 'Akşam çan <b>28 kez</b> çalınırdı: kapılar kapanır, gece yasağı başlardı'] },
  { t: 'text', kicker: 'Sayıların anlamı', title: '33 gök, 28 yıldız', body: 'Ansiklopediye göre bu sayılar Budizmle ilgili. Şafaktaki 33 vuruş, gökteki <b>33 göğe</b> seslenip o günün huzurunu dilemek içindi. Akşamki 28 vuruş ise gökteki <b>28 yıldız kümesine</b> seslenmek içindi.<br><br>Bugün de yılbaşı gecesi çan <b>33 kez</b> çalınıyor.' },
  { t: 'end', ko: '제야의 종', rom: 'jeyaui jong', kind: 'ifade', mean: 'Yılın son gecesi, gece yarısı çalınan çan. Seul\'de Bosingak\'ta 33 kez çalınır.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“jeya”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Injeong”, “Paru”, “Bosingak teo”, “Jongnu”) · Seul Büyükşehir Belediyesi (2025-11-10 duyuru; 2025 tören sayfası)' },
];
// 12주차: 반찬과 반상 (2026-11-13 작성, 컨펌 대기)
POSTS.bs = [
  { t: 'cover', photo: 'bansang_12', pos: '50% 50%', kicker: 'Sofra', q: 'Kore sofrasında neden bu kadar çok küçük tabak var?', dek: 'Hepsinin ortak bir adı var: banchan.' },
  { t: 'text', photo: 'bansang_brass', pos: '50% 50%', kicker: 'Banchan', title: 'Pilavın yanındakiler', body: 'Sözlüğe göre <b>banchan</b>, “pilavla birlikte yenen yemeklerin genel adı”. Günlük sofrada (<b>bansang</b>) pilav ana yemektir; yanına banchan ve bir çorba ya da güveç gelir.' },
  { t: 'num', kicker: 'Sayıyla', num: '3–12', unit: 'cheop', body: 'Sofra, banchan sayısıyla adlandırılır: 3 cheop, 5 cheop, 7 cheop… 12 cheop. <b>Cheop</b>, sofra takımındaki küçük banchan kaplarını sayan birimdir. Takımda pilav, çorba, kimchi ve soslar için ayrı kaplar vardır; banchan kapları ise 3 ile 12 arasıdır.' },
  { t: 'steps', photo: 'bansang_jjigae', pos: '50% 45%', kicker: 'Sayı artınca', title: 'Sofraya ne eklenir?', items: ['<b>3 cheop</b>: çiğ sebze, pişmiş sebze ve bir ızgara ya da sosta pişmiş yemek', '<b>5 cheop</b>: tavada kızartılan <b>jeon</b> ve kuru banchan ya da tuzlu deniz ürünü (<b>jeotgal</b>) eklenir; çorbaya güveç de katılır', '<b>7 cheop</b>: bir ızgara ve çiğ balık ya da et (<b>hoe</b>) daha gelir'] },
  { t: 'text', photo: 'bansang_tray', pos: '50% 60%', kicker: 'Sofrada yer', title: 'Pilav solda, çorba sağda', body: 'Ansiklopediye göre <b>pilav kasesi sola, çorba kasesi sağa</b> konur. Banchanlarda aynı pişirme yöntemi ve aynı malzeme tekrar edilmez.' },
  { t: 'end', ko: '반찬', rom: 'banchan', mean: 'Pilavla birlikte yenen yemeklerin genel adı.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“banchan”, “cheop”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Bansang”, “Bansanggi”)' },
];
// 13주차: 돌잔치와 돌잡이 (2026-11-15 작성, 컨펌 대기)
POSTS.dl = [
  { t: 'cover', photo: 'dol_cover', pos: '30% 50%', kicker: 'Gelenek', q: 'Kore\'de bebeğin ilk doğum gününde önüne neden para, kitap ve ip konur?', dek: 'Bebek birini tutar; ona göre geleceği tahmin edilir.' },
  { t: 'text', photo: 'dol_hanbok', pos: '50% 12%', kicker: 'Dol', title: 'İlk doğum günü', body: 'Korecede <b>dol</b>, bebeğin doğduktan tam bir yıl sonra gelen ilk doğum günü. Bu gün <b>doljanchi</b> denen bir kutlama yapılır. Bebek renkli geleneksel kıyafetler giyer. Önüne tteok (pirinç keki), meyve ve uzun ömür dileğiyle erişte konan bir sofra kurulur.' },
  { t: 'trio', kicker: 'Doljabi', title: 'Ne tutarsa…', rows: [
    ['책 · 붓', 'chaek · but', 'Kitap, fırça', 'Çok okur, sınavı geçip devlet görevine girer'],
    ['쌀 · 돈', 'ssal · don', 'Pirinç, para', 'Zengin olur'],
    ['실 · 국수', 'sil · guksu', 'İp, erişte', 'Uzun yaşar']] },
  { t: 'steps', photo: 'dol_rice', pos: '50% 60%', kicker: 'Nasıl?', title: 'İlk iki seçim', items: ['Eşyalar sofranın önüne, yere karışık bırakılır', 'Bebeğin <b>ilk ve ikinci</b> tuttuğu eşyaya bakılır', 'Aile, istediği eşyayı bebeğe yakın koyar. Ama bebek çoğu zaman başka bir şey tutar'] },
  { t: 'text', photo: 'dol_tteok', pos: '50% 55%', kicker: 'Türkçede', title: 'Bizde: diş buğdayı', body: 'Dol günü komşulara tteok gönderilir. Kap boş geri dönmez; içine para, pirinç ya da ip konur.<br><br>TDK\'ye göre <b>diş buğdayı</b> da çocuk ilk dişini çıkardığında kaynatılıp yakınlara dağıtılan buğday.' },
  { t: 'end', ko: '돌잡이', rom: 'doljabi', mean: 'İlk doğum gününde bebeğin önüne eşyalar koyup birini seçtirme. Seçtiği eşyaya göre geleceği tahmin edilir.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“doljabi”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Dol”) · TDK Güncel Türkçe Sözlük (“diş buğdayı”)' },
];
// 14주차: 눈치 (2026-11-17 작성, 컨펌 대기)
POSTS.nc = [
  { t: 'cover', photo: 'nunchi_platform', pos: '50% 50%', kicker: 'Dil', q: 'Kore\'de biri size “nunchin yok” derse ne demek istiyor?', dek: 'Söylenmeyeni anlama becerisinin Korecede bir adı var.' },
  { t: 'text', kicker: 'Sözlükte', title: 'Söylenmeden anlamak', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>nunchi</b> (눈치), “başkasının aklından geçeni o anki durumdan çıkarıp anlama”.<br><br>Ulusal Kore Dili Enstitüsü\'nün Temel Korece Sözlüğü daha açık yazar: “karşındaki <b>söylemese de</b> onun ne düşündüğünü ve durumu anlama yeteneği”.' },
  { t: 'trio', kicker: 'Günlük dilde', title: 'Nunchi ile kurulan sözler', rows: [
    ['눈치가 빠르다', 'nunchiga ppareuda', 'Nunchisi hızlı', 'Başkasının aklından geçeni çabuk anlar'],
    ['눈치가 없다', 'nunchiga eopda', 'Nunchisi yok', 'Söylenmeyeni anlamaz'],
    ['눈치를 보다', 'nunchireul boda', 'Nunchiye bakmak', 'Başkasının ne düşündüğünü ve tavrını gözler']] },
  { t: 'steps', kicker: 'Atasözlerinde', title: 'Ayak tabanı, dedektif, serçe', items: ['<b>“Nunchisi ayak tabanı”</b>: nunchisi çok zayıf ya da hiç olmayan biri için', '<b>“Nunchisi dedektif”</b>: söylenmeden her şeyi anlayan biri için', '<b>“Serçenin değirmeni bulması gibi”</b>: nunchisi çok hızlı biri için', '<b>“Kalabalık evin köpeği gibi”</b>: insanların hâlini iyi gözleyen, nunchisi hızlı biri için'] },
  { t: 'text', kicker: 'Türkçede', title: 'Bizde: havayı koklamak', body: 'TDK\'ye göre <b>havayı koklamak</b>, “gelişmeleri veya ortamı anlamaya çalışmak”. <b>Sezmek</b> ise “açık bir kanıt olmaksızın, olmuş veya olacak bir şeyi anlamak”.<br><br>Korecede bu becerinin kendi adı var: <b>nunchi</b>. Standart Kore Dili Sözlüğü\'nde bu kelimeyle kurulan <b>5 deyim</b> ve <b>7 atasözü</b> yer alıyor.' },
  { t: 'end', ko: '눈치', rom: 'nunchi', mean: 'Başkasının aklından geçeni o anki durumdan çıkarıp anlama.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“nunchi”) · Temel Korece Sözlük, Ulusal Kore Dili Enstitüsü (krdict.korean.go.kr: “nunchi”) · TDK Güncel Türkçe Sözlük (“havayı koklamak”, “sezmek”)' },
];
// 15주차: 찜질방 (2026-11-19 작성, 컨펌 대기)
POSTS.jj = [
  { t: 'cover', photo: 'jjim_hamam', pos: '50% 30%', kicker: 'Günlük hayat', q: 'Kore\'de hamam var mı?', dek: 'Var ama farklı: terlemek için su değil, sıcak hava kullanılır. Adı jjimjilbang.' },
  { t: 'text', kicker: 'Sözlükte', title: 'Sıcak hava odası', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>jjimjilbang</b> (찜질방), duvarları <b>sarı kil</b> (hwangto) ya da <b>maekbanseok</b> denen bir taşla sıvanmış, yüksek sıcaklıktaki havayla ter attıran bir yer. İçerideki hava <b>40–80 °C</b> tutulur; dinlenme alanları ve sauna da vardır.<br><br>Kore yasasına göre bu bir <b>hamam işletmesi</b>: kil, maekbanseok ya da yeşim taşı ısıtılır, çıkan sıcaklıkla müşteriye ter attırılır.' },
  { t: 'trio', kicker: 'Üç kelime', title: 'Kore\'nin ter odaları', rows: [
    ['찜질방', 'jjimjilbang', 'Bugün', 'Sıcak hava odaları, dinlenme alanı ve sauna bir arada'],
    ['한증막', 'hanjeungmak', 'Geleneksel', 'Duvarla çevrili, mağara gibi bir yapı; altından ateş yakılır'],
    ['때밀이', 'ttemiri', 'Hamamda', 'Para karşılığı müşterinin kirini ovarak çıkaran kişi']] },
  { t: 'steps', kicker: 'Tarihte', title: 'Kral Sejong\'un ter evleri', items: ['<b>1422</b>: Kral Sejong, ter banyosunun hastalıkları iyileştirip iyileştirmediğini araştırttı', '<b>1428</b>: Başkentte ve kapıların dışında birer <b>ter evi</b> (hanjeungso) kuruldu; her birine iki hekim gönderildi', 'Yoksul hastalar burada tedavi edildi; masraf devletin kurduğu bir fondan karşılandı', 'Gelenek: odada çam dalı yakılır, ateş söndürülür, yere hasır serilir; 4–5 dakika terlenir, soğunur, tekrar girilir'] },
  { t: 'text', photo: 'p7_kese', pos: '50% 60%', kicker: 'Türkçede', title: 'Bizde kese, Kore\'de “tte”', body: 'TDK\'ye göre <b>kese</b>, yıkanırken kir çıkarmak için vücudu ovmaya yarayan bez. Korecede kir <b>tte</b> (때), kese <b>ttesugeon</b> (때수건). Hamamdaki tellak gibi, Kore hamamında da para karşılığı kir ovan biri var: <b>ttemiri</b>.' },
  { t: 'end', ko: '찜질방', rom: 'jjimjilbang', mean: 'Kil ya da taşla sıvanmış, sıcak havayla ter attıran yer; dinlenme alanı ve saunası olur.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“jjimjilbang”, “hanjeungmak”, “ttemiri”, “ttesugeon”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Hanjeung”) · Kore Kamu Hijyeni Yönetimi Yasası, md. 2 · TDK Güncel Türkçe Sözlük (“kese”, “tellak”)' },
];
// 16주차: 붕어빵 (2026-11-21 작성, 컨펌 대기)
POSTS.bb = [
  { t: 'cover', photo: 'bung_stall', pos: '50% 45%', kicker: 'Sokak lezzeti', q: 'Kore\'nin “balık ekmeği”nde neden balık yok?', dek: 'Adı bungeoppang: bungeo bir tatlı su balığı, ppang ekmek. İçinde balık değil, tatlı kırmızı fasulye ezmesi var.' },
  { t: 'text', photo: 'bung_window', pos: '50% 50%', kicker: 'Sözlükte', title: 'Balık kalıbında ekmek', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>bungeoppang</b> (붕어빵), balık şeklindeki kalıba sulu un hamuru ve <b>patso</b> (haşlanıp ezilmiş kırmızı fasulye) konarak pişirilen bir <b>pulppang</b>: kalıpta pişirilen ve çoğunlukla sokakta satılan ekmek.<br><br>Kore Kültür Bakanlığı\'na göre Kore\'nin en sevilen <b>kış</b> sokak lezzetlerinden biri. Soğuklar başlayınca tezgâhlar caddelere çıkar.' },
  { t: 'steps', photo: 'bung_ingeo', pos: '50% 55%', kicker: 'Aynı hamur, farklı kalıp', title: 'Kalıbın şekli, adını belirler', items: ['<b>Bungeoppang</b> (붕어빵): balık kalıbı', '<b>Ingeoppang</b> (잉어빵): sazan kalıbı. Adı farklı, hamur aynı', '<b>Gukhwappang</b> (국화빵): kasımpatı kalıbı', '<b>Hodugwaja</b> (호두과자): ceviz şeklinde. Cheonan şehrinin meşhuru'] },
  { t: 'num', kicker: 'Tarihte', num: '1930', unit: '\'lu yıllar: kalıp Japonya\'dan geldi', body: 'Ansiklopediye göre bu ekmeklerin piştiği kalıp 1930\'larda Japonya\'dan geldi. 1940–50\'lerde önce Gyeongseong\'da (bugünkü Seul) ve birkaç büyük şehirde moda oldu.<br><br>1954\'te ABD\'den ucuz buğday gelmeye başlayınca un ucuzladı; 1960\'larda pulppang halkın atıştırmalığına dönüştü.' },
  { t: 'trio', kicker: 'Bugün', title: 'Üç yeni kelime', rows: [
    ['팥붕', 'patbung', 'Fasulyeli', 'Kırmızı fasulye ezmeli klasik. Pat (fasulye) + bung'],
    ['슈붕', 'syubung', 'Kremalı', 'Krema dolgulu olanı. Syu (şu kreması) + bung'],
    ['붕세권', 'bungsegwon', 'Tezgâha yakın', 'Yakınında bungeoppang tezgâhı olan yer. “Yeoksegwon” (istasyona yakın bölge) sözüne şaka']] },
  { t: 'end', ko: '붕어빵', rom: 'bungeoppang', mean: 'Balık kalıbında, içi kırmızı fasulye ezmeli, sokakta satılan ekmek. Mecazda: yüzü birine çok benzeyen kişi.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“bungeoppang”, “pulppang”, “patso”, “gukhwappang”, “hodugwaja”, “yeoksegwon”) · Temel Korece Sözlük (krdict.korean.go.kr: “bungeoppang”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Pulppang”) · Kore Kültür, Spor ve Turizm Bakanlığı (mcst.go.kr, 2024-12-26)' },
];
// 17주차: 시원하다 (2026-11-23 작성, 컨펌 대기)
POSTS.sw = [
  { t: 'cover', photo: 'siwon_stew', pos: '50% 55%', kicker: 'Dil', q: 'Koreliler kaynar çorbayı içerken neden “Ah, serin!” der?', dek: 'Kelime siwonhada: hem “serin” hem “içim ferahladı” demek.' },
  { t: 'text', photo: 'siwon_table', pos: '50% 62%', kicker: 'Sözlükte', title: 'Bir kelime, iki sıcaklık', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>siwonhada</b> önce “ne sıcak ne soğuk, kararında serin” demek. İkinci anlamı yemek için: “soğuk ve ferah <b>ya da</b> sıcak olup içi rahatlatan”. Sözlüğün örneği: kaynatılmış bir <b>bugeotguk</b>, kurutulmuş morina çorbası.' },
  { t: 'trio', kicker: 'Günlük dilde', title: 'Sadece çorba için değil', rows: [
    ['시원한 바람', 'siwonhan baram', 'Hava', 'Serin rüzgâr. Kelimenin ilk anlamı: ne sıcak ne soğuk'],
    ['마음이 시원하다', 'maeumi siwonhada', 'Gönül', 'Sıkıntı dağıldı, gönül hafifledi'],
    ['시원하게 긁다', 'siwonhage geukda', 'Kaşıntı', 'Sırtı “siwon” kaşımak: kaşıntı geçince söylenir']] },
  { t: 'num', kicker: 'Sayıyla', num: '8', unit: 'anlam, tek kelime', body: 'Temel Korece Sözlük, siwonhada için <b>8 anlam</b> veriyor: serin hava, ferah yemek, açık manzara, dobra konuşma, temizlenmiş yer, tatmin edici sonuç, hafifleyen gönül, geçen kaşıntı.<br><br>Sözlük, sıcak çorba anlamını da gönül anlamını da aynı kelimeyle açıklıyor: <b>huryeonhada</b> (후련하다), “içi rahatlamak”. Huryeonhada\'nın tanımında ise yine “siwonhada” geçiyor.' },
  { t: 'text', photo: 'siwon_mercimek', pos: '50% 50%', kicker: 'Türkçede', title: 'Bizde iki ayrı kelime', body: 'TDK\'ye göre <b>serin</b>, “az soğuk, ılık ile soğuk arası”; <b>ferahlamak</b>, “sıkıntısı, tasası dağılmak”. Korecede ikisi tek kelime: <b>siwonhada</b>. Kaynar çorbaya “siwonhada” demek, “içim ferahladı” demek.' },
  { t: 'end', ko: '시원하다', rom: 'siwonhada', kind: 'sıfat', mean: 'Ne sıcak ne soğuk, kararında serin. Yemek için: soğuk ve ferah ya da sıcak olup içi rahatlatan.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“siwonhada”) · Temel Korece Sözlük, Ulusal Kore Dili Enstitüsü (krdict.korean.go.kr: “siwonhada”, “huryeonhada”) · TDK Güncel Türkçe Sözlük (“serin”, “ferahlamak”)' },
];
// 18주차: 전세 (2026-11-25 작성, 컨펌 대기)
POSTS.jn = [
  { t: 'cover', photo: 'jeonse_aerial', pos: '50% 50%', kicker: 'Günlük hayat', q: 'Kore\'de aylık kira ödemeden kiracı olunur mu?', dek: 'Olunur. Ev sahibine büyük bir para emanet edilir; evden çıkarken tamamı geri alınır. Adı jeonse.' },
  { t: 'text', photo: 'jeonse_street', pos: '50% 60%', kicker: 'Sözlükte', title: 'Kira yok, emanet para var', body: 'Sözlüğe göre <b>jeonse</b> (전세), bir taşınmazın sahibine belli bir para emanet edip orayı belli bir süre kullanmak. Çıkarken paranın <b>tamamı</b> geri alınır. Ansiklopediye göre aylık kira ödenmez; <b>wolse</b>\'den (aylık kira) farkı budur.' },
  { t: 'trio', kicker: 'Üç kelime', title: 'Kore\'de ev tutmak', rows: [
    ['전세', 'jeonse', 'Toplu para', 'Para emanet edilir, aylık kira ödenmez'],
    ['월세', 'wolse', 'Aylık kira', 'Evi ya da odayı aydan aya kiralamak'],
    ['전세금', 'jeonsegeum', 'Emanet para', 'Jeonse\'de ev sahibine bırakılan para']] },
  { t: 'steps', kicker: 'Neden var?', title: 'İki tarafın da işine geldi', items: ['<b>Ev sahibi</b>: ev almak için eksik kalan parayı faizsiz bulur', '<b>Kiracı</b>: evin yaklaşık yarı fiyatını emanet eder, o evde oturur', 'Ansiklopediye göre bu düzen, konut kredileri yaygınlaşmadan önce ortaya çıktı', 'Kore Savaşı ve sanayileşme yıllarında şehirlerde ev bulmak zorlaştı; jeonse o dönemde iyice yerleşti'] },
  { t: 'num', kicker: 'Sayıyla', num: '2', unit: 'yıl: yasaya göre sözleşme süresi', body: 'Kore\'nin Konut Kiralama Koruma Yasası\'na göre süre yazılmamış ya da 2 yıldan kısa yazılmış bir sözleşme <b>2 yıllık</b> sayılır.<br><br>Nüfus sayımına göre jeonse ile oturan hanelerin oranı 1975\'te <b>%17,3</b>, 1995\'te <b>%29,7</b>, 2010\'da <b>%21,7</b> idi. Ansiklopediye göre jeonse azalıyor: ev sahipleri artık her ay gelir getiren aylık kirayı tercih ediyor.' },
  { t: 'end', ko: '전세', rom: 'jeonse', mean: 'Ev sahibine belli bir para emanet edip evi belli bir süre kullanmak. Çıkarken paranın tamamı geri alınır.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“jeonse”, “wolse”, “jeonsegeum”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Jeonse”) · Kore Konut Kiralama Koruma Yasası, md. 4 (law.go.kr)' },
];
// 19주차: 집들이 (2026-11-27 작성, 컨펌 대기)
POSTS.jd = [
  { t: 'cover', photo: 'jip_apt', pos: '50% 40%', kicker: 'Gelenek', q: 'Kore\'de yeni eve giden misafir neden deterjan ve tuvalet kâğıdı götürür?', dek: 'Eskiden kibrit ve mum götürülürdü. Hediye değişti, dilek aynı kaldı: bu ev bolluk görsün.' },
  { t: 'text', kicker: 'Sözlükte', title: 'Yeni evi gösterme sofrası', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>jipdeuri</b> <span style="white-space:nowrap">(집들이)</span>, taşındıktan sonra komşuları ve yakınları çağırıp <b>evi gezdirmek ve yemek ikram etmek</b>. Kelimenin ilk anlamı ise yalnızca “taşınıp yeni eve girmek”. “Jip” ev demek.<br><br>Kore Kültürü Ansiklopedisi\'ne göre eskiden taşınma akşamı ev için bir tören yapılırdı. Zamanla kutlama öne çıktı; bugün o akşam komşular ve akrabalar çağrılır, büyük bir sofra kurulur.' },
  { t: 'trio', kicker: 'Üç kelime', title: 'Çağıran ve giden', rows: [
    ['집들이', 'jipdeuri', 'Ev sahibi', 'Yakınlarını çağırır, evi gezdirir, yemek ikram eder'],
    ['집알이', 'jibari', 'Misafir', 'Yeni eve gider: hem evi görür hem selam verir'],
    ['들턱', 'deulteok', 'İkram', 'Yeni eve girince ya da taşınınca verilen ikram']] },
  { t: 'steps', kicker: 'Hediyeler', title: 'Ne götürülür, neden?', items: ['<b>Kibrit ve mum</b> (eskiden): evin talihi alev gibi yükselsin', '<b>Deterjan</b> (bugün): evin talihi köpük gibi kabarsın', '<b>Erişte</b> (Ongjin yöresinde): talih erişte gibi uzun sürsün', '<b>Tuvalet kâğıdı</b>: Halk Kültürü Ansiklopedisi\'ne göre deterjanla birlikte “arınma” anlamı taşır'] },
  { t: 'text', kicker: 'Türkçede', title: 'Bizde: güle güle oturun', body: 'TDK\'ye göre <b>güle güle</b>, “üzüntüsüz bir hayat sürerek, gönül ferahlığı ile” anlamında bir iyi dilek sözü: güle güle otur, güle güle kullan. <b>Hayırlı olsun</b> da “güle güle kullan” anlamında söylenir.<br><br>Kore\'de aynı dilek hediyenin içinde: alev, köpük ve uzun erişte, yeni evin talihi için.' },
  { t: 'end', ko: '집들이', rom: 'jipdeuri', mean: 'Taşındıktan sonra komşuları ve yakınları çağırıp evi gezdirmek ve yemek ikram etmek.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“jipdeuri”, “jibari”, “deulteok”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Jipdeuri”) · Kore Halk Kültürü Ansiklopedisi, Kore Ulusal Halk Müzesi (folkency.nfm.go.kr: “Jipdeuri”) · TDK Güncel Türkçe Sözlük (“güle güle”, “hayırlı olsun”)' },
];
// 20주차: 떡볶이 (2026-11-29 작성, 컨펌 대기)
POSTS.tb = [
  { t: 'cover', photo: 'tteok_pan', pos: '50% 62%', kicker: 'Sokak lezzeti', q: 'Tteokbokki hep acı mıydı?', dek: 'Hayır. 1960\'lara kadar soya soslu, sığır etli bir yemekti. Gochujang\'lı kırmızı tteokbokki 1950\'lerden sonra ortaya çıktı.' },
  { t: 'text', photo: 'tteok_plate', pos: '50% 50%', kicker: 'Sözlükte', title: 'İki sos, tek ad', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>tteokbokki</b> <span style="white-space:nowrap">(떡볶이)</span>, kesilmiş <b>garaetteok</b>\'a (uzun, silindir şeklinde beyaz pirinç keki) sebze ve sos katılıp kavrularak yapılan yemek. Sözlük ekliyor: sos <b>soya sosu</b> da olur, <b>gochujang</b> (acı biber ezmesi) da.' },
  { t: 'steps', kicker: 'Eski tarif', title: 'Önce saray sofrasındaydı', items: ['Adı yemek kitaplarında ilk kez <b>19. yüzyılın sonunda</b> geçer', 'Tarif: pirinç keki, sığır eti, mantar ve sebze; <b>soya sosu</b> ve yağla kavrulur', 'Sarayda ve soylu evlerinde <b>Seollal</b>\'dan (Kore yeni yılı) sonra yenen özel bir yemekti', '1958 ve 1960\'ta gazetede çıkan tarifler de hâlâ soya sosluydu'] },
  { t: 'text', photo: 'tteok_stall', pos: '50% 16%', kicker: '1950\'lerden sonra', title: 'Kırmızı tteokbokki', body: 'Ansiklopediye göre 1950\'lerden sonra yemek değişti: <b>un keki</b>, balık keki ve sebze, <b>gochujang</b> sosunda kaynatılmaya başlandı. Malzeme ucuzdu; tteokbokki 1970\'lerden sonra herkesin atıştırmalığı oldu.' },
  { t: 'trio', kicker: 'Bugün', title: 'Üç çeşit, üç ad', rows: [
    ['궁중떡볶이', 'gungjung-tteokbokki', 'Saray usulü', 'Soya soslu, sığır etli eski tarif'],
    ['기름떡볶이', 'gireum-tteokbokki', 'Yağda', 'Tongin Pazarı\'nda (Seul); sacda yağla kavrulur'],
    ['즉석떡볶이', 'jeukseok-tteokbokki', 'Masada', 'Masada, tencerede pişer; erişte, peynir eklenir']] },
  { t: 'end', ko: '떡볶이', rom: 'tteokbokki', mean: 'Kesilmiş pirinç kekine sebze ve sos katılarak yapılan yemek. Sosu soya sosu da olur, gochujang da.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“tteokbokki”, “garaetteok”) · Kore Halk Kültürü Ansiklopedisi, Kore Ulusal Halk Müzesi (folkency.nfm.go.kr: “Tteokbokki”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Tteokbokki”)' },
];
// 21주차: 우리 (2026-12-01 작성, 컨펌 대기)
POSTS.ur = [
  { t: 'cover', photo: 'uri_family', pos: '50% 60%', kicker: 'Dil', q: 'Koreliler annesinden söz ederken neden “bizim anne” der?', dek: 'Korecede “uri” yalnızca “biz” demek değil. Sözlüğe göre yakınlık da bildirir.' },
  { t: 'text', kicker: 'Sözlükte', title: 'Biz, bizim, bana yakın', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>uri</b> (우리) bir zamir. İlk anlamı: konuşan ile dinleyeni ya da ikisini de içine alan birçok kişiyi gösterir. Yani <b>biz</b>.<br><br>Üçüncü anlamı farklı: bazı adların önüne gelir ve o şeyin <b>konuşana yakın</b> olduğunu gösterir. Sözlüğün ilk örneği: <b>uri eomma</b>, “bizim anne”.' },
  { t: 'trio', kicker: 'Günlük dilde', title: 'Kelimesi kelimesine: bizim', rows: [
    ['우리 엄마', 'uri eomma', 'Bizim anne', 'Konuşanın kendi annesi'],
    ['우리 동네', 'uri dongne', 'Bizim mahalle', 'Konuşanın oturduğu mahalle'],
    ['우리나라', 'urinara', 'Bizim ülke', 'Korelilerin kendi ülkesine verdiği ad: Kore']] },
  { t: 'steps', kicker: 'Kibar hâli', title: 'Büyüklerin yanında: jeohui', items: ['<b>Jeohui</b> (저희), sözlüğe göre “uri”nin alçakgönüllü biçimi', 'Ulusal Kore Dili Enstitüsü\'ne göre kendinden büyük birinin yanında <b>jeohui abeoji</b> (babam) denir', 'Karşıdaki kişi büyük değilse: <b>uri abeoji</b>', 'Aynı mahallede oturanlar kendi aralarında <b>uri dongne</b> der; alçakgönüllü biçime gerek yoktur'] },
  { t: 'text', kicker: 'Türkçede', title: 'Bizde: bizimki', body: 'TDK\'ye göre <b>bizimki</b>, teklifsiz konuşmada “kadınların kocalarından, kocaların karılarından söz ederken kullandıkları söz”. Bir anlamı da: “yakın çevremizde olan bir kimseden söz ederken kullanılan söz”.<br><br>Korecede de öyle. Sözlük “uri” için şu örneği de veriyor: <b>uri manura</b>, “bizim hanım”. Tek kişi konuşur, ama “benim” demez.' },
  { t: 'end', ko: '우리', rom: 'uri', kind: 'zamir', mean: 'Biz. Bazı adların önünde: o şeyin konuşana yakın olduğunu gösteren söz.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“uri”, “jeohui”, “urinara”, “manura”) · Ulusal Kore Dili Enstitüsü, danışma örnekleri (korean.go.kr: “jeohui abeoji / uri abeoji”, “jeohui dongne / uri dongne”, “urinara”) · TDK Güncel Türkçe Sözlük (“bizimki”)' },
];
// 22주차: 쌈 (2026-12-03 작성, 컨펌 대기)
POSTS.sm = [
  { t: 'cover', photo: 'ssam_hand', pos: '50% 50%', kicker: 'Sofra', q: 'Kore\'de de sarma var mı?', dek: 'Var: pilav, et ve sos bir yaprağa sarılıp yenir. Adı ssam.' },
  { t: 'text', photo: 'ssam_set', pos: '50% 62%', kicker: 'Sözlükte', title: 'Yaprağa sarılan lokma', body: 'Sözlüğe göre <b>ssam</b> (쌈), pilavı, eti ya da yan yemekleri <b>marul, lahana, perilla yaprağı</b> gibi yapraklara sararak yenen yemek. Ansiklopediye göre yaprak çiğ de kullanılır, haşlanmış da.' },
  { t: 'trio', kicker: 'Üç kelime', title: 'Yaprak, sos, öğün', rows: [
    ['쌈', 'ssam', 'Sargı', 'Pilav, et ya da yan yemek bir yaprağa sarılıp yenir'],
    ['쌈장', 'ssamjang', 'Sos', 'Çeşnili acı biber ezmesi ya da soya ezmesi; ssama konur'],
    ['쌈밥', 'ssambap', 'Öğün', 'Yaprağa malzeme, ssamjang ve pilav konup sarılır']] },
  { t: 'steps', kicker: 'Tarihte', title: 'Goryeo\'nun marulu', items: ['Moğol Yuan döneminde şair <b>Yang Yunfu</b>, bir şiirinde Goryeo (eski Kore) marulunu övdü', 'Şiire düştüğü not: Goryeolular <b>çiğ sebzeye pilav sarıp</b> yer', 'Bir Çin kaynağına göre Goryeo elçilerinin getirdiği marul tohumu çok pahalıydı; adı <b>“bin altın sebzesi”</b> oldu', '19. yüzyıl sonu yemek kitabı: marul yıkanır, yanına ince yeşil soğan ve taç papatyası yaprağı konur; sos <b>gochujang</b>\'lıdır'] },
  { t: 'text', kicker: 'Türkçede', title: 'Bizde sarma, Kore\'de ssam', body: 'TDK\'ye göre <b>sarma</b>, lahana, pazı ve üzüm yaprağının içine pirinç, bulgur veya kıyma karışımı konarak <b>pişirilen</b> yemek. Kore\'deki ssamda dolgu pilav, et ve sostur.<br><br>Ay takvimine göre yılın ilk ayının 15. gününde yenen ssamın özel bir adı var: <b>bokssam</b> (복쌈). Kuru deniz yosununa ya da geniş bir yaprağa pilav sarılır. Sözlüğe göre anlamı “şansı sarıp yemek”; bol hasat dileğidir.' },
  { t: 'end', ko: '쌈', rom: 'ssam', kind: 'ad', mean: 'Pilavı, eti ya da yan yemekleri marul, lahana gibi yapraklara sararak yenen yemek.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“ssam”, “ssamjang”, “ssambap”, “bokssam”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Ssam”, “Sangchussam”) · Kore Halk Kültürü Ansiklopedisi, Kore Ulusal Halk Müzesi (folkency.nfm.go.kr: “Bokssam”) · TDK Güncel Türkçe Sözlük (“sarma”)' },
];
// 23주차: 축의금·부조 (2026-12-05 작성, 컨펌 대기)
POSTS.cg = [
  { t: 'cover', photo: 'chugui_wedding', pos: '60% 26%', kicker: 'Gelenek', q: 'Kore\'de düğüne neden zarfla para götürülür?', dek: 'Çünkü bu bir yardım: adı bujo. Eskiden düğün evine pirinç götürülürdü; bugün yerini zarf aldı.' },
  { t: 'trio', kicker: 'Sözlükte', title: 'Üç kelime, bir gelenek', rows: [
    ['부조', 'bujo', 'Yardım', 'Düğün ya da cenaze evine para veya eşyayla yardım'],
    ['축의금', 'chuguigeum', 'Kutlama parası', 'Kutlamak için verilen para'],
    ['조의금', 'jouigeum', 'Taziye parası', 'Birinin ölümüne üzülerek verilen para']] },
  { t: 'steps', kicker: 'Tarihte', title: 'Önce eşya, sonra zarf', items: ['<b>1592</b>: âlim Kim Seong-il, yeğeninin düğünü için “yardım edecek eşyam yok” diye yazar', '<b>18. yüzyıl</b>, bir köy sözleşmesi: düğünde eşya ile <b>misafir ağırlama masrafına</b> yardım edilir; herkes yakınlığına ve imkânına göre verir', '<b>20. yüzyılın ortasına kadar</b>: Jeju Adası\'nda tahıl, Gyeongsangbuk-do\'da bir köyde pirinç gibi ürünler verilirdi', '<b>1980\'ler</b>: köylerde de para verilmeye başlandı. 1990\'larda “chuguigeum” adıyla para vermek neredeyse genel oldu'] },
  { t: 'num', kicker: 'Kanunda', num: '50.000', unit: 'won', body: 'Kore\'de kamu görevlileri gibi kanunun kapsadığı kişilerin kabul edebileceği düğün ve taziye parasının bir üst sınırı var: <b>50.000 won</b>. Para yerine çelenk gönderilirse sınır 100.000 won. (Yürürlükteki kararname, 30 Haziran 2026)' },
  { t: 'text', kicker: 'Türkçede', title: 'Bizde takı, Kore\'de zarf', body: 'TDK\'ye göre <b>takı</b>, çoğunlukla evlenen ya da nişanlanan kişiye armağan edilen küpe, bilezik, yüzük gibi şeylerin tümü.<br><br>Kore\'de armağan zarfın içinde. Ansiklopediye göre 1986\'da bir gazete, düğün salonunun girişindeki kabul masasında <b>beyaz zarfların</b> biriktiğini yazdı. Bugün parayı internet bankacılığıyla ya da telefonla gönderenler de var.' },
  { t: 'end', ko: '축의금', rom: 'chuguigeum', kind: 'ad', mean: 'Kutlama anlamında verilen para.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“bujo”, “chuguigeum”, “jouigeum”) · Kore Halk Kültürü Ansiklopedisi, Kore Ulusal Halk Müzesi (folkency.nfm.go.kr: “Bujo”) · Kore Ulusal Hukuk Bilgi Merkezi (law.go.kr: Usulsüz Rica ve Rüşvetle Mücadele Kanunu Uygulama Kararnamesi, Ek Tablo 1) · TDK Güncel Türkçe Sözlük (“takı”)' },
];
// 24주차: 학원 (2026-12-07 작성, 컨펌 대기)
POSTS.hw = [
  { t: 'cover', photo: 'hagwon_street', pos: '50% 34%', kicker: 'Günlük hayat', q: 'Seul\'de dershaneler neden 22.00\'de kapanır?', dek: 'Kural böyle. Kore\'de adı hagwon; Seul\'de dersler en geç gece 10\'da biter.' },
  { t: 'text', kicker: 'Sözlükte', title: 'Okul değil, ama ders var', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>hagwon</b> <span style="white-space:nowrap">(학원)</span>, okul kurma şartlarını taşımayan <b>özel eğitim kurumu</b>. Bir programa göre bilgi, teknik, sanat ve spor eğitimi verir. Sözlüğün örnekleri: üniversiteye giriş hagwonu, İngilizce hagwonu, yemek hagwonu.<br><br>Türkçede en yakın kelime <b>dershane</b>. TDK\'ye göre: “öğrencilere okul dışında para ile ders veren özel kuruluş”.' },
  { t: 'steps', kicker: 'Kanunda', title: 'Kayıtlı bir kurum', items: ['Kanuna göre hagwon, özel kişilerin <b>30 gün ya da daha uzun</b> bir programla bilgi, teknik ya da sanat öğrettiği yer', 'Ansiklopediye göre bu alandaki ilk yasa <b>1961</b>\'de çıktı', 'Hagwon açmak isteyen, bölgenin eğitim başkanına <b>kayıt</b> yaptırır: dersler, öğretmen listesi ve ücretler bildirilir', 'İki tür var: <b>okul derslerini</b> öğreten hagwonlar; hayat boyu eğitim ve <b>meslek eğitimi</b> veren hagwonlar'] },
  { t: 'num', kicker: 'Seul\'de', num: '22.00', unit: 'derslerin bittiği saat', body: 'Kanuna göre eğitim başkanı, <b>okuldaki derslere ve öğrencilerin sağlığına</b> etkisini düşünerek hagwonların ders saatlerini belirleyebilir.<br><br>Seul\'ün kuralı: okul derslerini öğreten hagwonlarda ders <b>05.00 ile 22.00</b> arasında yapılır. Saatler bölgeden bölgeye değişebilir; her bölge kendi kuralını koyar.' },
  { t: 'steps', kicker: 'Sayılarla', title: 'Ne kadar yaygın?', items: ['<b>88.738</b>: Kore\'deki hagwon sayısı (Eğitim İstatistikleri Yıllığı, 2023)', '<b>%90,7</b>: bunların içinde okul derslerini öğreten hagwonların payı (2023)', '<b>%75,7</b>: 2025\'te okul dışında özel eğitim alan ilkokul, ortaokul ve lise öğrencilerinin oranı. Haftalık süre: <b>7,1 saat</b> (Kore\'nin resmî istatistiği)', 'Ansiklopediye göre öğrencilerin çoğu hagwona okul derslerini tamamlamak ya da sanat ve sporda kendini geliştirmek için gider'] },
  { t: 'end', ko: '학원', rom: 'hagwon', kind: 'ad', mean: 'Okul kurma şartlarını taşımayan özel eğitim kurumu. Bir programa göre bilgi, teknik, sanat ve spor eğitimi verir.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“hagwon”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Hagwon”) · Kore Ulusal Hukuk Bilgi Merkezi (law.go.kr: Hagwon Kanunu md. 2 ve 16; Seul Eğitim Dairesi Hagwon Yönetmeliği) · Kore istatistik kurumu, 2025 özel eğitim harcamaları araştırması (korea.kr, 12 Mart 2026) · TDK Güncel Türkçe Sözlük (“dershane”)' },
];
// 24주차: 반말·존댓말 (2026-12-09 작성, 컨펌 대기)
POSTS.bm = [
  { t: 'cover', photo: 'banmal_friends', pos: '50% 50%', kicker: 'Dil', q: 'Korecede “Sen kime banmal konuşuyorsun?” neden bir azar?', dek: 'Banmal, yakınlar arasındaki konuşma biçimi. Sözlükte ikinci bir anlamı da var.' },
  { t: 'text', kicker: 'Sözlükte', title: 'Bir kelime, iki anlam', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>banmal</b> (반말): konuşanlar <b>çok yakınken</b> ya da aralarındaki ilişki belli değilken kullanılan, karşıdakini ne yükselten ne alçaltan söz.<br><br>İkinci anlamı: <b>kendinden küçüğe konuşur gibi</b>, alçaltarak söylenen söz. Sözlüğün örneği: <b>Neo nuguhante banmariya?</b> Yani: “Sen kime banmal konuşuyorsun?”' },
  { t: 'trio', kicker: 'Üç basamak', title: 'Sözlüğün örnekleriyle', rows: [
    ['이리 와서 먹어', 'iri waseo meogeo', 'Banmal', '“Buraya gel de ye.” Karşıdakini yükseltmez'],
    ['안녕히 계세요', 'annyeonghi gyeseyo', 'Kibar', '“Hoşça kalın.” Günlük konuşmada en yaygın basamak'],
    ['반갑습니다', 'bangapseumnida', 'En saygılı', '“Memnun oldum.” Yalnızca büyüklere, üstlere']] },
  { t: 'steps', kicker: 'Kime hangisi?', title: 'Kim “yukarıda” sayılır?', items: ['Korecede bu fark zamirle değil, <b>cümlenin sonundaki ekle</b> gösterilir', 'Kore Kültürü Ansiklopedisi\'ne göre ölçütler: <b>yaş, akrabalık, toplumsal konum ve yetki</b>', 'Yaşı büyük olan ve akrabalıkta üst kuşaktan olan “yukarıda” sayılır', 'Ölçütler çakışınca öncelik duruma ve yakınlığa göre değişir; ansiklopediye göre karar vermek kolay değildir'] },
  { t: 'text', kicker: 'Türkçede', title: 'Bizde: sen ve siz', body: 'TDK\'ye göre <b>siz</b>, “bir kişiye saygı ve incelik belirtisi olarak kullanılan bir seslenme sözü”. <b>Senli benli</b> ise “aşırı ölçüde samimi olarak, teklifsiz bir biçimde”.<br><br>Korecede saygılı biçimi bırakmanın da bir adı var: <b>mareul nota</b> (말을 놓다). Sözlüğün örneği: “O benden büyük, ama birbirimizle saygılı biçimi bırakıp konuşuruz.”' },
  { t: 'end', ko: '반말', rom: 'banmal', kind: 'ad', mean: 'Çok yakın kişiler arasında kullanılan, karşıdakini yükseltmeyen konuşma biçimi.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“banmal”, “haeche”, “haeyoche”, “hasipsioche”, “nota”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Gyeongeo”, “Gongsonbeop”) · TDK Güncel Türkçe Sözlük (“siz”, “senli benli”)' },
];
// 25주차: 누룽지·숭늉 (2026-12-11 작성, 컨펌 대기)
POSTS.nr = [
  { t: 'cover', photo: 'nurung_pot', pos: '50% 50%', kicker: 'Sofra', q: 'Kore\'de tencerenin dibine yapışan pilav atılır mı?', dek: 'Atılmaz. Adı nurungji: atıştırmalık olur. Üstüne su konup kaynatılınca da yemekten sonra içilen sungnyung olur.' },
  { t: 'trio', kicker: 'Sözlükte', title: 'Bir tencere, üç kelime', rows: [
    ['누룽지', 'nurungji', 'Dipteki pilav', 'Tencerenin dibine yapışan pilav'],
    ['눌은밥', 'nureunbap', 'Islatılmış', 'Dipteki pilav suyla yumuşatılıp kazınır'],
    ['숭늉', 'sungnyung', 'İçecek', 'Tencerede ısıtılan su; yemekten sonra içilir']] },
  { t: 'steps', kicker: 'Nasıl oluşur?', title: 'Dipte 220–250 derece', items: ['Kore usulünde pirinç ve ölçülü su tencereye konur; <b>su bitene kadar</b> pişirilir', 'Tencerede su varken sıcaklık 100°C\'yi geçmez. Demlenirken dipte su kalmaz; sıcaklık <b style="white-space:nowrap">220–250°C</b>\'ye çıkar', 'Dipteki pirinç bu sıcaklıkta 3–4 dakikada <b>kahverengileşir</b>; kavrulmuş, hoş bir koku çıkar', 'Üstüne su konup iyice kaynatılınca <b>sungnyung</b> olur (Kore Kültürü Ansiklopedisi)'] },
  { t: 'text', kicker: 'Sofrada', title: 'Öğün sungnyungla biterdi', body: 'Ansiklopediye göre Kore\'de öğün, pilavdan sonra <b>sungnyung içilerek</b> ya da pilav sungnyunga katılıp yenerek biterdi. Nurungji atıştırmalıktı da: atıştırmalığın az olduğu yıllarda pilavın dibi bilerek fazla tutturulur, nurungji yağda kızartılıp kraker gibi yenirdi.<br><br>Türkçede de dibi bilerek tutturulan bir tatlı var. TDK\'ye göre <b>kazandibi</b>: “dibi tutturularak hafif yanık kokusu ve tadı verilmiş muhallebi”.' },
  { t: 'steps', kicker: 'Bugün', title: 'Elektrikli tencere geldi', items: ['<b>Elektrikli pilav pişiricide</b> ve düdüklü tencerede nurungji oluşmaz', 'Ansiklopediye göre sungnyung içme âdeti bu yüzden giderek azaldı', 'Onun yerine <b>boricha</b> (보리차) kaynatılıp içilir oldu: sözlüğe göre kavrulmuş arpayla yapılan çay', 'Nurungji ise hâlâ seviliyor: <b>hazırı satılıyor</b>, evde nurungji yapan makineler de var (ansiklopedi, 2010)'] },
  { t: 'end', ko: '누룽지', rom: 'nurungji', kind: 'ad', mean: 'Tencerenin dibine yapışan pilav. Üstüne su konup kaynatılınca sungnyung (숭늉) olur.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“nurungji”, “nureunbap”, “sungnyung”, “boricha”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Sungnyung”, “Nurungji”) · TDK Güncel Türkçe Sözlük (“kazandibi”)' },
];
// 26주차: 도장·인감 (2026-12-13 작성, 컨펌 대기)
POSTS.dz = [
  { t: 'cover', photo: 'dojang_houses', pos: '50% 40%', kicker: 'Günlük hayat', q: 'Kore\'de ev alıp satarken neden mühür basılır?', dek: 'Çünkü mühür önceden devlete kaydedilir. Tapu gibi önemli işlerde belgedeki mühür izinin kime ait olduğu böyle kanıtlanır.' },
  { t: 'trio', kicker: 'Sözlükte', title: 'Mührün üç adı', rows: [
    ['도장', 'dojang', 'Mühür', 'Kişi ya da kurum adı kazınmış, belgeye basılan araç'],
    ['인감도장', 'ingamdojang', 'Kayıtlı mühür', 'Resmî daireye bildirilmiş, kaydı olan mühür'],
    ['막도장', 'makdojang', 'Günlük mühür', 'Ufak tefek işlerin hepsinde kullanılan mühür']] },
  { t: 'steps', kicker: 'Kanunda', title: 'Mühür nasıl kaydedilir?', items: ['Mühür belgesi almak isteyen kişi, mührünü önce <b>oturduğu yerin yerel idaresine</b> kaydettirir', 'Kayıt için <b>kendisi gider</b>; kimliğini ve mührünü gösterir', 'Bir kişi <b>yalnızca bir mühür</b> kaydettirebilir; mühürdeki ad, kayıtlı adıyla aynı olmalıdır', 'Mührün eni ve boyu <b style="white-space:nowrap">7–30 mm</b> arasında olmalıdır. Kayıt defteri <b>süresiz</b> saklanır'] },
  { t: 'text', kicker: 'Ne işe yarar?', title: 'İz aynı mı, ona bakılır', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>ingam jeungmyeong</b> <span style="white-space:nowrap">(인감 증명)</span>: belgedeki mühür izinin, kayıtlı izle <b>aynı olduğunu</b> gösteren belge. Belgeyi hazırlayanın o kişi olduğunu kanıtlamak için kullanılır.<br><br>Kore Kültürü Ansiklopedisi\'ne göre bu belge <b>tapu işlemlerinde</b>, noter senetlerinde ve diğer önemli işlemlerde verilir. Mühür <b>inju</b> (인주) ile basılır: sözlüğe göre mühür basmakta kullanılan <b>kırmızı</b> madde.' },
  { t: 'text', kicker: 'Peki imza?', title: 'İmza da geçerli', body: 'Kore kanununa göre mühür belgesinin yerine <b>imza belgesi</b> de kullanılabilir: kişi yerel idareye gider, kimliği doğrulanır ve adını kendi el yazısıyla, <b>başkalarının okuyabileceği biçimde</b> yazar.<br><br>Türkçede de mühür imzanın yerini tutabilir. TDK\'ye göre <b>mühür</b>: “bu araçla basılan ve <b>imza yerine geçen</b> ad”. Eski Kore\'de bunun tersi de vardı: <b>sugyeol</b> (수결), sözlüğe göre eskiden mühür yerine adın altına elle yazılan işaret.' },
  { t: 'end', ko: '도장', rom: 'dojang', kind: 'ad', mean: 'Kişinin ya da kurumun adı kazınmış, belgeye basılan mühür. Resmî daireye kaydedilmiş olanına ingamdojang (인감도장) denir.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“dojang”, “ingam”, “ingamdojang”, “makdojang”, “ingam jeungmyeong”, “inju”, “sugyeol”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Ingam”) · Kore Ulusal Hukuk Bilgi Merkezi (law.go.kr: Mühür Belgesi Kanunu md. 3, 5, 7, 10 ve Kararnamesi md. 6, 7; İmza Doğrulama Kanunu md. 1, 2, 6) · TDK Güncel Türkçe Sözlük (“mühür”)' },
];
// 27주차: 새해 인사·덕담 (2026-12-15 작성, 컨펌 대기, 시기 12/29~1/5)
POSTS.dd = [
  { t: 'cover', photo: 'deokdam_fireworks', pos: '45% 50%', kicker: 'Dil', q: 'Koreliler yeni yılda neden “çok şans alın” der?', dek: 'Yeni yıl selamı bir dilek: Saehae bok mani badeuseyo. Böyle iyi dilek sözlerinin Korecede bir adı var: deokdam.' },
  { t: 'trio', kicker: 'Kelime kelime', title: 'Yeni yılda çok şans alın', rows: [
    ['새해', 'saehae', 'Yeni yıl', 'Sözlükte: yeni başlayan yıl'],
    ['복', 'bok', 'İyi şans', 'Sözlükte: iyi şans ve ondan gelen mutluluk'],
    ['많이 받으세요', 'mani badeuseyo', 'Çok alın', 'mani: çok · badeuseyo: alın (kibar biçim)']] },
  { t: 'text', kicker: 'Sözlükte', title: 'İyi dilek sözü: deokdam', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>deokdam</b> (덕담): başkasının <b>iyiliğini dileyen</b> söz. Sözlük şunu da ekler: daha çok <b>yeni yılda</b> söylenir.<br><br>Kore Kültürü Ansiklopedisi\'ne göre yeni yılda yakınlar buluşur; önce yeni yıl selamı verilir, sonra deokdam söylenir. Kural: karşıdakinin <b>duymaktan sevineceği</b> şey söylenir. Uzaktakilere mektupla yazılır. Kore Halk Kültürü Ansiklopedisi\'ne göre <b>yeni yıl kartı</b> göndermek de bir deokdamdır.' },
  { t: 'steps', kicker: 'Eskiden', title: 'Dilek, olmuş gibi söylenirdi', items: ['Ansiklopediye göre deokdamın özelliği: dilek “öyle olsun” diye değil, <b>“olmuş bile”</b> diye söylenir', 'Örnekleri: <b>“Bu yıl zengin olmuşsun.”</b> Sınava girecek birine: <b>“Bu yıl sınavı kazanmışsın.”</b>', 'Neden? Eskiden <b>sözün gücü</b> olduğuna, söylenen şeyin gerçekleşeceğine inanılırdı', 'Bugün böyle söyleyen pek kalmadı. Büyüklere <b>Saehae bok mani badeusipsio</b> denir; küçüklere: “Yeni yılda dileğin gerçekleşsin.”'] },
  { t: 'text', kicker: 'Takvimde', title: 'Kore\'de iki yeni yıl günü var', body: 'Sözlüğe göre <b>yangnyeokseol</b> (양력설) güneş takvimiyle 1 Ocak; <b>eumnyeokseol</b> (음력설) ise ay takvimiyle ilk ayın ilk günü. İkincisinin bilinen adı <b>Seollal</b> (설날). TDK\'ye göre Türkçede <b>yılbaşı</b>: “Ocak ayının birinci günü”.<br><br>Seollal sabahı küçükler evin büyüklerine eğilerek selam verir; adı <b>sebae</b> (세배). Kore Halk Kültürü Ansiklopedisi\'ne göre küçükler “Saehae bok mani badeusipsio” der, büyükler de deokdamla karşılık verir.' },
  { t: 'end', ko: '덕담', rom: 'deokdam', kind: 'ad', mean: 'Başkasının iyiliğini dileyen söz. Daha çok yeni yılda söylenir.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“saehae”, “bok”, “deokdam”, “yangnyeokseol”, “eumnyeokseol”, “seollal”, “sebae”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Deokdam”) · Kore Halk Kültürü Ansiklopedisi (folkency.nfm.go.kr: “Deokdam”, “Sebae”) · TDK Güncel Türkçe Sözlük (“yılbaşı”)' },
];
// 띠 (2026-12-18 작성, 컨펌 대기)
POSTS.tt = [
  { t: 'cover', photo: 'tti_statues', pos: '30% 36%', kicker: 'Gelenek', q: 'Koreliler doğdukları yılı neden bir hayvanla söyler?', dek: 'Çünkü her yılın bir hayvanı var. Doğduğun yılın hayvanına tti denir. Hayvanlar 12 tane; 12 yılda bir sıra başa döner.' },
  { t: 'text', kicker: 'Sözlükte', title: 'Tti: doğum yılının hayvanı', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>tti</b> (띠): insanın doğduğu yılı, on iki hayvanın adıyla söyleyen söz. Örnek: <b>yangtti</b> (양띠), koyun yılında doğan kişinin tti\'si.<br><br>Kore Kültürü Ansiklopedisi\'ne göre 12 tti sırayla şunlar: <b>sıçan, öküz, kaplan, tavşan, ejderha, yılan, at, koyun, maymun, tavuk, köpek, domuz</b>. Ansiklopedi şunu da yazar: tti ile insanın kaderi ve karakteri arasında bağ kuranlar da oldu.' },
  { t: 'trio', kicker: 'Sözlükte', title: 'Tti ile gelen üç kelime', rows: [
    ['띠동갑', 'ttidonggap', 'Aynı tti\'den', 'Çoğunlukla 12 yaş farkı olanlar için'],
    ['동갑', 'donggap', 'Yaşıt', 'Aynı yaş ya da aynı yaştaki kişi'],
    ['환갑', 'hwangap', '60. yıl', 'Doğumdan sonraki 60. yıl ya da o yaş']] },
  { t: 'steps', kicker: 'Masalda', title: 'Sıçan neden birinci?', items: ['Ansiklopedinin aktardığı masala göre çok eskiden bütün hayvanlar çağrılır: <b>yeni yılın ilk sabahı</b> selam vermeye gelen ilk 12 hayvana ödül var', 'Öküz koşuda kendine güvenmez. Bu yüzden <b>bir gece önceden</b> yola çıkar', 'Sıçan bunu görür ve gizlice <b>öküzün sırtına</b> biner', 'Öküz kapıdan girer girmez sıçan sırtından atlar ve <b>birinci</b> olur. Bugünkü sıra böyle anlatılır'] },
  { t: 'text', kicker: 'Türkçede', title: 'Bizde de vardı: 12 hayvanlı takvim', body: 'Bir akademik makaleye göre (Külcü, 2015) Göktürkler <b>On İki Hayvanlı Türk Takvimi</b>\'ni kullandı; Göktürk yazıtlarında yıllar hayvan adlarıyla geçer. Sıra: sıçan, sığır, pars, tavşan, ejder, yılan, at, <b>koyun</b>, maymun, tavuk, köpek, domuz. Kore sırasıyla neredeyse aynı; üçüncü hayvan Kore\'de kaplan, burada pars.<br><br>Kore Astronomi ve Uzay Bilimleri Enstitüsü\'nün takvim verisine göre ay takvimiyle 2027 yılı <b>7 Şubat 2027</b>\'de başlar; adı jeongmi (정미) yılı. Ansiklopediye göre “mi” yılında doğanların tti\'si <b>koyun</b>.' },
  { t: 'end', ko: '띠', rom: 'tti', kind: 'ad', mean: 'İnsanın doğduğu yılı, on iki hayvanın adıyla söyleyen söz.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“tti”, “yangtti”, “ttidonggap”, “donggap”, “hwangap”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Tti”, “Yangtti”) · Kore Astronomi ve Uzay Bilimleri Enstitüsü (astro.kasi.re.kr: 2027 takvim verisi) · R. Külcü, “Türklerin Kültür Mirası Olarak 12 Hayvanlı Türk Takvimi”, Akademia Disiplinlerarası Bilimsel Araştırmalar Dergisi 1(1), 2015' },
];
// 떡국 (2026-12-19 작성, 컨펌 대기, 시기 1/29~2/8)
POSTS.tg = [
  { t: 'cover', photo: 'tteokguk_hanok', pos: '50% 50%', kicker: 'Sofra', q: 'Kore\'de “Kaç kâse tteokguk yedin?” neden yaş sorusu?', dek: 'Tteokguk, Seollal (ay takvimiyle yeni yıl) sabahı yenen pirinç keki çorbası. Eski bir kitaba göre yaş, yenen kâse sayısıyla sorulurdu.' },
  { t: 'trio', kicker: 'Sözlükte', title: 'Bir çorba, üç kelime', rows: [
    ['떡국', 'tteokguk', 'Çorba', 'Dilimlenmiş garaetteok ile yapılan çorba'],
    ['가래떡', 'garaetteok', 'Pirinç keki', 'Uzun ve ince çekilen beyaz pirinç keki'],
    ['설날', 'Seollal', 'Bayram', 'Ay takviminde ilk ayın ilk günü']] },
  { t: 'text', kicker: 'Yaş ve çorba', title: 'Bir kâse, bir yaş', body: 'Kore Halk Kültürü Ansiklopedisi\'ne göre eski bir gelenek kitabında yaş şöyle sorulur: <b>“Kaç kâse tteokguk yedin?”</b> Çorbanın bir adı da buradan gelir: <b>cheomsebyeong</b> (첨세병), yani “yaş ekleyen tteok”. Bir yaş büyümek, yenen kâse sayısına benzetilirdi.<br><br>Korecede yaş zaten “yenir”. Standart Kore Dili Sözlüğü\'ne göre <b>meokda</b> (먹다, yemek) fiilinin bir anlamı da “belli bir yaşa gelmek, yaşına yaş eklemek”. Türkçede ise yaş “alınır”. TDK\'ye göre <b>yaş almak</b>: “yaşı ilerlemiş olmak”.' },
  { t: 'steps', kicker: 'Seollal sabahı', title: 'O sabah pilav yok', items: ['Ansiklopediye göre eski kitaplarda tteokguk, Seollal sabahı <b>mutlaka yenen</b> yemektir; gelen misafire de ikram edilir', 'O sabah sofrada <b>pilavın yerini</b> tteokguk alır', 'Ne zaman başladığı bilinmiyor: ansiklopediye göre bunu gösteren <b>eski bir yazılı kaynak yok</b>', 'Her yerde aynı değil: kuzey bölgelerinde <b>manduguk</b> (만둣국, mantı çorbası) yenir. Jeju gibi güney adalarında tören sofrasına pilav konduğu da olur'] },
  { t: 'steps', kicker: 'Nasıl yapılır?', title: 'Önce dövülür, sonra dilimlenir', items: ['Pirinç unu buharda pişirilir, <b>tokmakla dövülür</b>, elle uzun ve ince çekilir. Bugün çoğu <b>makineyle</b> çekiliyor', 'Ansiklopediye göre uzun ve ince biçim bir dilek taşır: ailedeki herkes için <b>uzun ömür</b>', 'Soğuyup sertleşen tteok <b>verev ve ince</b> dilimlenir, kaynayan çorbaya atılır. Dilimler yüzeye çıkınca çorba hazırdır', 'Et suyu için eskiden en makbul et <b>sülündü</b>. Bugün <b>dana eti</b> kullanılıyor'] },
  { t: 'end', ko: '떡국', rom: 'tteokguk', kind: 'ad', mean: 'İnce dilimlenmiş uzun beyaz pirinç kekinin (garaetteok) berrak et suyunda kaynatılmasıyla yapılan çorba. Seollal sabahı yenir.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“tteokguk”, “garaetteok”, “seollal”, “meokda”, “manduguk”) · Kore Halk Kültürü Ansiklopedisi (folkency.nfm.go.kr: “Tteokguk”, “Garaetteok”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Tteokguk”) · TDK Güncel Türkçe Sözlük (“yaş almak”)' },
];
// 윷놀이 (2026-12-21 작성, 컨펌 대기, 시기 2/9~2/21)
POSTS.yn = [
  { t: 'cover', photo: 'yut_horse', pos: '50% 70%', kicker: 'Oyun', q: 'Kore\'de zar yerine dört çubuk atılan oyun ne?', dek: 'Yunnori (윷놀이). Ay takvimiyle yeni yılın ilk gününden ilk dolunaya kadar oynanır. En büyük atışın adı “mo”: at demek.' },
  { t: 'trio', kicker: 'Sözlükte', title: 'Bir oyun, üç kelime', rows: [
    ['윷놀이', 'yunnori', 'Oyun', 'Takımların sırayla yut atıp taşlarını ilerlettiği oyun'],
    ['윷', 'yut', 'Çubuklar', 'İki yuvarlak ağacın yarılmasıyla yapılan dört parça'],
    ['윷판', 'yutpan', 'Tahta', 'Kâğıt gibi bir şeye çizilen oyun alanı']] },
  { t: 'steps', kicker: 'Nasıl atılır?', title: 'Beş atış, beş ad', items: ['Her çubuğun bir yüzü <b>düz</b>, bir yüzü <b>yuvarlak</b>. Dördü birden atılır; düz yüzü üstte kalanlar sayılır', '<b>Do</b> (도): bir çubuk, 1 adım. <b>Gae</b> (개): iki çubuk, 2 adım. <b>Geol</b> (걸): üç çubuk, 3 adım', '<b>Yut</b> (윷): dördü de düz, 4 adım. <b>Mo</b> (모): dördü de yuvarlak yüzü üstte, 5 adım', 'Yut ya da mo gelirse oyuncu <b>bir kez daha</b> atar'] },
  { t: 'steps', kicker: 'Tahtada', title: 'Dört taş, 29 nokta', items: ['Tahtada <b>29 nokta</b> var: bir daire ve içinde artı biçiminde iki yol', 'Her takımın <b>dört taşı</b> olur. Dört taşını tahtadan önce çıkaran takım kazanır', 'Taşın rakibin taşıyla aynı noktaya gelirse onu <b>yakalar</b>: o taş baştan başlar, sen bir kez daha atarsın', 'Kendi taşının yanına gelen taş onunla <b>birlikte</b> yürür. Ama yakalanırlarsa ikisi de baştan başlar'] },
  { t: 'text', kicker: 'Adlar', title: 'Atışların adı hayvan adı', body: 'İki ansiklopediye göre atış adları hayvanlardan gelir: <b>do</b> domuz, <b>gae</b> köpek, <b>yut</b> sığır, <b>mo</b> at. <b>Geol</b> için kaynaklar aynı şeyi söylemez: biri koyun der, öbürü keçi.<br><br>Kore Halk Kültürü Ansiklopedisi\'nin aktardığı eski bir söze göre <b>“dolunaydan sonra yut oynanırsa çeltik ölür”</b>. Bu yüzden ilk dolunay geçince çubuklar kaldırılırdı.<br><br>Türkçede tavla <b>zar</b> ile oynanır. TDK\'ye göre zar, altı yüzünde birden altıya kadar benek bulunan küp biçiminde oyun aracıdır.' },
  { t: 'end', ko: '윷놀이', rom: 'yunnori', kind: 'ad', mean: 'Takımların sırayla dört çubuk (yut) attığı ve do, gae, geol, yut, mo sonucuna göre dört taşını tahtada ilerlettiği oyun. Bütün taşlarını önce çıkaran kazanır.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“yunnori”, “yut”, “yutpan”, “do”, “gae”, “geol”, “mo”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Yunnori”) · Kore Halk Kültürü Ansiklopedisi (folkency.nfm.go.kr: “Yunnori”) · TDK Güncel Türkçe Sözlük (“zar”)' },
];
// 주민등록번호 (2026-12-23 작성, 컨펌 대기)
POSTS.jm = [
  { t: 'cover', photo: 'jumin_crossing', pos: '50% 60%', kicker: 'Günlük hayat', q: 'Kore\'de kimlik numarası neden doğum tarihiyle başlar?', dek: 'Çünkü numara, doğum tarihini ve cinsiyeti gösteren 13 rakamdan oluşur.' },
  { t: 'trio', kicker: 'Sözlükte', title: 'Bir kayıt, üç kelime', rows: [
    ['주민 등록', 'jumin deungnok', 'Nüfus kaydı', 'Oturulan yerin idaresine kayıt'],
    ['주민 등록 번호', 'jumin deungnok beonho', 'Kimlik numarası', 'Devletin kişiye verdiği numara'],
    ['주민 등록증', 'jumin deungnokjeung', 'Kimlik kartı', 'Orada oturduğunu gösteren belge']] },
  { t: 'steps', kicker: 'Numarada ne var?', title: '13 rakam nasıl dizilir?', items: ['Yönetmeliğe göre numara, <b>doğum tarihini ve cinsiyeti</b> gösterebilecek <b>13 rakamdan</b> oluşur', 'Önce <b>doğum tarihi</b> gelir. Arkadaki 7 rakamın ilki <b>cinsiyeti</b> gösterir', 'Kore İçişleri ve Güvenlik Bakanlığı\'na göre 1975\'ten beri arka bölümde <b>bölge numarası</b>, kayıt sırası ve doğrulama rakamı da vardı', '<b>Ekim 2020</b>\'de kural değişti: yeni numaralarda bölge numarası yok, cinsiyetten sonraki 6 rakam <b>rastgele</b>. Bakanlığa göre amaç, numaranın verildiği yerin tahmin edilmesini önlemek'] },
  { t: 'steps', kicker: 'Kanunda', title: 'Kart 17 yaşında alınır', items: ['Bir yerde <b>30 gün ya da daha uzun</b> oturacak kişi, o yerin idaresine kaydedilir. Yabancılar bu kaydın dışındadır', 'Numarayı yerel idare verir: <b>her kişiye ayrı</b> bir numara', 'Kimlik kartı <b>17 yaşından</b> itibaren verilir. Başvuran kişi fotoğraf getirir ve görevlinin önünde <b>parmak izi</b> verir', 'Kartta ad, fotoğraf, numara, adres ve parmak izi bulunur. Telefona yüklenen <b>mobil kart</b> da aynı geçerliliktedir'] },
  { t: 'text', kicker: 'Türkiye\'de', title: 'Bizde numara değişmez', body: 'Nüfus Hizmetleri Kanunu\'na göre <b>T.C. kimlik numarası</b> kişiye bir defa verilir ve <b>değiştirilemez</b>. Kimlik kartı, sürücü belgesi ve pasaport gibi belgelerde bu numara yer alır.<br><br>Kore\'de numara belli durumlarda <b>değişebilir</b>. Kanuna göre numarası sızan ve bu yüzden canı ya da malı zarar gören, ya da zarar görme tehlikesi olan kişi değişiklik için başvurabilir. Yeni numara eskisinden ayırt edilebilir olmalıdır.<br><br>Kore Kültürü Ansiklopedisi\'ne göre nüfus kaydı kanunu <b>1962</b>\'de yürürlüğe girdi.' },
  { t: 'end', ko: '주민 등록 번호', rom: 'jumin deungnok beonho', kind: 'ad', mean: 'Nüfus kaydı yapılırken devletin her kişiye verdiği numara. Doğum tarihini ve cinsiyeti gösteren 13 rakamdan oluşur.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“jumin deungnok”, “jumin deungnok beonho”, “jumin deungnokjeung”) · Kore Ulusal Hukuk Bilgi Merkezi (law.go.kr: Nüfus Kaydı Kanunu md. 6, 7-2, 7-4, 24, 24-2; Kararnamesi md. 36; Yönetmeliği md. 2, 2-2) · Kore İçişleri ve Güvenlik Bakanlığı (korea.kr: 17.12.2019 ve 25.05.2020 duyuruları) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Jumin deungnok”) · 5490 sayılı Nüfus Hizmetleri Kanunu md. 46, 47 (mevzuat.gov.tr)' },
];
POSTS.hn = [
  { t: 'cover', photo: 'okul_goyang', pos: '30% 50%', kicker: 'Günlük hayat', q: 'Kore\'de okullar neden eylülde değil, martta açılır?', dek: 'Çünkü kanuna göre okul yılı 1 Mart\'ta başlar ve ertesi yıl şubatın son günü biter.' },
  { t: 'trio', kicker: 'Sözlükte', title: 'Okul yılının üç kelimesi', rows: [
    ['학년도', 'hangnyeondo', 'Okul yılı', 'Bir sınıfın derslerinin okunduğu süre'],
    ['입학식', 'iphaksik', 'Okula giriş töreni', 'Yeni öğrenciler toplanarak yapılır'],
    ['방학', 'banghak', 'Okul tatili', 'Derslere belli bir süre ara verilir']] },
  { t: 'num', kicker: 'Kanunda', num: '1 Mart', unit: 'okul yılının ilk günü', body: 'İlk ve Orta Öğretim Kanunu\'na göre okul yılı <b>1&nbsp;Mart</b>\'ta başlar, ertesi yıl <b>şubatın son günü</b> biter.<br><br>Yıl iki döneme ayrılır. Birinci dönem 1 Mart\'ta başlar ve okul müdürünün belirlediği güne kadar sürer. İkinci dönem ertesi gün başlar. Sözlüğe göre dönemler genellikle <b>mart-ağustos</b> ve <b>eylül-şubat</b> aylarıdır.' },
  { t: 'text', kicker: 'Eskiden', title: 'İlk kanunda 1 Nisan yazıyordu', body: 'Kore\'nin <b>1949</b> tarihli ilk Eğitim Kanunu\'nda okul yılı <b>1 Nisan</b>\'da başlıyor, ertesi yıl 31 Mart\'ta bitiyordu.<br><br>Kanun <b>12 Ağustos 1961</b>\'de değişti: okul yılı 1&nbsp;Mart\'ta başlayacak, ertesi yıl şubatın son günü bitecekti. Yeni kural <b>1 Mart 1962</b>\'de yürürlüğe girdi.<br><br>Bugünkü kanunda da aynı tarihler yazıyor.' },
  { t: 'steps', kicker: 'Okul basamakları', title: 'Kore 6-3-3, Türkiye 4-4-4', items: ['Kore\'de çocuk, <b>6 yaşını doldurduğu yılın ertesi yılı</b>, 1 Mart\'ta ilkokula başlar', 'İlkokul <b>6</b>, ortaokul <b>3</b>, lise <b>3</b> yıl sürer. Zorunlu eğitim, 6 yıllık ilkokul ve 3 yıllık ortaokuldur: <b>9 yıl</b>', 'Bir okul yılında <b>en az 190 gün</b> ders yapılır. Tatil günlerini okul müdürü belirler; yaz ve kış tatili bunların içindedir', 'Türkiye\'de ilkokul, ortaokul ve lise <b>4\'er yıl</b> sürer ve zorunludur. Ders yılının başlama ve bitiş tarihlerini Bakanlık <b>her yıl</b> çalışma takvimiyle belirler'] },
  { t: 'end', ko: '학년도', rom: 'hangnyeondo', kind: 'ad', mean: 'Bir sınıfın derslerinin okunduğu süre. Kore\'de genellikle mart başından ertesi yılın şubat sonuna kadar sürer.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“hangnyeondo”, “hakgi”, “iphaksik”, “banghak”) · Kore Ulusal Hukuk Bilgi Merkezi (law.go.kr: İlk ve Orta Öğretim Kanunu md. 13, 24, 39, 42, 46; Kararnamesi md. 44, 45, 47; Eğitim Temel Kanunu md. 8; 1949 ve 1961 tarihli Eğitim Kanunu md. 151) · 1739 sayılı Millî Eğitim Temel Kanunu md. 25, 26 ve MEB Okul Öncesi Eğitim ve İlköğretim Kurumları Yönetmeliği md. 5 (mevzuat.gov.tr)' },
];
// 숫자 두 벌: 하나·둘 / 일·이 (2026-12-27 작성, 컨펌 대기)
POSTS.sj = [
  { t: 'cover', photo: 'saat_seoul', pos: '50% 42%', kicker: 'Dil', q: 'Korecede saat neden iki ayrı sayı dizisiyle okunur?', dek: 'Çünkü Korecede iki sayı dizisi var: saat öz Korece, dakika Çince kökenli sayılarla söylenir.' },
  { t: 'table', kicker: 'İki dizi', title: 'Aynı sayı, iki ayrı kelime', groups: [
    ['Öz Korece sayılar', [['hana', '하나', '1'], ['dul', '둘', '2']]],
    ['Çince kökenli sayılar', [['il', '일', '1'], ['i', '이', '2']]]] },
  { t: 'text', kicker: 'Sözlükte', title: 'Yaş için iki ayrı kelime', body: 'Standart Kore Dili Sözlüğü, yaşı saymak için iki ayrı birim verir. <b>Sal</b> (살): “çoğunlukla öz Korece sayılardan sonra” kullanılır. Örnek: <b>du sal</b>, iki yaş.<br><br><b>Se</b> (세): “Çince kökenli sayılardan sonra” kullanılır. Örnek: <b>samsibo se</b>, otuz beş yaş.<br><br>Kore Kültürü Ansiklopedisi\'ne göre öz Korece sayılar öz Korece birimlerle, Çince kökenli sayılar Çince kökenli birimlerle birleşme eğilimindedir. Ama kural katı değildir: “yedi kişi” hem <b>chil myeong</b> hem <b>ilgop myeong</b> olur.' },
  { t: 'trio', kicker: 'Saat okurken', title: '2.30.05 nasıl okunur?', rows: [
    ['두 시', 'du si', 'Saat', 'Öz Korece sayıyla: “saat iki”'],
    ['삼십 분', 'samsip bun', 'Dakika', 'Çince kökenli sayıyla: “otuz dakika”'],
    ['오 초', 'o cho', 'Saniye', 'Çince kökenli sayıyla: “beş saniye”']] },
  { t: 'steps', kicker: 'Ansiklopedide ve sözlükte', title: 'Dizilerin kuralları', items: ['Öz Korece sayılar <b>100 ve üstü</b> için kullanılmaz. 100, Çince kökenli <b>baek</b> (백) ile söylenir', 'Yüzden küçük bir sayıda iki dizi karışmaz: 65 ya <b>yesundaseot</b> ya da <b>yuksibo</b> olur', 'Bazı öz Korece sayılar birimden önce kısalır: hana → <b>han</b>, dul → <b>du</b>, set → <b>se</b>, net → <b>ne</b>, seumul → <b>seumu</b>', 'Türkçede de benzer bir iz var: TDK\'ye göre <b>yek</b>, <b>dü</b> ve <b>şeş</b> Farsça kökenlidir; “bir, iki, altı” demektir. Zar oyunlarındaki <b>düşeş</b> bu sayılardan gelir'] },
  { t: 'end', ko: '하나', rom: 'hana', kind: 'sayı', mean: 'Sayarken ilk gelen sayı: bir. Çince kökenli karşılığı il (일).', src: 'Kaynak: Standart Kore Dili Sözlüğü (“hana”, “il”, “sal”, “se”, “si”, “han”, “du”, “ne”, “seumu”, “baek”, “goyueo”, “hanjaeo”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Susa”) · Ulusal Kore Dili Enstitüsü, dil danışma örnekleri (korean.go.kr) · TDK Güncel Türkçe Sözlük (“yek”, “dü”, “şeş”, “düşeş”)' },
];
// 한복 (2026-12-29 작성, 컨펌 대기)
POSTS.hb = [
  { t: 'cover', photo: 'han_selfie', pos: '50% 38%', kicker: 'Gelenek', q: 'Koreliler hanbok\'u her gün giyer mi?', dek: 'Hayır. Sözlüğe göre bugün daha çok bayramlarda, sevinçli günlerde ve törenlerde giyilir.' },
  { t: 'text', photo: 'han_walk', pos: '50% 42%', kicker: 'Sözlükte', title: 'Kore\'ye özgü giysi', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>hanbok</b> (한복), “Kore\'ye özgü giysi”. Bugün günlük giysiden çok <b>bayramlarda, sevinçli günlerde ve törenlerde</b> giyilir.' },
  { t: 'trio', kicker: 'Parçalar', title: 'Hanbok neyden oluşur?', rows: [
    ['저고리', 'jeogori', 'Üst giysi', 'Kadında kısa olur, erkekte bele kadar iner'],
    ['치마 · 바지', 'chima · baji', 'Etek, pantolon', 'Kadın etek, erkek bol pantolon giyer'],
    ['두루마기', 'durumagi', 'Üstlük', 'Dışarı çıkarken üste giyilir; dize kadar iner']] },
  { t: 'steps', kicker: 'Tarihte', title: 'Jeogori kısaldı, uzadı', items: ['<b>4–6. yüzyıl</b>: Goguryeo mezar duvar resimlerinde üst giysi, pantolon, etek ve uzun üstlük görülür', '<b>Goryeo döneminin sonu</b>: kısa jeogori moda oldu; önü kapatan kumaş bağ (<b>goreum</b>) ortaya çıktı', 'Kral Yeongjo döneminde yaklaşık <b>45 cm</b> olan jeogori, 1890–1900\'lerde <b>19 cm</b>\'ye kadar kısaldı', '<b>1920\'lerde</b> yeniden uzamaya başladı; bugünkü boy 1970\'lerde yerleşti'] },
  { t: 'text', kicker: 'Türkçede', title: 'Cep yoktu, yelek geldi', body: 'Kore Kültürü Ansiklopedisi\'ne göre hanbokta <b>cep yoktu</b>. 1880\'lerden sonra Kore\'ye erkek takım elbisesi girince yelek de hanboka eklendi. Cebi olduğu için çok hızlı yayıldı. Korecesi <b>jokki</b> (조끼).<br><br>TDK\'ye göre <b>yelek</b>, “kolsuz, önü açık veya düğmeli üst giysisi”. Kore sözlüğü de jokki için “kolsuz giysi; çoğu zaman cebi olur” der.' },
  { t: 'end', ko: '한복', rom: 'hanbok', mean: 'Kore\'ye özgü giysi. Bugün daha çok bayramlarda ve törenlerde giyilir.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“hanbok”, “jeogori”, “durumagi”, “goreum”, “jokki”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Hanbok”) · TDK Güncel Türkçe Sözlük (“yelek”)' },
];
// 한글 (2026-12-31 작성, 컨펌 대기)
POSTS.hg = [
  { t: 'cover', photo: 'hangeul_sejong', pos: '50% 42%', kicker: 'Dil', q: 'Kore alfabesini kim, ne zaman yaptı?', dek: 'Kral Sejong 1443\'te yaptı. 1446\'da bir kitapla halka duyuruldu.' },
  { t: 'text', kicker: 'Sözlükte', title: 'Kore\'ye özgü yazı', body: 'Standart Kore Dili Sözlüğü\'ne göre <b>hangeul</b> (한글), “Kore\'ye özgü yazı”. Kral Sejong\'un Koreceyi yazmak için yaptığı <b>Hunminjeongeum</b>\'un 20. yüzyıldan sonraki adıdır.<br><br>Hunminjeongeum (훈민정음), “halka öğreten doğru ses” demektir.<br><br>1446\'da duyurulduğunda <b>28 harf</b> vardı. Bugünkü yazım kurallarında <b>24 harf</b> kullanılır: 14 ünsüz, 10 ünlü.' },
  { t: 'trio', kicker: 'Ünsüzler', title: 'Harfin şekli nereden?', rows: [
    ['ㄱ', 'g / k', 'Dil kökü', 'Dil kökünün boğazı kapatışını gösterir'],
    ['ㄴ', 'n', 'Dil', 'Dilin üst diş etine değişini gösterir'],
    ['ㅁ', 'm', 'Ağız', 'Ağzın şeklini gösterir']] },
  { t: 'steps', kicker: 'Ansiklopedide', title: 'Beş harften bir alfabe', items: ['Diğer iki temel ünsüz: <b>ㅅ</b> (s) dişin, <b>ㅇ</b> boğazın şeklini gösterir', 'Ses güçlendikçe temel harfe <b>çizgi eklenir</b>: ㄱ → ㅋ, ㄴ → ㄷ → ㅌ, ㅅ → ㅈ → ㅊ', 'Üç temel ünlü <b>gök, yer ve insan</b> şeklindedir: ㆍ, ㅡ, ㅣ', 'Harfler <b>hece hece</b> bir araya gelir: ㅎ + ㅏ + ㄴ = 한 (han)'] },
  { t: 'steps', kicker: 'Takvimde', title: '9 Ekim: Hangeul Günü', items: ['<b>1446</b>: alfabeyi anlatan kitap tamamlandı. Kitabın sonundaki tarihten hesaplanan gün <b>9 Ekim</b>\'dir', '<b>1926</b>: ilk kutlama “Gagya Günü” adıyla yapıldı. <b>1928</b>\'de adı Hangeul Günü oldu', '<b>1946</b>\'dan beri 9 Ekim\'de kutlanır. 2005\'te ulusal bayram oldu; 2013\'ten beri yeniden resmî tatil', 'TDK\'ye göre <b>alfabe</b>, “bir dilin seslerini gösteren, belirli bir sıraya göre dizilmiş belli sayıda harfin bütünü”. Hangeul\'da bu sayı bugün 24'] },
  { t: 'end', ko: '한글', rom: 'hangeul', mean: 'Kore\'ye özgü yazı. Kral Sejong\'un 1443\'te yaptığı Hunminjeongeum\'un bugünkü adı.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“hangeul”, “hunminjeongeum”, “hangeullal”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Hangeul”, “Hunminjeongeum”, “Hangeullal”) · TDK Güncel Türkçe Sözlük (“alfabe”)' },
];
const NAMES ={ A: ['Kore Notları', '@kore.notlari'], B: ['Kore\'de Neden?', '@korede.neden'], C: ['Kore\'de Neden?', '@korede.neden'] };
// 비빔밥 (2027-01-01 작성, 컨펌 대기)
POSTS.bi = [
  { t: 'cover', photo: 'bibim_sofra', pos: '50% 45%', kicker: 'Sofra', q: 'Bibimbap neden karıştırılıp yenir?', dek: 'Adı bunu söylüyor: bibimbap, “karıştırılan pilav” demek. Et, sebze ve çeşniler pilava katılıp karıştırılır.' },
  { t: 'text', photo: 'bibim_kase', pos: '50% 40%', kicker: 'Sözlükte', title: 'Karıştırılıp yenen pilav', body: 'Sözlüğe göre <b>bibimbap</b> (비빔밥), et, sebze ve çeşitli çeşniler katılıp <b>karıştırılarak yenen pilav</b>. Ansiklopediye göre beyaz pilava kavrulmuş et ve sebze gibi yan yemekler katılır; her yörede yapılır.' },
  { t: 'trio', kicker: 'Üç kelime', title: 'Bir fiil, iki ad', rows: [
    ['비비다', 'bibida', 'Fiil', 'Bir malzemeye başka malzeme katıp karıştırmak'],
    ['비빔', 'bibim', 'Karışık', 'Karıştırılıp yenen pilav ya da erişte yemeği'],
    ['밥', 'bap', 'Pilav', 'Pirinç, arpa gibi tahıllar suyla pişirilir']] },
  { t: 'steps', kicker: 'Tarihte', title: 'İlk yazılı tarif', items: ['Ansiklopediye göre bibimbap yazılı kaynaklarda ilk kez <b>1800\'lerin sonunda</b>, “Siuijeonseo” adlı yemek kitabında görülür', 'Tarif: et terbiye edilip kavrulur, sebzeler kavrulur; yağda kızartılan deniz yosunu <b>ufalanır</b>', 'Hepsi pilava katılır; bol <b>susam ve yağ</b> ile karıştırılıp kâseye konur', 'Üstüne, pişirilip küçük parçalar hâlinde kesilen <b>yumurta</b> dizilir'] },
  { t: 'steps', kicker: 'Sofrada', title: 'Kim karıştırır?', items: ['Kavrulmuş <b>gochujang</b> (acı biber ezmesi) ayrı kapta verilir; acıyı herkes kendine göre ayarlar', 'Jeonju şehrinin bibimbapı ünlüdür. Eskiden <b>mutfakta karıştırılıp</b> getirilirdi', 'Bugün malzemeler pilavın üstüne dizilir; <b>yiyen kendisi karıştırır</b>', 'Ay takvimine göre yılın son gecesi: artan yan yemekler artan pilava katılır, karıştırılıp <b>gece yemeği</b> olarak paylaşılır (Kore Kültürü Ansiklopedisi)'] },
  { t: 'end', ko: '비빔밥', rom: 'bibimbap', kind: 'ad', mean: 'Et, sebze ve çeşitli çeşniler katılıp karıştırılarak yenen pilav.', src: 'Kaynak: Standart Kore Dili Sözlüğü (“bibimbap”, “bibida”, “bibim”, “bap”) · Kore Kültürü Ansiklopedisi (encykorea.aks.ac.kr: “Bibimbap”, “Jeonju bibimbap”)' },
];
