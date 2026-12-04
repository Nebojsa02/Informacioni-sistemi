## Struktura

| Folder | Sadržaj |
|---|---|
| `apps/api/` | Backend: Spring Boot (Java), MySQL, Flyway migracije |
| `apps/mobile/` | Frontend: React Native (Expo), objavljuje se kao PWA |
| `db/kreiraj-bazu.sql` | Pravi lokalnu bazu i korisnika — pokreće se JEDNOM |
| `.github/` | CI, šabloni za PR i issue, CODEOWNERS, Dependabot |

## Kako početi

### 1. Instalirajte

| Program | Verzija |
|---|---|
| Node.js | **26 LTS** (ista kod svih!) |

Maven NE instalirate — projekat ima `mvnw` koji ga sam skine.

### 2. Klonirajte repo
IntelliJ → **File → New → Project from Version Control** → `https://github.com/Nebojsa02/Informacioni-sistemi.git`.
Na pitanje „Add files to Git?“ za `.idea` fajlove → **Don't Add**.

### 3. Baza (samo prvi put)
MySQL Workbench (kao root) → **File → Open SQL Script** → `db/kreiraj-bazu.sql` → munja.
Zadnji red mora pokazati verziju **8.0.x**, `utf8mb4`, `utf8mb4_0900_ai_ci` i `1`.
**Tabele ne pravite ručno** — pravi ih backend iz migracija.

### 4. Backend
- IntelliJ: desni klik na `apps/api/pom.xml` → **Add as Maven Project**
- Pokretanje: zelena strelica u `ApiApplication.java`
- Provjera: http://localhost:8080/api/status → `"status":"OK"`
- **Dokumentacija API-ja (Swagger):** http://localhost:8080/swagger-ui.html
  Ovdje su SVI endpointi, sami se pojave kad neko napravi kontroler.
  Isprobavanje: klik na endpoint → **Try it out** → **Execute**. Postman nije potreban.
- Testovi (terminal):
  ```
  cd apps\api
  .\mvnw.cmd test
  ```

Drugačija MySQL lozinka? NE mijenjajte `application.yaml` — u IntelliJ-u:
Run → Edit Configurations → Environment variables → `DB_USER=...;DB_PASSWORD=...`

### 5. Frontend
```
cd apps\mobile
npm install
npm run web
```
Otvara http://localhost:8081. Prijava je za sada probna (bira se uloga).
Oznaka „Server: OK“ na početnoj = frontend vidi backend.

## Gdje pokrećem koju komandu

| Folder u terminalu | Komande |
|---|---|
| `D:\...\Informacioni-sistemi` | `git ...` |
| `...\apps\api` | `.\mvnw.cmd ...` |
| `...\apps\mobile` | `npm ...`, `npx expo ...` |

## Svaki dan

Naziv grane: `<ime>/<kratak-naziv-taska>` — mala slova, bez naših slova, crtice umjesto razmaka
(npr. `nebojsa/kreiranje-termina`, `andjela/obavjestenja`).

```
git checkout main
git pull                                       # 1. najnovije stanje
git checkout -b nebojsa/kreiranje-termina      # 2. nova grana za ovaj task
                                               # 3. radite, commit često
git add .
git commit -m "Provjera zauzetosti sale"
git push -u origin nebojsa/kreiranje-termina   # 4. push
```

5. GitHub: **Compare & pull request** → popunite checklistu i `Closes #<broj issue-a>` → **Create pull request**
6. Sačekajte zeleni CI i odobrenje kolege → **Squash and merge** → **Delete branch**
7. Lokalno: `git checkout main`, `git pull`, `git branch -d <grana>`

Ako grana živi duže od dana: svako jutro na svojoj grani `git pull origin main`.

## Pravila tima

1. **Jedan task (slučaj upotrebe) = jedan issue = jedna grana = jedan PR.** Nikad direktno na `main`.
2. **Svoj modul u svojim fajlovima:**
   - ekran: `apps/mobile/src/app/(app)/<modul>.tsx` (šablon: `termini.tsx`)
   - probni podaci: `apps/mobile/src/mock/<modul>.ts`
   - backend: paket `ba.kud.evidencija.<modul>`
   - u `src/moduli.ts` mijenjate SAMO svoj red (`spreman: true`)
3. **Migracije:** samo brojevi iz svog opsega; spojena migracija se nikad ne mijenja.
   Detalji: `apps/api/src/main/resources/db/migration/README.md`

   | Osoba | Brojevi |
   |---|---|
   | Natasa | V10–V19 |
   | Dijana | V20–V29 |
   | Andjela | V30–V39 |
   | Mojsije | V40–V49 |
   | Nebojsa | V50–V59 |

4. **Uloge:** ekran omotajte u `<Zasticeno dozvola="...">`, dugmad u `<Can dozvola="...">`.
   Dozvole se dodaju samo u `src/auth/dozvole.ts` (uz odobrenje vlasnika).
5. **Backend greške:** u servisu `throw new ResponseStatusException(HttpStatus.CONFLICT, "Sala je zauzeta")`.
6. **API pozivi** samo kroz `src/api/`, nikad `fetch` direktno iz ekrana.
7. **Expo paketi:** `npx expo install <paket>`, nikad `npm install`.
8. **`package-lock.json` se ne spaja ručno:** kod konflikta uzmite verziju sa `main` i pokrenite `npm install`.
9. **Tekstovi u aplikaciji** su na ijekavici.
10. **API se isprobava preko Swaggera.** Prije PR-a otvorite Swagger i provjerite da vaš endpoint radi.
11. **Crveni CI se ne spaja.** Otvorite log na PR-u (tab Checks), popravite i ponovo push.

## Česti problemi

| Problem | Rješenje |
|---|---|
| `npm error ENOENT ... package.json` | Niste u `apps\mobile` |
| IntelliJ: `No implementation for ArtifactHandlerManager` | Settings → Build Tools → Maven → Maven home path: **Bundled (Maven 3)** → Reload |
| IntelliJ crveni Spring importe | Maven tab → Reload All Maven Projects; ako ne pomogne: File → Invalidate Caches |
| `Access denied for user 'kud_app'` | Pokrenite `db/kreiraj-bazu.sql` |
| `Communications link failure` | MySQL ne radi: Services → MySQL80 → Start |
| `Port 8080 was already in use` | Backend već radi — zaustavite ga (crveni kvadrat) |
| Backend: `Migration checksum mismatch` | Promijenjena već izvršena migracija. U Workbench-u `DROP DATABASE kud; DROP DATABASE kud_test;` → pokrenite `db/kreiraj-bazu.sql` → pokrenite backend |
| PR: „This branch has conflicts“ | Dugme **Update branch** na PR-u; ako ne može: lokalno na svojoj grani `git pull origin main`, riješite konflikt, push |
| IntelliJ nudi „Run npm install“ | Ignorišite; pakete instalirajte iz terminala |
| CI pada sa `Permission denied` za `mvnw` | `git update-index --chmod=+x apps/api/mvnw` |
