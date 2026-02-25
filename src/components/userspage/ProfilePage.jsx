// Import de React et des hooks nécessaires
// useState → gérer l’état local
// useEffect → exécuter du code lors du montage du composant
import React, { useState, useEffect } from 'react';

// Service contenant les appels API vers le backend
import UserService from '../service/UserService';

// Composant Link pour navigation sans rechargement
import { Link } from 'react-router-dom';



/**
 * Composant ProfilePage
 * ---------------------
 * Cette page :
 * - Récupère les informations du profil connecté
 * - Affiche les informations (name, email, city)
 * - Permet la modification si l’utilisateur est ADMIN
 */
function ProfilePage() {

    /**
     * ==============================
     *         ETAT LOCAL
     * ==============================
     * profileInfo stocke les données
     * du profil récupérées depuis le backend.
     * Au premier render, profileInfo.name peut être undefined d'ou la modification de useState({}).
     */
    const [profileInfo, setProfileInfo] = useState({});


    /**
     * ==============================
     *     CHARGEMENT INITIAL
     * ==============================
     * useEffect avec [] s’exécute une seule fois
     * au montage du composant (componentDidMount).
     */
    useEffect(() => {
        fetchProfileInfo();
    }, []);


    /**
     * ==============================
     *   RECUPERATION DU PROFIL
     * ==============================
     * Fonction asynchrone qui appelle le backend
     * pour récupérer les informations du profil.
     */
    const fetchProfileInfo = async () => {
        try {

            // Récupération du token JWT depuis le localStorage
            const token = localStorage.getItem('token');

            // Appel API via UserService
            const response = await UserService.getYourProfile(token);

            // On suppose que le backend retourne :
            // { ourUsers: { ... } }
            // On stocke donc uniquement l’objet utilisateur
            setProfileInfo(response.ourUsers);

        } catch (error) {

            // En cas d'erreur (token expiré, 403, etc.)
            console.error('Error fetching profile information:', error);
        }
    };


    /**
     * ==============================
     *            RENDER
     * ==============================
     */
    return (
        <div className="profile-page-container">

            {/* Titre */}
            <h2>Profile Information</h2>

            {/* Affichage des données du profil */}
           
           
            <p>Name: {profileInfo.name}</p>
            <p>Email: {profileInfo.email}</p>
            <p>City: {profileInfo.city}</p>

            {/* Afficher conditionnellement : */}
            {/*
            {profileInfo && <p>Name: {profileInfo.name}</p>}
            {profileInfo && <p>Email: {profileInfo.email}</p>}
            {profileInfo && <p>City: {profileInfo.city}</p>}
            */}

            {/*
                Affichage conditionnel :
                Si le rôle est ADMIN,
                on affiche le bouton de mise à jour.
            */}
            {profileInfo.role === "ADMIN" && (
                <button>
                    <Link to={`/update-user/${profileInfo.id}`}>
                        Update This Profile
                    </Link>
                </button>
            )}

        </div>
    );
}

// Export du composant
export default ProfilePage;
