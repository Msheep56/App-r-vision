# MajorMind

Application de révision.

## Prérequis

- Node.js 20 ou plus récent

## Lancer

```sh
npm start
```

Puis ouvrir http://localhost:3000 dans Firefox.

## Générer les styles et les fichiers locaux

Après avoir installé les dépendances avec `npm install`, exécuter :

```sh
npm run build
```

Cette commande compile Tailwind dans `shared/css/tailwind.css` et copie Alpine.js dans `shared/vendor/alpine.min.js`. Les fichiers générés sont utilisés directement par les pages et le service worker.

Sans Node.js, ouvrir directement `index.html` dans Firefox :

```sh
firefox index.html
```

## Tester

```sh
npm test
```

## Pousser sur GitHub

```sh
gh repo create majormind --private --source=. --push
```

Ou sans `gh` : créer un dépôt vide sur GitHub, puis

```sh
git remote add origin git@github.com:UTILISATEUR/majormind.git
git push -u origin main
```


 -Tricksho was here