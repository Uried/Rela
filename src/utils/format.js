const pad = (n) => String(n).padStart(2, "0");

export const formatDate = (iso) => {
  const d = new Date(iso);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};

export const formatDateTime = (iso) =>
  `${formatDate(iso)} · ${pad(new Date(iso).getHours())}:${pad(new Date(iso).getMinutes())}`;
