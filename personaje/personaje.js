/* Personaje original: una perrita rosada de compañía. */
const PERSONAJE = {
  nombre: "Nube",
  descripcion: "Una perrita rosada, tierna y curiosa que te acompaña mientras estudias.",
  frases: {
    saludo: ["¡Holaaa! Ya llegué.", "¿Lista para empezar?"],
    toque: ["¡Eso hace cosquillitas!", "¡Guau! Qué alegría verte."],
    ocio: ["Toma agüita y descansa un poquito.", "Vamos paso a paso."],
    dormir: ["Me voy a dormir un ratito... Zzz.", "Buenas noches, aquí me quedo."],
    despertar: ["¡Ya desperté!", "¿Seguimos? ¡Estoy lista!"],
    pomodoroInicio: ["¡Modo concentración! Yo te acompaño.", "Vamos con esos 25 minuticos."],
    pomodoroFin: ["¡Lo lograste! Estoy muy orgullosa de ti.", "¡Terminamos! Hora de descansar un poquito."]
  },
  dibujo: {
    svg: `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="187" rx="62" ry="7" fill="#4b2635" opacity=".13"/>
  <!-- Cola y orejas -->
  <path class="mueve" d="M145 143 C178 130 181 102 165 96 C153 91 147 106 154 113" fill="none" stroke="#d97891" stroke-width="17" stroke-linecap="round"/>
  <path d="M59 54 C25 40 17 78 31 112 C39 132 55 125 66 103 Z" fill="#c86d85" stroke="#633b48" stroke-width="3"/>
  <path d="M141 54 C175 40 183 78 169 112 C161 132 145 125 134 103 Z" fill="#c86d85" stroke="#633b48" stroke-width="3"/>
  <path d="M55 58 C37 55 35 82 49 103" fill="none" stroke="#f5a9b8" stroke-width="8" stroke-linecap="round"/>
  <path d="M145 58 C163 55 165 82 151 103" fill="none" stroke="#f5a9b8" stroke-width="8" stroke-linecap="round"/>
  <!-- Cuerpo -->
  <g class="cuerpo">
    <path d="M53 116 C48 143 52 178 77 181 L126 181 C151 178 155 143 147 116 C137 93 63 93 53 116Z" fill="#f5a1b5" stroke="#633b48" stroke-width="3"/>
    <ellipse cx="100" cy="157" rx="29" ry="20" fill="#ffe0e5"/>
    <path d="M76 174 Q65 190 52 177 M124 174 Q135 190 148 177" fill="none" stroke="#633b48" stroke-width="7" stroke-linecap="round"/>
  </g>
  <!-- Cabeza -->
  <path d="M100 26 C55 26 34 57 39 99 C43 132 68 148 100 148 C132 148 157 132 161 99 C166 57 145 26 100 26Z" fill="#f7b0c0" stroke="#633b48" stroke-width="3"/>
  <path d="M48 69 Q58 39 83 36 M152 69 Q142 39 117 36" fill="none" stroke="#ffd3dc" stroke-width="8" stroke-linecap="round"/>
  <!-- Ojos normales -->
  <g class="ojo no-feliz no-dormida no-concentrada no-arrastrada">
    <ellipse cx="76" cy="88" rx="8" ry="11" fill="#26352e"/>
    <circle cx="79" cy="84" r="3" fill="white"/>
  </g>
  <g class="ojo no-feliz no-dormida no-concentrada no-arrastrada">
    <ellipse cx="124" cy="88" rx="8" ry="11" fill="#26352e"/>
    <circle cx="127" cy="84" r="3" fill="white"/>
  </g>
  <ellipse cx="100" cy="111" rx="25" ry="20" fill="#ffe1e5"/>
  <ellipse cx="100" cy="104" rx="7" ry="5" fill="#49333a"/>
  <path class="boca no-feliz no-dormida no-concentrada no-arrastrada" d="M100 109 Q91 122 83 113 M100 109 Q109 122 117 113" fill="none" stroke="#633b48" stroke-width="2.8" stroke-linecap="round"/>
  <g fill="#ed829c" opacity=".8">
    <ellipse cx="59" cy="111" rx="9" ry="5"/><ellipse cx="141" cy="111" rx="9" ry="5"/>
  </g>
  <!-- Feliz -->
  <g class="si-feliz" fill="none" stroke="#26352e" stroke-width="4" stroke-linecap="round">
    <path d="M66 91 Q76 77 86 91"/><path d="M114 91 Q124 77 134 91"/>
  </g>
  <path class="boca si-feliz" d="M82 110 Q100 139 118 110 Q100 120 82 110Z" fill="#873c55" stroke="#633b48" stroke-width="2"/>
  <path class="si-feliz" d="M91 125 Q100 130 109 125" fill="none" stroke="#ffb4c2" stroke-width="3" stroke-linecap="round"/>
  <!-- Dormida -->
  <g class="si-dormida" fill="none" stroke="#633b48" stroke-width="3.5" stroke-linecap="round">
    <path d="M66 91 Q76 99 86 91"/><path d="M114 91 Q124 99 134 91"/>
  </g>
  <path class="boca si-dormida" d="M93 115 Q100 120 107 115" fill="none" stroke="#633b48" stroke-width="3" stroke-linecap="round"/>
  <g class="si-dormida" fill="#8d5b91" font-family="sans-serif" font-weight="bold">
    <text x="151" y="35" font-size="15">z</text><text x="164" y="22" font-size="19">Z</text>
  </g>
  <!-- Concentrada -->
  <g class="ojo si-concentrada" fill="#26352e">
    <ellipse cx="76" cy="88" rx="5" ry="7"/><ellipse cx="124" cy="88" rx="5" ry="7"/>
  </g>
  <g class="si-concentrada" fill="none" stroke="#633b48" stroke-width="3" stroke-linecap="round">
    <path d="M64 76 L86 80 M114 80 L136 76"/>
    <circle cx="76" cy="88" r="15"/><circle cx="124" cy="88" r="15"/><path d="M91 87 Q100 82 109 87"/>
  </g>
  <path class="boca si-concentrada" d="M94 116 L106 116" stroke="#633b48" stroke-width="3" stroke-linecap="round"/>
  <!-- Arrastrada -->
  <g class="ojo si-arrastrada" fill="#26352e">
    <ellipse cx="76" cy="88" rx="9" ry="13"/><ellipse cx="124" cy="88" rx="9" ry="13"/>
    <circle cx="79" cy="83" r="3" fill="white"/><circle cx="127" cy="83" r="3" fill="white"/>
  </g>
  <ellipse class="boca si-arrastrada" cx="100" cy="117" rx="7" ry="10" fill="#633b48"/>
  <g class="si-arrastrada" fill="none" stroke="#633b48" stroke-width="2.5" stroke-linecap="round">
    <path d="M28 58 L18 51 M31 76 L17 76 M172 58 L182 51 M169 76 L183 76"/>
  </g>
  <!-- Collar -->
  <path d="M67 143 Q100 158 133 143" fill="none" stroke="#744b91" stroke-width="7" stroke-linecap="round"/>
  <path d="M100 150 L110 161 L100 170 L90 161Z" fill="#8b61a8" stroke="#633b48" stroke-width="2"/>
  <circle cx="100" cy="160" r="3" fill="#ffe6a8"/>
</svg>`
  }
};

// No borres esta línea: la usan las pruebas.
if (typeof module !== "undefined") module.exports = PERSONAJE;
