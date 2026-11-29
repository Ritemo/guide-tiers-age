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


## Sauvegarde Google Drive (une seule fois)

L'appli peut enregistrer toute seule tes données dans ton Google Drive, dans le dossier « Guide Tiers Âge » (fichier `guide-tiers-age-sauvegarde.json`, plus une copie par jour des 10 derniers jours dans « historique »). Le script tourne sur ton compte Google : personne d'autre n'y a accès.

1. Va sur https://script.google.com, puis **Nouveau projet**. Renomme-le « Sauvegarde Tiers Âge ».
2. Efface le contenu de `Code.gs` et colle celui du fichier `Code.gs` reçu (ou celui du dossier `apps-script` du dépôt, en remplaçant `REMPLACE_MOI` par une clé secrète de ton choix). Enregistre (icône disquette).
3. Dans la liste des fonctions en haut, choisis **autoriser**, puis **Exécuter**. Accepte les autorisations Google Drive (si Google affiche « Application non validée » : **Paramètres avancés**, puis **Accéder à Sauvegarde Tiers Âge**).
4. **Déployer > Nouveau déploiement**. Type : **Application Web**. Exécuter en tant que : **Moi**. Qui a accès : **Tout le monde**. Clique sur **Déployer** et copie l'**URL de l'application Web** (elle finit par `/exec`).
5. Dans l'appli : onglet **Savoir > Sauvegarde Google Drive**, colle l'adresse et la clé, puis **Enregistrer et tester**.

Si tu modifies le script plus tard : **Déployer > Gérer les déploiements > Modifier > Nouvelle version**, pour garder la même adresse.

Ne mets jamais ta clé dans le dépôt GitHub : il est public.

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
