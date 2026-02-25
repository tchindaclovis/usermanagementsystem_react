// On importe axios, une librairie qui permet d’effectuer
// des requêtes HTTP vers un backend (API REST par exemple)
import axios from "axios";


/**
 * Classe UserService
 * -------------------
 * Cette classe contient toutes les méthodes liées :
 * - à l'authentification (login, logout)
 * - à la gestion des utilisateurs (CRUD)
 * - à la vérification des rôles (ADMIN / USER)
 *
 * Les méthodes sont déclarées en "static"
 * ➜ Cela signifie qu’on peut les appeler directement
 *   sans créer d’instance :
 *   Exemple : UserService.login(...)
 */
class UserService {

    // URL de base de ton backend Spring Boot
    // Toutes les requêtes partiront de cette URL
    static BASE_URL = "http://localhost:1010"



    /**
     * =========================
     *        LOGIN
     * =========================
     * Permet d’authentifier un utilisateur.
     * Envoie email et password au backend.
     * Endpoint : POST /auth/login
     */
    static async login(email, password){
        try{
            // Requête POST avec email et password envoyés dans le body
            const response = await axios.post(
                `${UserService.BASE_URL}/auth/login`,
                { email, password }
            )

            // On retourne uniquement les données utiles (token, role, etc.)
            return response.data;

        }catch(err){
            // On propage l’erreur pour la gérer dans le composant React
            throw err;
        }
    }



    /**
     * =========================
     *        REGISTER
     * =========================
     * Permet d’enregistrer un nouvel utilisateur.
     * Nécessite un token (souvent ADMIN).
     * Endpoint : POST /auth/register
     */
    static async register(userData, token){
        try{
            const response = await axios.post(
                `${UserService.BASE_URL}/auth/register`,
                userData,
                {
                    // Envoi du token JWT dans le header Authorization
                    headers: { 
                        Authorization: `Bearer ${token}` 
                    }
                }
            )

            return response.data;

        }catch(err){
            throw err;
        }
    }



    /**
     * =========================
     *     GET ALL USERS
     * =========================
     * Récupère tous les utilisateurs (ADMIN uniquement).
     * Endpoint : GET /admin/get-all-users
     */
    static async getAllUsers(token){
        try{
            const response = await axios.get(
                `${UserService.BASE_URL}/admin/get-all-users`,
                {
                    headers: { 
                        Authorization: `Bearer ${token}` 
                    }
                }
            )

            return response.data;

        }catch(err){
            throw err;
        }
    }



    /**
     * =========================
     *     GET YOUR PROFILE
     * =========================
     * Récupère le profil de l’utilisateur connecté.
     * Endpoint : GET /adminuser/get-profile
     */
    static async getYourProfile(token){
        try{
            const response = await axios.get(
                `${UserService.BASE_URL}/adminuser/get-profile`,
                {
                    headers: { 
                        Authorization: `Bearer ${token}` 
                    }
                }
            )

            return response.data;

        }catch(err){
            throw err;
        }
    }



    /**
     * =========================
     *     GET USER BY ID
     * =========================
     * Récupère un utilisateur spécifique par son ID.
     * Endpoint : GET /admin/get-users/{id}
     */
    static async getUserById(userId, token){
        try{
            const response = await axios.get(
                `${UserService.BASE_URL}/admin/get-users/${userId}`,
                {
                    headers: { 
                        Authorization: `Bearer ${token}` 
                    }
                }
            )

            return response.data;

        }catch(err){
            throw err;
        }
    }



    /**
     * =========================
     *       DELETE USER
     * =========================
     * Supprime un utilisateur par son ID.
     * Endpoint : DELETE /admin/delete/{id}
     */
    static async deleteUser(userId, token){
        try{
            const response = await axios.delete(
                `${UserService.BASE_URL}/admin/delete/${userId}`,
                {
                    headers: { 
                        Authorization: `Bearer ${token}` 
                    }
                }
            )

            return response.data;

        }catch(err){
            throw err;
        }
    }



    /**
     * =========================
     *       UPDATE USER
     * =========================
     * Met à jour les informations d’un utilisateur.
     * Endpoint : PUT /admin/update/{id}
     */
    static async updateUser(userId, userData, token){
        try{
            const response = await axios.put(
                `${UserService.BASE_URL}/admin/update/${userId}`,
                userData,
                {
                    headers: { 
                        Authorization: `Bearer ${token}` 
                    }
                }
            )

            return response.data;

        }catch(err){
            throw err;
        }
    }



    /**
     * =========================
     *        LOGOUT
     * =========================
     * Supprime les informations d’authentification
     * stockées dans le navigateur.
     */
    static logout(){
        localStorage.removeItem('token')
        localStorage.removeItem('role')
    }



    /**
     * =========================
     *   CHECK AUTHENTICATED
     * =========================
     * Vérifie si un token existe dans le localStorage.
     * Retourne true ou false.
     */
    static isAuthenticated(){
        const token = localStorage.getItem('token')

        // !!token convertit en booléen
        // null → false
        // string → true
        return !!token
    }



    /**
     * =========================
     *       CHECK ADMIN
     * =========================
     * Vérifie si le rôle stocké est ADMIN.
     */
    static isAdmin(){
        const role = localStorage.getItem('role')
        return role === 'ADMIN'
    }



    /**
     * =========================
     *       CHECK USER
     * =========================
     * Vérifie si le rôle stocké est USER.
     */
    static isUser(){
        const role = localStorage.getItem('role')
        return role === 'USER'
    }



    /**
     * =========================
     *       ADMIN ONLY
     * =========================
     * Méthode utilitaire :
     * Retourne true si l’utilisateur est :
     * - connecté
     * - et ADMIN
     */
    static adminOnly(){
        return this.isAuthenticated() && this.isAdmin();
    }

}

// On exporte la classe pour pouvoir l’utiliser ailleurs
export default UserService;
