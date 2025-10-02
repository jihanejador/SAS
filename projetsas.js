const prompt=require("prompt-sync")();


let livers=[{ISBN:22,titre:"Les Bases de la physique",auteur:" Kurt Baker",annee:2021,disponible:true}

];
let abonnes=[{}];
let emprunts=[{}];
//fonction de le menu
function menu(){
    console.log("=== Menu Principal  === ");
    console.log("1.introduire un livre \n 2.ajouter plusieurs livres \n 3.operations sur les livres \n 4.gestion des abonnes \n 5.gestion des emprunts \n 6.quitter l'application");
   
}
//1introduire un livre
function introduire(){
    livers.ISBN
    livers.titre
    livers.auteur
    livers.annee
    livers.disponible
    return livers;
}//introduire();

//2ajouter plusieur livres
function ajouter(){
    
   ISBN=prompt("entrez un ISBN : ");
   titre=prompt("entrer un titre de livre : ");
   auteur=prompt("entrez le nom de lauteur : ");
   annee=prompt("entrez le anne de puplication : ");
   disponible=prompt("oui/non");
   livers.push({ISBN,titre,auteur,annee,disponible:true});
   return livers;
    
}//ajouter();
//console.log(livers);


//3 operations sur les liver
function operations(){
   //afficher tous les livres
   function affichage(){
   for(let i of livers){
    console.log(i);
   } }//affichage();
   
   //trier les livres par titre
   function titrepartitre(){
   console.log("1. Par titre (ascendant)");
    console.log("2. Par titre (descendant)");
    let choix = prompt("Choix : ");
    let livresTries=[...livers];
     if (choix == "1") {
    livresTries.sort((a, b) => a.titre.localeCompare(b.titre));
    } else if (choix == "2") {
    livresTries.sort((a, b) => b.titre.localeCompare(a.titre));}
    return livers;

}//titrepartitre();

   
   //trier les livres par annee
   function trierparannee(){
     console.log("1. Par titre (ascendant)");
    console.log("2. Par titre (descendant)");
    let choix = prompt("Choix : ");
    let livresanne=[...annee];
     if (choix == "1") {
    livresanne.sort((a, b) => a.annee - b.annee);
    } else if (choix == "2") {
    livresanne.sort((a, b) => b.annee - a.annee);}
    return livers;
}//trierparannee();


   
   //afficher uniquement les livres disponible
   function affichageuniquement(){
       console.log("disponibles");
       
       for (let i = 0; i < livers.length; i++) {
        if(livers[i].disponible ===true){
            console.log(livers[i]);
            
        }

    }
   
    
   }
//affichageuniquement();
   //rechercher un livre par isbn
   function recherch(){
   let b=prompt("entres le ISBN de le livre qui cherche : ")
   
       for (let i = 0; i < livers.length; i++) {
        if(livers[i].ISBN==b){
            console.log(livers[i]);
  }}
   
}//recherch();
}
//operations();

//4 gestion des abonnes
function gestion(){
    //ajouter un abonne (ID,nom,prenom,email)
    function ajoutabonne(){
        abonnes.ID=prompt("entrer un ID : "),
        abonnes.nom=prompt("entrer un nom : "),
        abonnes.prenom=prompt("entrez le prenom : "),
        abonnes.email=prompt("entrez un email : ");
        return abonnes;}ajoutabonne();
    

    //afficher tous les abonnes
    function affichageabonn(){
        for(let i of abonnes){
       console.log(i);}
    }
   affichageabonn();
   
   
}//gestion();

//5 gestion des emprunts
function gestionemprunts(){
    //enregistrer un emprunt
}let choix
do{
menu();
 choix=prompt(" choisir votre choix");
 switch(choix)
 {
      case ("1"):
         introduire();
                
                 

     break;
    case ("2"):
        
         ajouter();
        
         
     break;
     case ("3") :
        
        operations(
            affichage(),
            titrepartitre(),
            trierparannee(),
            affichageuniquement(),
            recherch(),
        );
        
       
     break;
     case ("4"):
       
        gestion();
     
       
    break;
     case ("5"):
        
        gestionemprunts();
        
       
     break;
    case ("6"):
        console.log("au revoir");
       
    break;
     default:console.log("le option invalid");

 }console.log(livers);
 console.log(abonnes);}
 while(choix!==6);
 