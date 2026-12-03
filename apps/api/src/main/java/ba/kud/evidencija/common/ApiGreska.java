package ba.kud.evidencija.common;

import java.time.Instant;
import java.util.Map;

/**
 * Jedinstven oblik greške koji frontend uvijek dobija.
 *
 * @param status  HTTP status (npr. 400)
 * @param poruka  poruka za korisnika, na našem jeziku
 * @param polja   greške po poljima forme (polje → poruka); prazno ako nisu u pitanju polja
 * @param vrijeme kada se greška desila
 */
public record ApiGreska(int status, String poruka, Map<String, String> polja, Instant vrijeme) {

    public static ApiGreska of(int status, String poruka) {
        return new ApiGreska(status, poruka, Map.of(), Instant.now());
    }

    public static ApiGreska of(int status, String poruka, Map<String, String> polja) {
        return new ApiGreska(status, poruka, polja, Instant.now());
    }
}
