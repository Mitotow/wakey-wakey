# Wakey Wakey

App de réveils entre amis : dans un groupe, chacun règle sa propre heure de réveil, et un membre différent choisit chaque jour le son et le message qui réveilleront tout le monde.

L'app est développée en React Native avec Expo (SDK 58), avec un backend Supabase. Android d'abord, distribuée en APK ; iOS viendra plus tard.

## Prérequis

- Node.js 22, 24 ou 26
- JDK 17 et le SDK Android : voir [docs/SETUP_ANDROID.md](./docs/SETUP_ANDROID.md) (Windows, sans Android Studio)
- Un téléphone Android en débogage USB (`adb devices` doit le lister)
- Docker, pour le Supabase local

L'app n'utilise pas Expo Go : le réveil repose sur du code natif, il faut un development build.

## Configuration

```bash
npm install
cp .env.example .env
```

Remplir `.env` :

| Variable                               | Où la trouver                               |
| -------------------------------------- | ------------------------------------------- |
| `EXPO_PUBLIC_SUPABASE_URL`             | Dashboard Supabase → Project Settings → API |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Même page, clé publishable                  |

Ne jamais mettre de clé secrète dans une variable `EXPO_PUBLIC_` : ces valeurs sont intégrées dans l'app. Pour les builds EAS, les mêmes variables sont définies côté EAS (`npx eas-cli env:list`).

## Lancer l'app sur Android

1. Installer le development build sur le téléphone branché (à refaire à chaque changement natif : nouvelle lib native, config plugin, permissions) :

   ```bash
   npm run android
   ```

   Le dossier `android/` est généré et ignoré par Git. Après l'ajout d'un config plugin, le régénérer avec `npx expo prebuild --clean --platform android`.

2. Les fois suivantes, lancer seulement le serveur de développement, puis ouvrir l'app sur le téléphone :

   ```bash
   npm start
   ```

Sans câble, le build peut aussi se faire dans le cloud : `npx eas-cli build --profile development --platform android`, puis installer l'APK via le lien ou le QR code fourni.

## Supabase en local

```bash
npx supabase start    # Postgres, Auth, Storage et Studio dans Docker
npx supabase status   # URL locales, clés et Studio
npx supabase stop
```

Depuis le téléphone, `127.0.0.1` désigne le téléphone lui-même : pour viser le Supabase local, mettre l'IP du PC sur le réseau dans `EXPO_PUBLIC_SUPABASE_URL` (par exemple `http://192.168.1.20:54321`).

## Scripts

| Commande             | Rôle                                       |
| -------------------- | ------------------------------------------ |
| `npm start`          | Serveur de développement                   |
| `npm run android`    | Build et installation du development build |
| `npm test`           | Tests Jest                                 |
| `npm run lint`       | Vérification Biome                         |
| `npm run format`     | Formatage Biome des fichiers indexés       |
| `npm run format:all` | Formatage Biome de tout le projet          |

Les hooks Git (Husky) lancent Biome avant chaque commit, `tsc` et les tests avant chaque push. La CI GitHub Actions refait les mêmes vérifications.
