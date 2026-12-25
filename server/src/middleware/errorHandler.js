export const errorHandler = (err, req, res, next) => {
  if (err.code === "P2025") return res.status(404).json({ error: "Not found" });
  if (err.code === "P2003") return res.status(404).json({ error: "Related record not found" });
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : err.message });
};