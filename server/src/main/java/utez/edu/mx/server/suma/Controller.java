package utez.edu.mx.server.suma;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/pre-exam/")
public class Controller {
    @PostMapping()
    public double suma(@RequestBody Operacion ope){
        return ope.getVal1() + ope.getVal2();
    }
}
