# CV interactif - M. A. Itozzi

Site CV responsive pour `cv-ma.itozzi.co`, construit avec Vite, React, TypeScript et Nginx. Le contenu du CV est centralise dans un seul fichier pour faciliter les mises a jour.

## Personnalisation

Modifier le contenu dans:

```txt
src/data/cvData.ts
```

Les zones principales sont:

- identite, role, localisation, liens
- metriques et forces
- experience et sous-sections detaillees
- projets et preuves de travail
- competences, formation, langues et elements complementaires

## Developpement local

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run build
```

## Docker local

```bash
docker compose up -d --build
```

Par defaut, le site est expose sur:

```txt
http://localhost:8087
```

Pour changer le port:

```bash
cp .env.example .env
# modifier CV_MA_PORT
```

## Deploiement VPS

### Option 1 - build directement sur le VPS

```bash
VPS_HOST=user@vps.example.com ./scripts/deploy-vps.sh
```

Le script copie le repo dans `/opt/cv-ma`, construit l image et lance le conteneur avec `docker compose`.

### Option 2 - image GHCR

Le workflow GitHub Actions publie l image:

```txt
ghcr.io/w-tozz/cv-ma:latest
```

Sur un VPS avec Traefik et un reseau externe `web`, utiliser:

```bash
docker compose -f deploy/docker-compose.vps.yml pull
docker compose -f deploy/docker-compose.vps.yml up -d
```

Le fichier `deploy/docker-compose.vps.yml` configure le routeur Traefik pour:

```txt
cv-ma.itozzi.co
```

### Option Caddy

Le fichier `deploy/Caddyfile` est fourni si le VPS utilise Caddy comme reverse proxy.

## Domaine

Configurer ensuite le DNS de `cv-ma.itozzi.co` vers l IP du VPS. Si le reverse proxy gere TLS automatiquement, le certificat sera emis apres propagation DNS.
