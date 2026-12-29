
package com.demo.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.demo.dto.LoginRequest;
import com.demo.dto.LoginResponse;
import com.demo.dto.RegistrationResponse;
import com.demo.entity.User;
import com.demo.entity.repo.UserRepo;
import com.demo.security.JWTService;

@Service
public class UserService {

    private final UserRepo urepo;
    private final PasswordEncoder passwordEncoder;
    private final JWTService jwtService;

    public UserService(
            UserRepo urepo,
            PasswordEncoder passwordEncoder,
            JWTService jwtService) {

        this.urepo = urepo;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public RegistrationResponse registerUser(User user) {

        if (urepo.findByMail(user.getMail()).isPresent()) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Email already registered"
            );
        }

        String encodedPassword =
                passwordEncoder.encode(user.getPassword());

        user.setPassword(encodedPassword);
        
        user.setRole("USER");

        User savedUser = urepo.save(user);

        return new RegistrationResponse(
            savedUser.getId(),
            savedUser.getName(),
            savedUser.getMail(),
            "Registration Successful"
        );
    }

    public LoginResponse loginUser(LoginRequest loginreq) {

        User user = urepo.findByMail(loginreq.getMail())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            ));

        if (!passwordEncoder.matches(
                loginreq.getPassword(),
                user.getPassword())) {

            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            );
        }

        // Generate JWT token
        String token = jwtService.generateToken(user.getMail());

        return new LoginResponse(
            user.getId(),
            user.getName(),
            user.getMail(),
            "Login Successful",
            token
        );
    }
}
