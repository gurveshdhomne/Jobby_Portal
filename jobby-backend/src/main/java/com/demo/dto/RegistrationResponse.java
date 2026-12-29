package com.demo.dto;

import lombok.Data;

@Data
public class RegistrationResponse {
    private Long id;
    private String name;
    private String mail;
    private String message;
    
    public RegistrationResponse(Long id , String name , String mail , String message) {
    	this.id = id;
    	this.name = name;
    	this.mail = mail;
    	this.message = message;
    }
    
    
}
