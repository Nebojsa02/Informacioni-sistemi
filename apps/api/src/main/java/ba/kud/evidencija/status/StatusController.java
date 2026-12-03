package ba.kud.evidencija.status;

import java.time.Instant;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Provjera da backend radi. Frontend ga koristi da zna je li server dostupan (online/offline).
 */
@RestController
@RequestMapping("/api/status")
public class StatusController {

    public record Status(String status, String aplikacija, Instant vrijeme) {}

    @GetMapping
    public Status status() {
        return new Status("OK", "KUD Evidencija", Instant.now());
    }
}
