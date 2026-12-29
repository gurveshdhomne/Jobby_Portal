
package com.demo.entity.controller;

import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ProfileController {

    @GetMapping("/profile")
    public Map<String, String> getProfile(Authentication authentication) {

        String mail = authentication.getName();

        return Map.of(
            "message", "Profile accessed successfully",
            "mail", mail
        );
    }
    
    @GetMapping("/user/dashboard")
    public Map<String, String> userDashboard(Authentication authentication) {
        return Map.of(
            "message", "Welcome to User Dashboard",
            "mail", authentication.getName(),
            "role", "USER"
        );
    }
    
    @GetMapping("/admin/dashboard")
    public Map<String, String> adminDashboard(Authentication authentication) {
        return Map.of(
            "message", "Welcome to Admin Dashboard",
            "mail", authentication.getName(),
            "role", "ADMIN"
        );
    }
}
