type Props = {page: number; totalPages: number; onPageChange: (page: number) => void};

// Page 1 is the newest messages, further pages are older
export function Pagination({page, totalPages, onPageChange}: Props) {
    return (
        <nav className="pagination" aria-label="Страницы">
            <button type="button" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>← Старее</button>
            <span>Страница {page} из {totalPages}</span>
            <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Новее →</button>
        </nav>
    );
}
