// Import de React
// Même si React 17+ ne l'exige plus toujours explicitement,
// on l'importe par convention et compatibilité.
import React from 'react'


/**
 * FooterComponent
 * ----------------
 * Composant fonctionnel simple qui affiche
 * le pied de page (footer) de l'application.
 * 
 * Il contient :
 * - Un conteneur <footer>
 * - Une classe CSS pour le style
 * - L'année dynamique actuelle
 */
const FooterComponent = () => {

    return (

        // Conteneur principal (facultatif ici, mais utile si on veut styliser)
        <div>

            {/* 
                Balise HTML sémantique <footer>
                Elle représente le pied de page d’un site ou d’une section.
                La classe 'footer' permet d’appliquer un style CSS personnalisé.
            */}
            <footer className='footer'>

                {/*
                    &copy; est une entité HTML pour le symbole ©
                    new Date().getFullYear() permet d'afficher automatiquement
                    l'année actuelle sans avoir à la modifier manuellement.
                */}
                <span>
                    Elitepro Dev | All Right Reserved &copy; {new Date().getFullYear()}
                </span>

            </footer>

        </div>
    )
}


// Export du composant afin de pouvoir l'utiliser
// dans App.js ou dans un layout global
export default FooterComponent
