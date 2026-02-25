// ======================================================
//                     IMPORTS
// ======================================================

// Import de React et des hooks nécessaires
// useState  → gérer l’état local du formulaire
// useEffect → exécuter du code au montage du composant
import React, { useState, useEffect } from 'react';

// Hooks de React Router
// useParams   → récupérer les paramètres dynamiques de l’URL
// useNavigate → redirection programmatique après action
import { useParams, useNavigate } from 'react-router-dom';

// Service centralisant les appels API liés aux utilisateurs
import UserService from '../service/UserService';



/**
 * ======================================================
 *                  COMPONENT : UpdateUser
 * ======================================================
 *
 * Rôle du composant :
 * -------------------
 * - Charger les informations d’un utilisateur spécifique
 * - Afficher ces données dans un formulaire contrôlé
 * - Permettre la modification
 * - Envoyer les données mises à jour au backend
 * - Gérer les redirections selon le contexte
 */
function UpdateUser() {

  // ======================================================
  //                ROUTER HOOKS
  // ======================================================

  // Permet de rediriger l’utilisateur après mise à jour
  const navigate = useNavigate();

  // Récupération du paramètre dynamique "userId"
  // Exemple URL : /update-user/5
  const { userId } = useParams();



  // ======================================================
  //                    STATE LOCAL
  // ======================================================

  /**
   * userData représente les champs du formulaire.
   * C’est un "controlled form" :
   * → Les valeurs affichées proviennent toujours du state.
   */
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    role: '',
    city: ''
  });



  // ======================================================
  //                CHARGEMENT INITIAL
  // ======================================================

  /**
   * useEffect :
   * - Se déclenche au premier rendu
   * - Se relance si userId change
   * 
   * Cela permet de charger les données correctes
   * si on navigue vers un autre utilisateur.
   */
  useEffect(() => {
    fetchUserDataById(userId);
  }, [userId]);



  // ======================================================
  //          RECUPERATION UTILISATEUR PAR ID
  // ======================================================

  /**
   * Appelle le backend pour récupérer
   * les données de l'utilisateur ciblé.
   */
  const fetchUserDataById = async (userId) => {
    try {

      // Récupération du token JWT stocké localement
      const token = localStorage.getItem('token');

      // Appel API via le service
      const response = await UserService.getUserById(userId, token);

      /**
       * On suppose que le backend renvoie :
       * {
       *   ourUsers: { name, email, role, city }
       * }
       */
      const { name, email, role, city } = response.ourUsers;

      // Mise à jour du state avec les données récupérées
      setUserData({ name, email, role, city });

    } catch (error) {

      // Gestion des erreurs possibles :
      // - Token expiré
      // - Utilisateur introuvable
      // - Problème réseau
      console.error('Error fetching user data:', error);
    }
  };



  // ======================================================
  //          GESTION DES CHAMPS FORMULAIRE
  // ======================================================

  /**
   * handleInputChange :
   * Met à jour dynamiquement le state
   * à chaque modification d’un champ.
   */
  const handleInputChange = (e) => {

    // Extraction du nom du champ et de sa valeur
    const { name, value } = e.target;

    /**
     * Mise à jour IMMUTABLE du state :
     * - On copie l’ancien state
     * - On modifie uniquement le champ concerné
     */
    setUserData((prevUserData) => ({
      ...prevUserData,
      [name]: value
    }));
  };



  // ======================================================
  //             SOUMISSION DU FORMULAIRE
  // ======================================================

  /**
   * handleSubmit :
   * - Empêche le rechargement de la page
   * - Demande confirmation
   * - Envoie les données au backend
   * - Gère la redirection selon le contexte
   */
  const handleSubmit = async (e) => {

    // Empêche le comportement par défaut du form
    e.preventDefault();

    try {

      // Confirmation utilisateur
      const confirmUpdate = window.confirm(
        'Are you sure you want to update this user?'
      );

      if (!confirmUpdate) return;

      const token = localStorage.getItem('token');

      // Récupération de l'utilisateur actuellement connecté
      const currentUserResponse = await UserService.getYourProfile(token);
      const currentUser = currentUserResponse.ourUsers;

      // Envoi des données mises à jour
      const res = await UserService.updateUser(userId, userData, token);

      console.log(res);

      /**
       * Si le backend renvoie un nouveau token
       * (ex: si email ou rôle modifié)
       */
      //Après avoir mis le nouveau token :
      if (res.token) {
        localStorage.setItem('token', res.token);

          // 🔥 Notifier la Navbar
        window.dispatchEvent(new Event("authChanged"));
      }

      

      /**
       * Cas particulier :
       * Si un ADMIN modifie son propre compte
       */
      if (currentUser.id === parseInt(userId)) {

        // Mise à jour du rôle si changé
        localStorage.setItem('role', res.ourUsers.role);

        // Redirection vers son profil
        navigate("/profile");

      } else {

        // Sinon retour vers gestion utilisateurs
        navigate("/admin/user-management");
      }

    } catch (error) {

      console.error('Error updating user profile:', error);

      // Message utilisateur en cas d’erreur
      alert(error.message || "Update failed");
    }
  };



  // ======================================================
  //                      RENDER
  // ======================================================

  return (
    <div className="auth-container">

      <h2>Update User</h2>

      {/* Formulaire contrôlé */}
      <form onSubmit={handleSubmit}>

        {/* ================= NAME ================= */}
        <div className="form-group">
          <label>Name:</label>
          <input 
            type="text"
            name="name"
            value={userData.name}
            onChange={handleInputChange}
          />
        </div>

        {/* ================= EMAIL ================= */}
        <div className="form-group">
          <label>Email:</label>
          <input 
            type="email"
            name="email"
            value={userData.email}
            onChange={handleInputChange}
          />
        </div>

        {/* ================= ROLE ================= */}
        <div className="form-group">
          <label>Role:</label>
          <input 
            type="text"
            name="role"
            value={userData.role}
            onChange={handleInputChange}
          />
        </div>

        {/* ================= CITY ================= */}
        <div className="form-group">
          <label>City:</label>
          <input 
            type="text"
            name="city"
            value={userData.city}
            onChange={handleInputChange}
          />
        </div>

        {/* Bouton de soumission */}
        <button type="submit">Update</button>

      </form>
    </div>
  );
}

// Export du composant
export default UpdateUser;