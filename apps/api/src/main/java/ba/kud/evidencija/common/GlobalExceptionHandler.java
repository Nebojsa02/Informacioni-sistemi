package ba.kud.evidencija.common;

import java.util.LinkedHashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

/**
 * Pretvara izuzetke u ApiGreska, da svaki endpoint vraća greške u istom obliku.
 *
 * U servisu napišite: throw new ResponseStatusException(HttpStatus.CONFLICT, "Sala je zauzeta");
 * a ovdje se to pretvori u odgovor koji frontend zna prikazati.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    /** Neispravan unos iz forme (@NotBlank, @Size …): poruka za svako polje. */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<ApiGreska> neispravanUnos(MethodArgumentNotValidException e) {
        Map<String, String> polja = new LinkedHashMap<>();
        e.getBindingResult().getFieldErrors()
            .forEach(g -> polja.putIfAbsent(g.getField(), g.getDefaultMessage()));
        return ResponseEntity.badRequest()
            .body(ApiGreska.of(400, "Provjerite unesene podatke.", polja));
    }

    /** Poslovne greške iz servisa (404 ne postoji, 409 sala zauzeta …). */
    @ExceptionHandler(ResponseStatusException.class)
    ResponseEntity<ApiGreska> poslovnaGreska(ResponseStatusException e) {
        int status = e.getStatusCode().value();
        String poruka = e.getReason() != null ? e.getReason() : "Zahtjev nije moguće izvršiti.";
        return ResponseEntity.status(status).body(ApiGreska.of(status, poruka));
    }

    /** Sve ostalo: zapiše se u log, a korisnik dobija opštu poruku bez detalja iz koda. */
    @ExceptionHandler(Exception.class)
    ResponseEntity<ApiGreska> neocekivanaGreska(Exception e) {
        log.error("Neočekivana greška", e);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(ApiGreska.of(500, "Došlo je do greške na serveru. Pokušajte ponovo."));
    }
}
