import { useState } from 'react';
import { LIFE_FORMS_DATA, REFERENCES_LIST } from '../data/oxytropisLiveForm.js';
import OxytropisLifeFormsTable from './OxytropisLifeFormsTable.jsx';
import './OxytropisLifeForms.css';

export default function OxytropisLifeForms() {
    // По умолчанию активируем первую вкладку из массива данных
    const [activeTab, setActiveTab] = useState(LIFE_FORMS_DATA[0]?.id);
    // Состояние открытия сравнительной таблицы
    const [isTableOpen, setIsTableOpen] = useState(false);

    const activeData = LIFE_FORMS_DATA.find((item) => item.id === activeTab);

    return (
        <div className="oxytropis-container">
            {/* Шапка */}
            <div className="oxytropis-header">
                <h2 className="oxytropis-title">
                    <button
                        type="button"
                        onClick={() => setIsTableOpen((prev) => !prev)}
                        className={`oxytropis-title-btn ${isTableOpen ? 'active' : ''}`}
                        aria-expanded={isTableOpen}
                        title={
                            isTableOpen
                                ? 'Нажмите, чтобы скрыть сравнительную таблицу'
                                : 'Нажмите, чтобы открыть сравнительную таблицу жизненных форм'
                        }
                    >
                        <span>
                            Жизненные формы рода <span className="oxytropis-title-latin">Oxytropis</span>
                        </span>
                        <svg
                            className={`oxytropis-title-chevron ${isTableOpen ? 'open' : ''}`}
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </button>
                </h2>
                <p className="oxytropis-subtitle">
                    Эволюционные морфологические адаптации остролодочников к выживанию в экстремальных условиях высокогорий, степей и тундр (Серебряков, 1962; Пленник, 1976).
                </p>
            </div>

            {/* Компонент сравнительной таблицы */}
            {isTableOpen && (
                <OxytropisLifeFormsTable onClose={() => setIsTableOpen(false)} />
            )}

            {/* Навигационные вкладки */}
            <div className="oxytropis-tabs">
                {LIFE_FORMS_DATA.map((form) => (
                    <button
                        key={form.id}
                        onClick={() => setActiveTab(form.id)}
                        className={`oxytropis-tab-btn ${activeTab === form.id ? 'active' : ''}`}
                    >
                        {form.title}
                    </button>
                ))}
            </div>

            {/* Контентная карточка */}
            {activeData && (
                <div className="oxytropis-card">
                    <div className="oxytropis-image-wrapper">
                        <img
                            src={activeData.imageUrl}
                            alt={activeData.title}
                            className="oxytropis-img"
                        />
                        <div className="oxytropis-badge">
                            {activeData.scientificName}
                        </div>
                    </div>

                    {/* Текстовая информация */}
                    <div className="oxytropis-info">
                        <div>
                            <h3 className="oxytropis-card-title">{activeData.title}</h3>
                            <p className="oxytropis-examples">
                                Примеры: <span className="oxytropis-examples-list">{activeData.exampleSpecies}</span>
                            </p>
                            <p className="oxytropis-description">
                                {activeData.description}
                            </p>
                        </div>

                        {/* Список адаптаций */}
                        <div className="oxytropis-adaptations">
                            <h4 className="oxytropis-adaptations-title">Ключевые адаптации:</h4>
                            <ul className="oxytropis-list">
                                {activeData.adaptations?.map((adaptation, index) => (
                                    <li key={index} className="oxytropis-list-item">
                                        <span className="oxytropis-bullet" />
                                        {adaptation}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Источники */}
                        {activeData.resource && (
                            <div className="oxytropis-sources">
                                <p className="oxytropis-adaptations-title__resource">
                                    Источник:&#32;
                                    <span>{activeData.resource}</span>
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Список литературы */}
            {REFERENCES_LIST?.length > 0 && (
                <section className="oxytropis-references" aria-labelledby="oxytropis-references-heading">
                    <h4 id="oxytropis-references-heading" className="oxytropis-references-title">
                        Список литературы
                    </h4>
                    <ol className="oxytropis-references-list">
                        {REFERENCES_LIST.map((ref) => (
                            <li key={ref.id} className="oxytropis-references-item">
                                {ref.citation}
                            </li>
                        ))}
                    </ol>
                </section>
            )}
        </div>
    );
}
