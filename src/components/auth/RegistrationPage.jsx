// Import de React et du hook useState
// useState permet de gérer l'état local du formulaire
import React, { useState } from 'react';

// Import du service qui contient les appels API vers le backend
import UserService from '../service/UserService';

// Hook de React Router permettant de rediriger l'utilisateur
import { useNavigate } from 'react-router-dom';


/**
 * Composant RegistrationPage
 * ---------------------------
 * Cette page permet à un ADMIN de créer un nouvel utilisateur.
 * Elle :
 * - Gère les données du formulaire
 * - Appelle le backend pour enregistrer l'utilisateur
 * - Vide le formulaire après succès
 * - Redirige vers la page de gestion des utilisateurs
 */
function RegistrationPage() {

    // Hook permettant la navigation programmatique
    const navigate = useNavigate();

    /**
     * ============================
     *      ETAT DU FORMULAIRE
     * ============================
     * On regroupe toutes les données dans un seul objet
     * pour simplifier la gestion.
     */
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: '',
        city: ''
    });


    /**
     * ============================
     *    GESTION DES CHAMPS
     * ============================
     * Cette fonction est appelée à chaque modification
     * d’un champ du formulaire.
     */
    const handleInputChange = (e) => {

        // On récupère le nom du champ (name, email, etc.)
        // et sa valeur actuelle
        const { name, value } = e.target;

        // Mise à jour dynamique du champ correspondant
        // ...formData permet de garder les autres valeurs intactes
        setFormData({ 
            ...formData, 
            [name]: value 
        });
    };


    /**
     * ============================
     *      SOUMISSION FORM
     * ============================
     * Appelée lorsque l'utilisateur clique sur "Register"
     */
    const handleSubmit = async (e) => {

        // Empêche le rechargement automatique de la page
        e.preventDefault();

        try {

            // Récupération du token JWT stocké après login
            const token = localStorage.getItem('token');

            // Appel du backend via UserService
            // On envoie formData + token
            await UserService.register(formData, token);

            // Si succès :
            // On réinitialise les champs du formulaire
            setFormData({
                name: '',
                email: '',
                password: '',
                role: '',
                city: ''
            });

            // Message de confirmation
            alert('User registered successfully');

            // Redirection vers la page de gestion des utilisateurs
            navigate('/admin/user-management');

        } catch (error) {

            // En cas d’erreur (ex: 403, 500, problème réseau)
            console.error('Error registering user:', error);

            alert('An error occurred while registering user');
        }
    };


    /**
     * ============================
     *           RENDER
     * ============================
     */
    return (
        <div className="auth-container">

            {/* Titre de la page */}
            <h2>Registration</h2>

            {/* Formulaire */}
            <form onSubmit={handleSubmit}>

                {/* Champ NAME */}
                <div className="form-group">
                    <label>Name:</label>
                    <input 
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleInputChange} 
                        required 
                    />
                </div>

                {/* Champ EMAIL */}
                <div className="form-group">
                    <label>Email:</label>
                    <input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleInputChange} 
                        required 
                    />
                </div>

                {/* Champ PASSWORD */}
                <div className="form-group">
                    <label>Password:</label>
                    <input 
                        type="password" 
                        name="password" 
                        value={formData.password} 
                        onChange={handleInputChange} 
                        required 
                    />
                </div>

                {/* Champ ROLE */}
                <div className="form-group">
                    <label>Role:</label>
                    <input 
                        type="text" 
                        name="role" 
                        value={formData.role} 
                        onChange={handleInputChange} 
                        placeholder="Enter your role" 
                        required 
                    />
                </div>

                {/* Champ CITY */}
                <div className="form-group">
                    <label>City:</label>
                    <input 
                        type="text" 
                        name="city" 
                        value={formData.city} 
                        onChange={handleInputChange} 
                        placeholder="Enter your city" 
                        required 
                    />
                </div>

                {/* Bouton de soumission */}
                <button type="submit">Register</button>

            </form>
        </div>
    );
}

// Export du composant pour utilisation dans les routes
export default RegistrationPage;

