(() => {
  const scenes = {};
  const rect = (fill) => `<rect width="400" height="225" fill="${fill}"/>`;
  const noise = (seed) => {
    const value = Math.sin(seed * 127.1) * 43758.5453;
    return value - Math.floor(value);
  };

  scenes.ascii = () => {
    const rows = Array.from({ length: 16 }, (_, y) => {
      const line = Array.from({ length: 48 }, (_, x) => {
        const moon = ((x - 28) / 10) ** 2 + ((y - 5.8) / 5.3) ** 2;
        const light = noise(x * 11 + y * 97);
        if (moon < 1) return '.,-+*#%@'[Math.min(7, Math.floor((x - 18) * .25 + light * 4))];
        if (y >= 12 && Math.abs(x - 28) < 4 + (y - 12) * 2 && light > .45) return y % 2 ? '~' : '=';
        if (y === 11 && light > .27) return '_';
        return light > .95 ? '.' : ' ';
      }).join('');
      return `<text x="37" y="${37 + y * 10.4}" textLength="321" lengthAdjust="spacing" xml:space="preserve" opacity="${y > 10 ? .6 : .96}">${line}</text>`;
    }).join('');
    return `${rect('#08120f')}
      <rect x="13" y="13" width="374" height="199" rx="8" fill="#101d16" stroke="#254536"/>
      <path d="M14 53H387M14 101H387M14 149H387M14 197H387" stroke="#406e43" opacity=".17"/>
      <g fill="#a4f685" font-family="Consolas, monospace" font-size="11">${rows}</g>
      <rect x="25" y="25" width="5" height="8" fill="#a4f685"/>`;
  };

  scenes.davinci = () => `${rect('#dec49a')}
    <defs><filter id="SCENE-paper"><feTurbulence type="fractalNoise" baseFrequency=".34" numOctaves="3" seed="7"/><feColorMatrix type="saturate" values="0"/></filter>
    <pattern id="SCENE-hatch" width="4" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 0V5" stroke="#6b462b" stroke-width=".8" opacity=".55"/></pattern></defs>
    <rect x="2" y="2" width="396" height="221" filter="url(#SCENE-paper)" opacity=".2" style="mix-blend-mode:multiply"/>
    <path d="M0 19Q93 31 130 17T299 16T400 27M0 200Q72 193 139 210T400 199" fill="none" stroke="#a87b4c" opacity=".34"/>
    <g fill="none" stroke="#8b6546" stroke-width=".85" opacity=".55"><circle cx="217" cy="107" r="73"/><path d="M114 142L305 47M147 175L234 17M117 96H298M74 166h40m-35 4h19m-23 5h34m-31 5h27m209-138h42m-36 5h29m-36 5h31m-25 5h40m-57 106h45m-45 6h34m-30 6h20m-25 5h44"/></g>
    <g stroke="#68412a" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M107 186C121 179 138 161 147 151C150 137 157 118 166 109L191 85Q205 68 207 61L208 32Q209 20 217 23Q222 24 221 36L220 67Q223 75 220 82L211 100L225 93L242 61L252 42Q257 36 262 40Q266 43 263 50L250 80L236 107L253 101L269 82L278 75Q286 73 285 80Q282 86 272 94L255 115L239 124L259 122L277 111Q286 108 288 113Q288 117 280 123L259 139L224 144Q212 151 197 155Q178 161 163 169Q149 181 141 201" stroke-width="1.6"/>
      <path d="M147 151Q153 127 171 113L195 96Q201 93 206 96Q210 100 203 108L182 130Q184 139 177 153M164 168Q172 157 181 152M190 146Q203 137 211 121Q214 115 226 108M203 139Q208 137 217 136M220 117Q230 120 236 114M232 131Q240 135 248 130M212 29Q215 32 219 29M255 43Q258 46 262 45M279 79L283 82" stroke-width="1.12"/>
      <path d="M141 199Q149 175 167 163L192 149 214 142 224 134Q218 148 199 154L164 174 147 202Z" fill="url(#SCENE-hatch)" stroke="none"/>
      <path d="M147 157Q154 138 165 130L179 124Q170 132 173 144L159 162Z" fill="url(#SCENE-hatch)" stroke="none"/>
      <path d="M173 149L182 154M177 145L189 152M181 142L196 149M186 141L203 147M190 140L209 144M196 139L213 142M196 153L190 147M204 150L198 144M209 148L203 139M154 174L160 179M158 171L166 175M163 167L172 170M171 164L179 166M242 81L248 84M244 77L251 79M246 72L252 75M269 90L273 94" stroke-width=".7" opacity=".72"/>
      <path d="M52 91Q66 84 73 68L78 50Q82 43 86 48L86 69 80 80Q88 77 96 63Q101 60 101 66L94 80Q91 89 80 93L67 105M60 98Q70 90 76 88M76 86L86 88" stroke-width="1" opacity=".67"/>
    </g>`;

  scenes['paper-puppet'] = () => `${rect('#311d28')}
    <defs><radialGradient id="SCENE-stage"><stop stop-color="#ffe2a0"/><stop offset="1" stop-color="#637969"/></radialGradient>
    <filter id="SCENE-cut"><feDropShadow dx="1" dy="4" stdDeviation="2" flood-color="#171c1f" flood-opacity=".56"/></filter></defs>
    <path d="M21 212V62Q22 27 59 23H341Q378 27 379 62V212Z" fill="url(#SCENE-stage)"/>
    <circle cx="224" cy="82" r="38" fill="#ffe5ab"/>
    <path d="M21 144Q66 102 115 123T221 139Q287 99 379 123V210H21Z" fill="#93a082" filter="url(#SCENE-cut)"/>
    <path d="M21 169Q69 140 130 149T229 159Q312 125 379 151V212H21Z" fill="#607e6c" filter="url(#SCENE-cut)"/>
    <path d="M23 195H378V212H23ZM39 184L50 137H43L57 113H51L68 79 83 113H77L91 138H82L94 196H39ZM313 201L334 144H326L347 112H336L359 69 380 114H373L385 200Z" fill="#263e3e" filter="url(#SCENE-cut)"/>
    <g transform="rotate(-8 215 152)" filter="url(#SCENE-cut)">
      <path d="M215 150V226" stroke="#a47750" stroke-width="5"/>
      <path d="M207 151Q179 129 159 143Q172 166 209 166Z" fill="#bb5b35"/><path d="M159 143Q167 140 174 140L177 155Q166 151 159 143Z" fill="#ffdda4"/>
      <path d="M205 132Q226 120 240 134L249 147 232 171H217L216 162H206L199 172H191L199 153Z" fill="#da703b"/>
      <path d="M233 137L233 111 247 123 256 116 263 134 278 141 257 153 243 151Z" fill="#ef9850"/>
      <path d="M244 141Q261 147 278 141L257 153 243 151Z" fill="#ffe6b2"/><circle cx="255" cy="135" r="2.2" fill="#301c23"/><circle cx="275" cy="141" r="2" fill="#301c23"/>
    </g>
    <path d="M0 0H400V21Q348 43 305 22Q246 47 200 23Q147 46 96 23Q55 43 0 24ZM0 22Q31 40 48 36L25 157 45 225H0ZM400 22Q368 40 351 36L375 157 353 225H400Z" fill="#783c4c" filter="url(#SCENE-cut)"/>
    <path d="M13 27Q28 57 18 106M26 30L19 153M387 27Q375 54 383 111M373 32L382 153" fill="none" stroke="#b36368" stroke-width="3" opacity=".65"/>`;

  scenes['shadow-theater'] = () => `${rect('#311a19')}
    <defs><radialGradient id="SCENE-light" cx="53%" cy="46%" r="61%"><stop stop-color="#fff0bb"/><stop offset=".5" stop-color="#eca65f"/><stop offset="1" stop-color="#8b4833"/></radialGradient></defs>
    <rect x="11" y="10" width="378" height="205" rx="4" fill="url(#SCENE-light)" stroke="#512524" stroke-width="3"/>
    <path d="M12 159Q92 127 143 155T249 154Q309 135 388 152V214H12Z" fill="#563030" opacity=".28"/>
    <path d="M12 182Q57 164 103 181Q150 196 213 177T388 167V214H12Z" fill="#291811"/>
    <path d="M12 35Q51 47 78 65L109 110 152 127 147 130 105 119 83 98 91 134 84 136 75 87 57 70 20 128H13L41 72 12 58ZM388 34Q347 51 333 64L313 115 276 134 269 135 305 110 316 76 293 91 270 91 270 86 293 83 326 59 359 45 388 25Z" fill="#2a1916"/>
    <g fill="#211615" stroke="#211615" stroke-linecap="round" stroke-linejoin="round">
      <path d="M205 90Q197 94 199 108L184 142 213 153 223 115 216 99Z"/><path d="M207 141L225 162 224 188M196 141L184 160 168 176M214 107L234 127 249 124M202 107L182 123 164 110" fill="none" stroke-width="6"/>
      <path d="M204 86Q206 73 215 73Q223 74 222 85L225 90 219 94 207 95Z"/><path d="M200 82Q210 81 222 76L232 82 201 88Z"/>
      <path d="M250 118L254 197M166 110L144 204M213 151L213 216" fill="none" stroke-width="2.8"/>
    </g>
    <path d="M18 16H382V210H18Z" fill="none" stroke="#ffd591" opacity=".22"/>`;

  scenes.cartoon = () => `${rect('#8ee4e6')}
    <path d="M21 154L68 137M16 177L63 163M61 191L97 178M322 59L349 49M322 70L371 64M134 31L128 49M108 41L115 55M310 131L331 123" fill="none" stroke="#fff8e5" stroke-width="6" stroke-linecap="round"/>
    <g transform="rotate(-13 214 114)" stroke="#262033" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M111 171Q104 166 110 162Q118 160 167 165H294Q311 162 316 153Q322 151 322 157Q320 176 300 177H140Q118 177 111 171Z" fill="#f96082"/>
      <circle cx="145" cy="182" r="9" fill="#ffe076"/><circle cx="282" cy="182" r="9" fill="#ffe076"/>
      <path d="M154 118Q133 117 124 105Q118 95 124 93Q129 90 136 99Q146 109 157 107" fill="#e67b45"/>
      <path d="M155 104Q179 89 211 100L232 118 230 143 178 150 168 167H151L154 147Q146 133 155 104Z" fill="#df884e"/>
      <path d="M196 138Q201 153 213 155L239 144 244 154 214 167 193 159" fill="#ffe1a7"/>
      <path d="M200 113Q209 121 232 120L241 131 227 139 195 129" fill="#f36565"/>
      <path d="M205 78Q211 51 238 46Q266 43 277 65L282 81 303 83Q316 90 306 104Q294 112 274 106Q262 126 238 122Q214 114 205 98Z" fill="#ffdb90"/>
      <path d="M232 56Q213 45 206 61L193 94Q193 107 207 107Q224 99 227 77" fill="#a75639"/>
      <path d="M277 89Q279 80 293 81L305 82Q312 89 305 93Z" fill="#262033"/>
      <path d="M267 100Q270 109 280 105M248 78L249 84M224 69L214 90" fill="none"/>
      <path d="M254 111Q259 115 264 110" fill="none" stroke="#ef7560" stroke-width="3"/>
    </g>`;

  scenes.glass = () => `${rect('#172444')}
    <defs><linearGradient id="SCENE-back" x2="1" y2="1"><stop stop-color="#372a71"/><stop offset="1" stop-color="#165c75"/></linearGradient>
    <linearGradient id="SCENE-glass" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#d8eeff" stop-opacity=".06"/></linearGradient>
    <linearGradient id="SCENE-edge" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#dce8ff" stop-opacity=".14"/></linearGradient>
    <filter id="SCENE-blur"><feGaussianBlur stdDeviation="18"/></filter><filter id="SCENE-cast"><feDropShadow dx="0" dy="13" stdDeviation="12" flood-color="#1a1b42" flood-opacity=".45"/></filter></defs>
    ${rect('url(#SCENE-back)')}
    <g filter="url(#SCENE-blur)"><circle cx="110" cy="77" r="65" fill="#c66ffc"/><circle cx="307" cy="161" r="78" fill="#39b4c0"/><circle cx="265" cy="56" r="32" fill="#fa8ed5"/></g>
    <g filter="url(#SCENE-cast)" fill="url(#SCENE-glass)" stroke="url(#SCENE-edge)"><rect x="116" y="31" width="207" height="132" rx="20" transform="rotate(9 220 97)"/><rect x="73" y="52" width="216" height="131" rx="20"/></g>
    <g fill="#fefbff" font-family="Arial, sans-serif"><text x="94" y="90" font-size="13" letter-spacing="1.9">SEOUL</text><text x="94" y="148" font-size="45" font-weight="300">18°</text><text x="96" y="164" font-size="11">Partly cloudy</text></g>
    <circle cx="239" cy="107" r="17" fill="#ffe8a4"/><path d="M210 143a10 10 0 0 1-3-20 15 15 0 0 1 27-6 13 13 0 0 1 12 26Z" fill="#e8f4ff" opacity=".9"/>`;

  scenes.neu = () => `${rect('#dce4ed')}
    <defs><linearGradient id="SCENE-knob" x2="1" y2="1"><stop stop-color="#eef3f8"/><stop offset="1" stop-color="#cbd7e5"/></linearGradient>
    <filter id="SCENE-soft" x="-.5" y="-.5" width="2" height="2"><feDropShadow dx="7" dy="9" stdDeviation="9" flood-color="#a1afbf"/><feDropShadow dx="-7" dy="-8" stdDeviation="7" flood-color="#fff" flood-opacity=".9"/></filter></defs>
    <rect x="64" y="35" width="272" height="157" rx="27" fill="#dce4ed" filter="url(#SCENE-soft)"/>
    <circle cx="141" cy="113" r="51" fill="#ced8e3" stroke="#bdcad8"/>
    <path d="M103 134a44 44 0 1 1 76 0" fill="none" stroke="#90a5be" stroke-width="1.5" stroke-dasharray="3 7"/>
    <circle cx="141" cy="113" r="34" fill="url(#SCENE-knob)" filter="url(#SCENE-soft)"/>
    <path d="M141 92L152 83" stroke="#6783a0" stroke-width="3" stroke-linecap="round"/>
    <text x="216" y="94" fill="#445772" font-family="Arial, sans-serif" font-size="12" letter-spacing="1.1">VOLUME</text>
    <text x="216" y="129" fill="#465b73" font-family="Arial, sans-serif" font-size="32">68%</text>
    <rect x="216" y="148" width="85" height="7" rx="3.5" fill="#c4d0df" stroke="#afbed0" stroke-width=".55"/><rect x="217" y="149" width="57" height="5" rx="2.5" fill="#899fb9"/>`;

  scenes.brut = () => `${rect('#f5deb1')}
    <g stroke="#1b1721" stroke-width="4"><path d="M44 47L333 30 345 159 51 181Z" fill="#1b1721"/><path d="M35 38L324 21 336 150 42 172Z" fill="#e0fb53"/>
      <path d="M268 121L360 116 366 174 274 181Z" fill="#1b1721"/><path d="M260 113L352 108 358 166 266 173Z" fill="#f784b9"/>
      <path d="M36 182H152V209H36Z" fill="#1b1721"/><path d="M31 176H147V203H31Z" fill="#77b5f7"/>
    </g>
    <g fill="#1b1721" font-family="Arial Black, Arial, sans-serif" font-weight="900"><text x="66" y="91" font-size="43" transform="rotate(-4 66 91)">LOUD</text><text x="73" y="140" font-size="50" transform="rotate(-4 73 140)">ROOM</text><text x="280" y="151" font-size="24" transform="rotate(-4 280 151)">SAT</text><text x="47" y="194" font-size="14" letter-spacing="2">LIVE SET</text></g>
    <path d="M271 49l8 14 16-5-7 16 14 10-17 3 1 17-12-11-12 12 1-17-17-3 14-10-7-16 16 5Z" fill="#fff7d7" stroke="#1b1721" stroke-width="3"/>`;

  scenes.clay = () => `${rect('#d0caf2')}
    <defs><radialGradient id="SCENE-clay" cx="32%" cy="28%" r="76%"><stop stop-color="#fff3dd"/><stop offset=".57" stop-color="#f7b6a8"/><stop offset="1" stop-color="#b76288"/></radialGradient>
    <radialGradient id="SCENE-fin" cx="29%" cy="30%" r="74%"><stop stop-color="#f6d8ff"/><stop offset=".54" stop-color="#a995e6"/><stop offset="1" stop-color="#7465bd"/></radialGradient>
    <radialGradient id="SCENE-globe" cx="25%" cy="22%" r="79%"><stop stop-color="#fff3f4"/><stop offset="1" stop-color="#a786d4"/></radialGradient>
    <filter id="SCENE-float"><feDropShadow dx="9" dy="13" stdDeviation="12" flood-color="#635aa1" flood-opacity=".5"/></filter><filter id="SCENE-smudge"><feGaussianBlur stdDeviation="10"/></filter></defs>
    <ellipse cx="206" cy="184" rx="106" ry="13" fill="#8474b5" filter="url(#SCENE-smudge)" opacity=".46"/>
    <g filter="url(#SCENE-float)" transform="rotate(33 205 104)">
      <path d="M172 107Q148 124 148 153Q149 165 159 161L183 146ZM238 105Q264 121 264 151Q263 165 253 161L230 145Z" fill="url(#SCENE-fin)"/>
      <path d="M193 144Q182 169 205 185Q226 170 217 144Z" fill="#f5ae75"/>
      <path d="M173 119Q172 70 190 43Q207 17 224 43Q245 72 237 124L229 147Q207 156 182 147Z" fill="url(#SCENE-clay)"/>
      <path d="M183 60Q196 25 208 28Q220 28 233 61Q208 52 183 60Z" fill="url(#SCENE-fin)"/>
      <circle cx="205" cy="87" r="21" fill="#a56499"/><circle cx="205" cy="85" r="17" fill="url(#SCENE-globe)"/>
    </g>
    <circle cx="92" cy="78" r="12" fill="url(#SCENE-clay)"/><circle cx="305" cy="105" r="9" fill="url(#SCENE-globe)"/><circle cx="322" cy="151" r="15" fill="url(#SCENE-fin)"/>`;

  scenes.mini = () => `${rect('#f6f2e9')}
    <circle cx="306" cy="79" r="40" fill="#ea593a"/>
    <text x="40" y="118" fill="#242722" font-family="Georgia, serif" font-size="43">Still Forms</text>
    <path d="M41 146H362" stroke="#272825" stroke-width=".9"/>
    <text x="41" y="171" fill="#3a3a37" font-family="Arial, sans-serif" font-size="10" letter-spacing="2.1">12–24 OCTOBER</text>`;

  scenes.aurora = () => {
    const stars = Array.from({ length: 48 }, (_, i) => `<circle cx="${(noise(i * 3 + 1) * 400).toFixed(1)}" cy="${(noise(i * 8 + 2) * 169).toFixed(1)}" r="${(.25 + noise(i * 7 + 1) * .85).toFixed(2)}" opacity="${(.22 + noise(i * 4 + 2) * .73).toFixed(2)}"/>`).join('');
    return `<defs><linearGradient id="SCENE-night" x2="0" y2="1"><stop stop-color="#0c1030"/><stop offset="1" stop-color="#203859"/></linearGradient>
      <linearGradient id="SCENE-aurora"><stop stop-color="#6961ff" stop-opacity=".13"/><stop offset=".53" stop-color="#5fffd5"/><stop offset="1" stop-color="#9588ff" stop-opacity=".4"/></linearGradient>
      <filter id="SCENE-glow" x="-.2" y="-.5" width="1.4" height="2"><feGaussianBlur stdDeviation="10"/></filter></defs>
      ${rect('url(#SCENE-night)')}<g fill="#daeaff">${stars}</g>
      <g fill="none" stroke-linecap="round"><path d="M-18 153C71 176 111 93 180 111S274 76 416 9" stroke="url(#SCENE-aurora)" stroke-width="34" filter="url(#SCENE-glow)" opacity=".73"/>
      <path d="M-12 144C67 170 118 100 175 110S286 65 404 16" stroke="url(#SCENE-aurora)" stroke-width="7" filter="url(#SCENE-glow)"/>
      <path d="M-12 142C67 168 116 98 174 109S294 57 405 17" stroke="url(#SCENE-aurora)" stroke-width="1.5" opacity=".86"/>
      <path d="M-18 134C81 151 121 60 185 81S307 44 413 5" stroke="#a375f6" stroke-width="13" filter="url(#SCENE-glow)" opacity=".71"/></g>
      <path d="M0 194L40 173 69 181 97 161 125 173 158 150 182 169 216 159 242 176 265 171 307 141 350 174 375 158 400 168V225H0Z" fill="#182444"/>
      <path d="M0 199L68 187 105 199 156 186 186 194 218 177 258 188 290 177 323 192 361 180 400 194V225H0Z" fill="#0e172c"/>`;
  };

  scenes.grain = () => `<defs><linearGradient id="SCENE-grain-sky" x2=".1" y2="1"><stop stop-color="#572663"/><stop offset=".66" stop-color="#e06e69"/><stop offset="1" stop-color="#ffb377"/></linearGradient>
    <linearGradient id="SCENE-grain-hill" x2=".55" y2="1"><stop stop-color="#aa4575"/><stop offset="1" stop-color="#4d305d"/></linearGradient>
    <filter id="SCENE-grain"><feTurbulence type="fractalNoise" baseFrequency=".66" numOctaves="3" seed="21"/><feColorMatrix type="saturate" values="0"/></filter></defs>
    ${rect('url(#SCENE-grain-sky)')}
    <circle cx="291" cy="102" r="52" fill="#ffc090" opacity=".92"/>
    <path d="M0 150Q55 126 89 139T177 173Q232 188 270 167T400 128V225H0Z" fill="#b75274"/>
    <path d="M0 158Q59 104 123 150T247 201Q311 189 400 173V225H0Z" fill="url(#SCENE-grain-hill)"/>
    <path d="M0 199Q81 169 149 196T300 204Q369 201 400 188V225H0Z" fill="#462954"/>
    <rect width="400" height="225" filter="url(#SCENE-grain)" opacity=".31" style="mix-blend-mode:soft-light"/>`;

  scenes.dark = () => `${rect('#10141e')}
    <defs><linearGradient id="SCENE-area" x2="0" y2="1"><stop stop-color="#39d6c5" stop-opacity=".31"/><stop offset="1" stop-color="#39d6c5" stop-opacity="0"/></linearGradient></defs>
    <rect x="23" y="23" width="354" height="179" rx="14" fill="#151d2b" stroke="#313b4b"/>
    <path d="M24 36Q24 24 37 24H96V201H37Q24 201 24 188Z" fill="#1b2535"/><path d="M96 24V201" stroke="#313b4b"/>
    <g fill="#405066"><rect x="39" y="57" width="31" height="4" rx="2"/><rect x="39" y="103" width="43" height="4" rx="2"/><rect x="39" y="124" width="30" height="4" rx="2"/><rect x="39" y="145" width="36" height="4" rx="2"/></g>
    <rect x="35" y="74" width="50" height="15" rx="4" fill="#234440"/><path d="M43 82H70" stroke="#62d6c4" stroke-width="3" stroke-linecap="round"/>
    <text x="116" y="54" fill="#a7b5c8" font-size="12" font-family="Arial, sans-serif">Sessions</text><text x="116" y="81" fill="#f0f6ff" font-size="24" font-family="Arial, sans-serif" font-weight="700">2,480</text>
    <path d="M119 102H355M119 126H355M119 150H355M119 173H355" stroke="#384556" stroke-width=".65"/>
    <path d="M119 161L152 149 181 154 212 128 243 136 266 117 292 125 323 102 355 107V173H119Z" fill="url(#SCENE-area)"/>
    <path d="M119 161L152 149 181 154 212 128 243 136 266 117 292 125 323 102 355 107" fill="none" stroke="#53e5cf" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <g fill="#8597ac" font-family="Arial, sans-serif" font-size="8"><text x="119" y="187">MON</text><text x="226" y="187">THU</text><text x="338" y="187">SUN</text></g>`;

  scenes.watercolor = () => `${rect('#fbf2dc')}
    <defs><filter id="SCENE-wash" x="-.12" y="-.25" width="1.24" height="1.5"><feTurbulence baseFrequency=".035 .15" numOctaves="3" seed="12" result="ripple"/><feDisplacementMap in="SourceGraphic" in2="ripple" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>
      <linearGradient id="SCENE-reflect" x2="0" y2="1"><stop stop-color="#287d81" stop-opacity=".45"/><stop offset="1" stop-color="#94c1a9" stop-opacity=".04"/></linearGradient>
      <filter id="SCENE-fiber"><feTurbulence type="fractalNoise" baseFrequency=".24 .53" numOctaves="3" seed="8"/><feColorMatrix type="saturate" values="0"/></filter></defs>
    <rect width="400" height="225" filter="url(#SCENE-fiber)" opacity=".18" style="mix-blend-mode:multiply"/>
    <g filter="url(#SCENE-wash)"><path d="M35 120Q45 95 63 93L119 72 147 77 179 55 209 61 240 47 273 70 312 80 347 106 356 119Z" fill="#739eaa" opacity=".41"/>
      <path d="M43 126L70 105 112 106 143 95 162 78 195 92 244 76 280 90 310 97 354 120 357 132 44 132Z" fill="#4f7893" opacity=".55"/>
      <path d="M28 138Q67 98 100 109L143 126 177 112 226 133 253 121 278 124 318 109 368 129 361 143Z" fill="#317b76" opacity=".7"/>
      <path d="M31 145Q107 134 154 147T241 145T359 143L340 162 313 168 351 172 302 180 258 184 293 194 79 190 106 181 47 175 74 165 34 157Z" fill="url(#SCENE-reflect)"/>
      <path d="M66 152Q118 148 137 154M160 168H276M201 156Q244 151 307 155M97 179H147M266 175H318" fill="none" stroke="#f8eed8" stroke-width="3.4" opacity=".84"/>
      <path d="M43 137Q77 127 115 139M316 129L354 137M120 136Q156 134 182 138" fill="none" stroke="#294a60" stroke-width="3.3" opacity=".53"/></g>`;

  scenes.collage = () => `${rect('#ded4b7')}
    <defs><pattern id="SCENE-print" width="55" height="25" patternUnits="userSpaceOnUse" patternTransform="rotate(19)"><rect width="55" height="25" fill="#eedbb5"/><path d="M3 3H46M3 6H19M21 6H50M3 9H48M3 12H26M28 12H46M3 15H45M3 18H29M3 21H49M3 24H33" stroke="#655646" stroke-width=".85" opacity=".65"/></pattern>
      <pattern id="SCENE-fabric" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#456d75"/><path d="M1 0V6M4 0V6M0 2H6M0 5H6" stroke="#a6b4b3" opacity=".32" stroke-width=".6"/></pattern>
      <filter id="SCENE-edge"><feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#3c3128" flood-opacity=".33"/></filter></defs>
    <path d="M0 28L75 15 77 20 96 15 101 19 113 14 126 89 118 108 131 144 0 160Z" fill="url(#SCENE-print)" filter="url(#SCENE-edge)"/>
    <path d="M261 225L247 217 263 210 253 205 267 178 260 161 274 139 262 124 400 109V225Z" fill="#a95844" filter="url(#SCENE-edge)"/>
    <path d="M76 179L91 174 127 159 169 150 198 142 219 120 306 119 323 102 333 110 311 131 254 142 219 163 183 166 127 179 95 194Z" fill="#514332" filter="url(#SCENE-edge)"/>
    <g filter="url(#SCENE-edge)">
      <path d="M109 79L142 91 176 94 191 99 212 105 245 100 232 126 204 148 180 152 162 140 147 117Z" fill="url(#SCENE-fabric)"/>
      <path d="M200 109L221 83 226 69 237 63 253 65 264 78 259 93 276 104 252 108 233 133 195 144Z" fill="#d38b37"/>
      <path d="M173 111L148 92 137 73 125 36 140 43 153 49 169 62 179 68 191 87 208 110 211 135 189 129Z" fill="url(#SCENE-print)"/>
      <path d="M258 79L286 88 260 93Z" fill="#3e4a4a"/>
      <circle cx="249" cy="79" r="3" fill="#352620"/>
    </g>`;

  scenes.pixel = () => `<g transform="scale(5)" shape-rendering="crispEdges">
    <path d="M0 0H80V45H0Z" fill="#333054"/>
    <path d="M0 10H80V18H0Z" fill="#5c4165"/><path d="M0 18H80V27H0Z" fill="#986372"/>
    <path d="M55 9H63V11H65V13H66V17H65V19H63V21H55V19H53V17H52V13H53V11H55Z" fill="#f8b77b"/>
    <path d="M6 8h1v1H6zM16 11h1v1h-1zM32 4h1v1h-1zM38 9h2v1h-2zM72 5h1v1h-1zM46 11h1v1h-1z" fill="#f6d0a0"/>
    <path d="M0 27H4V25H8V22H12V19H16V16H19V18H22V20H26V22H29V24H35V22H38V19H42V16H46V18H50V21H53V24H59V22H63V19H67V17H71V20H74V23H78V25H80V45H0Z" fill="#4c4b69"/>
    <path d="M0 31H8V29H14V27H22V30H30V32H46V30H55V28H63V26H73V28H80V45H0Z" fill="#2c434f"/>
    <path d="M0 37H13V35H30V37H44V35H55V34H80V45H0Z" fill="#203039"/>
    <path d="M52 45H26V43H30V41H36V39H41V38H47V40H50V42H52Z" fill="#555061"/>
    <path d="M8 22H10V25H12V28H14V31H16V34H10V40H8V34H2V31H4V28H6V25H8ZM70 23H72V26H74V29H76V33H78V36H72V41H70V36H64V33H66V29H68V26H70Z" fill="#252f41"/>
    <path d="M41 40H49V42H41Z" fill="#b67865"/><path d="M43 40V37H44V34H45V33H46V35H47V37H48V40Z" fill="#ec805b"/>
    <path d="M45 40V37H46V36H47V40Z" fill="#ffcd83"/><path d="M44 30h1v1h-1zM48 32h1v1h-1z" fill="#f7ab73"/>
    </g>`;

  scenes.halftone = () => `${rect('#f5e7c4')}
    <defs><pattern id="SCENE-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.65" fill="#a5326d"/></pattern>
      <pattern id="SCENE-dots-blue" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx="2" cy="2" r="1.4" fill="#247b8c"/></pattern></defs>
    <path d="M0 110L166 0H365L15 225H0Z" fill="url(#SCENE-dots-blue)" opacity=".49"/>
    <circle cx="233" cy="111" r="89" fill="#ebbbb9"/><circle cx="233" cy="111" r="89" fill="url(#SCENE-dots)" opacity=".69"/>
    <g transform="rotate(-8 194 122)" fill="none" stroke-width="5.3" stroke-linecap="round" stroke-linejoin="round">
      <g stroke="#2b879a" opacity=".83" transform="translate(-3 4)"><circle cx="120" cy="143" r="37"/><circle cx="263" cy="143" r="37"/><path d="M120 143L160 88 194 142H120L219 98 239 94 263 143M239 94L231 72 244 67M153 85H172"/></g>
      <g stroke="#722252"><circle cx="120" cy="143" r="37"/><circle cx="263" cy="143" r="37"/><path d="M120 143L160 88 194 142H120L219 98 239 94 263 143M239 94L231 72 244 67M153 85H172"/></g>
      <path d="M120 106V180M83 143H157M96 117L143 169M142 118L94 169M263 106V180M226 143H300M239 117L286 169M286 117L239 169" stroke="#5e3449" stroke-width=".9" opacity=".5"/><circle cx="194" cy="142" r="7" stroke="#752452" stroke-width="2.6"/>
    </g>`;

  scenes['art-deco'] = () => {
    const rays = Array.from({ length: 9 }, (_, i) => `<path d="M200 72L${132 + i * 17} ${i === 4 ? 35 : 36 + Math.abs(4 - i) * 6}"/>`).join('');
    return `${rect('#143031')}
      <defs><linearGradient id="SCENE-brass" x2="1" y2="1"><stop stop-color="#987749"/><stop offset=".47" stop-color="#f5d991"/><stop offset="1" stop-color="#b98548"/></linearGradient></defs>
      <g fill="none" stroke="url(#SCENE-brass)"><rect x="16" y="15" width="368" height="195" stroke-width="1"/><rect x="22" y="21" width="356" height="183" stroke-width=".6"/>
      <path d="M41 191V77H54V63H67V49H79V191M359 191V77H346V63H333V49H321V191M29 191H371M68 197H332" stroke-width="2"/>
      <path d="M94 191V89H113V75H132V62H149M306 191V89H287V75H268V62H251M132 60Q200 9 268 60" stroke-width="1.4"/>
      ${rays}<path d="M115 188V109H126V188M274 188V109H285V188M143 191V143Q143 117 164 107V191M257 191V143Q257 117 236 107V191M177 191V139Q177 122 200 111Q223 122 223 139V191M200 122V190" stroke-width="1.8"/>
      <path d="M40 117L58 99 76 117 58 135ZM324 117L342 99 360 117 342 135ZM55 146V182M61 146V182M339 146V182M345 146V182" stroke-width="1"/></g>
      <rect x="132" y="74" width="136" height="27" fill="#e7cb8a"/>
      <text x="200" y="92" fill="#1b3234" font-family="Georgia, serif" text-anchor="middle" font-size="12" letter-spacing="4">THEATRE</text>`;
  };

  scenes.bauhaus = () => `${rect('#eee5cd')}
    <path d="M30 25H370M30 196H370" stroke="#262622" stroke-width="1.5"/>
    <rect x="205" y="49" width="108" height="107" fill="#eab62e"/>
    <path d="M274 55H366V193H274Z" fill="#202725"/>
    <circle cx="220" cy="119" r="69" fill="#b8362e"/>
    <path d="M219 119A69 69 0 0 1 288 50V119Z" fill="#ebaa39"/>
    <path d="M258 156L327 90 366 156Z" fill="#315b82"/>
    <path d="M174 173L124 119 77 173Z" fill="#282925"/>
    <path d="M158 117H174V133H158Z" fill="#efe7d0"/>
    <text x="29" y="75" fill="#232521" font-family="Arial, sans-serif" font-weight="900" font-size="28" letter-spacing="-1.5">form</text>
    <text x="29" y="107" fill="#232521" font-family="Arial, sans-serif" font-weight="900" font-size="28" letter-spacing="-1.5">und farbe</text>
    <path d="M30 135H68M30 141H51" stroke="#232521" stroke-width="2"/>`;

  scenes.blueprint = () => `<defs><pattern id="SCENE-grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 16V0H16" fill="none" stroke="#719bc1" stroke-width=".55" opacity=".59"/></pattern></defs>
    ${rect('#17416c')}${rect('url(#SCENE-grid)')}
    <rect x="15" y="15" width="370" height="195" fill="none" stroke="#96c6e7" stroke-width=".7"/>
    <g fill="none" stroke="#d7edf8" stroke-width="1.35" stroke-linejoin="round">
      <path d="M97 104L128 56H183L217 104ZM97 104H217V110H97ZM151 110V171H163V110M136 171H178L188 183H126ZM145 56V47H166V56"/>
      <path d="M107 98H206M139 61L115 99M174 61L198 99M159 113V168" opacity=".55"/>
      <circle cx="295" cy="111" r="48"/><circle cx="295" cy="111" r="43" opacity=".6"/><circle cx="295" cy="111" r="12"/><circle cx="295" cy="111" r="4"/>
    </g>
    <g fill="none" stroke="#b4d9ef" stroke-width=".75"><path d="M68 50V182M63 55L68 50 73 55M63 177L68 182 73 177M68 50H119M68 182H121M97 192V201M217 192V201M97 196H217M103 192L97 196 103 200M211 192L217 196 211 200M244 111H346M295 60V162" stroke-dasharray="3 2"/>
      <path d="M247 175H343M247 171V180M343 171V180"/></g>
    <g fill="#e1eff8" font-family="Consolas, monospace" font-size="9"><text x="53" y="131" transform="rotate(-90 53 131)">320 mm</text><text x="139" y="193">240 mm</text><text x="280" y="189">TOP</text><text x="228" y="37" letter-spacing="1.2">DESK LAMP</text></g>`;

  let nextPreview = 0;
  window.renderStyle = ({ id }) => {
    const scene = Object.hasOwn(scenes, id) ? scenes[id]() : rect('#24242d');
    const prefix = `style-${++nextPreview}-`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 225" width="100%" height="100%" aria-hidden="true" focusable="false">${scene.replaceAll('SCENE-', prefix)}</svg>`;
  };
})();
