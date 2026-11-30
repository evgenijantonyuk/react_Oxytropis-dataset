
import EndemiVascularPlantsofMongolia from '../../assets/books/Introduction_Atlas_of_the_Endemic_Vascul.pdf'
import SpeciesGeneris from '../../assets/books/Bunge_Sp.Gen.Ox.1874.pdf'
import Astragalogia  from '../../assets/books/Astragalogia.Декандоль.1802.pdf'

export const REFERENCES = [
    // --- РУССКИЕ АВТОРЫ И ИСТОЧНИКИ ---
    { id: 1, authors: "Антонюк Е. В.", title: "Заметка об Oxytropis setifera Kom.", source: "Turczaninowia", year: 2001, details: "Т. 4. № 3. С. 35–37.", url: "https://www.google.com/search?q=%D0%90%D0%BD%D1%82%D0%BE%D0%BD%D1%8E%D0%BA+%D0%95.+%D0%92.+%2C+%D0%97%D0%B0%D0%BC%D0%B5%D1%82%D0%BA%D0%B0+%D0%BE%D0%B1+Oxytropis+setifera+Kom.&sca_esv=a11e49e169b23f0a&aep=22&cs=1&biw=1440&bih=812&sxsrf=APpeQntD-xPBZ5k17Iya9MLJVgHvWuSlDw%3A1791699466871&ei=CirLarHXNP39wPAPwvOWsAo&udm=50&ved=2ahUKEwixhJHSqLGXAxX9PhAIHcK5BaYQteYPegQIBhAW&oq=%D0%90%D0%BD%D1%82%D0%BE%D0%BD%D1%8E%D0%BA+%D0%95.+%D0%92.+%2C+%D0%97%D0%B0%D0%BC%D0%B5%D1%82%D0%BA%D0%B0+%D0%BE%D0%B1+Oxytropis+setifera+Kom.&gs_lp=Egxnd3Mtd2l6LXNlcnAiRNCQ0L3RgtC-0L3RjtC6INCVLiDQki4gLCDQl9Cw0LzQtdGC0LrQsCDQvtCxIE94eXRyb3BpcyBzZXRpZmVyYSBLb20uSIxAUK0YWOMocAF4AJABAJgBrwGgAewHqgEDMS42uAEByAEA-AEBmAIDoALRAsICCBAAGO8FGLADwgILEAAYgAQYogQYsAPCAgUQABjvBcICCBAAGIAEGKIEwgIHECMYsAIYJ5gDAIgGAZAGBJIHAzEuMqAHpBSyBwMwLjK4B8YCwgcDMi0zyAcNgAgB&sclient=gws-wiz-serp&mstk=AUtExfDR3pDQzI_-26osSaeY_p86wml9XBBQkfPpoRTEWdf_HyI_U-9tCWln62Dg7keU3sWp8GBtYxL4vrHsjWVCRnxpfNLVNId86yZYEr5GQL7kbeEqnnN_qrRVtVcCMgvVDa3Yb98A1kcAYbpmvhoHrQnBwodBq27Ytzo7c3wMf1hO5VolwYrXgNwSjSrOEFnuBMpataPXGd_xkvXFYYAopNzeZ1OXcATEWq2DB-6rn7MRDZ_2h7IxLpfzfMnRHpKBMnGzke812dnjQlpQg3kl3CrFL5aqCCUiF53q2REO6zf69J6n36LK_sLFnnJCQBxKWZ2HynuQDdtFow&csuir=1&mtid=-irLaoHjBoaQwPAPiqSG2AY" },
    { id: 2, authors: "Антонюк Е. В.", title: "Дополнение к флоре Алтая (Oxytropis DC.). I.", source: "Turczaninowia", year: 2020, details: "Т. 23. № 3. С. 22–28.", url: "https://www.researchgate.net/publication/344491313_Dopolnenie_k_flore_Altaa_Oxytropis_DC_I" },
    { id: 3, authors: "Антонюк Е. В.", title: "Род Oxytropis DC. во флоре Алтайского края.", source: "Флора и растительность Алтая: Труды Южно-Сибирского ботанического сада. – Барнаул: Изд-во Алт. гос. ун-та", year: 2000, details: "С. 67–71.", url: "https://journal.asu.ru/flora/article/view/19811" },
    { id: 4, authors: "Антонюк Е. В.", title: "Род Oxytropis", source: "Определитель растений Алтайского края. / [И.М. Красноборов и др.]. – Новосибирск : Изд-во СО РАН : Гео", year: 2003, details: "С. 266–268.", url: "https://rusneb.ru/catalog/000199_000009_002457126/" },
    { id: 5, authors: "Антонюк Е. В., Косачев П. А., Смирнов С. В.", title: "Oxytropis heterophylla Bunge (Fabaceae) – новый вид для флоры России.", source: "Turczaninowia.", year: 2019, details: "Т. 22. № 2. С. 181–186.", url: "https://www.researchgate.net/publication/333872779_Oxytropis_heterophylla_Bunge_Fabaceae_-novyj_vid_dla_flory_Rossii_Oxytropis_heterophylla_Bunge_Fabaceae_-a_new_species_for_the_flora_of_Russia" },
    { id: 6, authors: "Антонюк Е. В., Косачев П. А., Шмаков А. И.", title: "Oxytropis krylovii Schipz. (Fabaceae) – новый вид для флоры России.", source: "Turczaninowia", year: 2019, details: "Т. 22. № 4. С. 76–81.", url: "https://turczaninowia.asu.ru/article/view/6970" },
    { id: 7, authors: "Байтенов М. С.", title: "Флора Казахстана. Т. 5.", source: "Алма-Ата: Изд-во АН КазССР", year: 1961, details: "388 с.", url: "http://nskhuman.ru/shipunov/biblbook.php?nbook=12239" },
    { id: 8, authors: null, title: "Ботанический журнал.", source: null, year: 1979, details: "Т. 64, № 9. С. 1233–1234.", url: "https://herba.msu.ru/russian/journals/bzh/archive/" },
    { id: 9, authors: null, title: "Ботанический журнал.", source: null, year: 1990, details: "Т. 75. С. 1569.", url: "https://herba.msu.ru/russian/journals/bzh/archive/" },
    { id: 10, authors: "Бялт В. В., Сытин А. К.", title: " Lectotypification of some names, published by P.S. Pallas, in Astragalus L. and Phaca L. (Fabaceae)", source: "Skvortsovia: International Journal of Salicology and Plant Biology.", year: 2022, details: "Vol. 8, № 2. P. 25–57.", url: "https://www.researchgate.net/publication/369024647_Lectotypification_of_some_names_published_by_PS_Pallas_in_Astragalus_L_and_Phaca_L_Fabaceae" },
    {
        id: 11,
        authors: "Васильченко И.Т.",
        title: "Новые виды рода Oxytropis DC.».",
        source: "Ботанические материалы Гербария Ботанического института имени В. Л. Комарова Академии наук СССР",
        details: "Том 20, CC 231–250",
        year: 1960,
        url: "https://rusneb.ru/catalog/000199_000009_010747771/"
    },
    { id: 12, authors: "Васильченко И.Т., Федченко Б.А.", title: "Флора СССР. Т. 13.", source: "М.; Л.: Изд-во АН СССР", year: 1948, details: "588 с.", url: "https://www.phantastike.com/biology/flora_ussr_volume_13/djvu/view/" },
    { id: 13, authors: "Грубов В.И.", title: "Определитель сосудистых растений Монголии.", source: "Л.: Наука", year: 1982, details: "С. 164–169.", url: "http://nskhuman.ru/shipunov/biblbook.php?nbook=10224" },
    { id: 14, authors: "Грубов В.И.", title: "Растения Центральной Азии. Вып. 8б.", source: "СПб.: Мир и семья", year: 1998, details: "80 с.", url: "http://nskhuman.ru/shipunov/biblbook.php?nbook=10273" },
    { id: 15, authors: "Грубов В.И., Улзийхутаг Н.", title: "Определитель сосудистых растений Монголии.", source: "Л.: Наука", year: 1982, details: "С. 164–169.", url: "http://nskhuman.ru/shipunov/biblbook.php?nbook=10224" },
    { id: 16, authors: "Губанов И.А.", title: "Конспект флоры Внешней Монголии.", source: "М.: Изд-во МГУ", year: 1996, details: "136 с.", url: "http://nskhuman.ru/shipunov/biblbook.php?nbook=10224" },
    { id: 17, authors: "Гуреева И.И., Соколова И.В.", title: "Типификация видов Oxytropis (Fabaceae), описанных из Южной Сибири.", source: "Новости систематики высших растений", year: 2022, details: "Т. 53. С. 59–67.", url: "https://www.binran.ru/publications/novosti-sistematiki-vysshyh-rastenij/2266/15165/" },
    { id: 18, authors: null, title: "Известия Главного ботанического сада СССР.", source: null, year: 1927, details: "Т. 26. С. 117.", url: "https://rusneb.ru/catalog/000199_000009_015011917/" },
    { id: 19, authors: "Князев М.С.", title: "Заметки о некоторых видах Oxytropis (Fabaceae) Урала и Западной Сибири.", source: "Ботанический журнал", year: 2001, details: "Т. 86, № 5.", url: "https://cyberleninka.ru/article/n/konspekt-roda-oxytropis-fabaceae-vostochnoy-evropy-i-urala" },
    { id: 20, authors: null, title: "Красная книга Республики Бурятия: Редкие и находящиеся под угрозой исчезновения виды растений и грибов.", source: "Улан-Удэ", year: 2013, details: null, url: "https://burpriroda.ru" },
    { id: 21, authors: null, title: "Красная книга Российской Федерации (растения и грибы).", source: "М.", year: 2008, details: null, url: "https://kologrivskiy-les.ru/wp-content/uploads/2020/04/KRASNAYA-KNIGA-Rasteniya-i-griby-Moskva-2008-g.pdf" },
    { id: 22, authors: "Красноборов И.М.", title: "Определитель растений Тувинской АССР.", source: "Новосибирск: Наука", year: 1984, details: "С. 150–154.", url: "https://zoomet.ru/metod_sreda.html" },
    { id: 23, authors: "Красноборов И. М., Пшеничная Д. Н.", title: "Новый вид рода Oxytropis (Fabaceae) с Горного Алтая ", source: "Ботанический жернал", year: 1990, details: " Т. 75, № 11. — С. 1569–1572.", url: "https://ipni.org/n/958399-1" },
    { id: 24, authors: "Крылов П.Н.", title: "Материалы к флоре Алтая и Томской губернии.", source: null, year: 1891, details: null, url: "https://www.google.com/search?q=%D0%9A%D1%80%D1%8B%D0%BB%D0%BE%D0%B2+%D0%9F.%D0%9D+%D0%9C%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%B0%D0%BB%D1%8B+%D0%BA+%D1%84%D0%BB%D0%BE%D1%80%D0%B5+%D0%90%D0%BB%D1%82%D0%B0%D1%8F+%D0%B8+%D0%A2%D0%BE%D0%BC%D1%81%D0%BA%D0%BE%D0%B9+%D0%B3%D1%83%D0%B1%D0%B5%D1%80%D0%BD%D0%B8%D0%B8.+1891&sourceid=chrome&ie=UTF-8&amc=1&udm=50&aep=48&cud=0&source=chrome.crn.obic&mstk=AUtExfA2jRVEW1_Tz-H29Nl4kmELxMExlamYQ83_a0dkw4y69uznV9rh743xhDETGxFbFry1XYSbE2TSPpfA7pjnPGaH6WCiOLaOn2B-1OKJ6uUJx5Yc9PsbbORnTIuMbvtHY6LY96LJZl_EKRJb-ekWhXNxo-RUeAFobPMSLPgJkHsYJ1hPUGiPxZCVfELP8nWOvsakqKl120IcntFkyI9TmrB05r70DngWYDeNLLWaqBJ3KHy6GLcRKTPBXhHedGluzEFTH2LqviLvIg&csuir=1&mtid=omHfasfnEp7UwPAPw4CyyQQ" },
    { id: 25, authors: "Крылов П. Н.", title: "Новый вид рода Oxytropis DC. из Бухтарминского края. // Систематические заметки по материалам Гербария Томского университета.", source: null, year: 1932, details: "№ 7–8. С. 4.", url: "https://cyberleninka.ru/article/n/novyy-vid-roda-oxytropis-dc-iz-buhtarminskogo-kraya" },
    { id: 26, authors: "Крылов П.Н.", title: "Флора Западной Сибири. Т. 7.", source: "Tomsk", year: 1933, details: "С. 1721–1763.", url: "https://vital.lib.tsu.ru/vital/access/manager/Repository/vtls:000241970" },
    { id: 27, authors: null, title: "Megabook: энциклопедия растений", source: null, year: 2026, details: null, url: "https://megabook.ru" },
    { id: 28, authors: null, title: "Юрцев Б. А. Конспект системы I секции Baicalia Bge. рода Oxytropis DC. // Новости систематики высших растений. ", source: null, year: 1964, details: "С. 203.", url: "http://nskhuman.ru/shipunov/biblbook.php?nbook=6616" },
    { id: 29, authors: null, title: "Гуреева И. И., Соколова И. В. Типовые образцы названий таксонов Oxytropis (Fabaceae), описанных В. В. Сапожниковым, хранящиеся в Гербариях TK и LE. // Новости систематики высших растений. ", source: null, year: 2022, details: "Т. 53. С. 59–67.", url: "https://www.binran.ru/publications/novosti-sistematiki-vysshyh-rastenij/2266/15165/" },
    { id: 30, authors: null, title: "Определитель растений Кемеровской области.", source: "Новосибирск: Изд-во СО РАН", year: 2001, details: "С. 201–203.", url: "https://rusneb.ru/catalog/001980_000024_RU_FESSL_MAIN_1331819289049996762/" },
    { id: 31, authors: null, title: "Определитель растений Средней Азии. Т. 7.", source: "Ташкент: Фан", year: 1983, details: "С. 339–366.", url: "https://rusneb.ru/catalog/000200_000018_rc_4744787/" },
    { id: 32, authors: null, title: "Остролодочник.", source: "Википедия.", year: 2026, details: null, url: "https://ru.wikipedia.org/wiki/%D0%9E%D1%81%D1%82%D1%80%D0%BE%D0%BB%D0%BE%D0%B4%D0%BE%D1%87%D0%BD%D0%B8%D0%BA" },
    { id: 33, authors: "Пленник Р.Я.", title: "Морфологическая эволюция бобовых Юго-Восточного Алтая (на примере родовых complexes Astragalus L. и Oxytropis DC.)", source: "Новосибирск: Наука", year: 1976, details: null, url: "https://rusneb.ru/catalog/000199_000009_007790761/" },
    { id: 34, authors: "Положий А.В.", title: "Определитель растений Тувинской АССР.", source: "Новосибирск: Наука", year: 1984, details: "С. 150–154.", url: "https://bik.sfu-kras.ru/elib/view?id=BOOK1-28.5/%D0%9E-624-987999&from=similar" },
    { id: 35, authors: "Положий А.В.", title: "Флора Красноярского края. Т. 6.", source: "Томск", year: 1960, details: "С. 45–55.", url: "http://nskhuman.ru/shipunov/biblbook.php?nbook=6825" },
    { id: 36, authors: "Положий А.В.", title: "Флора Сибири. Т. 9.", source: "Новосибирск: Наука", year: 1994, details: "С. 7–147.", url: "http://nskhuman.ru/shipunov/biblbook.php?nbook=12952" },
    { id: 37, authors: "Попов М.Г.", title: "Новые Astragaleae из флоры Средней Азии.", source: "Notulae Systematicae ex Herbario Instituti Botanici Academiae Scientiarum URSS.", year: 1938, details: "Т. 7. С. 116.", url: "https://www.google.com/search?q=%D0%9C.+%D0%93.+%D0%9F%D0%BE%D0%BF%D0%BE%D0%B2+%C2%AB%D0%9D%D0%BE%D0%B2%D1%8B%D0%B5+Astragaleae+%D0%B8%D0%B7+%D1%84%D0%BB%D0%BE%D1%80%D1%8B+%D0%A1%D1%80%D0%B5%D0%B4%D0%BD%D0%B5%D0%B9+%D0%90%D0%B7%D0%B8%D0%B8%C2%BB+%281938+%D0%B3.%29&sca_esv=b79ec4c4220f672a&sxsrf=APpeQnti1kbT0H88MZRzGvLQU-PL8rKbGw%3A1793077936956&udm=50&source=chrome.ob&fbs=ABfTbFVoTAVBqyEAP4EI0pmebPmtEgtQvnxTr7hg2cCp8zaLwxly3c0UbPLz47Ntz1WDzx0AmJZ-LiPaUWU4Sjlb8ulhPMKCJG-8EPPu97GQwCNXHMZvFvQLo0jBaOgvCjD8vAvsx7kJ06Cfy2JFbrhdNLA-PqhQEHu3fmWlzv1Ec86xq6WcDan0HNlfX74-64W53hHT_3mBlmp4wtJSPi2PbttfSIKqsMWK38okYuTAK9bz5qRpvZTuHd4LNVVvbTfM1O0XQ5hNZbmyaGM_34GOE4i6xut85g&vsint=&aep=1&ntc=1&cs=1&sa=X&ved=2ahUKEwilivLrt9mXAxVBLhAIHVy6NQkQ2J8OegQIFhAD&biw=1440&bih=812&dpr=2&mstk=AUtExfCJIg0i5pWix1OT4_GLHvNPbKs1lm5dZVr5fDsqMOFFwiW6RuV3nVP_etgDwFWbHRVxYmm7hAcnBL9MnDm1bvj-zKKez1DcYI6StPBjGvom6DGgW09alO98EDn0zM0QyepcT8RcEhXIx92DG8L-l-ElZBBerfVJ4l4w8UjQ_mdJy7RS5gYDYALGqao8izXzsVKYGUK3XINLf2cMi649jvU5XyU8Kd-hRzz42G_C76mZIN7DRe5vIhxwNHXX20W3FDJCqzxLjqCUvKw0otwsdWcFgn9UZEOEzNXXIdg01PWUM0tRX39XRDLolOrh0ZnTKid3TCo38M0s0A&csuir=1&mtid=yzLgaobjGbTywPAP07DH6Q8" },
    { id: 38, authors: 'Ревушкин А.С.', title: "Новые таксоны флоры Горного Алтая / А. С. Ревушкин // Систематические заметки по материалам Гербария им. П. Н. Крылова Томского государственного университета.", source: null, year: 1990, details: "№ 88. С. 5.", url: "https://vital.lib.tsu.ru/vital/access/manager/Repository/vtls:000413868" },
    { id: 39, authors: "Сумневич Г.П.", title: "Материалы к познанию Oxytropis Алтая", source: "Известия Томского университета", year: 1937, details: null, url: "https://www.google.com/search?q=%D0%A1%D1%83%D0%BC%D0%BD%D0%B5%D0%B2%D0%B8%D1%87+%D0%93.%D0%9F.+%D0%9C%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%B0%D0%BB%D1%8B+%D0%BA+%D0%BF%D0%BE%D0%B7%D0%BD%D0%B0%D0%BD%D0%B8%D1%8E+Oxytropis+%D0%90%D0%BB%D1%82%D0%B0%D1%8F+%2C+%D0%98%D0%B7%D0%B2%D0%B5%D1%81%D1%82%D0%B8%D1%8F+%D0%A2%D0%BE%D0%BC%D1%81%D0%BA%D0%BE%D0%B3%D0%BE+%D1%83%D0%BD%D0%B8%D0%B2%D0%B5%D1%80%D1%81%D0%B8%D1%82%D0%B5%D1%82%D0%B0+%2C+1937%2C&sca_esv=41f35c9d37e3ee24&sxsrf=APpeQnv6Hgk7an3Z56wzTWJ0hBLPWP6c2w%3A1793079374919&source=chrome.ob&fbs=ABfTbFXwfYg-AsVmc75aAkBispm6k7RIMh52cWHUntfypj3niv0vpWpy8F5Hmr7ocaLGY8xJhfulKPXEEekLZl0_KQ3ifU6t75W-_0fVRA-YNxtw5LIxHYJubfwQQUan3_SDFyQlFdmipnDmHrW9hhJK3livnylzojg6CcHX-9ScBlZ6TDnvQw9NkKrt5Di_1pbcrm3PTlDieGo1qvIOxNMIGpnEMfiUFDxNr9rMSdv8pLAZ2bqTDb-BO-evtgyukLg0AhAFGM7SajrE0XPtjxESZ5dN2Atx1g&vsint=&aep=1&ntc=1&cs=1&sa=X&ved=2ahUKEwjWrsiZvdmXAxUyHRAIHVNnFKQQ2J8OegQIFhAD&biw=1440&bih=812&dpr=2&mstk=AUtExfB8vIMKi2336Zei07Anxl0vML2_gl6NZ87AKD81ZukfJppB0UOOTo-x7QrPYb8kXbhjZY-Kt7CAtthr6F3yJ1trZm9W40rQzRTcWy-iEFJw3mwSfqKd1s88IY1r4-s56fuTRsuN59I2H2Ws7rpan23zaMb4H05dDCDxvDzEIQ33Fu2SI_xBgJY-GuOr7G6cNyfZCKUjeen0ixUwf8AuE4wh4eJKosXcbhUNkPCK0spLEWtYhMk3Awu3Giy88JqRQSmmhVkngGuoRoy8OcaE1az0zsmv9dCTVdEYuqCLjyt5X4MrMYxb5aDK9dY6RYOZLQF-H3BiUU0R8w&csuir=1&mtid=ZTjgatr4LdzXwPAPxoq-EA&udm=50" },
    { id: 40, authors: 'Крылов П., Штейнберг Е.', title: "Материал к флоре Канского уезда Енисейской губернии // Труды Ботанического музея Академии наук. 1918. Т. XVII.", source: "Труды Ботанического музея Академии наук", year: 1918, details: "Т. XVII.", url: "https://www.biodiversitylibrary.org/item/52592#page/5/mode/1up" },
    { id: 41, authors: null, title: "Труды Института ботаники АН МНР", source: null, year: 1985, details: "Т. 7. С. 93.", url: "https://www.google.com/search?q=%D0%A2%D1%80%D1%83%D0%B4%D1%8B+%D0%98%D0%BD%D1%81%D1%82%D0%B8%D1%82%D1%83%D1%82%D0%B0+%D0%B1%D0%BE%D1%82%D0%B0%D0%BD%D0%B8%D0%BA%D0%B8+%D0%90%D0%9D+%D0%9C%D0%9D%D0%A0+1985%2C+%D0%A2.+7.+%D1%81%D1%81%D1%8B%D0%BB%D0%BA%D0%B0+%D0%BD%D0%B0+%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9+%D1%82%D0%BE%D0%BC&sca_esv=cb51b3a02b3fcb3e&sxsrf=APpeQnv1_PDuKEF3kfDd7DnRVjJN6F1otw%3A1793086207953&udm=50&source=chrome.ob&fbs=ABfTbFXwfYg-AsVmc75aAkBispm6k7RIMh52cWHUntfypj3niv0vpWpy8F5Hmr7ocaLGY8yXIh7N95JiOhty0bFsm5_57jdVYClTabLsdzAgoQmEi5VsD8MPedVlc7hATsBD_jHyFMowC48z74Ib-bJVAEaZD2-NLrK1Hpz_RIArB-9bSKhi5WnO2OStbsBX9OCw2hMmFgnVuJp_ZFG6ztp2XJAdbhF_A8ANRGC3-uskP-tMDHOXNgMEye0o3yILGRMdJdanOTFBJ58ezVnezudD5zYnw43oyg&vsint=&aep=1&ntc=1&cs=1&sa=X&ved=2ahUKEwj90ufT1tmXAxVHNxAIHZC0OEQQ2J8OegQIFhAD&biw=1440&bih=812&dpr=2&mstk=AUtExfBPjOroJI3n2vKG3t5y2oxNQRoeI99w_aFp7N4bZttUuXdeGHK1jLTytEJdOQlSKTdBIhfP2ZWVVZCcHOpbJ42BKYIO-dolH99QeaLEdJuJGVigXzHe58b2iAV0CWrYVfA4mLLY4wHXOe0XQviYghOVlgl8nd9b5wDUXUMqL2n7auQAq0PFZRAdIx1JVZ4GAiOLT1Fu2RCL5upezrIkqv4iE93vG1YEePFOyZ7n2-g2H3QkvHHklJce4Cf-nPxrscMnsY3OJF4gB2U149M-_vUMFKG3uSMMW4PeqC-4XQXy-pzm4CBU6td8YWgmZLp8jz7SiK4DOgT0tA&csuir=1&mtid=CVPgar6gMMv1wPAPv86JsQs" },
    { id: 42, authors: "Крылов, П. Н.", title: "Plantae altaicae novae. I // Труды Императорского С.-Петербургского ботанического сада.", source: null, year: 1903, details: "Т. 21. С. 4–6.", url: "https://www.biodiversitylibrary.org/item/26285#page/6/mode/1up" },
    { id: 43, authors: "Филимонова Н.С.", title: "Определитель растений Средней Азии. Т. 7.", source: "Ташкент: Фан", year: 1983, details: "С. 339–366.", url: "https://rusneb.ru/catalog/000200_000018_rc_4744787/" },

    // --- НЕ РУССКИЕ (ЛАТИНИЦА) АВТОРЫ И ИСТОЧНИКИ ---
    { id: 44, authors: "Abdussalamov A.", title: "О подроде Eumorpha (Bunge) Abduss. рода Oxytropis DC.", source: "Флора Узбекистана", year: null, details: null, url: "https://www.google.com/search?q=%D0%9C.+%D0%90%D0%B1%D0%B4%D1%83%D1%81%D0%B0%D0%BB%D0%B0%D0%BC%D0%BE%D0%B2+%C2%AB%D0%9E+%D0%BF%D0%BE%D0%B4%D1%80%D0%BE%D0%B4%D0%B5+Eumorpha+%28Bunge%29+Abduss.+%D1%80%D0%BE%D0%B4%D0%B0+Oxytropis+DC.%C2%BB&sourceid=chrome&ie=UTF-8&amc=1&aep=48&cud=0&source=chrome.crn.obic&mstk=AUtExfDMs7M7WsEzmamVEjkbbCFC2U_FiqI7RhCyKBL1bl8EQEXqdvL9yhl2sGnjbdpAv3_8ZneIQbfE676p1XviSXcE3fEqjUtnSXFn3-XXAZoeNnPdBmrPEPdkjlUm7MfaZRDtk-12gq9Xq20maEZF3M-NRf6G_SSgB5fddJ2RUe4KR2QoDtZHV2Wr4t-3XMWQ805t3UNqoNpb3BlHJ6VNHN2eHcqc1wxQf0M08KRLJqx_XCAf1R3NQ3lxseGqFhsk4DVVaqANITMXSZUkLIlqFtqNRLBS_zr3aYqJ0rY1NkrdWgILGcJF8-71eQkGZv0cRWXy7KahDu1Ytm4eBr1lwRzxln4LHwST3Q&csuir=1&mtid=VKjgao_4B46owPAPoqzK4QI&udm=50" },
    { id: 45, authors: "Ascherson P., Graebner P.", title: "Synopsis der mitteleuropäischen Flora. Bd. VI.", source: "Leipzig: Engelmann", year: "1906–1910", details: null, url: "https://www.biodiversitylibrary.org/bibliography/72024" },
    { id: 46, authors: "Bunge A.", title: null, source: "Arb. Naturf. Ven. Riga", year: 1847, details: "Bd. 1, H. 2.", url: "https://www.google.com/search?q=%D0%92+%D0%BF%D0%BE%D0%BB%D0%BD%D0%BE%D0%BC+%D0%B0%D0%BA%D0%B0%D0%B4%D0%B5%D0%BC%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%BC+%D0%B8%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D0%B8+%28Beitrag+zur+Kenntnis+der+Flor+Russlands+und+der+Steppen+Central-Asiens.+Erste+Abteilung%3A+Alexandri+Lehmann+reliquiae+botanicae%29+%D1%80%D0%BE%D0%B4+Oxytropis+%D0%B8+%D0%B5%D0%B3%D0%BE+%D0%B2%D0%B8%D0%B4%D1%8B+%28%D0%BD%D0%B0%D0%BF%D1%80%D0%B8%D0%BC%D0%B5%D1%80%2C+%D0%B8%D0%B7%D0%B2%D0%B5%D1%81%D1%82%D0%BD%D0%B0%D1%8F+%D0%BF%D0%BE+%D1%81%D0%B1%D0%BE%D1%80%D0%B0%D0%BC+%D0%9B%D0%B5%D0%BC%D0%B0%D0%BD%D0%B0+Oxytropis+caudata%2C+%D0%BE%D0%BD%D0%B0+%D0%B6%D0%B5+O.+gebleriana%29+%D0%BF%D0%BE%D0%B4%D1%80%D0%BE%D0%B1%D0%BD%D0%BE+%D0%BF%D0%B5%D1%80%D0%B5%D1%87%D0%B8%D1%81%D0%BB%D1%8F%D1%8E%D1%82%D1%81%D1%8F+%D0%B8+%D0%BE%D0%BF%D0%B8%D1%81%D1%8B%D0%B2%D0%B0%D1%8E%D1%82%D1%81%D1%8F+%D0%BD%D0%B0+%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D0%B0%D1%85+280%E2%80%93300+%28%D0%B2+%D0%B7%D0%B0%D0%B2%D0%B8%D1%81%D0%B8%D0%BC%D0%BE%D1%81%D1%82%D0%B8+%D0%BE%D1%82+%D0%BA%D0%BE%D0%BD%D0%BA%D1%80%D0%B5%D1%82%D0%BD%D0%BE%D0%B3%D0%BE+%D0%BF%D0%B5%D1%80%D0%B5%D0%B8%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D1%8F+%D0%B8+%D0%BD%D1%83%D0%BC%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%B8+%D1%81%D0%B1%D0%BE%D1%80%D0%BD%D0%B8%D0%BA%D0%B0+M%C3%A9m.+Pr%C3%A9s.+Acad.+Imp.+Sci.+St.-P%C3%A9tersbourg+%E2%80%94+%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D1%8B+280%E2%80%93300+%D1%81%D0%BE%D0%BE%D1%82%D0%B2%D0%B5%D1%82%D1%81%D1%82%D0%B2%D1%83%D1%8E%D1%82+%D0%BE%D0%B1%D1%89%D0%B5%D0%BC%D1%83+%D0%B4%D0%B8%D0%B0%D0%BF%D0%B0%D0%B7%D0%BE%D0%BD%D1%83+%D0%B1%D0%BE%D0%B1%D0%BE%D0%B2%D1%8B%D1%85+%D0%B2+%D1%81%D0%B5%D1%80%D0%B5%D0%B4%D0%B8%D0%BD%D0%B5+%D0%BA%D0%BD%D0%B8%D0%B3%D0%B8%29&sca_esv=c22bc03753f156f9&sxsrf=APpeQnuPQ0iglgxpbOJEh6BNfh8axetkFg%3A1793109700765&udm=50&source=chrome.ob&fbs=ABfTbFVoRrC-QTLMntAkgaY3Jlw1yT2kLHVSOPtwS0qUpm5wy4ydteRuwO5vw1pwobCHgXNW24cXaTyFS3UhMB0rhA0sHgf5KbKLu88-rDj8v0L4zTpNTktBlv-TQPYPTSp0oFFTmbu6FfIpSCpIlmG82rJf4ovJAU8FmKCZ-iIdPgpM2w9PLOGYszfJeLgc5TcKkXm4BOwBkGl_0zH2wmdopbLs1MJNSBi37j9TguUenzstGCyLaD31uXXq23cHgFZQPW8w1zIubr0Su_fMA2A6B0lsP0eA3g&vsint=&aep=1&ntc=1&cs=1&sa=X&ved=2ahUKEwi_joeWrtqXAxU9BhAIHWaDBmEQ2J8OegQIFBAD&biw=1440&bih=812&dpr=2&mstk=AUtExfBAIJl-NgXqpISFTe4vEgJdNcXfBLggIRKhVZa25Dcya3o_wwlC5sNuSEGKdMAsJUEZarN33pTwnoDYlnE6v2cA3bN8As6Al_q8HvdnNwceCK7JWctXDPps8SsA5m0eXH8hKU_VfUAVwhrsDGQdfG96HFrH2leAkt-HmKXz9Fqz2HCzz34ikEh7OnNqVPqDAeDpK6fiqL6gQ9UumA1vfTR4kPJSMgJmW-esIfTSz-CZsAFIjEMm7f1mByM-EmBq0EgunuhtfCWWkrMRln5baBhX_3-NS34IXCo-68EAdwE5T5BcPg9ocPog_OSmkyyBjKfvQZ_jZUavlU4zyC7d07jgYugHWIlJ6g&csuir=1&mtid=y67gaseXCKnNwPAPypf1gQw" },
    { id: 47, authors: "Bunge A.", title: "Analysis generis Oxytropis DC.", source: "Bulletin de la Société Impériale des Naturalistes de Moscou", year: 1866, details: "T. 39, N 2.", url: "https://www.ipni.org/p/880-2" },
    { id: 48, authors: "Bunge A.", title: "Astragaleae novae tekesenses a cl. Regel in Asia media lectae.", source: "Bulletin de l'Académie Impériale des Sciences de Saint-Pétersbourg,", year: 1880, details: "T. 7. Вып. 1. С. 363 - 368.", url: "https://www.biodiversitylibrary.org/item/54433#page/362/mode/1up" },
    { id: 49, authors: "Bunge A.", title: "in: Osten-Sacken, Reinhold Friedrich von der: Sertum tianschanicum.", source: "Mémoires de l'Académie Impériale des Sciences de Saint-Pétersbourg.", year: 1869, details: "T. 14, N 4. P. 43. Российский ботаник Александр Андреевич Бунге (Bunge A.) принимал непосредственное участие в обработке отдельных семейств растений для этого издания (в частности, семейства Бобовые).", url: "https://www.digitale-sammlungen.de/en/view/bsb10500806?page=34,35" },
    { id: 50, authors: "Bunge A.", title: "Species generis Oxytropis DC.", source: "Mémoires de l'Académie Impériale des Sciences de Saint-Pétersbourg. Sér. 7.", year: 1874, details: "T. 22, N 1. P. 1-166.", url: SpeciesGeneris },
    { id: 51, authors: "Bunge A.", title: "Beitrag zur Kenntniss der Flora Russlands und der Steppen Central-Asiens.", source: "Mémoires des Savants Étrangers de l'Académie Impériale des Sciences de Saint-Pétersbourg.", year: 1852, details: "T. 7. P. 251-253.", url: "https://archive.org/details/mobot31753000517331/page/n73/mode/2up" },
    { id: 52, authors: "Bunge A.", title: "In: Maximowicz C.J.", source: "Bulletin de l'Académie Impériale des Sciences de Saint-Pétersbourg.", year: 1880, details: "P. 639.", url: "http://archive.org/details/diagnosesplantar16maxi/page/n293/mode/2up" },
    { id: 53, authors: "Bunge A.", title: "Index seminum Horti Academici Dorpatensis.", source: "Dorpat.", year: 1839, details: "P. VIII.", url: "https://www.google.com/search?q=Oxytropis+macrosema+Bunge+%D1%87%D0%B8%D1%82%D0%B0%D1%82%D1%8C+%D0%BF%D1%80%D0%BE%D1%82%D0%BE%D0%BB%D0%BE%D0%B3+%D0%BF%D0%B5%D1%80%D0%B2%D0%BE%D0%BE%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5&sca_esv=fcbbd2df5c246333&sxsrf=APpeQntBGupC3-jcfU4iz3DMC_6UMY8GpQ%3A1793173707628&udm=50&source=chrome.ob&fbs=ABfTbFVv2w2iSESTvmwEpLKOzozoJ0HaMXYoTYYEdFOtDfJk9xqXiUf4j3lkfillYg6yoQi-2ayLFKW0ynv5jElibEiCvrxhxtmwFEnuCKgaLrmRn_mn29rJDPfrIuaUWg-LiA8R7BTkkIPmUqTeKmLxFoZaoBoiKS5KDYJbQLlM9c4at_ltMkTcdoIU3rC42oJ6nVY3dgWozhNvrO36IL-6JHdLCD_I1DSvX6qTg5tkbidC5ScxIJnzvwZRoRiBdsHIf_sBWeOmIfn03eNhYwN1G_JHlfx46Q&vsint=&aep=1&ntc=1&cs=1&sa=X&ved=2ahUKEwjjgPTOnNyXAxXoIRAIHQDsFcUQ2J8OegQIFRAD&biw=1440&bih=812&dpr=2&mstk=AUtExfBQ5jIlwsDrQTCm-wqarjScRKZUmE1FWzjCfu3EXgwTlJ4_qssf3Q2o5ufLyj954frUvFqNtB8hzGVyskfb-kH7fdJxjDLPBvdE2DDTx0vzmjlqyhhL0tfnNd6xlRmRgWwUW9lN8EPAz1TTxrUHNlSvg12ovujeiWREgrG35x77gQ7BlNb_7zzXaF-4Ghe2aJrei0KRcfmP4VsStTk_KzypwDu788fKjbso6djeD_LWcNalLrUe4EHhCufrnE2VipqceT1-NHT0Y1gBNB9uCRS9bLSdTRo_usJdqRlFpAAlZlzH9JphPErXB0LMN8frkocx6NjTWVxygA&csuir=1&mtid=3qjhauOOMsqDqgHfvu8Q" },
    { id: 54, authors: "Bunge A.", title: "Index seminum Horti Academici Dorpatensis.", source: "Dorpat.", year: 1840, details: "P. 8.", url: "https://www.google.com/search?q=%22Bunge+A.%22%2C+%22Index+seminum+Horti+Academici+Dorpatensis%22%2C+%22Dorpat%22%2C+1840%2C+P.+8.%22&sourceid=chrome&ie=UTF-8&amc=1&aep=48&cud=0&source=chrome.crn.obic&mstk=AUtExfBJ9D0U1vGfxoJe86ZpUG3sybJBV0UaX-JRL3X-5MwW3lGzLemf-wYf2kQ9OBNUutnzrHcoexz8S_DhJx0xVi9_JwH7BTwaaR9m0BPTOnAYmbWu1vWFPmW-zGoQqxi3DsYrnxpONaD6EDCML8rYHEUWu-qdoPo_CLwYI6vwX9wuCXw1sAyxVfVClYIFYYIyaQHKmhVB0Tyz7SytLNB0jJOC7Sr9Uqc-udOuJatLWgA8hKmTjI_WV0ZGd3oFk92dxIDTIHOFDDflGzDgZBhbY7qo-lx-i7X74uWbHTiNJH25Ork5T3u-GHO6GnAOjbpq_mg60M226xqFsQ&csuir=1&mtid=Iarhar6NAp-E1fIPp7qykQw&udm=50" },
    { id: 55, authors: "de Candolle A.P.", title: "Astragalogia.", source: "Paris.", year: 1802, details: null, url: Astragalogia },
    { id: 56, authors: "de Candolle A.P.", title: "Prodromus Systematis Naturalis Regni Vegetabilis. T. 2.", source: "Paris", year: 1825, details: "P. 275-281.", url: "https://www.biodiversitylibrary.org/item/7151#page/281/mode/1up" },
    { id: 57, authors: null, title: "Claves plantarum Xinjiangensis. T. 3.", source: null, year: 1985, details: "P. 85–110.", url: "https://www.google.com/search?q=Claves+plantarum+Xinjiangensis.+Tomus+III+(Leguminosae+%E2%80%94+Cornaceae).+1985&oq=Claves+plantarum+Xinjiangensis.+Tomus+III+(Leguminosae+%E2%80%94+Cornaceae).+1985&gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBCDgxNzlqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8" },
    { id: 58, authors: null, title: "Claves plantarum Xinjiangensis. T. 6.", source: null, year: 2000, details: "P. 270.", url: "https://www.google.com/search?q=Claves+plantarum+Xinjiangensis.+Tomus+VI+%28Leguminosae+%E2%80%94+Cornaceae%29.+2000&sourceid=chrome&ie=UTF-8&amc=1&udm=50&aep=48&cud=0&source=chrome.crn.obic&mstk=AUtExfBc0CB1CiMEAmypv10HsaMh1JMLFcz71Xpk02u0CPii4XFNlIlbaM3kyFNSUxkxjNQs6p5Agqz1t9LM2JQMffnrvHCB7gG_LCNtZ3B3QeZusFpe4ltxjIeORDvz6WxLfc_rH9VQM3qZnkYy_ssbecvHRPy2mfku-jCpA4FuEjZiFjctqZ9evVrouwG-f0nT2Wa5dbb5I9k9Sz1tsNQk6-ekOc3Bhi5qdb1WqJYKDs_0tilNaNsIoazaI3yH7jUMRrswjB1YFmQMtY6UYxBqlgIPxpEgGiJi7pjGE41cLXw1YpXzY76GErwOmybjF6FE5VOPuk1Pp2deWdhmKUpCOBFzpvA5i_Zq8lxT61JeVaEHOfHf1V5QUqgsTjMrTsaQe1FwaE_FXtew&csuir=1&mtid=v93iaub5M86qwPAPoe2t4QQ" },
    { id: 59, authors: null, title: "eFloras - Flora of China.", source: null, year: 2026, details: null, url: "http://www.efloras.org/florataxon.aspx?flora_id=2&taxon_id=123537" },
    { id: 60, authors: "Fisch. & C.A.Mey.", title: "Enumeratio plantarum novarum. T. 1.", source: "Petropoli", year: 1841, details: "P. 77–79.", url: "https://www.biodiversitylibrary.org/page/31312381#page/91/mode/1up" },
    { id: 61, authors: "S. I. Ali", title: "Flora of Pakistan. Oxytropis.", source: "Flora of Pakistan", year: 2011, details: "Vol. 100.", url: "https://efloras.org/florataxon.aspx?flora_id=5&taxon_id=123537" },
    { id: 62, authors: "Tabish Qureshi, Girija Lakshmanan", title: "Flowers of India", source: null, year: 2026, details: null, url: "https://www.google.com/search?q=Flowers+of+India+2026&sourceid=chrome&ie=UTF-8&amc=1&udm=50&aep=48&cud=0&source=chrome.crn.obic&mstk=AUtExfAlBFY164uMMDtn1AtjNcGehNW8IGYJ1ggf2GN2QWiwkfk-q4QNpSnOGgYdGnvwZTZ2LUdbU1cIui-7jLiqk0qcxuy7WXpvok9lmw-wPy9R-DjxFycrL1CFp-UmA9eI54N9aja60FbFrCvgDVL8Hwxi4OvMDRP0A_A&csuir=1" },
    { id: 63, authors: "Gmelin & Steiler.", title: "Lexicon generum phanerogamarum. - Книга под названием «Lexicon generum phanerogamarum» была опубликована на рубеже веков (фактически в декабре 1903 года, но на титульном листе указан 1904 год). Её настоящими авторами являются шведский ботаник Том Эрик фон Пост (Tom Erik von Post) и знаменитый немецкий таксономист Карл Эрнст Отто Кунце (Carl Ernst Otto Kuntze). Ошибочное упоминание фамилий «Gmelin & Steiler» (Гмелин и Штейлер), скорее всего, связано с путаницей с немецким издательством Deutsche Verlags-Anstalt в Штутгарте (которое выпускало труды Штейлера, Гмелина и других ученых) либо со ссылками на сопутствующие лексиконы той эпохи.", source: "", year: 1902, details: null, url: "https://www.biodiversitylibrary.org/item/119562#page/13/mode/1up" },
    { id: 64, authors: "Gray A.", title: "A revision and arrangement (mainly by the fruit) of the North American species of Astragalus and Oxytropis", source: "Proceedings of the American Academy of Arts and Sciences", year: 1864, details: "Vol. 6. P. 234.", url: "https://www.biodiversitylibrary.org/item/22221#page/246/mode/1up" },
    { id: 65, authors: "Gureeva I.I., Balashova N.V.", title: "Типификация таксонов, описанных П.Н. Крыловым.", source: null, year: 2011, details: null, url: "https://www.google.com/search?q=%D0%93%D1%83%D1%80%D0%B5%D0%B5%D0%B2%D0%B0%2C+%D0%98.+%D0%98.+%D0%A2%D0%B8%D0%BF%D0%BE%D0%B2%D1%8B%D0%B5+%D0%BE%D0%B1%D1%80%D0%B0%D0%B7%D1%86%D1%8B+%D1%82%D0%B0%D0%BA%D1%81%D0%BE%D0%BD%D0%BE%D0%B2%2C+%D0%BE%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%BD%D1%8B%D1%85+%D0%9F.+%D0%9D.+%D0%9A%D1%80%D1%8B%D0%BB%D0%BE%D0%B2%D1%8B%D0%BC%2C+%D1%85%D1%80%D0%B0%D0%BD%D1%8F%D1%89%D0%B8%D0%B5%D1%81%D1%8F+%D0%B2+%D0%93%D0%B5%D1%80%D0%B1%D0%B0%D1%80%D0%B8%D0%B8+%D0%B8%D0%BC.+%D0%9F.+%D0%9D.+%D0%9A%D1%80%D1%8B%D0%BB%D0%BE%D0%B2%D0%B0+%D0%A2%D0%BE%D0%BC%D1%81%D0%BA%D0%BE%D0%B3%D0%BE+%D0%B3%D0%BE%D1%81%D1%83%D0%B4%D0%B0%D1%80%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE+%D1%83%D0%BD%D0%B8%D0%B2%D0%B5%D1%80%D1%81%D0%B8%D1%82%D0%B5%D1%82%D0%B0+%28%D0%A2%D0%9A%29+%2F+%D0%98.+%D0%98.+%D0%93%D1%83%D1%80%D0%B5%D0%B5%D0%B2%D0%B0%2C+%D0%92.+%D0%A4.+%D0%91%D0%B0%D0%BB%D0%B0%D1%88%D0%BE%D0%B2%D0%B0+%2F%2F+%D0%A1%D0%B8%D1%81%D1%82%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5+%D0%B7%D0%B0%D0%BC%D0%B5%D1%82%D0%BA%D0%B8+%D0%BF%D0%BE+%D0%BC%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%B0%D0%BB%D0%B0%D0%BC+%D0%93%D0%B5%D1%80%D0%B1%D0%B0%D1%80%D0%B8%D1%8F+%D0%B8%D0%BC.+%D0%9F.+%D0%9D.+%D0%9A%D1%80%D1%8B%D0%BB%D0%BE%D0%B2%D0%B0+%D0%A2%D0%BE%D0%BC%D1%81%D0%BA%D0%BE%D0%B3%D0%BE+%D0%B3%D0%BE%D1%81%D1%83%D0%B4%D0%B0%D1%80%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE+%D1%83%D0%BD%D0%B8%D0%B2%D0%B5%D1%80%D1%81%D0%B8%D1%82%D0%B5%D1%82%D0%B0.+%E2%80%94+2011.+%E2%80%94+%E2%84%96+104.+%E2%80%94+%D0%A1.+3%E2%80%9315.&sa=N&sca_esv=e17abb0c11f6aa59&sxsrf=AKL5yDjxk_8hMHG7aOBy3NsRrNSEKZZ7sw%3A1793274260932&fbs=ACAhTvy_zJ9jX-6wVK-BsUuWCzPy-Gnd6M4V47yQDk2o67uLS43CVSnLG641D06D-zBAov_w0DCxE-_86hVY02FIkZWNYQw2TTw_M0-qRYg1-o94r53qPBr1Xjf29Oy8JU4x-yj__PCAl-i-5rvO5oon8uZlf-jmmiJEAAVk3GhtzlHrWwAXO85j0hiRCFzqjUTt_SX8YdGY_gZ4ku87dqdGrSRKfYzlKjj_WnXe74MoK7yqZqLvHNnoQtEEA6Rjh__s0PUv5nqjHs0E1ZQBRA8p5xpKDSuL3w&vsint=&aep=1&ntc=1&cs=1&ved=2ahUKEwj4zLqak9-XAxVsJhAIHX_WNbY4ChDYnw56BAgPEAM&biw=1440&bih=812&dpr=2&mstk=AUtExfC4NqsyKeCcksrmKMoYi0BtJRnItQs5xO1KuPxAQ_qbtnuKwCYdm7upDUsukP7nfCVVPBqVv7MvRaVZ2FbOjNRrm4-Phgxzje1DF_JEGI_hAZx8TRia2zPyE6Qph2q1NsG1jawOJDFn6Yc6lw5UxfEtueGWRN-lfJGcAHnGRt98uFccrwRfmRiAbLQsLZbOOfcphPVJJHcGul8R8XZmF-l-EoLlHblU6lCi-68WB6HT3poxezs5fxvoSL6uDHNZ64Uc22hNlr_Kzb7MfSMrGpXXRW5ytmqO6EJH4HYEQYiqwIxOJUSh0upikNtN5_NdRGcb_ojc8P6x7Q&csuir=1&mtid=mDHjat6DH6DuwPAPm9HTEQ&udm=50" },
    { id: 66, authors: null, title: "iNaturalist", source: null, year: 2026, details: null, url: "https://www.inaturalist.org/observations?subview=map&taxon_id=72276&view=species" },
    { id: 67, authors: "Karelin G.S., Kirilow I.P.", title: "Enumeratio plantarum anno 1840 in regionibus Altaicus et confinibus collectarum", source: "Bulletin de la Société Impériale des Naturalistes de Moscou", year: 1841, details: "T. 14. P. 402–403.", url: "https://www.biodiversitylibrary.org/item/150872#page/429/mode/1up" },
    { id: 68, authors: "Karelin G.S., Kirilow I.P.", title: "Enumeratio plantarum in desertis Songoriae orientalis et in jugo summarum alpium Alatau anno 1841 collectarum.", source: "Bulletin de la Société Impériale des Naturalistes de Moscou", year: 1842, details: "T. 15. P. 327, 535.", url: "https://www.biodiversitylibrary.org/item/150871#page/328/mode/1up" },
    { id: 69, authors: "Kholina A. B., Kozyrenko M. M., Artyukova E. V. et al.", title: "Phylogenetic relationships of the species of Oxytropis DC. subg. Oxytropis and Phacoxytropis (Fabaceae) from Asian Russia inferred from the nucleotide sequence analysis of the intergenic spacers of the chloroplast genome.", source: "Russian Journal of Genetics.", year: 2016, details: "Vol. 52, № 8. P. 780–793.", url: "https://biosoil.ru/publications/13961" },
    { id: 70, authors: "Komarov V.L.", title: "Ex herbario Horti Botanici Petropolitani: Novitates Asiae orientalis.", source: "Feddes Repertorium.", year: 1914, details: "Bd. 13. S. 225–233.", url: "https://www.biodiversitylibrary.org/item/7035#page/232/mode/1up" },
    { id: 71, authors: "Kuvaev V.B., Sonnikova A.A.", title: "Новый вид рода Oxytropis (Fabaceae) из Западного Саяна.", source: "Новости систематики высших растений.", year: 1990, details: "Т. 27. С. 99.", url: "https://www.ipni.org/n/958397-1" },
    { id: 72, authors: "Ledebour C.F.", title: "Flora Altaica. T. 3.", source: "Berlin", year: 1831, details: "S. 272–288.", url: "https://archive.org/details/floraaltaica03lede/page/n3/mode/2up" },
    { id: 73, authors: "Ledebour C.F.", title: "Icones Plantarum Novarum vel Imperfecte Cognitarum Floram Rossicam. T. 1.", source: "Berlin.", year: 1829, details: "S. 13.", url: "https://www.biodiversitylibrary.org/item/102747#page/27/mode/1up" },
    { id: 74, authors: null, title: "LuontoPortti (Портал природы / NatureGate).", source: null, year: 2026, details: "По состоянию на 2026 год, платформа активно развивается, адаптируя свои интерактивные определители под актуальные изменения в экосистемах Северной Европы и обновляя базы данных по инвазивным и охраняемым видам. ", url: "https://luontoportti.com/t/1476?orderBy=common_name" },
    { id: 75, authors: "Maximowicz K.И.", title: "Diagnoses plantarum novarum asiaticarum.", source: "St. Petersburg", year: 1880, details: "S. 637", url: "https://archive.org/details/diagnosesplantar16maxi/page/n291/mode/2up" },
    { id: 76, authors: null, title: "Minnesota Wildflowers", source: null, year: 2026, details: " - это один из самых известных и авторитетных цифровых полевых определителей дикорастущих растений штата Миннесота (США).", url: "https://www.minnesotawildflowers.info/search?kw=oxytropis" },
    { id: 77, authors: null, title: "Montana Plant Life", source: null, year: 2026, details: " - это один из крупнейших независимых цифровых атласов-определителей дикой флоры американского штата Монтана. Ресурс разработан специально для того, чтобы помочь как ученым, так и любителям без глубоких ботанических знаний безошибочно распознавать дикорастущие, съедобные, лекарственные и ядовитые виды растений региона.", url: "https://montana.plant-life.org/" },
    { id: 78, authors: null, title: "OregonFlora", source: null, year: 2026, details: " - это ведущая научно-исследовательская программа и комплексная цифровая база данных, посвященная сосудистым растениям американского штата Орегон. Проект базируется в Гербарии Университета штата Орегон (OSU Herbarium) в Корваллисе и выступает в качестве официального хранителя ботанической информации региона.", url: "http://oregonflora.org/taxa/index.php?taxon=1205" },
    { id: 79, authors: null, title: "Oxytropis.", source: "Wikipedia.", year: 2026, details: null, url: "https://ru.wikipedia.org/wiki/%D0%9E%D1%81%D1%82%D1%80%D0%BE%D0%BB%D0%BE%D0%B4%D0%BE%D1%87%D0%BD%D0%B8%D0%BA" },
    { id: 80, authors: "Palibin J.W.", title: null, source: "Bulletin de l'Herbier Boissier. Sér. 2.", year: 1908, details: "T. 8, N 3. P. 159–160.", url: "https://www.biodiversitylibrary.org/item/104945#page/187/mode/1up" },
    { id: 81, authors: "Pallas P.S.", title: null, source: "Acta Academiae Scientiarum Petropolitanae.", year: 1779, details: "T. 2. P. 268.", url: "https://www.biodiversitylibrary.org/item/38576#page/306/mode/1up" },
    { id: 82, authors: "Pallas P.S.", title: "Species Astragalorum descriptae et iconibus coloratis illustratae a P. S. Pallas.", source: "Leipzig.", year: 1800, details: null, url: "https://www.biodiversitylibrary.org/item/100880#page/1/mode/1up" },
    { id: 83, authors: "Pallas P.S.", title: "Reise durch verschiedene Provinzen des Russischen Reichs. T. 3.", source: "St. Petersburg", year: 1799, details: null, url: "https://www.biodiversitylibrary.org/item/102927#page/6/mode/1up" },
    { id: 84, authors: "Persoon, C.H.", title: "Synopsis plantarum, seu Enchiridium botanicum, complectens enumerationem systematicam specierum hucusque cognitarum:  in 2 vol. Vol. 2 / C. H. Persoon.", source: "St. Petersburg", year: 1807, details: null, url: "https://www.biodiversitylibrary.org/item/11127#page/335/mode/1up" },
    { id: 85, authors: null, title: "PictureThis", source: null, year: 2026, details: "- это одно из самых популярных и точных в мире мобильных приложений на базе искусственного интеллекта, предназначенное для мгновенного распознавания растений по фотографии.", url: "https://www.getpicturethisapp.com/" },
    { id: 86, authors: "Regel E.", title: "Descriptiones plantarum novarum", source: null, year: 1880, details: null, url: "https://www.biodiversitylibrary.org/item/182117#page/5/mode/1up" },
    { id: 87, authors: "Regel E., Herder F. von.", title: "Enumeratio plantarum in regionibus cis- et transiliensibus.", source: null, year: 1864, details: "- Описания из «Enumeratio plantarum...» стали важнейшим фундаментом, который спустя десять лет (в 1874 году) выдающийся систематик Александр Бунге использовал для составления своей глобальной мировой монографии рода Oxytropis.", url: "https://www.biodiversitylibrary.org/item/182117#page/5/mode/1up" },
    { id: 88, authors: "Saposhnikov V.V.", title: "Новые Oxytropis Алтая.", source: "Известия Томского отделения Русского ботанического общества.", year: 1921, details: "Т. 1. С. 30.", url: "https://www.google.com/search?q=%D1%87%D0%B8%D1%82%D0%B0%D1%82%D1%8C+Saposhnikov+V.V.+%D0%9D%D0%BE%D0%B2%D1%8B%D0%B5+Oxytropis+%D0%90%D0%BB%D1%82%D0%B0%D1%8F.+%D0%98%D0%B7%D0%B2%D0%B5%D1%81%D1%82%D0%B8%D1%8F+%D0%A2%D0%BE%D0%BC%D1%81%D0%BA%D0%BE%D0%B3%D0%BE+%D0%BE%D1%82%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F+%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%BE%D0%B3%D0%BE+%D0%B1%D0%BE%D1%82%D0%B0%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B3%D0%BE+%D0%BE%D0%B1%D1%89%D0%B5%D1%81%D1%82%D0%B2%D0%B0.+%2C+1921%2C+%D0%A2.+1.+%D0%A1.+30.&sca_esv=6de0100e8e8e3535&sxsrf=AKL5yDhM_BPxiu9Ga1OpZ26sLxhxLmnAQA%3A1793337776589&udm=50&source=chrome.ob&fbs=ACAhTvwcUBRQ0lUT38c2WoI0c58XOtaud4FBaonYqtOWHfbzUKMgmRlr5CvEoICIiNGbqmE83GyEJq73YgBYTocK-9L4we0B3A7qQ31wP-_JxztECDGTkENsv0NALM9jgxWICBa80Y8eq4HtRkhBo3IfgwQ0HDMczive8nMUMeuo5HuJln8mCQBALBAb8b3LuvtipOu3imC-zm0K8MoLLDcpNs-WJjrx4Z_rtuwQKofn4BsYv2vbPKnKe2gV2F80pgv5SNtVXwDc83gi9eeHMoPtnUgk-m8bXg&vsint=&aep=1&ntc=1&cs=1&sa=X&ved=2ahUKEwj914rp_-CXAxUpFhAIHWXWMTkQ2J8OegQIEhAD&biw=1440&bih=812&dpr=2&mstk=AUtExfDvBNC40LZzOcpjBzHlcUVs5_t6kxBwtD5BrR7O6lOwjZKBS-QQnk4Oi-HlEyp11bO_m6JGQl8onoYKcYM4FrRqt_Wo-B5X5NomVFXTlDEjWSqBmW2IJSFtDmfm-DA5mfbctkFpsSbvWeHUoDxkAmJQOml-RhujqDIKt9KeTaUBrPN2-hvj8UBf2daQFvYZyOMIcsVMeByzCBgqNbsOrXv7bkJqlo0OY_3TQiVHligPntn3QUfCPz0RmqcLwVVWvF7YLDl90Euc8k7OJGI2M-dFQVlubFp_mPYoOZ2z1QCS5MGoC-_1mv35wxGCcB6hqT7uGhHhcakrCQ&csuir=1&mtid=sSnkasnCLuiswPAPxPTl6As"},
    { id: 89, authors: "Saposhnikov V.V.", title: "Новые виды из Семиречья.", source: "Notulae Systematicae (Leningrad)", year: 1923, details: "T. 4. P. 131–137.", url: "https://herba.msu.ru/shipunov/school/" },
    { id: 90, authors: null, title: "SaskWildflower", source: null, year: 2026, details: "- это популярный научно-просветительский онлайн-проект и цифровая база данных, посвященная документированию дикорастущих растений канадской провинции Саскачеван. Регион объединяет экосистемы прерий, лесостепей и бореальных лесов, где произрастает более 700 видов диких цветов.", url: "https://www.saskwildflower.ca/native-plant-photos.html" },
    { id: 91, authors: "Schrenk A.G.", title: "Plantae novae, nondum descriptae.", source: "Bulletin Physico-mathématique de l'Académie Impériale des Sciences de Saint-Pétersbourg", year: 1844, details: "T. 2, N 13. P. 196.", url: "https://www.biodiversitylibrary.org/page/45978222#page/323/mode/1up" },
    { id: 92, authors: "Schrenk A.G.", title: "Novae plantarum species, nuperrime a D. Al. Schrenk in Songaria lectae.", source: "Bulletin de l'Académie Impériale des Sciences de Saint-Pétersbourg.", year: 1841, details: "- 10-й том журнала Bulletin Scientifique собирался и печатался по частям на стыке лет, поэтому в некоторых каталогах весь том ошибочно датируют по году его начала (1841), хотя конкретный выпуск вышел позже. Разница в годах (1841 и 1842) для одной и той же статьи возникает из-за специфики издания академических журналов в XIX веке. В международной ботанической номенклатуре приоритетным и верным считается 1842 год.", url: "https://www.biodiversitylibrary.org/page/44263661#page/143/mode/1up" },
    { id: 93, authors: "Schrenk A.G.", title: "Novae plantarum species, nuperrime a D. Al. Schrenk in Songaria lectae.", source: "Bulletin de l'Académie Impériale des Sciences de Saint-Pétersbourg.", year: 1842, details: "T. 10. P. 254.", url: "https://www.biodiversitylibrary.org/page/44263661#page/143/mode/1up" },
    { id: 94, authors: "Sowerby J. E.", title: "English Botany; or, Coloured Figures of British Plants", source: "London", year: 1876, details: "T. III P. 70.", url: "https://www.biodiversitylibrary.org/item/101441#page/80/mode/1up" },
    { id: 95, authors: "Trautvetter E.R.", title: "Enumeratio plantarum songoricarum a Dr. Alex. Schrenk annis 1840–1843 collectarum.", source: "Bulletin de la Société Impériale des Naturalistes de Moscou", year: 1860, details: "T. 33, N 1. P. 483.", url: "https://www.biodiversitylibrary.org/page/44174172#page/501/mode/1up" },
    { id: 96, authors: "Turczaninow N.S.", title: "Animadversiones ad catalogum plantarum in regionibus Baicalensibus et Dahuria sponte crescentium.", source: "Bulletin de la Société Impériale des Naturalistes de Moscou", year: 1832, details: "T. 5. P. 187.", url: "https://www.biodiversitylibrary.org/item/124268#page/193/mode/1up" },
    { id: 97, authors: "Ulbrich E.", title: "Additamenta astragalogica.", source: "Botanische Jahrbücher für Systematik, Pflanzengeschichte und Pflanzengeographie", year: 1905, details: "Bd. 35. S. 678. - описанный Ульбрихом на с. 680 Oxytropis holdereri в современной систематике (включая базы данных Kew и Flora of China) признан синонимом Oxytropis falcata Bunge (Остролодочник серповидный).", url: "https://www.biodiversitylibrary.org/page/42874128#page/690/mode/1up" },
    { id: 98, authors: "Vaganov A., Shmakov A., Zaikov V., Zholnerova E., Shalimov A., Belkin D., Batkin A., Kasatkin D., Kosachev P., Antonyuk E., Medvedeva K., Usik N., Gudkova P., Kriuchkova E., Ryzhakova D., Dmitriev D. (2021).", title: "Virtual Herbarium ALTB (South-Siberian Botanical Garden). Occurrence dataset. Version 1.27. Altai State University. doi.org (accessed via GBIF.org on 2026-10-26).", source: "Altai State University. Occurrence dataset", year: 2020, details: "accessed via GBIF.org on 2020-07-28.", url: "https://www.gbif.org/dataset/2dda31ff-f776-452f-9a4b-d5229f6e3494#contacts" },
    { id: 99, authors: "Urgamal, M.", title: "Atlas of the Endemic Vascular Plants of Mongolia.", source: "Ulaanbaatar: Bembi San Press. ", year: 2017, details: "Фото О. ulzijchutagii / O. bungei / O. sutaica. P. 35-36.", url: EndemiVascularPlantsofMongolia },
    { id: 100, authors: "Серебряков И. Г.", title: "Экологическая морфология растений. Жизненные формы покрытосеменных и хвойных.", source: " ", year: 1962, details: "", url: "https://libcats.org/book/545901" },
    {
        id: 101,
        authors: "Серебряков И. Г.",
        title: "Жизненные формы высших растений и их изучение.",
        source: "Полевая геоботаника. — М.; Л.: Наука",
        year: 1964,
        details: "Т. 3. С. 146–205.",
        url: "http://nskhuman.ru/shipunov/biblbook.php?nbook=12642"
    },
    {
        id: 102,
        authors: "Юрцев Б. А.",
        title: "Жизненные формы: один из узловых объектов ботаники.",
        source: "Проблемы экологической морфологии растений. — М.: Наука",
        year: 1976,
        details: "Труды МОИП. Т. 42. С. 9–44.",
        url: "https://books.google.com/books/about/%D0%9F%D1%80%D0%BE%D0%B1%D0%BB%D0%B5%D0%BC%D1%8B_%D1%8D%D0%BA%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%87%D0%B5%D1%81%D0%BA.html?id=4RY30gEACAAJ"
    },
    {
        id: 103,
        authors: "Хохряков А. П.",
        title: "Эволюция биоморф растений.",
        source: "М.: Наука",
        year: 1981,
        details: "166 с.",
        url: "https://www.klex.ru/1a2k"
    },
    {
        id: 104,
        authors: "Raunkiaer C.",
        title: "The Life Forms of Plants and Statistical Plant Geography.",
        source: "Oxford: Clarendon Press",
        year: 1934,
        details: "632 p.",
        url: "https://archive.org/details/in.ernet.dli.2015.84741"
    },
    {
        id: 105,
        authors: "Körner C.",
        title: "Alpine Plant Life: Functional Plant Ecology of High Mountain Ecosystems.",
        source: "Berlin, Heidelberg: Springer",
        year: 2003,
        details: "2nd ed. 344 p. DOI: 10.1007/978-3-642-18970-8.",
        url: "https://www.academia.edu/80441750/Alpine_plant_life_functional_plant_ecology_of_high_mountain_ecosystems_By_Christian_K%C3%B6rner"
    },

    {
        id: 106,
        authors: "Малышев Л. И.",
        title: "Разнообразие рода остролодка (Oxytropis) в Азиатской России",
        source: "Turczaninowia",
        year: 2008,
        details: "Т. 11, № 3. С. 5–141.",
        url: "https://cyberleninka.ru/article/n/raznoobrazie-roda-ostrolodka-oxytropis-v-aziatskoy-rossii"
    },

];

// --- ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ, СОРТИРОВКА И СИНХРОНИЗАЦИЯ ССЫЛОК ---
function normalize(text) {
    return String(text || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

// Определяем, начинается ли ключ сортировки с кириллицы (русского алфавита)
function isCyrillicText(text) {
    const firstLetter = String(text || '').trim().match(/\p{L}/u)?.[0] || '';
    return /[а-яёА-ЯЁ]/.test(firstLetter);
}

// Получаем ключ сортировки: автор или заглавие (если автора нет)
function getSortKey(ref) {
    return (ref.authors || ref.title || '').trim();
}

export function sortReferences(references) {
    return [...references].sort((a, b) => {
        const keyA = getSortKey(a);
        const keyB = getSortKey(b);

        const isRusA = isCyrillicText(keyA);
        const isRusB = isCyrillicText(keyB);

        // 1. Сначала русскоязычные (кириллица), затем иностранные (латиница)
        if (isRusA !== isRusB) {
            return isRusA ? -1 : 1;
        }

        // 2. Внутри одной языковой группы — по алфавиту (без учета регистра и пунктуации)
        const locale = isRusA ? 'ru' : 'en';
        const alphaCompare = keyA.localeCompare(keyB, locale, {
            sensitivity: 'base',
            ignorePunctuation: true,
        });

        if (alphaCompare !== 0) {
            return alphaCompare;
        }

        // 3. Если автор и начало совпадают — сортируем по году издания (от ранних к поздним)
        const yearA = Number.parseInt(a.year, 10) || 0;
        const yearB = Number.parseInt(b.year, 10) || 0;
        return yearA - yearB;
    });
}

export function toCitation(ref) {
    return [ref.authors, ref.title, ref.source, ref.details, ref.year].filter(Boolean).join(' ');
}

export const REFERENCES_WITH_LINKS = sortReferences(
    REFERENCES.map((ref) => {
        const query = [ref.authors, ref.title, ref.source, ref.year].filter(Boolean).join(' ');
        const url = ref.url || `https://google.com{encodeURIComponent(query)}`;
        const searchIndex = normalize(
            [ref.authors, ref.title, ref.source, ref.details, ref.year].filter(Boolean).join(' ')
        );
        return { ...ref, url, searchIndex };
    })
);
