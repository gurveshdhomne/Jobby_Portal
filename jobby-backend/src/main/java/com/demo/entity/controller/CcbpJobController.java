
package com.demo.entity.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.HttpStatusCodeException;

import com.demo.service.CcbpJobService;

@RestController
@RequestMapping("/api/ccbp")
public class CcbpJobController {

    private final CcbpJobService ccbpJobService;

    public CcbpJobController(CcbpJobService ccbpJobService) {
        this.ccbpJobService = ccbpJobService;
    }

    @GetMapping("/jobs")
	public ResponseEntity<String> getAllJobs(
	        @RequestParam(required = false) String employment_type,
	        @RequestParam(required = false) String minimum_package,
	        @RequestParam(required = false) String search) {

	    String jobs = ccbpJobService.getAllJobs(
	            employment_type,
	            minimum_package,
	            search
	    );

	    return ResponseEntity.ok(jobs);
	}
    
    @GetMapping("/jobs/{id}")
    public ResponseEntity<String> getJobDetails(@PathVariable String id) {
        String job = ccbpJobService.getJobDetails(id);
        return ResponseEntity.ok(job);
    }
}
