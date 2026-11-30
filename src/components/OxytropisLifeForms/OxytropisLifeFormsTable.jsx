import { TABLE_COLUMNS, TABLE_ROWS } from '../data/oxytropisLifeFormTableData.js';
import './OxytropisLifeFormsTable.css';

export default function OxytropisLifeFormsTable({ onClose }) {
    return (
        <div className="oxytropis-table-wrapper">
            <div className="oxytropis-table-header">
                <div>
                    <h3 className="oxytropis-table-title">
                        Сравнение жизненных форм растений и примеры из рода{' '}
                        <span className="oxytropis-title-latin">Остролодочник (Oxytropis)</span>
                    </h3>
                    <p className="oxytropis-table-subtitle">
                        Морфологические и экологические особенности подушковидных, колючих (иглистых), бесстебельных розеточных и стеблевых форм (Серебряков, 1962; Пленник, 1976; Положий, 1994)
                    </p>
                </div>
                {onClose && (
                    <button
                        type="button"
                        onClick={onClose}
                        className="oxytropis-table-close-btn"
                        aria-label="Свернуть таблицу"
                    >
                        Свернуть таблицу ✕
                    </button>
                )}
            </div>

            <div className="oxytropis-table-scroll">
                <table className="oxytropis-table">
                    <thead>
                        <tr>
                            <th className="oxytropis-th-feature">Признак</th>
                            {TABLE_COLUMNS.map((col) => (
                                <th key={col.id} className="oxytropis-th">
                                    {col.title}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {TABLE_ROWS.map((row, rowIndex) => (
                            <tr
                                key={rowIndex}
                                className={row.isOxytropisRow ? 'oxytropis-row-highlight' : ''}
                            >
                                <td className="oxytropis-td-feature" data-label="Признак">
                                    {row.feature}
                                </td>
                                {TABLE_COLUMNS.map((col) => {
                                    const cellData = row[col.id];
                                    return (
                                        <td
                                            key={col.id}
                                            className="oxytropis-td"
                                            data-label={col.title}
                                        >
                                            {Array.isArray(cellData) ? (
                                                <ul className="oxytropis-td-list">
                                                    {cellData.map((item, i) => (
                                                        <li key={i} className="oxytropis-td-list-item">
                                                            <span className="oxytropis-bullet" />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                cellData
                                            )}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="oxytropis-table-footer">
                Жизненные формы покрытосеменных растений на примере рода <em>Oxytropis</em> DC. (сем. <em>Fabaceae</em>). Составлено по: Крылов (1933), Серебряков (1962, 1964), Пленник (1976), Положий (1994), Губанов (1996).
            </div>
        </div>
    );
}
