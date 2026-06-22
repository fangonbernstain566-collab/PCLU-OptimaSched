import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`[Backend] PCLU: OptimaSched Server running on port ${PORT}`);
    console.log(`[Storage] Logs targeting: ${process.env.LOG_PATH}`);
});