//SNACK 1
//Hai ricevuto un dato generico da un'API, ma non sai di che tipo sia… 
//Il tuo compito è controllare il tipo del dato e stampare il valore in modo corretto.
//Se è una stringa: stampala in maiuscolo
//Se è un numero: moltiplicalo per due e stampalo
//Se è un booleano: stampa “Sì” o “No” in base al suo valore
//In tutti gli altri casi: stampa “Tipo non supportato”

// unknown simula un dato arrivato da un'API di cui non conosciamo il tipo
function stampaValore(valore: unknown): void {

  // Controllo il tipo del valore e stampo in modo appropriato
  if (typeof valore === "string") {
    console.log(valore.toUpperCase());

  } else if (typeof valore === "number") {
    console.log(valore * 2);

  } else if (typeof valore === "boolean") {
    console.log(valore ? "Si" : "No");

  } else {
    console.log("Tipo non supportato");
  }

}
stampaValore("ciao");
stampaValore(10);
stampaValore(true);
stampaValore([]);



//SNACK 2

//Crea un type alias Dipendente che rappresenta un lavoratore con i seguenti dati:
//nome → stringa
//cognome → stringa
//annoNascita → numero
//sesso → Può essere solo "m" o "f".
//anniDiServizio (array di numeri, es. [2014, 2015, 2017, 2018])

//Creo il type alias Dipendente con le proprietà specificate
type Dipendente = {
  nome: string;
  cognome: string;
  annoNascita: number;
  sesso: "m" | "f";
  anniDiServizio: number[];
};


//SNACK 3

//Estendiamo Dipendente per definire due ruoli specifici all'interno dell'azienda:
//Developer
//livelloEsperienza → Il livello di esperienza del developer (le scelte possibili sono solo “Junior”, “Mid” o “Senior”).
//linguaggi → Un array contenente i linguaggi di programmazione utilizzati dal developer in azienda 
//(opzionale, perché i neo assunti non hanno ancora dei linguaggi assegnati).
//certificazioni → Un array di stringhe contenente certificazioni tecniche ottenute dal developer (può essere vuoto).
//ProjectManager
//teamSize → Il numero di persone nel team gestito dal Project Manager (può essere null se non ha ancora un team assegnato).
//budgetGestito → Il totale del budget annuale gestito dal PM (opzionale).
//stakeholderPrincipali → Un array di stringhe con i nomi dei principali stakeholder con cui il PM collabora (può essere vuoto).

//Creo i tipi per Developer e ProjectManager estendendo Dipendente
type Developer = Dipendente & {
  livelloEsperienza: "Junior" | "Mid" | "Senior";
  // linguaggi?: significa che questo array è opzionale
  linguaggi?: string[];
  certificazioni: string[];
};

//Creo il tipo per ProjectManager estendendo Dipendente
// usiamo Dipendente & invece di riscrivere tutte le proprietà da zero
// perché ProjectManager non è un Developer,
// ma entrambi condividono le proprietà di base di Dipendente
type ProjectManager = Dipendente & {
  // questa variabile può essere o un numero o null
  teamSize: number | null;
  budgetGestito?: number;
  stakeholderPrincipali: string[];
};

//Esempi di oggetti Developer e ProjectManager
const developer1: Developer = {
  nome: "Giulia",
  cognome: "Verdi",
  annoNascita: 1995,
  sesso: "f",
  anniDiServizio: [2018, 2019, 2020],
  livelloEsperienza: "Mid",
  linguaggi: ["JavaScript", "TypeScript"],
  certificazioni: ["AWS Certified Developer"]
};

const projectManager1: ProjectManager = {
  nome: "Luca",
  cognome: "Neri",
  annoNascita: 1985,
  sesso: "m",
  anniDiServizio: [2010, 2011, 2012, 2013, 2014],
  teamSize: 5,
  budgetGestito: 500000,
  stakeholderPrincipali: ["Cliente A", "Cliente B"]
};

console.log(developer1);
console.log(projectManager1);