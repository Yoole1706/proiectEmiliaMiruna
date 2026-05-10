# Ghid de prezentare pe Windows

Acest ghid este scris pentru un student incepator. Scopul lui este sa te ajute sa rulezi proiectul pe Windows, sa intelegi ce face fiecare parte importanta si sa poti raspunde la intrebarile profesorului.

## 1. Ce spui pe scurt despre proiect

Proiectul este o aplicatie web pentru sortarea alfabetica a numelor. Utilizatorul introduce nume in formatul `Nume, Prenume`, aplicatia le sorteaza dupa numele de familie, apoi dupa prenume, iar rezultatul poate fi afisat, salvat pe server sau descarcat ca fisier `.txt`.

O formulare simpla pentru inceputul prezentarii:

> "Am realizat o aplicatie web cu Node.js si Express care sorteaza o lista de nume. Interfata este facuta cu HTML, CSS si JavaScript, iar serverul primeste lista printr-un API REST, o valideaza, o sorteaza si poate salva rezultatul intr-un fisier text."

## 2. Cum rulezi proiectul pe Windows

### Instalare initiala

1. Instaleaza Node.js LTS de pe `https://nodejs.org`.
2. Repornește calculatorul dupa instalare.
3. Deschide folderul proiectului in File Explorer.
4. Click in bara de adresa din File Explorer, scrie `cmd` si apasa Enter.
5. In Command Prompt ruleaza:

```bat
npm install
```

Aceasta comanda instaleaza pachetele din `package.json`, cum ar fi Express.

### Pornirea aplicatiei

In acelasi Command Prompt:

```bat
node server.js
```

Daca totul este corect, apare:

```text
Server pornit pe http://localhost:3000
```

Apoi deschide in browser:

```text
http://localhost:3000
```

Pentru oprire, revino in Command Prompt si apasa `Ctrl + C`.

## 3. Ce fisiere trebuie sa intelegi

### `server.js`

Acesta porneste serverul Express si defineste rutele API:

- `POST /api/sort`: primeste lista de nume si returneaza lista sortata.
- `POST /api/save`: salveaza rezultatul intr-un fisier `.txt`.
- `GET /api/files`: listeaza fisierele salvate.
- `GET /api/files/:name`: citeste continutul unui fisier salvat.

Ideea principala: browserul trimite cereri catre server, iar serverul raspunde cu JSON sau text.

### `src/nameUtils.js`

Aici este logica principala a proiectului:

- `parseName(raw)`: verifica si imparte un nume in `last` si `first`.
- `sortNames(names)`: sorteaza lista dupa nume de familie, apoi dupa prenume.
- `formatOutput(names, sorted)`: creeaza textul final care se afiseaza sau se salveaza.

Aceasta este partea cea mai importanta de explicat, pentru ca aici se rezolva cerinta de sortare.

### `src/fileManager.js`

Acest fisier se ocupa de folderul `output/`:

- creeaza folderul daca lipseste;
- salveaza fisiere `.txt`;
- listeaza fisierele salvate;
- citeste un fisier salvat.

### `public/index.html`, `public/style.css`, `public/app.js`

Acestea formeaza interfata din browser:

- `index.html`: structura paginii;
- `style.css`: aspectul vizual;
- `app.js`: reactia la click-uri, input-uri si comunicarea cu serverul prin `fetch`.

## 4. Explicatia algoritmului de sortare

Aplicatia primeste nume in forma:

```text
Jones, Chris
Jones, Aaron
Johnson, Jim
```

Pentru fiecare rand, `parseName` separa textul in doua parti:

```javascript
{ last: 'Jones', first: 'Chris' }
```

Apoi `sortNames` compara mai intai `last`:

- daca numele de familie sunt diferite, decide ordinea dupa ele;
- daca numele de familie sunt identice, compara `first`.

De aceea `Jones, Aaron` apare inainte de `Jones, Chris`.

## 5. Ce sa arati in demo

1. Porneste serverul cu `node server.js`.
2. Deschide `http://localhost:3000`.
3. Apasa `Incarca exemple`.
4. Apasa `Sorteaza`.
5. Arata ca rezultatul este sortat.
6. Apasa `Salveaza fisier`.
7. Arata lista de fisiere salvate.

## 6. Intrebari posibile de la profesor

**De ce folosesti Node.js?**  
Pentru ca Node.js permite rularea codului JavaScript pe server si poate salva fisiere pe calculator.

**Ce este Express?**  
Express este o biblioteca pentru Node.js care simplifica definirea rutelor HTTP, cum ar fi `/api/sort`.

**Ce este un API REST?**  
Este o metoda standard prin care frontend-ul comunica cu backend-ul. In acest proiect, browserul trimite lista la server prin `POST /api/sort`.

**De ce folosesti `localeCompare`?**  
Pentru sortare alfabetica mai corecta decat operatorii `<` si `>`, mai ales cand exista litere speciale sau diferente intre litere mari si mici.

**De ce folosesti `[...names]` inainte de `.sort()`?**  
Pentru ca `.sort()` modifica lista originala. Cu `[...names]` se face o copie, iar functia devine mai sigura si mai usor de testat.

**Ce se intampla daca numele nu are virgula?**  
`parseName` arunca o eroare, iar serverul trimite un raspuns de eroare catre browser.

## 7. Ce trebuie sa poti demonstra la prezentare

La prezentare este important sa arati ca intelegi proiectul si ca il poti rula fara probleme. Pregateste-te sa explici pe scurt:

- cum pornesti serverul cu `node server.js`;
- cum deschizi aplicatia la `http://localhost:3000`;
- cum introduci nume in formatul `Nume, Prenume`;
- cum se face sortarea dupa nume de familie si apoi dupa prenume;
- ce rol au fisierele `server.js`, `src/nameUtils.js`, `src/fileManager.js` si `public/app.js`;
- cum verifici manual fluxul principal din interfata.

Pentru prezentare conteaza mai mult sa poti demonstra:

- ca stii sa pornesti proiectul;
- ca intelegi rolul fisierelor principale;
- ca poti explica algoritmul de sortare;
- ca poti raspunde la intrebari simple despre frontend, backend si API.

## 8. Ce fisiere sunt importante pentru rulare

Pentru rulare pe Windows, proiectul are nevoie in principal de:

- `package.json`
- `package-lock.json`
- `server.js`
- `src/`
- `public/`

Foldere precum `node_modules/` si `output/` pot fi regenerate local:

- `node_modules/` apare dupa `npm install`;
- `output/` apare dupa salvarea rezultatelor din aplicatie.
