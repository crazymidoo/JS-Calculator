
const display = document.getElementById("display");

// Abbiamo 3 funzioni da creare: per appendToDisplay(), calculate() e clearDisplay()ù
function appendToDisplay(input){
    display.value += input; // Adesso se clicchiamo un bottone sarà visibile sul display
}

// Funzione per il bottone che cancella 
function clearDisplay(){
    display.value = ""; // Con questo codice adesso se schiacciamo il bottone elimina qualsiasi cosa sul display
}

function calculate(){
    try{
        display.value = eval(display.value); // La funzione "eval" è usata per eseguire le operazioni di matematiche di ciò che digitiamo sul display
    }catch(error){
        display.value = "Error"; //In caso l'utente inserisce valori non validi
    }
    
}