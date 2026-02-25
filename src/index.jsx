// ==========================================
//                IMPORTS
// ==========================================

// Import principal de React
// Nécessaire pour utiliser JSX et les fonctionnalités React
import React from 'react';

// Import de ReactDOM pour monter l'application
// La version "/client" est utilisée depuis React 18
// pour utiliser createRoot (nouveau moteur de rendu)
import ReactDOM from 'react-dom/client';

// Import du fichier CSS global
// Applique les styles à toute l'application
import './index.css';

// Import du composant principal de l'application
// App contient toute la structure des routes et composants
import App from './App.jsx';

/**
 * ==========================================
 *        CREATION DU ROOT REACT
 * ==========================================
 *
 * document.getElementById('root')
 * → Sélectionne la div présente dans index.html
 *
 * ReactDOM.createRoot()
 * → Nouvelle API introduite dans React 18
 * → Active le rendu concurrent (Concurrent Rendering)
 */
const root = ReactDOM.createRoot(
  document.getElementById('root')
);



/**
 * ==========================================
 *              RENDER
 * ==========================================
 *
 * root.render()
 * → Monte l'application React dans la div #root
 */
root.render(

  /**
   * React.StrictMode
   * -----------------
   * Outil de développement uniquement.
   *
   * Il permet :
   * - De détecter les effets secondaires
   * - D'afficher des avertissements
   * - De signaler les API obsolètes
   *
   * ⚠️ Il peut exécuter certains useEffect deux fois en développement.
   * Ce comportement disparaît en production.
   */
  <React.StrictMode>

    {/* Composant principal de l'application */}
    <App />

  </React.StrictMode>
);



/**
 * ==========================================
 *         MESURE DES PERFORMANCES
 * ==========================================
 *
 * reportWebVitals()
 *
 * Permet de mesurer :
 * - LCP (Largest Contentful Paint)
 * - FID (First Input Delay)
 * - CLS (Cumulative Layout Shift)
 *
 * Exemple d'utilisation :
 * reportWebVitals(console.log)
 *
 * Ou envoyer les métriques vers :
 * - Google Analytics
 * - Un serveur backend
 */
//reportWebVitals();
