export function notFound(req, res, _next) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, _req, res, _next) {
  if (error.name === 'ValidationError') {
    const details = Object.values(error.errors).map((entry) => entry.message);
    return res.status(400).json({ message: 'Please check the submitted details', errors: details });
  }
  if (error.code === 11000) return res.status(409).json({ message: 'A record with this value already exists' });
  if (error instanceof SyntaxError && 'body' in error) return res.status(400).json({ message: 'Invalid JSON body' });
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
}
