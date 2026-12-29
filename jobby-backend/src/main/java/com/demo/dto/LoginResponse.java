
package com.demo.dto;

import lombok.Data;

@Data
public class LoginResponse {

    private Long id;
    private String name;
    private String mail;
    private String message;
    private String token;

    public LoginResponse(
            Long id,
            String name,
            String mail,
            String message,
            String token) {

        this.id = id;
        this.name = name;
        this.mail = mail;
        this.message = message;
        this.token = token;
    }
}
