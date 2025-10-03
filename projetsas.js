const prompt=require("prompt-sync")();

let livers=[{}];
let abonnes=[{}];
let emprunts=[{}];
//fonction de le menu
function menu(){
    console.log("=== Menu Principal  === ");
    console.log("1.introduire un livre \n 2.ajouter plusieurs livres \n 3.operations sur les livres \n 4.gestion des abonnes \n 5.gestion des emprunts \n 6.quitter l'application");
   
}
//1introduire un livre
function introduire(){
    livers.ISBN=prompt("entrez un isbn: "),
    livers.titre=prompt("entrez un titre :"),
    livers.auteur=prompt("entrezle nom de lauteur : "),
    livers.annee=prompt("enrez lannee de publication : "),
    livers.disponible=true;
    return livers;
}//introduire();

//2ajouter plusieur livres
function ajouter(){
    ISBN=prompt("entrez un ISBN : ");
   titre=prompt("entrer un titre de livre : ");
   auteur=prompt("entrez le nom de lauteur : ");
   annee=prompt("entrez le anne de puplication : ");
   disponible=prompt("oui/non : ");
   livers.push({ISBN,titre,auteur,annee,disponible:true});
   return livers;  
}//ajouter();
//console.log(livers);


//3 operations sur les liver
   //afficher tous les livres
  function affichage (){
   for(let i of livers){
    console.log(i);
   }}
   
   //trier les livres par titre
  function trierpartitre(){
   console.log("1. Par titre (ascendant)");
    console.log("2. Par titre (descendant)");
    let choix = prompt("Choix : ");
    let livresTries=[...livers];  
     if (choix == "1") {
    livresTries.sort((a, b) => (a.titre).localeCompare(b.titre));
    } else if (choix == "2") {
    livresTries.sort((a, b) => (b.titre).localeCompare(a.titre));}
    return livresTries;

}

   
   //trier les livres par annee
function trierparannee(){
     console.log("1. Par annee (ascendant)");
    console.log("2. Par annee (descendant)");
    let choix = prompt("Choix : ");
    let livresanne=[...livers];
     if (choix == "1") {
    livresanne.sort((a, b) => a.annee - b.annee);
    } else if (choix == "2") {
    livresanne.sort((a, b) => b.annee - a.annee);}
    return livresanne;
    }


   
   //afficher uniquement les livres disponible
  function uniquement(){
       console.log("disponibles");
       
       for (let i = 0; i < livers.length; i++) {
        if(livers[i].disponible ===true){
            console.log(livers[i]);
            
        }

    }
   
    
   }

   //rechercher un livre par isbn
 function recherch() {
   let b=+prompt("entres le ISBN de le livre qui cherche : ")
   
       for (let i = 0; i < livers.length; i++) {
        if(livers[i].ISBN==b){
            console.log(livers[i]);
  }}
   
}

//operations();

//4 gestion des abonnes

    //ajouter un abonne (ID,nom,prenom,email)
  function ajoutabonn() {
        abonnes.ID=+prompt("entrer un ID : "),
        abonnes.nom=prompt("entrer un nom : "),
        abonnes.prenom=prompt("entrez le prenom : "),
        abonnes.email=prompt("entrez un email : ");
        return abonnes;
     }

    //afficher tous les abonnes
    function afichage(){
       for(let i of abonnes){
            console.log(i);}}
   
    


//5 gestion des emprunts
function gestionemprunts(){
    console.log("enregistre un emprunts");
    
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
        
        affichage();
        trierpartitre();
        trierparannee();
        uniquement();
        recherch();
        
       
     break;
     case ("4"):
       ajoutabonn();
      afichage();
       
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
 
