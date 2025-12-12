package com.example.blog_app.exceptions;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ResourceNotFoundExcetion extends RuntimeException {
    String resourcename;
    String fieldName;
    Long fieldValue;
    public ResourceNotFoundExcetion(String resourceName, String fieldName,long fieldValue){
        super(String.format("%s not found with %s : %s",resourceName,fieldName,fieldValue));
        this.resourcename=resourceName;
        this.fieldName = fieldName;
        this.fieldValue = fieldValue;
    }


}
