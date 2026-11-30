import { useMemo, useState } from 'react';
import { REFERENCES_WITH_LINKS, toCitation } from './references.js';
import Highlight from './Highlight.jsx';
import ButtonUp from '../ButtonUp/ButtonUp.jsx';
import './LiteratureList.css';

export default function LiteratureList() {
    const [query, setQuery] = useState('');

    // Фильтрация по всем введенным словам (в любом порядке)
    const list = useMemo(() => {
        const tokens = query
            .trim()
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^\p{L}\p{N}\s]/gu, ' ')
            .split(/\s+/)
            .filter(Boolean);

        if (!tokens.length) return REFERENCES_WITH_LINKS;

        return REFERENCES_WITH_LINKS.filter(
            (ref) => ref.searchIndex && tokens.every((t) => ref.searchIndex.includes(t))
        );
    }, [query]);

    return (
        <>
            <ButtonUp />
            <div className="container">
                <div className="literature-list">
                    <h2 className="literature__title">Литература</h2>

                    <div className="literature-list__search">
                        <input
                            type="search"
                            className="search-input"
                            placeholder="Поиск по авторам, названиям, источнику или году…"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            aria-label="Поиск по литературе"
                        />
                    </div>

                    <p className="literature__count">
                        Найдено записей: <b>{list.length}</b>
                    </p>

                    {list.length === 0 ? (
                        <p className="literature__empty">Ничего не найдено</p>
                    ) : (
                        <ul className="literature__items">
                            {list.map((ref) => (
                                <li key={ref.id} className="literature__block">
                                    <a
                                        className="literature__link"
                                        href={ref.url}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <span className="literature__citation">
                                            <Highlight text={toCitation(ref)} query={query} />
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </>
    );
}
