package com.backend.Backend.tablas.usuarios.controlador;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.usuarios.dto.AuthRequest;
import com.backend.Backend.tablas.usuarios.dto.AuthResponse;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.servicio.AuthServicio;
import com.backend.Backend.tablas.usuarios.servicio.JwtUtil;

@RestController
@RequestMapping("/auth")
public class AuthControlador {
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final AuthServicio authServicio;

    public AuthControlador(AuthenticationManager authenticationManager, JwtUtil jwtUtil, AuthServicio authServicio){
        this.authenticationManager=authenticationManager;
        this.jwtUtil=jwtUtil;
        this.authServicio=authServicio;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {

        Authentication auth = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.getUsername(),
                request.getPassword()
            )
        );

        UserDetails user = (UserDetails) auth.getPrincipal();

        String token = jwtUtil.generarToken(user);

        return ResponseEntity.ok(new AuthResponse(token));
    }

    @PostMapping("/registro")
    public ResponseEntity<?> register(@RequestBody Usuario usuario) {
        return ResponseEntity.ok(authServicio.registrarUsuario(usuario));
    }
}
