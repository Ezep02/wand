export const formatDate = (timestamp: number) => {
  const date = new Date(
    timestamp < 1e12 ? timestamp * 1000 : timestamp
  );

  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};
