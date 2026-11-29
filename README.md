# Guide du Tiers Âge

Guide de poche pour le jeu *Le Seigneur des Anneaux : Le Tiers Âge* (PS2, Xbox, GameCube), à installer comme une appli sur Android.

- **Compagnie** : pour chaque personnage, saisie des stats avec conseil des points à placer au niveau suivant, ordre des compétences à apprendre, savoirs à cocher.
- **Ennemis** : faiblesses, résistances, immunités et tactique pour chaque ennemi et boss, avec recherche et filtre par chapitre.
- **Barda** : équipement notable par chapitre ou par personnage, pierres elfiques, objets à voler avec Morwen.
- **Savoir** : les mécaniques du jeu à connaître.

Les stats saisies et les cases cochées restent enregistrées sur le téléphone, même hors connexion.

Gestes courants :
- **Niveau gagné** : bouton « J'ai gagné un niveau » (ou + du niveau), recopier les stats affichées par le jeu, valider. L'appli apprend la vraie hausse de chaque perso et conseille les points à placer.
- **Chapitre en cours** : menu en haut à droite. Ennemis, Barda et Conseils se règlent dessus.
- **Préparer un boss** : Compagnie > Conseils > Ce chapitre > Préparer.
- **Savoir en cours** : Compagnie > Savoirs, recopier la jauge du jeu (par exemple 6/20).
- **Barda** : cocher l'équipement obtenu.
- **Changer de téléphone** : Savoir > Sauvegarde de tes données > Copier mon code, puis Restaurer un code sur le nouveau téléphone.

## Comment ça marche

```
index.html      la page de l'appli (tout le contenu et les données y sont)
manifest.json   nom, icônes et couleurs pour l'installation
sw.js           permet le fonctionnement hors ligne
icons/          icônes de l'appli
```

Pas de robot, pas de base de données : l'appli est un simple site hébergé gratuitement par GitHub Pages.

## Mise en ligne (une seule fois)

1. Sur github.com, compte **Ritemo** : bouton **New** pour créer un dépôt nommé `guide-tiers-age`, en **Public**.
2. Dans le dépôt : **Add file > Upload files**, puis glisser **tous les fichiers et le dossier `icons`**. Cliquer sur **Commit changes**.
3. **Settings > Pages** : dans *Source*, choisir **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
4. Attendre une à deux minutes. L'appli est en ligne à l'adresse : https://ritemo.github.io/guide-tiers-age/

## Installation sur Android

1. Ouvrir l'adresse ci-dessus dans **Chrome** sur le téléphone.
2. Menu **⋮** puis **Installer l'application** (ou **Ajouter à l'écran d'accueil**).
3. L'icône de l'anneau apparaît avec les autres applis. Elle s'ouvre en plein écran et fonctionne hors connexion.

Pour avoir un vrai fichier APK : coller l'adresse sur https://www.pwabuilder.com, puis **Package for stores > Android**.

## Modifier l'appli

1. Modifier `index.html` (bouton crayon dans GitHub, ou nouvel envoi du fichier).
2. **Important** : dans `sw.js`, augmenter le numéro de version à la ligne `const CACHE = "tiers-age-v1";` (v2, v3...). Sinon les téléphones gardent l'ancienne version.
3. Sur le téléphone, fermer puis rouvrir l'appli deux fois pour voir la nouvelle version.

## En cas de souci

- **La page affiche une erreur 404** : vérifier l'étape 3 de la mise en ligne, et que `index.html` est bien à la racine du dépôt.
- **Pas d'option « Installer »** : vérifier que l'adresse commence par `https://` et que `manifest.json` et le dossier `icons` ont bien été envoyés.
- **Les données saisies ont disparu** : elles sont liées au navigateur du téléphone. Vider les données de Chrome ou désinstaller l'appli les efface.

## Sources

Guide officiel Prima du jeu (version anglaise) et solutions de joueurs francophones. Les noms marqués « ≈ » dans l'appli sont traduits de l'anglais et peuvent différer légèrement de la version française du jeu.
