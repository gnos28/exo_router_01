import './App.css';

function App() {
  return (
    <div className='instructions'>
      <h1>Exercice : Découverte de React Router</h1>
      <p>Bienvenue dans cet exercice d'initiation à React Router !</p>
      
      <h2>Objectif</h2>
      <p>L'objectif de cet exercice est de transformer une application React simple en une application multi-pages à l'aide de React Router. Vous allez créer différentes pages et mettre en place la navigation entre elles.</p>
      
      <h2>Contexte</h2>
      <p>Vous partez d'une application React de base. Votre mission est d'implémenter la navigation pour afficher différentes "pages" (qui sont en réalité des composants) en fonction de l'URL.</p>
      
      <h2>Instructions</h2>
      
      <h3>Étape 1 : Installation de React Router</h3>
      <p>La première étape est d'ajouter React Router à votre projet. Pour cela, ouvrez votre terminal et exécutez la commande suivante :</p>
      <pre>
        <code>
          npm install react-router-dom
        </code>
      </pre>
      
      <h3>Étape 2 : Création des composants de page</h3>
      <p>Créez les composants qui serviront de pages pour votre application. Nous aurons besoin de trois pages : <code>Home</code>, <code>About</code>, et <code>Contact</code>.</p>
      <ol>
        <li>Créez un dossier <code>pages</code> dans le répertoire <code>src</code>.</li>
        <li>À l'intérieur de <code>src/pages</code>, créez les fichiers suivants :
          <ul>
            <li><code>Home.jsx</code></li>
            <li><code>About.jsx</code></li>
            <li><code>Contact.jsx</code></li>
          </ul>
        </li>
      </ol>
      <p>Voici un exemple de contenu pour <code>Home.jsx</code> :</p>
      <pre>
        <code>
          {`import React from 'react';

const Home = () => {
  return (
    <div>
      <h1>Page d'accueil</h1>
      <p>Bienvenue sur la page d'accueil !</p>
    </div>
  );
};

export default Home;`}
        </code>
      </pre>
      <p>Créez un contenu similaire pour les composants <code>About</code> et <code>Contact</code>.</p>
      
      <h3>Étape 3 : Création du composant de navigation</h3>
      <p>Pour permettre aux utilisateurs de naviguer entre les pages, nous allons créer une barre de navigation.</p>
      <ol>
        <li>Créez un dossier <code>components</code> dans le répertoire <code>src</code>.</li>
        <li>À l'intérieur de <code>src/components</code>, créez un fichier <code>Navbar.jsx</code>.</li>
        <li>Dans <code>Navbar.jsx</code>, utilisez le composant <code>Link</code> de React Router pour créer les liens de navigation.</li>
      </ol>
      
      <h3>Étape 4 : Configuration du routeur</h3>
      <p>Maintenant que nous avons nos pages et notre navigation, il est temps de configurer le routeur dans le fichier principal de notre application, <code>src/App.jsx</code>.</p>
      <p>Modifiez <code>src/App.jsx</code> pour y inclure le routeur et définir les différentes routes.</p>
      
      <h3>Étape 5 : Lancement de l'application</h3>
      <p>Une fois que vous avez terminé toutes les étapes, lancez l'application avec la commande :</p>
      <pre>
        <code>
          npm run dev
        </code>
      </pre>
      <p>Vous devriez maintenant être en mesure de naviguer entre les différentes pages de votre application en cliquant sur les liens de la barre de navigation.</p>
      
      <p>Bon courage !</p>
    </div>
  );
}

export default App;