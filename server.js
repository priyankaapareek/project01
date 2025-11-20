// fallback to index.html for SPA routes (optional)
app.get('*', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log( "Server  listening on port ${PORT}"));