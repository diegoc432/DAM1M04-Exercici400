let tauler = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 0]
];

let moviments = 0;
const midaPeca = 100;

const elTauler = document.getElementById("tauler");
const elComptador = document.getElementById("comptador");
const elBotoReset = document.getElementById("boto-reset");
const elMissatge = document.getElementById("missatge-guanyador");

function iniciarJoc() {
    barrejarTauler();
    moviments = 0;
    elComptador.textContent = moviments;
    elMissatge.classList.add("amagat");
    dibuixarTauler();
}

function dibuixarTauler() {
    elTauler.innerHTML = "";

    for (let f = 0; f < 3; f++) {
        for (let c = 0; c < 3; c++) {
            let valor = tauler[f][c];

            let divPeca = document.createElement("div");
            divPeca.classList.add("peça");

            if (valor === 0) {
                divPeca.classList.add("buida");
            } else {
                let img = document.createElement("img");
                img.src = "img/" + valor + ".jpg"; 
                divPeca.appendChild(img);
            }

            let x = c * midaPeca;
            let y = f * midaPeca;
            divPeca.style.transform = "translate(" + x + "px, " + y + "px)";

            divPeca.addEventListener("click", function() {
                intentarMoure(f, c);
            });

            elTauler.appendChild(divPeca);
        }
    }
}

function intentarMoure(filaPeca, columnaPeca) {
    let filaBuit = 0;
    let columnaBuit = 0;

    for (let f = 0; f < 3; f++) {
        for (let c = 0; c < 3; c++) {
            if (tauler[f][c] === 0) {
                filaBuit = f;
                columnaBuit = c;
            }
        }
    }

    let df = Math.abs(filaPeca - filaBuit);
    let dc = Math.abs(columnaPeca - columnaBuit);

    if (df + dc === 1) {
        let temporal = tauler[filaPeca][columnaPeca];
        tauler[filaPeca][columnaPeca] = tauler[filaBuit][columnaBuit];
        tauler[filaBuit][columnaBuit] = temporal;

        moviments++;
        elComptador.textContent = moviments;

        dibuixarTauler();

        if (comprovarSiResolt()) {
            elMissatge.classList.remove("amagat");
            elMissatge.textContent = "Felicitats! Resolt en " + moviments + " moviments.";
        }
    }
}

function comprovarSiResolt() {
    const resolt = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 0]
    ];

    for (let f = 0; f < 3; f++) {
        for (let c = 0; c < 3; c++) {
            if (tauler[f][c] !== resolt[f][c]) {
                return false;
            }
        }
    }
    return true;
}

function barrejarTauler() {
    tauler = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 0]
    ];

    for (let i = 0; i < 20; i++) {
        let fb = 0, cb = 0;
        for (let f = 0; f < 3; f++) {
            for (let c = 0; c < 3; c++) {
                if (tauler[f][c] === 0) { fb = f; cb = c; }
            }
        }

        let opcions = [];
        if (fb > 0) opcions.push({f: fb - 1, c: cb});
        if (fb < 2) opcions.push({f: fb + 1, c: cb});
        if (cb > 0) opcions.push({f: fb, c: cb - 1});
        if (cb < 2) opcions.push({f: fb, c: cb + 1});

        let triada = opcions[Math.floor(Math.random() * opcions.length)];
        tauler[fb][cb] = tauler[triada.f][triada.c];
        tauler[triada.f][triada.c] = 0;
    }
}

elBotoReset.addEventListener("click", iniciarJoc);
iniciarJoc();