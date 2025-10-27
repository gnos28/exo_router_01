# Exercice : Découverte de React Router

Bienvenue dans cet exercice d'initiation à React Router !

## Objectif

L'objectif de cet exercice est de transformer une application React simple en une application multi-pages à l'aide de React Router. Vous allez créer différentes pages et mettre en place la navigation entre elles.

## Contexte

Vous partez d'une application React de base. Votre mission est d'implémenter la navigation pour afficher différentes "pages" (qui sont en réalité des composants) en fonction de l'URL.

## Instructions

### Étape 1 : Installation de React Router

La première étape est d'ajouter React Router à votre projet. Pour cela, ouvrez votre terminal et exécutez la commande suivante :

```bash
npm install react-router-dom
```

### Étape 2 : Création des composants de page

Créez les composants qui serviront de pages pour votre application. Nous aurons besoin de trois pages : `Home`, `About`, et `Contact`.

1.  Créez un dossier `pages` dans le répertoire `src`.
2.  À l'intérieur de `src/pages`, créez les fichiers suivants :
    *   `Home.jsx`
    *   `About.jsx`
    *   `Contact.jsx`

Voici un exemple de contenu pour `Home.jsx` :

```jsx
import React from 'react';

const Home = () => {
  return (
    <div>
      <h1>Page d'accueil</h1>
      <p>Bienvenue sur la page d'accueil !</p>
    </div>
  );
};

export default Home;
```

Créez un contenu similaire pour les composants `About` et `Contact`.

### Étape 3 : Création du composant de navigation

Pour permettre aux utilisateurs de naviguer entre les pages, nous allons créer une barre de navigation.

1.  Créez un dossier `components` dans le répertoire `src`.
2.  À l'intérieur de `src/components`, créez un fichier `Navbar.jsx`.
3.  Dans `Navbar.jsx`, utilisez le composant `Link` de React Router pour créer les liens de navigation.

### Étape 4 : Configuration du routeur

Maintenant que nous avons nos pages et notre navigation, il est temps de configurer le routeur dans le fichier principal de notre application, `src/App.jsx`.

Modifiez `src/App.jsx` pour y inclure le routeur et définir les différentes routes.

### Étape 5 : Lancement de l'application

Une fois que vous avez terminé toutes les étapes, lancez l'application avec la commande :

```bash
npm run dev
```

Vous devriez maintenant être en mesure de naviguer entre les différentes pages de votre application en cliquant sur les liens de la barre de navigation.

Bon courage !