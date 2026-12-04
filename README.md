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
| JDK | **21** ili novija |
| Node.js | **26 LTS** (ista kod svih!) |
| MySQL | **8.0.41** |

Kod kloniranja repozitorijuma: Na pitanje „Add files to Git?“ za `.idea` fajlove → **Don't Add**.

### 2. Baza (samo prvi put)
MySQL Workbench (kao root) → **File → Open SQL Script** → `db/kreiraj-bazu.sql` → munja.
Zadnji red mora pokazati: `8.0.41 | utf8mb4 | utf8mb4_0900_ai_ci | 1`.
**Tabele ne pravite ručno** — pravi ih backend iz migracija.

### 3. Backend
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

### 4. Frontend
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

## Pravila tima

1. **Jedan slučaj upotrebe = jedan issue = jedna grana = jedan PR.**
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
10. **API se isprobava preko Swaggera.** Prije PR-a otvorite Swagger i provjerite da vaš
    endpoint radi.

## Česti problemi

| Problem | Rješenje |
|---|---|
| `npm error ENOENT ... package.json` | Niste u `apps\mobile` |
| IntelliJ: `No implementation for ArtifactHandlerManager` | Settings → Build Tools → Maven → Maven home path: **Bundled (Maven 3)** → Reload |
| IntelliJ crveni Spring importe | Maven tab → Reload All Maven Projects; ako ne pomogne: File → Invalidate Caches |
| `Access denied for user 'kud_app'` | Pokrenite `db/kreiraj-bazu.sql` |
| `Communications link failure` | MySQL ne radi: Services → MySQL80 → Start |
| `Port 8080 was already in use` | Backend već radi — zaustavite ga (crveni kvadrat) |
| IntelliJ nudi „Run npm install“ | Ignorišite; pakete instalirajte iz terminala |
| CI pada sa `Permission denied` za `mvnw` | `git update-index --chmod=+x apps/api/mvnw` |
