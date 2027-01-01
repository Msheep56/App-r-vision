# App révision

Application de révision.

## Prérequis

- Node.js 20 ou plus récent

## Lancer

```sh
npm start
```

Puis ouvrir http://localhost:3000 dans Firefox.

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
gh repo create app-revision --private --source=. --push
```

Ou sans `gh` : créer un dépôt vide sur GitHub, puis

```sh
git remote add origin git@github.com:UTILISATEUR/app-revision.git
git push -u origin main
```
