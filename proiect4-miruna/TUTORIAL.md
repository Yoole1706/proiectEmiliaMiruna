# Tutorial complet – Proiect 4: Sortarea Numelor
> **Pentru cine este acest tutorial?**  
> Pentru studenți la început de drum cu programarea web. Nu se presupune nicio cunoștință anterioară despre Node.js sau servere. Urmărind pașii de mai jos vei putea instala, rula și înțelege proiectul, apoi îl vei putea prezenta cu încredere.

---

## Cuprins
1. [Ce face aplicația?](#1-ce-face-aplicația)
2. [Tehnologii folosite – explicat simplu](#2-tehnologii-folosite--explicat-simplu)
3. [Structura fișierelor](#3-structura-fișierelor)
4. [Instalare pe Windows (pas cu pas)](#4-instalare-pe-windows-pas-cu-pas)
5. [Cum pornești aplicația](#5-cum-pornești-aplicația)
6. [Cum folosești aplicația](#6-cum-folosești-aplicația)
7. [Cum funcționează codul – explicat pe înțelesul tuturor](#7-cum-funcționează-codul--explicat-pe-înțelesul-tuturor)
8. [Erori frecvente și soluții](#8-erori-frecvente-și-soluții)
9. [Cum prezinți proiectul la profesor](#9-cum-prezinți-proiectul-la-profesor)
10. [Cum personalizezi proiectul ca să reflecte munca ta](#10-cum-personalizezi-proiectul-ca-să-reflecte-munca-ta)

---

## 1. Ce face aplicația?

Aplicația primește o listă de **nume de persoane** în formatul `Nume, Prenume` (de exemplu `Jones, Chris`) și le **sortează alfabetic** – mai întâi după numele de familie, apoi după prenume în caz de egalitate.

Rezultatul poate fi:
- afișat pe ecran
- salvat ca fișier `.txt` pe server
- descărcat direct în browser

**Exemplu concret:**

| Intrare (ordine aleatoare) | Ieșire (sortată) |
|---|---|
| Ling, Mai | Johnson, Jim |
| Johnson, Jim | Jones, Aaron |
| Zarnecki, Sabrina | Jones, Chris |
| Jones, Chris | Ling, Mai |
| Jones, Aaron | Swift, Geoffrey |
| Swift, Geoffrey | Xiong, Fong |
| Xiong, Fong | Zarnecki, Sabrina |

Fișierul de ieșire arată astfel:
```
Lista contine 7 nume
_ _ _ _ _ _ _ _ _ _ _
Johnson, Jim
Jones, Aaron
Jones, Chris
Ling, Mai
Swift, Geoffrey
Xiong, Fong
Zarnecki, Sabrina
```

---

## 2. Tehnologii folosite – explicat simplu

### Node.js
**Ce este?** Node.js îți permite să rulezi JavaScript nu doar în browser, ci și pe calculator (pe server). Înainte de Node.js, JavaScript putea rula doar în Chrome/Firefox/etc.

**De ce îl folosim?** Cerința spune „folosiți Node.js". El ne permite să creăm un server care salvează fișiere pe disc.

### Express
**Ce este?** Express este o bibliotecă (un pachet de cod scris de alții) care simplifică crearea unui server web în Node.js.

**Analogie:** Dacă Node.js este motorul unei mașini, Express este volanul și pedalele – îl face mai ușor de controlat.

### HTML5 / CSS3 / JavaScript
Sunt cele trei limbaje ale oricărui site web:
- **HTML** = structura paginii (butoane, texte, formulare)
- **CSS** = aspectul vizual (culori, fonturi, layout)
- **JavaScript** = comportamentul (ce se întâmplă când apeși un buton)

### REST API
**Ce este?** API-ul este un „meniu" pe care serverul îl pune la dispoziție. Frontend-ul (pagina web) comandă de la acest meniu.

**Exemplu concret:** Când apeși butonul „Sortează", pagina web trimite o comandă la server: „Sortează-mi lista asta de nume". Serverul o sortează și trimite răspunsul înapoi.

---

## 3. Structura fișierelor

```
proiect4-miruna/
│
├── server.js              ← Serverul principal (Express)
├── package.json           ← Lista de dependențe și comenzi npm
│
├── src/
│   ├── nameUtils.js       ← Funcțiile de sortare și formatare
│   └── fileManager.js     ← Salvarea/citirea fișierelor pe disc
│
├── public/                ← Fișiere trimise direct browserului
│   ├── index.html         ← Pagina principală
│   ├── style.css          ← Stilurile vizuale
│   └── app.js             ← Logica clientului (JavaScript în browser)
│
└── output/                ← Fișierele .txt salvate de aplicație
```

**Regulă simplă de reținut:**
- Tot ce e în `public/` rulează **în browser** (pe calculatorul utilizatorului)
- Tot ce e în `src/` și `server.js` rulează **pe server** (pe calculatorul tău, când pornești `node server.js`)

---

## 4. Instalare pe Windows (pas cu pas)

### Pasul 1 – Instalează Node.js

1. Deschide browserul și mergi la **nodejs.org**
2. Apasă butonul verde **„LTS"** (Long Term Support – versiunea stabilă)
3. Rulează fișierul `.msi` descărcat și urmează pașii instalatorului (Next → Next → Install)
4. **Repornește calculatorul** după instalare

**Verificare:** Deschide Command Prompt (`Win + R`, scrie `cmd`, apasă Enter) și rulează:
```
node --version
npm --version
```
Dacă vezi versiuni (ex. `v20.11.0`), instalarea a reușit.

### Pasul 2 – Deschide folderul proiectului în Command Prompt

Metoda cea mai simplă pe Windows:
1. Deschide folderul `proiect4-miruna` în File Explorer
2. Apasă bara de adresă (sus, unde scrie calea folderului)
3. Scrie `cmd` și apasă Enter
4. Se va deschide Command Prompt direct în folderul proiectului ✓

### Pasul 3 – Instalează dependențele

În Command Prompt, scrie:
```
npm install
```

Această comandă citește fișierul `package.json` și descarcă automat Express și celelalte biblioteci necesare. Va apărea un folder nou numit `node_modules/` – acesta conține tot codul descărcat.

> ⚠️ **Atenție:** `node_modules/` poate avea sute de MB. Nu îl trimite prin email sau Teams – se regenerează cu `npm install`.

---

## 5. Cum pornești aplicația

În Command Prompt (din folderul proiectului):
```
node server.js
```

Vei vedea mesajul:
```
Server pornit pe http://localhost:3000
```

Deschide browserul (Chrome, Edge etc.) și accesează:
```
http://localhost:3000
```

Aplicația este acum funcțională!

**Pentru a opri serverul:** apasă `Ctrl + C` în Command Prompt.

> 💡 **Ce înseamnă `localhost:3000`?**  
> `localhost` înseamnă „calculatorul meu". `3000` este portul – ca un număr de apartament. Serverul „stă" la adresa 3000 și așteaptă cereri.

---

## 6. Cum folosești aplicația

### Adăugare un singur nume
1. Asigură-te că ești pe tab-ul **„Un nume"**
2. Scrie un nume în formatul `Nume, Prenume` (ex. `Pop, Ion`)
3. Apasă **„Adaugă"** sau tasta Enter

### Adăugare mai multor nume odată
1. Apasă tab-ul **„Mai multe"**
2. Scrie sau lipește mai multe nume, câte unul pe linie:
   ```
   Jones, Chris
   Smith, Anna
   Pop, Ion
   ```
3. Apasă **„Adaugă toate"** (sau `Ctrl+Enter`)

### Încărcare exemple din cerință
Apasă butonul **„Încarcă exemple"** – vor apărea automat cele 7 nume din cerința proiectului.

### Sortare
Apasă **„Sortează"** – rezultatul apare în panoul din dreapta în formatul cerut.

### Salvare fișier
- **„Salvează fișier"** – salvează pe server (în folderul `output/`)
- **„Descarcă .txt"** – descarcă direct în browser

---

## 7. Cum funcționează codul – explicat pe înțelesul tuturor

### 7.1 Funcția de sortare (`src/nameUtils.js`)

```javascript
function sortNames(names) {
  return [...names].sort((a, b) => {
    const pa = parseName(a);  // { last: 'Jones', first: 'Chris' }
    const pb = parseName(b);  // { last: 'Jones', first: 'Aaron' }

    const lastCmp = pa.last.localeCompare(pb.last, 'ro', { sensitivity: 'base' });
    if (lastCmp !== 0) return lastCmp;          // sortează după nume de familie
    return pa.first.localeCompare(pb.first, 'ro', { sensitivity: 'base' }); // dacă egale, după prenume
  });
}
```

**Pas cu pas:**
1. `[...names]` – face o **copie** a listei (nu modificăm lista originală)
2. `.sort(...)` – sortează copia
3. `localeCompare` – compară două șiruri alfabetic, respectând diacriticele limbii române
4. Dacă `lastCmp !== 0` înseamnă că numele de familie sunt diferite → sortăm după ele
5. Dacă sunt egale (ex. ambele „Jones") → sortăm după prenume

**De ce `[...names]` și nu direct `names`?**  
Dacă scriem `names.sort(...)`, lista originală se modifică. Aceasta ar fi o „surpriză" pentru cel care apelează funcția. Funcțiile bune nu modifică datele primite (principiu din programarea funcțională).

### 7.2 Cum comunică browserul cu serverul

Când apeși „Sortează" în browser, `app.js` face:
```javascript
const res = await fetch('/api/sort', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ names: state.names }),
});
```

**Tradus în română:** „Trimite o cerere la adresa `/api/sort`, cu metoda POST, și trimite datele ca JSON."

Serverul primește cererea în `server.js`:
```javascript
app.post('/api/sort', (req, res) => {
  const { names } = req.body;   // extrage lista din cerere
  const sorted = sortNames(names);
  res.json({ sorted, content }); // trimite răspunsul
});
```

**Analogie:** Este ca și cum ai suna la un restaurant (browserul face o cerere), restaurantul prepară mâncarea (serverul sortează), și ți-o aduce înapoi (răspunsul).

### 7.3 Starea aplicației (obiectul `state`)

```javascript
const state = {
  names:         [],  // lista introdusă de utilizator
  sorted:        [],  // rezultatul sortării
  formattedText: '',  // textul final
};
```

Toată informația importantă este centralizată în `state`. Când ceva se schimbă (ex. se adaugă un nume), se actualizează `state` și apoi se re-randează UI-ul. Aceasta este paradigma **reactivă** menționată în cerință.

### 7.4 Paradigmele de programare folosite (important pentru prezentare!)

Cerința proiectului oferă bonus pentru folosirea paradigmelor. Iată cum sunt prezente în proiect:

| Paradigmă | Unde apare | Explicație simplă |
|---|---|---|
| **Funcțională** | `sortNames`, `formatOutput`, `parseName` în `nameUtils.js` | Funcții pure: același input produce mereu același output, fără efecte secundare |
| **Obiectuală** | Obiectul `state` în `app.js` | Date și comportament grupate împreună |
| **Reactivă** | `renderNameList()` apelat la orice schimbare | UI-ul se actualizează automat când se schimbă starea |

---

## 8. Erori frecvente și soluții

### ❌ `node` nu este recunoscut ca o comandă internă
**Cauză:** Node.js nu e instalat sau nu e în PATH.  
**Soluție:** Reinstalează Node.js de la nodejs.org și repornește calculatorul.

### ❌ `Cannot find module 'express'`
**Cauză:** Nu ai rulat `npm install`.  
**Soluție:** Rulează `npm install` în folderul proiectului.

### ❌ `Error: listen EADDRINUSE :::3000`
**Cauză:** Portul 3000 e deja folosit (ai pornit serverul de două ori).  
**Soluție:** Închide toate ferestrele Command Prompt și pornește din nou.

### ❌ Pagina nu se încarcă în browser
**Cauză:** Serverul nu e pornit.  
**Soluție:** Verifică că în Command Prompt scrie „Server pornit pe http://localhost:3000" și accesează exact acea adresă.

### ❌ Format invalid la adăugare nume
**Cauză:** Ai scris `Ion Pop` în loc de `Pop, Ion`.  
**Soluție:** Formatul obligatoriu este `NumeFamilie, Prenume` (virgulă după numele de familie).

---

## 9. Cum prezinți proiectul la profesor

### Structura prezentării (15 minute)

**Minutele 1-2: Introducere**
> „Proiectul 4 rezolvă problema sortării alfabetice a numelor. Aplicația permite introducerea de nume în format «Nume, Prenume», le sortează și afișează sau salvează rezultatul."

**Minutele 3-4: Demonstrație live**
1. Pornește serverul: `node server.js`
2. Deschide `http://localhost:3000` în browser
3. Apasă „Încarcă exemple" → „Sortează" → arată rezultatul
4. Apasă „Salvează fișier" → arată că apare în secțiunea „Fișiere Salvate"
5. Arată tab-ul „Mai multe" – lipești mai multe nume odată

**Minutele 5-8: Explicarea codului**

Deschide fișierele și explică pe scurt:

- **`src/nameUtils.js`**: „Aici sunt funcțiile pure de sortare. `sortNames` face o copie a listei și o sortează cu `localeCompare`, care respectă alfabetul românesc."
- **`server.js`**: „Acesta e serverul Express. Are 4 rute: sortare, salvare, listare și citire fișiere."
- **`public/app.js`**: „Acesta e clientul. Starea e centralizată în obiectul `state`. Când se schimbă ceva, `renderNameList()` actualizează automat interfața – paradigma reactivă."

**Minutele 11-13: Paradigme și cerințe**

Menționează explicit:
- ✅ HTML5 validat (validator.w3.org)
- ✅ CSS3 responsiv (flexbox, custom properties)
- ✅ Node.js + Express pentru backend
- ✅ Fișiere salvate ca `.txt` (cerința proiectului)
- ✅ Programare funcțională, obiectuală și reactivă (bonus +2p)
- ✅ Numărul de nume nu e hardcodat (cerința de constrângeri)

**Minutele 14-15: Întrebări**

Întrebări posibile și răspunsuri pregătite:

**„De ce folosești `localeCompare` și nu `<` sau `>`?"**  
> „Operatorii `<` și `>` compară după codul ASCII al caracterelor, ceea ce dă rezultate greșite pentru litere accentuate (ș, ț, ă etc.). `localeCompare` respectă regulile alfabetice ale limbii specificate."

**„Ce se întâmplă dacă serverul nu e pornit?"**  
> „Aplicația are un fallback: sortarea se face local în browser, fără server. Salvarea fișierului nu funcționează fără server, dar sortarea și descărcarea da."

**„Ce este un API REST?"**  
> „Este o convenție pentru comunicarea între client și server prin HTTP. Folosim POST pentru a trimite date (sortare, salvare) și GET pentru a cere date (lista fișierelor)."

**„De ce `[...names]` în funcția de sortare?"**  
> „Operatorul spread creează o copie superficială a array-ului. Dacă am sorta direct `names`, am modifica lista originală – efectul de bord ar putea crea bug-uri greu de detectat. Funcțiile pure nu modifică datele primite."

---

## 10. Cum personalizezi proiectul ca să reflecte munca ta

Scopul modificărilor nu este să ascunzi cum a fost creat proiectul, ci să îl înțelegi, să îl ajustezi la stilul tău și să poți demonstra că ai lucrat efectiv pe el. Un proiect personalizat corect este mai ușor de prezentat deoarece poți explica de ce există fiecare schimbare.

### 11.1 Începe cu modificări mici, dar reale

Nu schimba nume de variabile la întâmplare. Alege modificări pe care le poți explica:

| Zonă | Ce poți modifica | De ce merită |
|---|---|---|
| Interfață | culori, spațiere, titluri, texte de pe butoane | arată că ai adaptat aplicația la preferințele tale |
| Exemple | lista implicită din `DEFAULT_NAMES` | poți folosi nume românești sau exemple din cerința ta |
| Validare | mesaje de eroare mai clare | demonstrează că te-ai gândit la utilizator |
| Funcționalitate | editarea unui nume deja introdus | este o îmbunătățire utilă și ușor de explicat |
| Documentație | README cu pașii tăi de rulare | te ajută la prezentare |

### 11.2 Modificări recomandate în proiectul acesta

#### A. Personalizează exemplele din aplicație

În `public/app.js`, lista implicită este:

```javascript
const DEFAULT_NAMES = [
  'Ling, Mai',
  'Johnson, Jim',
  'Zarnecki, Sabrina',
  'Jones, Chris',
  'Jones, Aaron',
  'Swift, Geoffrey',
  'Xiong, Fong',
];
```

O poți adapta cu nume românești, păstrând formatul `Nume, Prenume`:

```javascript
const DEFAULT_NAMES = [
  'Popescu, Ana',
  'Ionescu, Mihai',
  'Dumitrescu, Elena',
  'Popescu, Andrei',
  'Stan, Ioana',
  'Georgescu, Radu',
  'Marin, Alina',
];
```

După această schimbare, pornește aplicația și verifică în browser că butonul „Încarcă exemple” afișează lista nouă.

#### B. Adaugă o funcție simplă: editarea unui nume

În prezent poți adăuga și șterge nume. O îmbunătățire naturală ar fi un buton `Editează` lângă fiecare nume:

1. în `renderNameList()`, adaugi un buton nou lângă butonul de ștergere;
2. la click, pui numele în input;
3. după confirmare, înlocuiești elementul din `state.names`;
4. apelezi `renderNameList()` și `resetOutput()`.

Această modificare este bună pentru prezentare deoarece arată că înțelegi cum funcționează starea aplicației (`state`) și randarea interfeței.

#### C. Îmbunătățește validarea numelor

Acum aplicația verifică doar dacă există virgulă și text înainte/după virgulă. Poți face validarea mai strictă:

- respinge nume cu cifre, de exemplu `Popescu2, Ana`;
- acceptă diacritice românești;
- afișează un mesaj diferit pentru „lipsește prenumele” și „lipsește numele de familie”.

Exemplu de comportament pe care îl poți adăuga:

```text
Input: Popescu,
Mesaj: Prenumele lipsește. Folosește formatul "Nume, Prenume".
```

#### D. Verifică manual după fiecare modificare

Dacă modifici logica din `src/nameUtils.js`, verifică aplicația cu exemple concrete:

```text
Popescu, Ana
Ionescu, Mihai
Popescu, Andrei
```

Rezultatul corect trebuie să fie:

```text
Ionescu, Mihai
Popescu, Ana
Popescu, Andrei
```

Nu este suficient să schimbi interfața. Verifică și partea importantă: algoritmul de sortare.

### 11.3 Curățenie normală înainte de predare

Aceste lucruri sunt normale înainte de predarea unui proiect:

- șterge fișierele generate din `output/` dacă sunt doar rezultate de probă;
- nu include `node_modules/` într-o arhivă, pentru că se regenerează cu `npm install`;
- păstrează `package.json`, `package-lock.json`, `server.js`, `src/`, `public/`, `README.md` și acest tutorial;
- pornește aplicația cu `node server.js` și verifică manual fluxul principal.

Nu șterge fișiere utile din aplicație fără să verifici că proiectul pornește în continuare. Este mai important să fie coerent și funcțional.

### 11.4 Cum îți notezi contribuțiile

Adaugă în `README.md` o secțiune scurtă, de exemplu:

```markdown
## Modificări personale

- Am schimbat lista de exemple cu nume românești.
- Am îmbunătățit mesajele de validare pentru input invalid.
- Am verificat sortarea manual cu nume care au același nume de familie.
- Am verificat rularea pe Windows cu `node server.js`.
```

Această secțiune te ajută să vorbești clar la prezentare: nu trebuie să memorezi tot codul, ci să explici schimbările importante și motivul lor.

### 11.5 Ce să eviți înainte de predare

Evită următoarele probleme tehnice:

- să redenumești variabile fără să verifici unde mai sunt folosite;
- să ștergi fișiere necesare pentru pornirea aplicației;
- să modifici formatul de output fără să verifici salvarea și descărcarea;
- să complici codul cu funcții care nu sunt folosite;
- să predai proiectul fără să pornești aplicația și să testezi manual fluxul principal.

În prezentare, concentrează-te pe ce poți demonstra concret: pornirea serverului, folosirea interfeței, algoritmul de sortare și rutele API.

### 11.6 Ghid rapid pentru Windows și prezentare

Dacă proiectul va fi rulat doar pe Windows, folosește și pașii din [GHID_PREZENTARE_WINDOWS.md](GHID_PREZENTARE_WINDOWS.md). Acolo sunt adunate într-un format mai scurt:

- comenzile exacte pentru Command Prompt;
- fișierele pe care trebuie să le înțelegi;
- o explicație simplă a algoritmului de sortare;
- un plan de demo pentru profesor;
- întrebări posibile și răspunsuri pregătite.

> **Ideea principală:** personalizează proiectul prin schimbări pe care le înțelegi și le poți apăra tehnic.
