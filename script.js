const API_BASE_URL = 'http://127.0.0.1:8000/api/';

// Bildvorschau anzeigen, wenn eine Datei ausgewählt wird
function fileInputChange(element) {
    // Die ausgewählte Datei
    const file = element.files[0];
    // Überprüfen, ob eine Datei ausgewählt wurde
    if (file) {
        // FileReader-Objekt erstellen
        const reader = new FileReader();

        // Laden der Datei abschließen
        reader.onload = function(event) {
            // Bildvorschau aktualisieren
            const imagePreview = document.getElementById('imagePreview');
            // Vorschau-Bild setzen
            imagePreview.src = event.target.result;
            // Bildvorschau anzeigen
            imagePreview.style.display = 'block';
        };

        // Datei als Data URL lesen
        reader.readAsDataURL(file);
    }
};

// Formular-Submit-Handler
async function uploadSubmit(event){
    // Verhindern, dass das Formular die Seite neu lädt
    event.preventDefault(); 

    // Datei aus dem Input-Feld holen
    const fileInput = document.getElementById('fileInput');
    // Die ausgewählte Datei
    const file = fileInput.files[0];

    // Überprüfen, ob eine Datei ausgewählt wurde
    if (file) {
        // FormData-Objekt erstellen und die Datei anhängen
        const formData = new FormData();
        // Die Datei zum FormData-Objekt hinzufügen
        formData.append('file', file); 
        // Die Datei an den Server senden
        postImg('upload/', formData)
    } else {
        // Keine Datei ausgewählt
        console.log('Keine Datei ausgewählt.');
    }
}


// GET-Anfrage an den API-Endpunkt
async function postImg(endpoint, data) {
    try {
        // POST-Anfrage an den API-Endpunkt senden
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            // HTTP-Methode
            method: 'POST',
            // Anfrage-Body
            body: data
        });

        // Antwort-Daten als JSON parsen 
        const responseData = await response.json();
        // Antwort zurückgeben
        return {
            // Status der Antwort
            ok: response.ok,
            // HTTP-Statuscode
            status: response.status,
            // Antwort-Daten
            data: responseData
        };
        
    // Fehlerbehandlung
    } catch (error) {
        return {
            ok:false,
            status: 500,
            message: 'unknown error'
        };
    }
}
