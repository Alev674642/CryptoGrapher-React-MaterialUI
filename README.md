# Crypto-Grapher

![Page d'accueil de Crypto-Grapher](docs/capture.png)

## Application web développée avec React.js, Typescript, MaterialUI, Chart.js et React-chartjs-2.

### Réalisé en 2022

Cette application web est réalisée en React.js et Typescript. Les librairies suivantes ont été utilisées : Axios pour les appels à l'API de coingecko.com, Chart.js, React-chartjs-2, MaterialUI et React-alice-carousel pour l'interface utilisateur, React-router-dom pour la navigation, Vite pour le développement et le build, Vitest pour les tests.

Les données de l'applications sont récupérées depuis l'API de coingecko.com.

L'application permet d'afficher le cours des 100 cryptomonnaies les plus importantes (par market cap), d'afficher les graphiques de l'évolution du cours, du market cap et du volume d'échange sur 1 jours, 1 mois, 3 mois ou 1 an et de comparer le cours de plusieurs cryptomonnaies sur un même graphique.

Le tableau des cryptomonnaies propose un filtre dynamique opérant sur le nom ou le symbole des cryptomonnaies, un tri par colonne et des favoris. Un système de pagination à également été mis en oeuvre.

Cette application est inspirée d'une vidéo youtube de [RoadsideCoder.](https://www.youtube.com/c/RoadsideCoder).

[Visiter l'application Crypto-grapher](https://crypto-grapher.netlify.app/) (la version en ligne peut ne pas refléter le code actuel).

### Développement

Avec Node.js 24 (voir `.nvmrc`) :

```sh
npm ci
npm start          # serveur de développement (http://localhost:3000)
npm run lint
npm run typecheck
npm test
npm run build      # sortie dans build/
```

### Licence

Projet sous licence MIT (cf. fichier Licence.txt)
