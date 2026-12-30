import {writeFileSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
writeFileSync('.env',`RF_MODE=demo\nRF_BOOTSTRAP_PASSWORD=${randomBytes(24).toString('hex')}\nRF_CLIENT_SECRET=${randomBytes(32).toString('hex')}\nRF_KEYCLOAK_URL=http://127.0.0.1:8080\n`,{flag:'wx',mode:0o600});
console.log('Created .env with local development secrets. Keep it out of Git. Run npm start for demo mode.');
