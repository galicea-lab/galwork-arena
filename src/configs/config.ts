type Config = {
  keycloak : string,
  keycloak_client : string,
  api_url : string,
};

// 2026-11-15: edytory BPMN/formularzy korzystają z `api_url` (API plików obiegów huba).
//
// Kolejność (od najważniejszej):
// 1. window.__GALWORK_CONFIG__ z /config.js - generowany przy starcie kontenera
//    ze zmiennych ARENA_* (nginx/40-arena-config.sh), więc jeden obraz działa
//    w każdej instalacji;
// 2. NEXT_PUBLIC_* wklejone w czasie `next build` (lokalny dev / stare obrazy);
// 3. wartości domyślne poniżej.

declare global {
  interface Window {
    __GALWORK_CONFIG__?: Partial<Config>;
  }
}

const runtime: Partial<Config> =
  (typeof window !== 'undefined' && window.__GALWORK_CONFIG__) || {};

const CONFIG: Config =
{
  keycloak : runtime.keycloak || process.env.NEXT_PUBLIC_KEYCLOAK_URL || 'https://login.galwork.net/realms/galwork',
  keycloak_client : runtime.keycloak_client || process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT || 'galwork',
  // ?? - pusty ciąg jest poprawny (względne /v1/wf przez proxy nginx)
  api_url : runtime.api_url ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8086/v1/wf/',
};

export default CONFIG
