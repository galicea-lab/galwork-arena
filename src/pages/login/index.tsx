// pages/login/index.tsx

import { LoginPage } from '@galicea-lab/nextjs-keycloak-auth';
import CONFIG from '@/configs/config';

// Keycloak z konfiguracji uruchomieniowej (/config.js, zob. src/configs/config.ts),
// tak samo jak AuthProvider w _app.tsx - nie wpisywać tu adresów na stałe.
const Login = () => {
  return (
    <LoginPage
      keycloakConfig={{ keycloak: CONFIG.keycloak, keycloak_client: CONFIG.keycloak_client }}
    />
  );
}

export default Login
