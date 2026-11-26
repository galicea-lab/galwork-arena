// Konfiguracja uruchomieniowa. W obrazie produkcyjnym ten plik jest nadpisywany
// przy starcie kontenera (nginx/40-arena-config.sh) wartościami z docker-compose.
// Lokalnie (next dev) pusty obiekt = wartości z .env / domyślne z src/configs/config.ts.
window.__GALWORK_CONFIG__ = {};
