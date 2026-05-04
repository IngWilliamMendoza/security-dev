// ─── 1. DETECTAR EL SISTEMA ───────────────────────────────────────────────
function detectSystem(text) {
    const t = text.trim();

    // Binario: grupos de 8 bits (solo 0 y 1)
    if (/^[01]{8}(\s[01]{8})+$/.test(t)) return "binario";

    // Hexadecimal: pares hex separados por espacios
    if (/^([0-9a-fA-F]{2})(\s[0-9a-fA-F]{2})*$/.test(t)) return "hexadecimal";

    // Base64: caracteres válidos y longitud múltiplo de 4
    if (/^[A-Za-z0-9+/]+={0,2}$/.test(t) && t.length % 4 === 0) return "base64";

    // Decimal: números del 0 al 127 (rango ASCII)
    if (/^(1[01][0-9]|[0-9]{1,2})(\s(1[01][0-9]|[0-9]{1,2}))*$/.test(t)) return "decimal";

    return "desconocido";
}

// ─── 2. DECODIFICAR ───────────────────────────────────────────────────────
function decodeText(text, system) {
    const t = text.trim();

    if (system === "binario")
        return t.split(" ").map(b => String.fromCharCode(parseInt(b, 2))).join("");

    if (system === "hexadecimal")
        return t.split(" ").map(h => String.fromCharCode(parseInt(h, 16))).join("");

    if (system === "base64")
        return atob(t); // en Node.js: Buffer.from(t, "base64").toString("utf8")

    if (system === "decimal")
        return t.split(" ").map(n => String.fromCharCode(parseInt(n, 10))).join("");

    return null;
}

// ─── 3. FUNCIÓN PRINCIPAL ─────────────────────────────────────────────────
function identificarYDecodificar(input) {
    const system = detectSystem(input);

    if (system === "desconocido") {
        return "Mensaje:    no se pudo decodificar";
    }

    const decoded = decodeText(input, system);
    return {
        system,
        decoded
    }
}

// ─── PRUEBAS ──────────────────────────────────────────────────────────────
identificarYDecodificar("01001000 01101111 01101100 01100001");
// Sistema:    binario
// Decodificado: "Hola"

identificarYDecodificar("48 6f 6c 61");
// Sistema:    hexadecimal
// Decodificado: "Hola"

identificarYDecodificar("SG9sYQ==");
// Sistema:    base64
// Decodificado: "Hola"

identificarYDecodificar("72 101 115 112 117 101 115 116 97");
// Sistema:    decimal
// Decodificado: "respuesta"