
package com.demo.service;

import java.util.Map;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

@Service
public class CcbpJobService {

    private final RestTemplate restTemplate = new RestTemplate();

    private static final String CCBP_LOGIN_URL =
            "https://apis.ccbp.in/login";

    private static final String CCBP_JOBS_URL =
            "https://apis.ccbp.in/jobs";

    public String getCcbpToken() {

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, String> credentials = Map.of(
                "username", "rahul",
                "password", "rahul@2021"
        );

        HttpEntity<Map<String, String>> request =
                new HttpEntity<>(credentials, headers);

        Map response = restTemplate.postForObject(
                CCBP_LOGIN_URL,
                request,
                Map.class
        );

        if (response == null || response.get("jwt_token") == null) {
            throw new RuntimeException("CCBP login failed");
        }

        return response.get("jwt_token").toString();
    }

    // Get all jobs with search and filters
    public String getAllJobs(
            String employmentType,
            String minimumPackage,
            String search
    ) {

        String token = getCcbpToken();

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);

        HttpEntity<Void> request = new HttpEntity<>(headers);

        UriComponentsBuilder builder =
                UriComponentsBuilder.fromUriString(CCBP_JOBS_URL);

        if (employmentType != null && !employmentType.isBlank()) {
            builder.queryParam("employment_type", employmentType);
        }

        if (minimumPackage != null && !minimumPackage.isBlank()) {
            builder.queryParam("minimum_package", minimumPackage);
        }

        if (search != null && !search.isBlank()) {
            builder.queryParam("search", search);
        }

        return restTemplate.exchange(
                builder.build().encode().toUri(),
                HttpMethod.GET,
                request,
                String.class
        ).getBody();
    }

    // Get individual job details
    public String getJobDetails(String id) {

        String token = getCcbpToken();

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);

        HttpEntity<Void> request = new HttpEntity<>(headers);

        return restTemplate.exchange(
                CCBP_JOBS_URL + "/" + id,
                HttpMethod.GET,
                request,
                String.class
        ).getBody();
    }
}
