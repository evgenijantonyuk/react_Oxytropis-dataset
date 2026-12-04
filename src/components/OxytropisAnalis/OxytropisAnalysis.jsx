import { useState } from 'react';
import { table1Data, table2Data, table3Data, taxonomyData } from '../data/oxytropisAnalisisData.js';
import style from './OxytropisAnalysis.module.css';

// Универсальная функция вычисляет rowSpan для одинаковых смежных ячеек по указанному ключу (prop)
const computeRowSpans = (data, prop) => {
  const rowSpans = [];
  let i = 0;

  while (i < data.length) {
    let span = 1;
    while (i + span < data.length && data[i + span][prop] === data[i][prop]) {
      span++;
    }

    rowSpans.push(span);
    for (let j = 1; j < span; j++) {
      rowSpans.push(0);
    }

    i += span;
  }
  return rowSpans;
};

// Автоматически выделяет курсивом латинские названия таксонов (O. ..., Oxytropis, секции и подроды)
const formatBotanicalText = (text) => {
  if (!text) return null;
  const regex =
    /(\bO\.\s+[a-z-]+|\b(?:Oxytropis|Phacoxytropis|Euoxytropis|Tragacanthoxytropis|Eumorpha|Ianthina|Janthina|Mesogaea|Orobia|Chrysantha|Ortholoma|Xerobia|Baicalia|Gobicola|Acanthos|Leucopodia|Polyadena|Hystrix|Leucotriche|glabra)\b)/g;

  return text.split(regex).map((part, index) => {
    if (index % 2 === 1) {
      return <i key={index}>{part}</i>;
    }
    return part;
  });
};

export default function OxytropisAnalysis() {
  const [activeTab, setActiveTab] = useState('text');
  const [activeTable, setActiveTable] = useState('table1');
  const [selectedSystem, setSelectedSystem] = useState('bunge');

  const table2RowSpans = computeRowSpans(table2Data, 'subgenus');
  const table3RowSpans = computeRowSpans(table3Data, 'clade');

  const { header, bungeSystem, kholinaSystem } = taxonomyData;

  return (
    <div className={style.container}>
      <div className={style.main__content}>
        <header className={style.header}>
          <h1 className={style.species__title}>
            Сравнение двух подходов классификации Остролодочников (Oxytropis DC): классической морфологической системы А. Бунге (1874) и молекулярно-филогенетической структуры (2016)
          </h1>
          <p className={style.header__subtitle}>
            База исследования: ревизия 92 видов Азиатской России на основе данных Kholina et al. (2016)
          </p>
        </header>

        <div className={style['species-list__controls']}>
          <button
            className={`${style['analysis-tab-btn']} ${activeTab === 'text' ? style['analysis-tab-btn__active'] : ''}`}
            onClick={() => setActiveTab('text')}
          >
            Текст статьи
          </button>
          <button
            className={`${style['analysis-tab-btn']} ${activeTab === 'taxonomy' ? style['analysis-tab-btn__active'] : ''}`}
            onClick={() => setActiveTab('taxonomy')}
          >
            Таксономия
          </button>
          <button
            className={`${style['analysis-tab-btn']} ${activeTab === 'viz' ? style['analysis-tab-btn__active'] : ''}`}
            onClick={() => setActiveTab('viz')}
          >
            Интерактив объема
          </button>
          <button
            className={`${style['analysis-tab-btn']} ${activeTab === 'tables' ? style['analysis-tab-btn__active'] : ''}`}
            onClick={() => setActiveTab('tables')}
          >
            Таблицы данных
          </button>
        </div>

        {/* ВКЛАДКА 1: ТЕКСТ СТАТЬИ */}
        {activeTab === 'text' && (
          <div className={style['species-list__text-tab']}>
            <div className={style.species__block}>
              <h3 className={style.subgenus__title}>Аннотация</h3>
              <p className={style.genus__description_clean}>
                В статье представлен критический анализ таксономической структуры рода Остролодочник (<i>Oxytropis</i> DC., Fabaceae) на основе сопоставления классической морфологической системы А. Бунге (1874) и современных филогенетических данных (Kholina et al., 2016). На примере репрезентативной выборки из 92 видов продемонстрировано глубокое расхождение между искусственными макроморфологическими таксонами, выделенными по строению боба, и монофилетическими кладами хлоропластной ДНК.
              </p>
            </div>

            <div className={style['text-grid']}>
              <div className={style.species__block}>
                <h4 className={style['species__section-name']}>Введение</h4>
                <p className={style.genus__description_intro}>
                  Род Остролодочник (<i>Oxytropis</i> DC.) представляет собой один из наиболее эволюционно динамичных и таксономически сложных таксонов в семействе Бобовые (Fabaceae). На протяжении полутора веков фундаментальной основой внутриродовой систематики оставалась классическая монография А. Бунге (Bunge, 1874), базирующаяся на строении плода — наличии и топографии брюшных и спинных перегородок боба. По этому макроморфологическому признаку род традиционно разделялся на четыре макро-подрода.
                </p>
              </div>
              <div className={style.species__block}>
                <h4 className={style['species__section-name']}>Материалы и методы</h4>
                <p className={style.genus__description_intro}>
                  Материалом послужил интегрированный массив данных флористических каталогов Азиатско-Гербарного сектора (АГС), бинарные списки таксонов из оригинальных гербарных коллекций региона, а также валидированная цифровая база данных (taxonomy.js). Таксономический пересчет выполнен путем поштучного картирования и распределения каждого из 92 видов по двум альтернативным системам с учетом критической ревизии подходов Бунге и современных молекулярных маркеров (Kholina et al., 2016).
                </p>
              </div>
            </div>

            <div className={style.species__block_highlighted}>
              <h4 className={style.species__section_title}>
                Причины изменения количества видов в подроде Oxytropis
              </h4>
              <p className={style.genus__description_leading}>
                Динамика изменения количества видов в подроде <i>Oxytropis</i> (с развитыми перегородками плода) при переходе от классической системы А. Бунге (1874) к молекулярно-филогенетической структуре Kholina et al. (2016): в системе Бунге этот подрод включал 69 видов, а в современной филогении их число резко уменьшилось всего до 11 видов (из общей выборки в 92 вида).
              </p>
              <p className={style.genus__description_subtitle}>
                Количество видов в подроде <i>Oxytropis</i> стало меньше по двум главным причинам:
              </p>
              <ul className={style.block_list}>
                <li>
                  <strong>Искусственность старого признака (Конвергентная эволюция):</strong> Классическая система Александра Бунге базировалась исключительно на макроморфологическом признаке плода — наличии и строении перегородок в бобах. Современные ДНК-исследования (хлоропластной ДНК) показали, что этот признак развивался у разных групп растений независимо друг от друга в процессе адаптации (конвергентно). То, что Бунге считал одной близкородственной группой, оказалось эволюционно далекими линиями.
                </li>
                <li>
                  <strong>Колоссальное расширение подрода Phacoxytropis:</strong> Генетический анализ выявил, что большинство секций (такие как <i>Xerobia</i>, <i>Baicalia</i>, <i>Polyadena</i> и др.), которые раньше относили к другим группам из-за строения плодов, филогенетически принадлежат к ветви <i>Phacoxytropis</i>. Из-за этого «истинный» подрод <i>Oxytropis</i> сузился до своего жесткого генетического ядра (в основном секции <i>Janthina</i>), а остальные 58 видов были перенесены в подрод <i>Phacoxytropis</i>, объем которого вырос с 19 до 78 видов.
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* ВКЛАДКА 2: ТАКСОНОМИЯ */}
        {activeTab === 'taxonomy' && (
          <div className={style['species-list__text-tab']}>
            {/* Вводный блок */}
            <div className={style.species__block}>
              <h3 className={style.subgenus__title}>{formatBotanicalText(header.title)}</h3>
              <p className={style.genus__description_subtitle}>
                <strong>{formatBotanicalText(header.genusInfo)}</strong> | <strong>Тип рода:</strong>{' '}
                {formatBotanicalText(header.typeSpecies)}
              </p>
              <p className={style.genus__description_clean}>{formatBotanicalText(header.summary)}</p>
            </div>

            {/* Раздел I: Система Бунге */}
            <div className={style.species__block}>
              <h3 className={style.subgenus__title}>{bungeSystem.title}</h3>
              <p className={style.genus__description_intro}>{formatBotanicalText(bungeSystem.intro)}</p>

              {bungeSystem.subgenera.map((sub) => (
                <div key={sub.id} className={style['conspectus-group']}>
                  <h4 className={style['species__section-name']}>{formatBotanicalText(sub.heading)}</h4>
                  {sub.sections.map((sec, sIdx) => (
                    <p key={sIdx} className={style.genus__description_clean}>
                      <strong>{formatBotanicalText(sec.label)}</strong> {formatBotanicalText(sec.species)}
                    </p>
                  ))}
                </div>
              ))}

              <h4 className={style['species__section-name']}>{formatBotanicalText(bungeSystem.tableTitle)}</h4>
              <div className={style['table-wrapper']}>
                <table className={style['data-table']}>
                  <thead>
                    <tr>
                      <th>Подрод</th>
                      <th className={style['th__center']}>Число секций</th>
                      <th className={style['th__center']}>Число таксонов в выборке</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bungeSystem.tableRows.map((row, idx) => (
                      <tr key={idx}>
                        <td data-label="Подрод" className={style['td__bold']}>
                          {row.isTotal ? row.subgenus : formatBotanicalText(row.subgenus)}
                        </td>
                        <td
                          data-label="Число секций"
                          className={`${style['td__center']} ${row.isTotal ? style['td__bold'] : ''}`}
                        >
                          {row.sectionsCount}
                        </td>
                        <td
                          data-label="Число таксонов"
                          className={`${style['td__center']} ${row.isTotal ? style['td__bold'] : ''}`}
                        >
                          {row.taxaCount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Раздел II: Молекулярно-филогенетическая система */}
            <div className={style.species__block}>
              <h3 className={style.subgenus__title}>{kholinaSystem.title}</h3>
              <p className={style.genus__description_intro}>{formatBotanicalText(kholinaSystem.intro)}</p>

              <p className={style.genus__description_subtitle}>{kholinaSystem.reasonsSubtitle}</p>
              <ul className={style.block_list}>
                {kholinaSystem.reasons.map((reason, idx) => (
                  <li key={idx}>
                    <strong>{reason.title}</strong> {formatBotanicalText(reason.text)}
                  </li>
                ))}
              </ul>

              <h4 className={style['species__section-name']}>
                {formatBotanicalText(kholinaSystem.structureHeading)}
              </h4>

              {kholinaSystem.subgenera.map((sub) => (
                <div key={sub.id} className={style['conspectus-group']}>
                  <p className={style.genus__description_subtitle}>
                    <strong>{formatBotanicalText(sub.heading)}</strong>
                  </p>
                  {sub.sections.map((sec, sIdx) => (
                    <p key={sIdx} className={style.genus__description_clean}>
                      <strong>{formatBotanicalText(sec.label)}</strong> {formatBotanicalText(sec.species)}
                    </p>
                  ))}
                </div>
              ))}

              <h4 className={style['species__section-name']}>{formatBotanicalText(kholinaSystem.tableTitle)}</h4>
              <div className={style['table-wrapper']}>
                <table className={style['data-table']}>
                  <thead>
                    <tr>
                      <th>Подрод в новой системе</th>
                      <th>Включаемые секции</th>
                      <th>Положение у Бунге (1874)</th>
                      <th className={style['th__center']}>Секций / таксонов</th>
                      <th>Таксономический вывод</th>
                    </tr>
                  </thead>
                  <tbody>
                    {kholinaSystem.tableRows.map((row, idx) => (
                      <tr key={idx}>
                        <td data-label="Подрод" className={style['td__bold']}>
                          {row.isTotal ? row.subgenus : formatBotanicalText(row.subgenus)}
                        </td>
                        <td
                          data-label="Секции"
                          className={row.isTotal ? style['td__bold'] : style['td__italic-green']}
                        >
                          {row.sections}
                        </td>
                        <td data-label="По Бунге">
                          {row.isTotal ? row.bungePosition : formatBotanicalText(row.bungePosition)}
                        </td>
                        <td
                          data-label="Секций / таксонов"
                          className={`${style['td__center']} ${row.isTotal ? style['td__bold'] : ''}`}
                        >
                          {row.counts}
                        </td>
                        <td
                          data-label="Вывод"
                          className={row.isTotal ? style['td__bold'] : style['td__muted']}
                        >
                          {row.isTotal ? row.conclusion : formatBotanicalText(row.conclusion)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ВКЛАДКА 3: ИНТЕРАКТИВ ОБЪЕМА */}
        {activeTab === 'viz' && (
          <div className={style['species-list']}>
            <div className={`${style.species__block} ${style.species__block__mb20}`}>
              <h3 className={style['genus-title']}>Перераспределение объемов подродов</h3>
              <p className={style['viz-description']}>
                Выберите систему классификации, чтобы наглядно увидеть искусственность признака перегородок плода и эволюционную радиацию.
              </p>

              <div className={style['analysis-systems-container']}>
                <button
                  className={`${style['system-toggle-btn']} ${selectedSystem === 'bunge' ? style['system-toggle-btn__active'] : ''}`}
                  onClick={() => setSelectedSystem('bunge')}
                >
                  Система А. Бунге (1874)
                </button>
                <button
                  className={`${style['system-toggle-btn']} ${selectedSystem === 'kholina' ? style['system-toggle-btn__active'] : ''}`}
                  onClick={() => setSelectedSystem('kholina')}
                >
                  Филогения Kholina (2016)
                </button>
              </div>

              <div className={style['viz-scale-wrapper']}>
                <div className={style['viz-scale-item']}>
                  <div className={style['viz-scale-header']}>
                    <strong className={style['viz-scale-title']}>Подрод Oxytropis (С развитыми перегородками плода)</strong>
                    <span className={style['viz-scale-badge']}>
                      {selectedSystem === 'bunge' ? '69 видов' : '11 видов'}
                    </span>
                  </div>
                  <div className={style['viz-progress-bg']}>
                    <div
                      className={`${style['viz-progress-bar']} ${style['viz-progress-bar__first']}`}
                      style={{ '--progress-width': selectedSystem === 'bunge' ? '75%' : '12%' }}
                    />
                  </div>
                  <p className={style['viz-scale-text']}>
                    {selectedSystem === 'bunge'
                      ? 'Включал абсолютное разнообразие видов (75%). Согласно Бунге, наличие перегородок определяло монофилию группы.'
                      : 'Глубокое сужение объема подрода. Генетически истинный подрод ограничен лишь ядром секции Janthina. Остальные секции оказались конвергентными.'}
                  </p>
                </div>

                <div className={style['viz-scale-item']}>
                  <div className={style['viz-scale-header']}>
                    <strong className={style['viz-scale-title']}>Подрод Phacoxytropis (Одногнездные плоды без перегородок)</strong>
                    <span className={style['viz-scale-badge']}>
                      {selectedSystem === 'bunge' ? '19 видов' : '78 видов'}
                    </span>
                  </div>
                  <div className={style['viz-progress-bg']}>
                    <div
                      className={`${style['viz-progress-bar']} ${style['viz-progress-bar__second']}`}
                      style={{ '--progress-width': selectedSystem === 'bunge' ? '20%' : '85%' }}
                    />
                  </div>
                  <p className={style['viz-scale-text']}>
                    {selectedSystem === 'bunge'
                      ? 'Рассматривался Бунге как маргинальная маловидовая эволюционная ветвь растений с одногнездными плодами.'
                      : 'Колоссальное расширение группы. Молекулярное маркирование показало, что сюда филогенетически относятся секции Xerobia, Baicalia, Polyadena и др.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ВКЛАДКА 4: ТАБЛИЦЫ ДАННЫХ */}
        {activeTab === 'tables' && (
          <div className={style['species-list']}>
            <div className={style['table-nav-container']}>
              <button className={`${style['table-nav-btn']} ${activeTable === 'table1' ? style.active : ''}`} onClick={() => setActiveTable('table1')}>Таблица 1</button>
              <button className={`${style['table-nav-btn']} ${activeTable === 'table2' ? style.active : ''}`} onClick={() => setActiveTable('table2')}>Таблица 2</button>
              <button className={`${style['table-nav-btn']} ${activeTable === 'table3' ? style.active : ''}`} onClick={() => setActiveTable('table3')}>Таблица 3</button>
            </div>

            {activeTable === 'table1' && (
              <div className={style['table-wrapper']}>
                <table className={`${style['data-table']} ${style['data-table__t1']}`}>
                  <thead>
                    <tr>
                      <th>Подрод / Филогенетическая клада</th>
                      <th className={style['th__center']}>По Бунге (1874)</th>
                      <th className={style['th__center']}>По Kholina (2016)</th>
                      <th>Характер эволюционных изменений</th>
                    </tr>
                  </thead>
                  <tbody>
                    {table1Data.map((row, idx) => (
                      <tr key={idx}>
                        <td data-label="Подрод / Клада" className={style['td__bold']}>{row.group}</td>
                        <td data-label="По Бунге (1874)" className={`${style['td__center']} ${style['td__blue-bold']}`}>{row.bunge}</td>
                        <td data-label="По Kholina (2016)" className={`${style['td__center']} ${style['td__green-bold']}`}>{row.kholina}</td>
                        <td data-label="Изменения" className={style['td__muted']}>{row.change}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTable === 'table2' && (
              <div className={style['table-wrapper']}>
                <table className={`${style['data-table']} ${style['data-table__t2']}`}>
                  <thead>
                    <tr>
                      <th>Подрод по Бунге</th>
                      <th>Секция</th>
                      <th className={style['th__center']}>Видов</th>
                      <th>Представители выборки</th>
                    </tr>
                  </thead>
                  <tbody>
                    {table2Data.map((row, idx) => {
                      const span = table2RowSpans[idx];
                      return (
                        <tr key={idx}>
                          {span > 0 && (
                            <td rowSpan={span} className={`${style['td__bold']} ${style['td__group-header']}`}>
                              {row.subgenus}
                            </td>
                          )}
                          <td data-label="Секция" className={style['td__italic-blue']}>{row.section}</td>
                          <td data-label="Видов" className={`${style['td__center']} ${style['td__bold']}`}>{row.count}</td>
                          <td data-label="Представители" className={style['td__light-muted']}>{row.species}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {activeTable === 'table3' && (
              <div className={style['table-wrapper']}>
                <table className={`${style['data-table']} ${style['data-table__t3']}`}>
                  <thead>
                    <tr>
                      <th>Клада / Подрод</th>
                      <th>Филолиния (Секция)</th>
                      <th className={style['th__center']}>Видов</th>
                      <th>Статус ревизии</th>
                      <th>Видовой состав</th>
                    </tr>
                  </thead>
                  <tbody>
                    {table3Data.map((row, idx) => {
                      const span = table3RowSpans[idx];
                      return (
                        <tr key={idx}>
                          {span > 0 && (
                            <td rowSpan={span} className={`${style['td__bold']} ${style['td__group-header']}`}>
                              {row.clade}
                            </td>
                          )}
                          <td data-label="Филолиния" className={style['td__italic-green']}>{row.line}</td>
                          <td data-label="Видов" className={`${style['td__center']} ${style['td__bold']}`}>{row.count}</td>
                          <td data-label="Статус"><span className={style['status-badge']}>{row.status}</span></td>
                          <td data-label="Видовой состав" className={style['td__light-muted']}>{row.species}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
