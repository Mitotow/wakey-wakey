# Setup de l'environnement Android (Windows, sans Android Studio)

Ce guide installe le strict nécessaire pour builder l'app Android en local avec `npx expo run:android` : un JDK, les outils en ligne de commande Android et le SDK. Pas besoin d'Android Studio.

## Prérequis

- Windows 10/11 x64
- Node.js LTS
- Un téléphone Android avec un câble USB (le réveil se teste sur un vrai appareil, pas besoin d'émulateur)

## 1. Installer le JDK 17

React Native compile avec un JDK 17.

```powershell
winget install EclipseAdoptium.Temurin.17.JDK
```

Vérifier :

```powershell
java -version
```

Si `JAVA_HOME` n'est pas défini après l'installation, l'ajouter à l'étape 3 (chemin du type `C:\Program Files\Eclipse Adoptium\jdk-17...`).

## 2. Installer les command line tools Android

1. Aller sur [developer.android.com/studio](https://developer.android.com/studio#command-tools), section **Command line tools only**, et télécharger le zip Windows.
2. Créer l'arborescence suivante et y extraire le **contenu** du dossier `cmdline-tools` du zip :

```
C:\Android\sdk\cmdline-tools\latest\
├── bin\
├── lib\
└── ...
```

Le dossier `latest` est obligatoire : les outils refusent de fonctionner s'ils ne sont pas à cet emplacement exact.

> Garder un chemin court et sans espaces. Windows et Gradle gèrent mal les chemins longs.

## 3. Variables d'environnement

Dans PowerShell :

```powershell
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Android\sdk", "User")
$p = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$p;C:\Android\sdk\cmdline-tools\latest\bin;C:\Android\sdk\platform-tools", "User")
```

> Ne pas utiliser `setx` pour le `Path` : il tronque à 1024 caractères et peut casser le PATH existant.

**Fermer et rouvrir tous les terminaux (VS Code compris)** pour que les variables soient prises en compte.

## 4. Installer les paquets du SDK

`sdkmanager` est déprécié : il est remplacé par la commande `android`, fournie dans le même dossier `cmdline-tools`. Il n'y a plus de licences à accepter séparément.

Vérifier que la commande utilise bien le bon SDK :

```powershell
android info
```

Le dossier affiché doit être `C:\Android\sdk`. Sinon, vérifier `ANDROID_HOME` ou ajouter `--sdk=C:\Android\sdk` aux commandes.

Installer les paquets (les noms utilisent des `/`, plus des `;` comme avec `sdkmanager`) :

```powershell
android sdk install platform-tools platforms/android-36 build-tools/36.0.0
```

Sans `@version`, la dernière version stable est installée. Pour voir tous les paquets disponibles :

```powershell
android sdk list --all
```

| Ancienne commande (`sdkmanager`)    | Nouvelle commande (`android`)              |
| ----------------------------------- | ------------------------------------------ |
| `sdkmanager --licenses`             | plus nécessaire                            |
| `sdkmanager "platforms;android-36"` | `android sdk install platforms/android-36` |
| `sdkmanager --list`                 | `android sdk list --all`                   |
| `sdkmanager --update`               | `android sdk update`                       |

> Le CLI propose `android init` : ça installe une compétence pour les agents IA, inutile pour builder.

## 5. Autoriser les chemins longs (compilation C++)

Certaines bibliothèques (par exemple `react-native-worklets`) compilent du C++. Leurs fichiers intermédiaires recopient le chemin complet du repo et dépassent facilement 260 caractères, la limite historique de Windows. Le build échoue alors avec :

```
ninja: error: mkdir(CMakeFiles/worklets.dir/C_/Users/.../SharedItems/Serializable): No such file or directory
```

Deux réglages sont nécessaires, une seule fois par machine.

**1. Activer les chemins longs dans Windows** (PowerShell **administrateur**) :

```powershell
New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name LongPathsEnabled -Value 1 -PropertyType DWORD -Force
```

**2. Remplacer Ninja par une version récente.** La CMake 3.22.1 du SDK (celle qu'utilise Gradle) embarque Ninja 1.10.2, qui ne gère pas les chemins longs. Le support arrive avec Ninja 1.12.

Installer CMake s'il n'est pas encore là (Gradle le télécharge sinon au premier build) :

```powershell
android sdk install cmake/3.22.1
```

Télécharger `ninja-win.zip` depuis la dernière release de [github.com/ninja-build/ninja/releases](https://github.com/ninja-build/ninja/releases), puis remplacer l'exécutable du SDK :

1. Se rendre dans `C:\Android\sdk\cmake\3.22.1\bin\`.
2. Ouvrir `ninja-win.zip` puis remplacer le `ninja.exe` présent dans `cmake` par le nouveau du zip.
3. Dans un terminal fraichement ouvert, écrire la commande `ninja --version`, sa version doit être `1.12` ou plus.

> Si CMake est réinstallé, ou si Gradle passe à une autre version de CMake, refaire ce remplacement dans le dossier `bin` correspondant.

## 6. Brancher le téléphone

1. Sur le téléphone : **Paramètres → À propos → appuyer 7 fois sur « Numéro de build »** pour activer les options développeur.
2. Dans les options développeur, activer **Débogage USB**.
3. Brancher le téléphone, accepter la demande d'autorisation sur l'écran.
4. Vérifier :

```powershell
adb devices
```

Le téléphone doit apparaître avec le statut `device` (et pas `unauthorized`).

## 7. Lancer l'app

Depuis la racine du repo :

```powershell
npm install
npx expo run:android
```

Le premier build est long : Gradle télécharge ses dépendances, et parfois des paquets SDK supplémentaires (NDK, autre version de build-tools).

## Dépannage

| Problème                                                        | Solution                                                                                         |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `ANDROID_HOME` non défini ou SDK introuvable                    | Rouvrir le terminal après l'étape 3. Vérifier avec `echo $env:ANDROID_HOME` et `android info`.   |
| Gradle réclame une plateforme, des build-tools ou un NDK précis | L'installer avec `android sdk install <nom>` en reprenant le nom indiqué dans l'erreur.          |
| `adb devices` affiche `unauthorized`                            | Débrancher, révoquer les autorisations USB dans les options développeur, rebrancher et accepter. |
| `ninja: error: mkdir(...): No such file or directory`           | Chemin trop long : suivre l'étape 5, supprimer `node_modules\<lib>\android\.cxx` et relancer.    |
| Autre erreur de chemin trop long pendant le build               | Placer le repo à un chemin court, par exemple `C:\dev\wakeup`.                                   |
| `No Android connected device found` / `emulator ENOENT`         | Aucun téléphone vu par `adb` (pas d'émulateur installé) : réactiver le Débogage USB (étape 6).   |
| Mauvaise version de Java                                        | `java -version` doit afficher 17. Vérifier `JAVA_HOME`.                                          |
