// Importation de React et des Hooks nécessaires
// useState → permet de stocker un état local dans le composant
// useEffect → permet d'exécuter du code lors du cycle de vie du composant ou au chargement du composant
import React, { useState, useEffect } from 'react';

// Importation des outils de navigation
// Link → navigation sans rechargement de page
// useNavigate → redirection programmée
import { Link, useNavigate } from 'react-router-dom';

// Importation du service personnalisé qui gère l’authentification
import UserService from '../service/UserService';

function Navbar() {

    // Hook permettant de naviguer vers une autre route par code
    const navigate = useNavigate();

    // Initialisation de l’état d’authentification ou état local indiquant si l'utilisateur est connecté
    // On vérifie immédiatement si un token existe dans le localStorage
    const [isAuthenticated, setIsAuthenticated] = useState(
        UserService.isAuthenticated()
    );

    // Initialisation de l’état indiquant si l’utilisateur est ADMIN ou état local indiquant si l'utilisateur est administrateur
    const [isAdmin, setIsAdmin] = useState(
        UserService.isAdmin()
    );


    /**
     * ==============================
     *         ETAT LOCAL
     * ==============================
     * profileInfo stocke les données
     * du profil récupérées depuis le backend.
     * Au premier render, profileInfo.name peut être undefined d'ou la modification de useState({}).
     */
    const [profileInfo, setProfileInfo] = useState({});
    

        // useEffect s’exécute une seule fois au montage du composant
    // (car le tableau de dépendances est vide [])
    useEffect(() => {

        // Fonction qui vérifie l’état d’authentification
        // et met à jour les états React
        const checkAuth = () => {
            setIsAuthenticated(UserService.isAuthenticated());
            setIsAdmin(UserService.isAdmin());
        };

        // Vérification immédiate au chargement
        checkAuth();

        // Ajout d’un listener sur l’événement "storage"
        // Cet événement se déclenche lorsque le localStorage change
        window.addEventListener('storage', checkAuth);
           // 🔥 Ecoute changement custom
        // window.addEventListener('authChanged', checkAuth);

        // Nettoyage du listener lorsque le composant est démonté
        // (évite les fuites mémoire)
        return () => {
            window.removeEventListener('storage', checkAuth);
        };

    }, []);



    // Fonction exécutée lors du clic sur Logout
    const handleLogout = () => {

        const confirmDelete = window.confirm('Are you sure you want to logout this user?');
        if (confirmDelete) {
            // Appel de la méthode logout du service
            // (suppression du token et du rôle du localStorage)
            UserService.logout();

            // Mise à jour immédiate des états
            // Cela force React à re-render le composant
            setIsAuthenticated(false);
            setIsAdmin(false);

            // Redirection vers la page de login
            navigate('/');
        }

    };




     /**
     * ==============================
     *     CHARGEMENT INITIAL
     * ==============================
     * useEffect avec [] s’exécute une seule fois
     * au montage du composant (componentDidMount).
     */
    useEffect(() => {
        if (isAuthenticated) {
            fetchProfileInfo();
        }
    }, [isAuthenticated]);
        
    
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


    useEffect(() => {

        const refreshProfile = () => {
            if (UserService.isAuthenticated()) {
                fetchProfileInfo();
            }
        };

        window.addEventListener("authChanged", refreshProfile);

        return () => {
            window.removeEventListener("authChanged", refreshProfile);
        };

    }, []);
    


    // Rendu du composant
    return (
        <nav>
            <ul>

                {/* 
                   Si l’utilisateur N’EST PAS connecté
                   on affiche le lien vers la page Login 
                */}
                {!isAuthenticated && (
                    <li>
                        <Link to="/">Elitepro Dev</Link>
                    </li>
                )}

                {/* 
                   Si l’utilisateur EST connecté
                   on affiche le lien vers son profil 
                */}
                {isAuthenticated && (
                    <li>
                        <Link to="/profile">Profile</Link>
                    </li>
                )}

                {/* 
                   Si l’utilisateur a le rôle ADMIN
                   on affiche la gestion des utilisateurs 
                */}
                {isAdmin && (
                    <li>
                        <Link to="/admin/user-management">
                            User Management
                        </Link>
                    </li>
                )}

                {/* 
                   Si l’utilisateur est connecté
                   on affiche le bouton Logout 
                */}
                {isAuthenticated && (
                    <li>
                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </li>
                )}

            </ul>

            
            {/* 
            Si l’utilisateur est connecté
            on affiche le nom de profil
            */}
            {isAuthenticated && (
            
                <div className="entete-profile" >
                    Hello {profileInfo.name}
                </div>
               
            )}

        </nav>
    );
}

// Exportation du composant pour pouvoir l’utiliser ailleurs
export default Navbar;