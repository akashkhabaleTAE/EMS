package com.ems.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.Instant;

@RestControllerAdvice
public class GlobalExceptionHandler {
    /*
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<?> handlerResourceNotFoundException(ResourceNotFoundException ex) {
        Map<String, Boolean> responseMap = new HashMap<>();
        responseMap.put(ex.getMessage(), Boolean.TRUE);
        return new ResponseEntity<>(responseMap, HttpStatus.NOT_FOUND);
    }*/

    @ExceptionHandler(ResourceNotFoundException.class)
    public ProblemDetail handlerResourceNotFound(ResourceNotFoundException ex){
        ProblemDetail problemDetail = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        problemDetail.setTitle("Resource Not Found!");
        problemDetail.setProperty("timeStamp", Instant.now());
        return problemDetail;
    }

    @ExceptionHandler(Exception.class)
    public ProblemDetail handlerGlobalException(Exception ex){
        ProblemDetail problemDetail = ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR,ex.getMessage());
        problemDetail.setTitle("Exception: something went wrong!");
        problemDetail.setProperty("timeStamp",Instant.now());
        return problemDetail;
    }

}
