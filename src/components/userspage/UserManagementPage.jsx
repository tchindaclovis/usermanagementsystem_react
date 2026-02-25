// ===============================
//  IMPORTS
// ===============================

// Import de React et des Hooks nécessaires
// useState → pour gérer l'état local
// useEffect → pour exécuter du code au chargement du composant
import React, { useState, useEffect } from 'react';

// Import du composant Link de React Router
// Permet la navigation sans rechargement de page
import { Link } from 'react-router-dom';

// Import du service utilisateur
// Contient les méthodes pour communiquer avec l'API backend
import UserService from '../service/UserService';



/**
 * ==========================================
 *        USER MANAGEMENT PAGE
 * ==========================================
 * Page réservée aux administrateurs
 * Permet :
 *  - d'afficher la liste des utilisateurs
 *  - de supprimer un utilisateur
 *  - de modifier un utilisateur
 *  - d'ajouter un nouvel utilisateur
 */
function UserManagementPage() {

  /**
   * ==========================================
   *              STATE
   * ==========================================
   */

  // Etat qui stocke la liste des utilisateurs
  // Initialisé comme un tableau vide
  const [users, setUsers] = useState([]);



  /**
   * ==========================================
   *          CHARGEMENT INITIAL
   * ==========================================
   * useEffect s'exécute une seule fois
   * lorsque le composant est monté
   */
  useEffect(() => {

    // Appel de la fonction pour récupérer les utilisateurs
    fetchUsers();

  }, []); // [] = dépendances vides → exécution unique



  /**
   * ==========================================
   *        FETCH USERS (GET ALL)
   * ==========================================
   * Récupère tous les utilisateurs depuis l'API
   */
  const fetchUsers = async () => {
    try {

      // Récupération du token JWT depuis le localStorage
      // Nécessaire pour authentifier la requête
      const token = localStorage.getItem('token');

      // Appel au service backend
      const response = await UserService.getAllUsers(token);

      // Mise à jour du state avec la liste reçue
      // On suppose que la liste est dans response.ourUsersList
      setUsers(response.ourUsersList);

    } catch (error) {

      // Gestion des erreurs
      console.error('Error fetching users:', error);
    }
  };



  /**
   * ==========================================
   *           DELETE USER
   * ==========================================
   * Supprime un utilisateur par son ID
   */
  const deleteUser = async (userId) => {
    try {

      // Confirmation avant suppression
      const confirmDelete = window.confirm(
        'Are you sure you want to delete this user?'
      );

      // Si l'admin annule → on stoppe la fonction
      if (!confirmDelete) return;

      // Récupération du token
      const token = localStorage.getItem('token');

      // Appel API pour suppression
      await UserService.deleteUser(userId, token);

      // Après suppression → rafraîchir la liste
      // pour afficher les données mises à jour
      fetchUsers();

    } catch (error) {

      console.error('Error deleting user:', error);
    }
  };



  /**
   * ==========================================
   *               RENDER
   * ==========================================
   */
  return (
    <div className="user-management-container">

      {/* Titre de la page */}
      <h2>Users Management Page</h2>

      {/* Bouton pour ajouter un utilisateur */}
      <button className='reg-button'>
        <Link to="/register">Add User</Link>
      </button>

      {/* Tableau affichant la liste des utilisateurs */}
      <table>

        {/* En-tête du tableau */}
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        {/* Corps du tableau */}
        <tbody>

          {/* 
              On parcourt le tableau users
              et on génère une ligne par utilisateur
          */}
          {users.map(user => (

            <tr key={user.id}>

              {/* Affichage des données */}
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>

              {/* Actions possibles */}
              <td>

                {/* Bouton de suppression */}
                <button
                  className='delete-button'
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>

                {/* Bouton de modification */}
                <button>
                  <Link to={`/update-user/${user.id}`}>
                    Update
                  </Link>
                </button>

              </td>
            </tr>

          ))}

        </tbody>
      </table>
    </div>
  );
}

// Export du composant
export default UserManagementPage;
