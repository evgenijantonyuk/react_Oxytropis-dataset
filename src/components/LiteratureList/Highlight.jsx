import React from 'react';

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default function Highlight({ text, query }) {
    const cleanText = String(text ?? '');
    const tokens = String(query ?? '')
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    if (!tokens.length || !cleanText) {
        return cleanText;
    }

    // Учитываем взаимозаменяемость е/ё и подсвечиваем каждое слово/фрагмент запроса
    const pattern = tokens
        .map((token) => escapeRegExp(token).replace(/[её]/gi, '[её]'))
        .join('|');

    const regex = new RegExp(`(${pattern})`, 'gi');
    const parts = cleanText.split(regex);

    return parts.map((part, i) =>
        i % 2 === 1 ? (
            <mark key={i} className="lit-mark">
                {part}
            </mark>
        ) : (
            <React.Fragment key={i}>{part}</React.Fragment>
        )
    );
}
