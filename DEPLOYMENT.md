# Notes de deploiement

## Conteneur

- Nom du service: `cv-ma`
- Nom du conteneur: `cv-ma-itozzi`
- Port interne: `80`
- Port local par defaut: `8087`
- Image cible: `ghcr.io/w-tozz/cv-ma:latest`

## Traefik

Le fichier `deploy/docker-compose.vps.yml` suppose:

- un reseau Docker externe nomme `web`
- un entrypoint Traefik nomme `websecure`
- un resolver TLS nomme `letsencrypt`

Adapter les labels si le VPS utilise d autres noms.

## Sans reverse proxy

Lancer le compose racine et exposer le port:

```bash
docker compose up -d --build
```

Puis configurer Nginx, Caddy ou Traefik pour envoyer `cv-ma.itozzi.co` vers `127.0.0.1:8087`.

## Mise a jour

```bash
git pull
docker compose up -d --build
```

Ou, avec GHCR:

```bash
docker compose -f deploy/docker-compose.vps.yml pull
docker compose -f deploy/docker-compose.vps.yml up -d
```
