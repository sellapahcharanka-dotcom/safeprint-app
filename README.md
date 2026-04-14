# SafePrint App

Application mobile React Native Expo pour SafePrint.

## Lancer en local

```bash
npm install
npm run start
```

## Obtenir un lien partageable (EAS)

### 1) Pré-requis

- Compte Expo : https://expo.dev
- CLI EAS installée :

```bash
npm install -g eas-cli
```

### 2) Connexion et initialisation

```bash
eas login
eas init
```

> `eas init` ajoute automatiquement l'identifiant de projet Expo dans la config locale.

### 3) Build interne (lien de test)

```bash
npm run eas:build:preview
```

À la fin de la commande, Expo fournit une URL de build partageable.

### 4) Build production

```bash
npm run eas:build:production
```

### 5) Publier une mise à jour OTA (sans rebuild natif)

```bash
npm run eas:update:production
```

Cette commande renvoie également un lien de mise à jour partageable.
