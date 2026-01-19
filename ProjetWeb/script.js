function calculerNote() {
    let score = 0;
    
    const form = document.getElementById('quizForm');
    
    // 1. Définition des bonnes réponses pour la correction
    const corrections = {
        q1: "50 Etats",
        q2: "Finlande",
        q3: "Brasília",
        q4: "Inde",
        q5: "Le Vatican",
        q6: "Rouble",
        q7: "À la fois en Asie et en Europe",
        q8: "Luxembourg",
        q9: "Canada",
        q10: "Italie"
    };
    var zoneResultat=document.getElementById("zoneResultat");

    
    for (let i = 1; i <= 10; i++) {
        const champ = form['q' + i]; 
        if (champ.value === "") { 
            alert("Veuillez répondre à la question " + i);
            return; // Arrête la fonction immédiatement
        }
        
            
        if (champ.value === "correct") {
            score++;
          
        }
    }
    var messageHtml = "<h2>Votre score est de :"+score+ "/ 10</h2>";
    messageHtml += "<h3>Correction détaillée :</h3><ul>";
    for (let key in corrections) {
        messageHtml += "<li><strong>" + key + " :</strong> " + corrections[key] + "</li>";
        
        
        
    }
    messageHtml += "</ul>";
    zoneResultat.innerHTML = messageHtml;
    zoneResultat.scrollIntoView({ behavior: 'smooth' });
   

  
   
    
}