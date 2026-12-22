export function Loading() {
    return <p className="status" role="status">Загрузка…</p>;
}

export function LoadError() {
    return <p className="status status-error" role="alert">Не удалось загрузить данные, попробуйте позже</p>;
}
