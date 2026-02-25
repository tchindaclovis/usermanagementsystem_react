// Import de React et du hook useState
// useState permet de gérer l’état local du composant
import React, { useState } from "react";

// Hook de React Router permettant la navigation programmatique
// (redirection après login par exemple)
import { useNavigate } from "react-router-dom";

// Service personnalisé contenant les appels API liés aux utilisateurs
import UserService from "../service/UserService";


/**
 * Composant fonctionnel LoginPage
 * --------------------------------
 * Ce composant affiche :
 * - Un formulaire de connexion
 * - Gère l'état des champs email / password
 * - Appelle le backend pour authentification
 * - Stocke le token JWT
 * - Redirige vers /profile si succès
 */
function LoginPage(){

    /**
     * ===============================
     *         ETATS LOCAUX
     * ===============================
     */

    // Etat pour stocker l'email saisi
    const [email, setEmail] = useState('')

    // Etat pour stocker le mot de passe saisi
    const [password, setPassword] = useState('')

    // Etat pour stocker les messages d'erreur
    const [error, setError] = useState('')

    // Hook permettant de rediriger l’utilisateur
    const navigate = useNavigate();



    /**
     * ===============================
     *      GESTION DU SUBMIT
     * ===============================
     * Fonction appelée lorsque le formulaire est soumis
     */
    const handleSubmit = async (e) => {

        // Empêche le rechargement automatique de la page
        e.preventDefault();

        try {

            // Appel du backend via UserService
            // On envoie email et password
            const userData = await UserService.login(email, password)

            // Affiche la réponse dans la console (debug)
            console.log(userData)

            // Si le backend retourne un token → connexion réussie
            if (userData.token) {

                // Stockage du token JWT dans le localStorage
                // Cela permet de rester connecté même après refresh
                localStorage.setItem('token', userData.token)

                // Stockage du rôle (ADMIN ou USER)
                localStorage.setItem('role', userData.role)

                // 🔥 Forcer le re-render du Navbar /On force React à détecter un changement via :
                //Donc le Navbar met à jour son state immédiatement.
                window.dispatchEvent(new Event("storage"))


                // Redirection vers la page profile
                navigate('/profile')

            } else {

                // Si pas de token → backend a renvoyé un message d’erreur
                setError(userData.message)
            }
            
        } catch (error) {

            // Gestion des erreurs réseau ou serveur (ex: 401, 500)
            console.log(error)

            // Affiche le message d’erreur
            setError(error.message)

            // Efface le message après 5 secondes
            setTimeout(()=>{
                setError('');
            }, 5000);
        }
    }



    /**
     * ===============================
     *           RENDER
     * ===============================
     * Partie affichage du composant
     */
    return(
        <div className="auth-container">

            {/* Titre de la page */}
            <h2>Login</h2>

            {/* Affichage conditionnel du message d'erreur */}
            {error && <p className="error-message">{error}</p>}

            {/* Formulaire de connexion */}
            <form onSubmit={handleSubmit}>

                {/* Champ EMAIL */}
                <div className="form-group">
                    <label>Email: </label>

                    {/* 
                        value → lié à l’état email
                        onChange → met à jour l’état à chaque frappe
                    */}
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                    />
                </div>

                {/* Champ PASSWORD */}
                <div className="form-group">
                    <label>Password: </label>

                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                </div>

                {/* Bouton de soumission */}
                <button type="submit">Login</button>

            </form>
        </div>
    )

}

// Export du composant pour l'utiliser dans App.js ou les routes
export default LoginPage;
