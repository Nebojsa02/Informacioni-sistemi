# Flyway migracije

Svaka izmjena baze je novi SQL fajl u ovom folderu. Backend ih pri pokretanju
izvrši redom i zapamti koje je već izvršio (tabela `flyway_schema_history`).

## Naziv fajla
`V<broj>__opis.sql`: veliko V, broj, DVIJE donje crte, opis malim slovima.
Primjer: `V21__clanarina_dodaj_napomenu.sql`

## Brojevi po osobi (da se nikad ne poklope)

| Osoba                            | Brojevi |
|----------------------------------|---|
| zajednička osnova (početna šema) | V1 – V9 |
| Natasa                           | V10 – V19 |
| Dijana                           | V20 – V29 |
| Andjela                          | V30 – V39 |
| Mojsije                          | V40 – V49 |
| Nebojsa                          | V50 – V59 |

## Pravila
1. Već spojen (mergeovan) fajl se NIKAD ne mijenja. Ispravka ide kao nova migracija.
2. Nazivi tabela i kolona: mala slova, riječi odvojene donjom crtom.
3. Tabele se prave samo ovdje — nikad ručno u Workbench-u.
4. Ako backend javi grešku migracije: ne brišite red iz `flyway_schema_history`,
   javite se vlasniku baze.

`V1__pocetna_sema.sql` stiže kad šema baze bude konačna.
