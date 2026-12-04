// Существующие данные для вкладки «Таблицы данных» (оставьте ваши актуальные массивы или дополните при необходимости)
export const table1Data = [
  {
    group: 'Подрод Oxytropis (с развитыми перегородками плода)',
    bunge: '69 видов',
    kholina: '11 видов',
    change: 'Резкое сужение объема до базального генетического ядра (секция Janthina и тип рода)'
  },
  {
    group: 'Подрод Phacoxytropis s. l. (вкл. кладу Eumorpha)',
    bunge: '19 видов',
    kholina: '78 видов',
    change: 'Колоссальное расширение за счет переноса секций бывшего подрода Euoxytropis'
  },
  {
    group: 'Подрод Tragacanthoxytropis',
    bunge: '5 видов',
    kholina: '5 видов',
    change: 'Сохранение монофилии и эволюционной обособленности'
  }
];

export const table2Data = [
  { subgenus: 'Oxytropis', section: 'Oxytropis', count: 3, species: 'O. globiflora, O. pauciflora, O. platysema' },
  { subgenus: 'Phacoxytropis', section: 'Ianthina (Janthina)', count: '7 (+1 ошиб.)', species: 'O. coerulea (ошиб.), O. filiformis, O. humifusa, O. kaspensis, O. krylovii, O. ladyginii, O. merkensis, O. saposhnikovii' },
  { subgenus: 'Phacoxytropis', section: 'Mesogaea', count: 6, species: 'O. cana, O. deflexa, O. glabra, O. lapponica, O. ochroleuca, O. ulzijchutagii' },
  { subgenus: 'Euoxytropis', section: 'Eumorpha', count: 1, species: 'O. cuspidata' },
  { subgenus: 'Euoxytropis', section: 'Orobia', count: 23, species: 'O. alpestris, O. alpina, O. altaica, O. ambigua, O. argentata, O. campanulata, O. chionophylla, O. confusa, O. frigida, O. gebleri, O. kusnetzovii, O. longibracteata, O. longirostra, O. macrosema, O. martjanovii, O. melaleuca, O. nivea, O. recognita, O. soongorica, O. strobilacea, O. sulphurea, O. suprajenissejensis, O. tschujae' },
  { subgenus: 'Euoxytropis', section: 'Chrysantha', count: 1, species: 'O. pilosa' },
  { subgenus: 'Euoxytropis', section: 'Ortholoma', count: 12, species: 'O. biloba, O. dichroantha, O. floribunda, O. grum-grshimailoi, O. hirsuta, O. macrobotrys, O. pulvinoides, O. sarkandensis, O. podoloba, O. schrenkii, O. tenuis, O. teres' },
  { subgenus: 'Euoxytropis', section: 'Xerobia', count: 10, species: 'O. ampullata, O. malacophylla, O. setifera, O. eriocarpa, O. intermedia, O. micrantha, O. rhizantha, O. setosa, O. stenophylla, O. potaninii' },
  { subgenus: 'Euoxytropis', section: 'Baicalia', count: '14 + 1 var.', species: 'O. chionobia, O. fetissovii, O. heterophylla, O. inaria, O. mongolica, O. oligantha, O. oligantha var. glabra, O. pavlovii, O. pellita, O. pumila, O. rhynchophysa, O. saurica, O. sumneviczii, O. sutaica, O. viridiflava' },
  { subgenus: 'Euoxytropis', section: 'Gobicola', count: 1, species: 'O. racemosa' },
  { subgenus: 'Euoxytropis', section: 'Acanthos', count: 1, species: 'O. acanthacea' },
  { subgenus: 'Euoxytropis', section: 'Leucopodia', count: 1, species: 'O. squamulosa' },
  { subgenus: 'Euoxytropis', section: 'Polyadena', count: 7, species: 'O. physocarpa, O. trichophysa, O. muricata, O. falcata, O. microphylla, O. fragilifolia, O. bungei' },
  { subgenus: 'Tragacanthoxytropis', section: 'Hystrix', count: 3, species: 'O. polyphylla, O. tragacanthoides, O. hystrix' },
  { subgenus: 'Tragacanthoxytropis', section: 'Leucotriche', count: 2, species: 'O. kossinskyi, O. aciphylla' }
];

export const table3Data = [
  { clade: 'Подрод Oxytropis', line: 'Oxytropis, Janthina', count: '11 (в т. ч. 1 ошиб.)', status: 'Базальное ядро', species: 'O. globiflora, O. pauciflora, O. platysema, O. coerulea (ошиб.), O. filiformis, O. humifusa, O. kaspensis, O. krylovii, O. ladyginii, O. merkensis, O. saposhnikovii' },
  { clade: 'Подрод Phacoxytropis', line: 'Mesogaea, Chrysantha, Ortholoma', count: 19, status: 'Объединенная клада', species: 'O. cana, O. deflexa, O. glabra, O. lapponica, O. ochroleuca, O. ulzijchutagii, O. pilosa, O. biloba, O. dichroantha, O. floribunda, O. grum-grshimailoi, O. hirsuta, O. macrobotrys, O. pulvinoides, O. sarkandensis, O. podoloba, O. schrenkii, O. tenuis, O. teres' },
  { clade: 'Подрод Eumorpha (Phacoxytropis s. l.)', line: 'Eumorpha, Orobia, Xerobia, Baicalia, Gobicola, Acanthos, Leucopodia, Polyadena', count: '58 (57 видов + 1 var.)', status: 'Эволюционная радиация', species: '57 видов и 1 разновидность бывшего подрода Euoxytropis' },
  { clade: 'Подрод Tragacanthoxytropis', line: 'Hystrix, Leucotriche', count: 5, status: 'Монофилетичен', species: 'O. polyphylla, O. tragacanthoides, O. hystrix, O. kossinskyi, O. aciphylla' }
];

// ============================================================================
// ДАННЫЕ ДЛЯ ВКЛАДКИ «ТАКСОНОМИЯ»
// ============================================================================

export const taxonomyData = {
  header: {
    title: 'Таксономический и филогенетический обзор рода Oxytropis DC. в регионе исследования',
    genusInfo: 'Род Oxytropis DC. (1802) — Astragalogia: 24, 66.',
    typeSpecies: 'Oxytropis campestris (L.) DC.',
    summary:
      'В региональной выборке род представлен 92 таксонами видового и внутривидового ранга (91 вид и 1 разновидность; дополнительно учтён 1 ошибочно приводившийся для территории вид — O. coerulea (Pall.) DC.), распределёнными по 15 секциям и 4 подродам. Ниже приводится сопоставление классической морфологической системы рода (Bunge, 1874; Васильченко и др., 1948) с современной молекулярно-филогенетической структурой (Kholina et al., 2016).'
  },

  bungeSystem: {
    title: 'I. Классическая морфологическая система А. А. Бунге (Bunge, 1874)',
    intro:
      'Традиционная классификация рода Oxytropis базируется на макроморфологических признаках строения плода (степени развития перегородок по брюшному и спинному швам боба) и жизненной форме растений (Bunge, 1874; Крылов, 1933; Васильченко и др., 1948).',
    subgenera: [
      {
        id: 'bunge-oxytropis',
        heading: '1. Подрод Oxytropis (Тип подрода: O. campestris (L.) DC.)',
        sections: [
          {
            label: 'Секция Oxytropis (тип рода) — 3 вида:',
            species: '1. O. globiflora Bunge; 2. O. pauciflora Bunge; 3. O. platysema Schrenk.'
          }
        ]
      },
      {
        id: 'bunge-phacoxytropis',
        heading: '2. Подрод Phacoxytropis Bunge (Тип подрода: O. deflexa (Pall.) DC.)',
        sections: [
          {
            label: 'Секция Ianthina (Janthina) Bunge (тип: O. coerulea (Pall.) DC.) — 7 видов (+ 1 ошибочный):',
            species:
              '— O. coerulea (Pall.) DC. (ошибочно приведён для КАД); 4. O. filiformis DC.; 5. O. humifusa Kar. et Kir.; 6. O. kaspensis Krasnob. et Pschen.; 7. O. krylovii Schipcz.; 8. O. ladyginii Krylov; 9. O. merkensis Bunge; 10. O. saposhnikovii Krylov.'
          },
          {
            label: 'Секция Mesogaea Bunge (тип: O. glabra (Lam.) DC.) — 6 видов:',
            species:
              '11. O. cana Bunge; 12. O. deflexa (Pall.) DC.; 13. O. glabra (Lam.) DC.; 14. O. lapponica (Wahlenb.) J. Gay; 15. O. ochroleuca Bunge; 16. O. ulzijchutagii Sanchir.'
          }
        ]
      },
      {
        id: 'bunge-euoxytropis',
        heading: '3. Подрод Euoxytropis (Boiss.) Bunge (Тип подрода: O. grandiflora (Pall.) DC.)',
        sections: [
          {
            label: 'Секция Eumorpha Bunge (тип: O. macrocarpa Kar. et Kir.) — 1 вид:',
            species: '17. O. cuspidata Bunge.'
          },
          {
            label: 'Секция Orobia (Bunge) Asch. et Graebn. (тип: O. campestris (L.) DC.) — 23 вида:',
            species:
              '18. O. alpestris B. Schischk.; 19. O. alpina Bunge; 20. O. altaica (Pall.) Pers.; 21. O. ambigua (Pall.) DC.; 22. O. argentata (Pall.) Pers.; 23. O. campanulata Vass.; 24. O. chionophylla Schrenk; 25. O. confusa Bunge; 26. O. frigida Kar. et Kir.; 27. O. gebleri Fisch. ex Bunge; 28. O. kusnetzovii Krylov et Steinb.; 29. O. longibracteata Kar. et Kir.; 30. O. longirostra DC.; 31. O. macrosema Bunge; 32. O. martjanovii Krylov; 33. O. melaleuca Bunge; 34. O. nivea Bunge; 35. O. recognita Bunge; 36. O. soongorica (Pall.) DC.; 37. O. strobilacea Bunge; 38. O. sulphurea (Fisch. ex DC.) Ledeb.; 39. O. suprajenissejensis Kuvaev et Sonnikova; 40. O. tschujae Bunge.'
          },
          {
            label: 'Секция Chrysantha Vass. (тип: O. pilosa (L.) DC.) — 1 вид:',
            species: '41. O. pilosa (L.) DC.'
          },
          {
            label: 'Секция Ortholoma (Pall.) DC. (тип: O. floribunda (Pall.) DC.) — 12 видов:',
            species:
              '42. O. biloba Saposhn.; 43. O. dichroantha Schrenk; 44. O. floribunda (Pall.) DC.; 45. O. grum-grshimailoi Palib.; 46. O. hirsuta Bunge; 47. O. macrobotrys Bunge; 48. O. pulvinoides Vass.; 49. O. sarkandensis Vass.; 50. O. podoloba Kar. et Kir.; 51. O. schrenkii Trautv.; 52. O. tenuis Palib.; 53. O. teres (Lam.) DC.'
          },
          {
            label: 'Секция Xerobia Bunge (тип: O. eriocarpa Bunge) — 10 видов:',
            species:
              '54. O. ampullata (Pall.) Pers.; 55. O. malacophylla Bunge; 56. O. setifera Kom.; 57. O. eriocarpa Bunge; 58. O. intermedia Bunge; 59. O. micrantha Bunge; 60. O. rhizantha Palib.; 61. O. setosa (Pall.) DC.; 62. O. stenophylla Bunge; 63. O. potaninii Bunge ex Palib.'
          },
          {
            label: 'Секция Baicalia (Stell.) Bunge (тип: O. baicalia (Pall.) Pers.) — 14 видов и 1 разновидность:',
            species:
              '64. O. chionobia Bunge; 65. O. fetissovii Bunge; 66. O. heterophylla Bunge; 67. O. inaria (Pall.) DC.; 68. O. mongolica Kom.; 69. O. oligantha Bunge; 69.1. O. oligantha var. glabra Revusch.; 70. O. pavlovii B. Fedtsch. et Basil.; 71. O. pellita Bunge; 72. O. pumila Fisch. ex DC.; 73. O. rhynchophysa Schrenk; 74. O. saurica Saposhn.; 75. O. sumneviczii Krylov; 76. O. sutaica Ulzij.; 77. O. viridiflava Kom.'
          },
          {
            label: 'Секция Gobicola Bunge (тип: O. racemosa Turcz.) — 1 вид:',
            species: '78. O. racemosa Turcz.'
          },
          {
            label: 'Секция Acanthos Ulzij. (тип: O. acanthacea Jurtz.) — 1 вид:',
            species: '79. O. acanthacea Jurtz.'
          },
          {
            label: 'Секция Leucopodia Bunge (тип: O. squamulosa DC.) — 1 вид:',
            species: '80. O. squamulosa DC.'
          },
          {
            label: 'Секция Polyadena Bunge (тип: O. physocarpa Ledeb.) — 7 видов:',
            species:
              '81. O. physocarpa Ledeb.; 82. O. trichophysa Bunge; 83. O. muricata (Pall.) DC.; 84. O. falcata Bunge; 85. O. microphylla (Pall.) DC.; 86. O. fragilifolia Ulzij.; 87. O. bungei Kom.'
          }
        ]
      },
      {
        id: 'bunge-tragacanthoxytropis',
        heading: '4. Подрод Tragacanthoxytropis Vass. (Тип подрода: O. tragacanthoides Fisch.)',
        sections: [
          {
            label: 'Секция Hystrix Bunge (тип: O. tragacanthoides Fisch.) — 3 вида:',
            species: '88. O. polyphylla Ledeb.; 89. O. tragacanthoides Fisch.; 90. O. hystrix Schrenk.'
          },
          {
            label: 'Секция Leucotriche Bunge (тип: O. aciphylla Ledeb.) — 2 вида:',
            species: '91. O. kossinskyi B. Fedtsch. et Basil.; 92. O. aciphylla Ledeb.'
          }
        ]
      }
    ],
    tableTitle: 'Таблица 1. Распределение таксонов рода Oxytropis по подродам в классической системе А. А. Бунге (1874)',
    tableRows: [
      { subgenus: 'Oxytropis', sectionsCount: '1', taxaCount: '3', isTotal: false },
      { subgenus: 'Phacoxytropis Bunge', sectionsCount: '2', taxaCount: '14 (в т. ч. 1 ошибочный)', isTotal: false },
      { subgenus: 'Euoxytropis (Boiss.) Bunge', sectionsCount: '10', taxaCount: '71 (в т. ч. 1 разновидность)', isTotal: false },
      { subgenus: 'Tragacanthoxytropis Vass.', sectionsCount: '2', taxaCount: '5', isTotal: false },
      { subgenus: 'Всего', sectionsCount: '15', taxaCount: '93 записи (91 вид, 1 var., 1 ошиб.)', isTotal: true }
    ]
  },

  kholinaSystem: {
    title: 'II. Пересмотр системы с учётом молекулярно-филогенетических данных (Kholina et al., 2016)',
    intro:
      'Современные молекулярно-генетические исследования, основанные на анализе полиморфизма межгенных спейсеров хлоропластной ДНК (Kholina et al., 2016; Холина и др., 2021), показали, что традиционное разделение рода Oxytropis на подроды по морфологии плода (Bunge, 1874; Малышев, 2008) во многом искусственно. При переходе к филогенетической классификации объём групп претерпел радикальные изменения: так, группа видов с развитыми перегородками плода сократилась с 69 видов до 11 таксонов, тогда как объём филогенетической ветви Phacoxytropis s. l. возрос с 19 до 78 видов.',
    reasonsSubtitle: 'Перестройка системы обусловлена двумя главными эволюционными причинами:',
    reasons: [
      {
        title: '1. Конвергентная эволюция признаков плода.',
        text: 'Наличие и степень развития перегородок в бобах формировались у разных групп остролодочников независимо друг от друга в процессе адаптации к сходным условиям среды. Морфологически близкие группы А. А. Бунге на деле оказались эволюционно удалёнными линиями.'
      },
      {
        title: '2. Филогенетическое перераспределение секций.',
        text: 'Генетический анализ выявил, что секция Janthina (8 таксонов) группируется в одну базальную кладу с типовой секцией Oxytropis (3 вида), формируя компактное ядро подрода Oxytropis (11 таксонов). Секции Chrysantha и Ortholoma сближаются с секцией Mesogaea в составе подрода Phacoxytropis (19 таксонов). Восемь остальных секций бывшего подрода Euoxytropis (Eumorpha, Orobia, Xerobia, Baicalia, Gobicola, Acanthos, Leucopodia, Polyadena — 58 таксонов) обособляются в самостоятельную эволюционную ветвь Eumorpha (в расширенной трактовке Kholina et al., 2016 — в составе крупной клады Phacoxytropis s. l.), тогда как подрод Tragacanthoxytropis (5 таксонов) сохраняет монофилию.'
      }
    ],
    structureHeading: 'Структура рода Oxytropis DC. в регионе исследования с учётом молекулярных данных:',
    subgenera: [
      {
        id: 'kholina-oxytropis',
        heading: 'Подрод Oxytropis',
        sections: [
          { label: 'Секция Oxytropis:', species: 'O. globiflora, O. pauciflora, O. platysema.' },
          {
            label: 'Секция Janthina:',
            species:
              'O. coerulea (ошиб.), O. filiformis, O. humifusa, O. kaspensis, O. krylovii, O. ladyginii, O. merkensis, O. saposhnikovii.'
          }
        ]
      },
      {
        id: 'kholina-phacoxytropis',
        heading: 'Подрод Phacoxytropis Bunge',
        sections: [
          {
            label: 'Секция Mesogaea:',
            species: 'O. cana, O. deflexa, O. glabra, O. lapponica, O. ochroleuca, O. ulzijchutagii.'
          },
          { label: 'Секция Chrysantha:', species: 'O. pilosa.' },
          {
            label: 'Секция Ortholoma:',
            species:
              'O. biloba, O. dichroantha, O. floribunda, O. grum-grshimailoi, O. hirsuta, O. macrobotrys, O. pulvinoides, O. sarkandensis, O. podoloba, O. schrenkii, O. tenuis, O. teres.'
          }
        ]
      },
      {
        id: 'kholina-eumorpha',
        heading: 'Подрод Eumorpha (Bunge) stat. nov. / клада Phacoxytropis s. l.',
        sections: [
          { label: 'Секция Eumorpha:', species: 'O. cuspidata.' },
          {
            label: 'Секция Orobia:',
            species:
              'O. alpestris, O. alpina, O. altaica, O. ambigua, O. argentata, O. campanulata, O. chionophylla, O. confusa, O. frigida, O. gebleri, O. kusnetzovii, O. longibracteata, O. longirostra, O. macrosema, O. martjanovii, O. melaleuca, O. nivea, O. recognita, O. soongorica, O. strobilacea, O. sulphurea, O. suprajenissejensis, O. tschujae.'
          },
          {
            label: 'Секция Xerobia:',
            species:
              'O. ampullata, O. malacophylla, O. setifera, O. eriocarpa, O. intermedia, O. micrantha, O. rhizantha, O. setosa, O. stenophylla, O. potaninii.'
          },
          {
            label: 'Секция Baicalia:',
            species:
              'O. chionobia, O. fetissovii, O. heterophylla, O. inaria, O. mongolica, O. oligantha, O. oligantha var. glabra, O. pavlovii, O. pellita, O. pumila, O. rhynchophysa, O. saurica, O. sumneviczii, O. sutaica, O. viridiflava.'
          },
          { label: 'Секция Gobicola:', species: 'O. racemosa.' },
          { label: 'Секция Acanthos:', species: 'O. acanthacea.' },
          { label: 'Секция Leucopodia:', species: 'O. squamulosa.' },
          {
            label: 'Секция Polyadena:',
            species: 'O. physocarpa, O. trichophysa, O. muricata, O. falcata, O. microphylla, O. fragilifolia, O. bungei.'
          }
        ]
      },
      {
        id: 'kholina-tragacanthoxytropis',
        heading: 'Подрод Tragacanthoxytropis Vass.',
        sections: [
          { label: 'Секция Hystrix:', species: 'O. polyphylla, O. tragacanthoides, O. hystrix.' },
          { label: 'Секция Leucotriche:', species: 'O. kossinskyi, O. aciphylla.' }
        ]
      }
    ],
    tableTitle:
      'Таблица 2. Сравнительная матрица трансформации подродовой структуры рода Oxytropis при переходе от классической системы (Bunge, 1874) к молекулярно-филогенетической (Kholina et al., 2016)',
    tableRows: [
      {
        subgenus: 'Oxytropis',
        sections: 'Oxytropis, Janthina',
        bungePosition: 'Oxytropis (1), Phacoxytropis (1)',
        counts: '2 / 11 (в т. ч. 1 ошиб.)',
        conclusion: 'Сужение объёма подрода до базального генетического ядра',
        isTotal: false
      },
      {
        subgenus: 'Phacoxytropis',
        sections: 'Mesogaea, Chrysantha, Ortholoma',
        bungePosition: 'Phacoxytropis (1), Euoxytropis (2)',
        counts: '3 / 19',
        conclusion: 'Сближение Chrysantha и Ortholoma с секцией Mesogaea',
        isTotal: false
      },
      {
        subgenus: 'Eumorpha (Phacoxytropis s. l.)',
        sections: 'Eumorpha, Orobia, Xerobia, Baicalia, Gobicola, Acanthos, Leucopodia, Polyadena',
        bungePosition: 'Euoxytropis (8)',
        counts: '8 / 58 (57 видов + 1 var.)',
        conclusion: 'Обособление основной массы видов; перегородки плода возникли конвергентно',
        isTotal: false
      },
      {
        subgenus: 'Tragacanthoxytropis',
        sections: 'Hystrix, Leucotriche',
        bungePosition: 'Tragacanthoxytropis (2)',
        counts: '2 / 5',
        conclusion: 'Подтверждена монофилия и эволюционная обособленность группы',
        isTotal: false
      },
      {
        subgenus: 'ВСЕГО',
        sections: '15 секций',
        bungePosition: '4 подрода / 15 секций',
        counts: '15 / 93 записи',
        conclusion: '91 вид + 1 разновидность + 1 ошибочно указанный вид',
        isTotal: true
      }
    ]
  }
};
