package com.backend.Backend.tablas.categorias.controlador;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.categorias.dto.CategoriaDto;
import com.backend.Backend.tablas.categorias.entidad.Categoria;
import com.backend.Backend.tablas.categorias.servicio.CategoriaServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class CategoriaControlador {
    private final CategoriaServicioImpl categoriaServicio;

    public CategoriaControlador(CategoriaServicioImpl categoriaServicio){
        this.categoriaServicio=categoriaServicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/categorias")
    public List<CategoriaDto> listarTodasLasCategorias() {
        return categoriaServicio.obtenerTodasLasCategorias();
    }

    @GetMapping("/categorias/{id}")
    public ResponseEntity<Categoria> obtenerCategoriaPorId(@PathVariable Long id) {
        return ResponseEntity.ok(categoriaServicio.obtenerCategoriaPorId(id));
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/categorias")
    public Categoria guardarCategoria(@RequestBody Categoria categoria) {
        return categoriaServicio.guardarCategoria(categoria);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @PutMapping("/categorias/{id}")
    public ResponseEntity<Categoria> actualizarCategoria(@PathVariable Long id,@RequestBody Categoria detallesCategoria) {
        Categoria categoriaActualizada =categoriaServicio.actualizarCategoria(id, detallesCategoria);
        
        return ResponseEntity.ok(categoriaActualizada);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @DeleteMapping("/categorias/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarCategoria(@PathVariable Long id) {
        categoriaServicio.eliminarCategoria(id);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}