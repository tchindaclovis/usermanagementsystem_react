// ==========================================
//                IMPORTS
// ==========================================

// Import de la fonction render
// Permet de rendre (monter) un composant React
// dans un environnement de test simulé
import { render, screen } from '@testing-library/react';

// Import du composant principal à tester
import App from './App';



/**
 * ==========================================
 *               TEST UNIT
 * ==========================================
 *
 * test()
 * ------
 * Fonction fournie par Jest.
 * Elle définit un cas de test.
 *
 * Paramètres :
 * - Description du test (string)
 * - Fonction contenant la logique de test
 */
test('renders learn react link', () => {

  /**
   * render(<App />)
   * ----------------
   * Monte le composant App
   * dans un DOM virtuel (jsdom).
   */
  render(<App />);

  /**
   * screen.getByText()
   * ------------------
   * Recherche un élément dans le DOM virtuel
   * qui contient le texte "learn react".
   *
   * /learn react/i :
   * - Expression régulière
   * - "i" = insensible à la casse
   */
  const linkElement = screen.getByText(/learn react/i);

  /**
   * expect()
   * --------
   * Fonction d’assertion fournie par Jest.
   *
   * toBeInTheDocument()
   * -------------------
   * Vérifie que l’élément existe bien
   * dans le DOM simulé.
   */
  expect(linkElement).toBeInTheDocument();
});
