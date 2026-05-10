# Proiect 4 – Sortarea Numelor
Aplicație web pentru sortarea alfabetică a numelor, realizată cu Node.js + Express.

## Pornire rapidă (Windows)

### 1. Instalează Node.js
Descarcă versiunea **LTS** de la [nodejs.org](https://nodejs.org) și instalează-o. Repornește calculatorul după instalare.

### 2. Instalează dependențele
Deschide Command Prompt în folderul proiectului și rulează:
```
npm install
```

### 3. Pornește serverul
```
node server.js
```

### 4. Deschide aplicația
Mergi în browser la: **http://localhost:3000**

---

## Comenzi disponibile

| Comandă | Efect |
|---|---|
| `node server.js` | Pornește serverul web |
| `npm start` | Pornește serverul web folosind scriptul din `package.json` |

## API REST

| Metodă | Rută | Descriere |
|---|---|---|
| POST | `/api/sort` | Sortează o listă de nume |
| POST | `/api/save` | Salvează rezultatul într-un fișier `.txt` |
| GET | `/api/files` | Listează fișierele salvate |
| GET | `/api/files/:name` | Citește conținutul unui fișier salvat |

## Structura proiectului

```
proiect4-miruna/
├── server.js          # Server Express (backend)
├── src/
│   ├── nameUtils.js   # Funcții pure: parseName, sortNames, formatOutput
│   └── fileManager.js # Gestionare fișiere output
├── public/
│   ├── index.html     # Interfața web
│   ├── style.css      # Stiluri CSS3 responsive
│   └── app.js         # Logică client
```

## Pentru prezentare

Pentru o explicație pas cu pas pe Windows, întrebări posibile de la profesor și un rezumat pentru începători, vezi [GHID_PREZENTARE_WINDOWS.md](GHID_PREZENTARE_WINDOWS.md).

> **Detalii complete:** vezi [TUTORIAL.md](TUTORIAL.md)
