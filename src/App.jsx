// ==========================================
//                IMPORTS
// ==========================================

// Import principal de React
import React from 'react';

// Import des composants de React Router
// BrowserRouter → Active le système de routage
// Routes → Conteneur des routes
// Route → Définit une route
// Navigate → Permet de rediriger automatiquement
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Import des composants globaux
import Navbar from './components/common/Navbar';
import FooterComponent from './components/common/Footer';

// Import des pages d'authentification
import LoginPage from './components/auth/LoginPage';
import RegistrationPage from './components/auth/RegistrationPage';

// Import des pages utilisateur
import ProfilePage from './components/userspage/ProfilePage';
import UserManagementPage from './components/userspage/UserManagementPage';
import UpdateUser from './components/userspage/UpdateUser';

// Import du service utilisateur
// Contient les méthodes liées à l'authentification et aux rôles
import UserService from './components/service/UserService';



/**
 * ==========================================
 *                    APP
 * ==========================================
 * Composant principal de l'application
 * 
 * Il contient :
 * - La configuration des routes
 * - La Navbar (toujours visible)
 * - Le Footer (toujours visible)
 * - La protection des routes admin
 */
function App() {

  return (

    /**
     * BrowserRouter
     * --------------
     * Active le système de navigation
     * basé sur l'historique du navigateur
     */
    <BrowserRouter>

      <div className="App">

        {/* Barre de navigation affichée sur toutes les pages */}
        <Navbar />

        {/* Conteneur principal du contenu */}
        <div className="content">

          {/* 
              Routes contient toutes les routes
              de l'application
          */}
          <Routes>

            {/* ========================= */}
            {/* ROUTES PUBLIQUES */}
            {/* ========================= */}

            {/* Page par défaut */}
            <Route path="/" element={<LoginPage />} />

            {/* Page login */}
            <Route path="/login" element={<LoginPage />} />

            {/* Page profil (accessible aux utilisateurs connectés) */}
            <Route path="/profile" element={<ProfilePage />} />


            {/* ========================= */}
            {/* ROUTES ADMIN PROTEGEES */}
            {/* ========================= */}

            {/*
              Vérification :
              On affiche ces routes UNIQUEMENT si :
              - L'utilisateur est authentifié
              - L'utilisateur a le rôle ADMIN
              
              La méthode adminOnly() doit retourner true ou false
            */}
            {UserService.adminOnly() && (
              <>

                {/* Route pour enregistrer un nouvel utilisateur */}
                <Route
                  path="/register"
                  element={<RegistrationPage />}
                />

                {/* Route gestion des utilisateurs */}
                <Route
                  path="/admin/user-management"
                  element={<UserManagementPage />}
                />

                {/* Route mise à jour d'un utilisateur */}
                <Route
                  path="/update-user/:userId"
                  element={<UpdateUser />}
                />

              </>
            )}


            {/* ========================= */}
            {/* ROUTE PAR DEFAUT */}
            {/* ========================= */}

            {/*
              Si aucune route ne correspond,
              redirection automatique vers /login
            */}
            <Route
              path="*"
              element={<Navigate to="/login" />}
            />

          </Routes>
        </div>

        {/* Footer affiché sur toutes les pages */}
        <FooterComponent />

      </div>
    </BrowserRouter>
  );
}

// Export du composant principal
export default App;

