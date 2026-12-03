package ba.kud.evidencija.status;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;

import ba.kud.evidencija.config.SecurityConfig;

/**
 * Primjer testa kontrolera. Ne treba mu baza: @WebMvcTest pokreće samo web sloj.
 * Kopirajte ovaj obrazac za svoje kontrolere.
 */
@WebMvcTest(StatusController.class)
@Import(SecurityConfig.class)
class StatusControllerTest {

    @Autowired
    MockMvc mvc;

    @Test
    void statusJeJavanIVracaOk() throws Exception {
        mvc.perform(get("/api/status"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("OK"));
    }

    @Test
    void ostaloTraziPrijavu() throws Exception {
        mvc.perform(get("/api/nesto-zasticeno"))
            .andExpect(status().isUnauthorized());
    }
}
