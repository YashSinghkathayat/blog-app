package com.example.blog_app.service.Impl;

import com.example.blog_app.entity.Category;
import com.example.blog_app.exceptions.ResourceNotFoundExcetion;
import com.example.blog_app.payloads.CategoryDto;
import com.example.blog_app.repository.CategoryRepo;
import com.example.blog_app.service.CategoryService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
@Service
public class CategoryServiceImple implements CategoryService {
    @Autowired
    private  CategoryRepo categoryRepo;
    @Autowired
    private ModelMapper modelMapper;

    public CategoryServiceImple() {
        super();
    }

    @Override
    public CategoryDto createCategory(CategoryDto categoryDto) {
        Category cat =this.modelMapper.map(categoryDto,Category.class);
        Category addedCat=this.categoryRepo.save(cat);
        return this.modelMapper.map(addedCat,CategoryDto.class);
    }

    @Override
    public CategoryDto updateCategory(CategoryDto categoryDto, Integer categoryId) {
        Category cat =  this.categoryRepo.findById(categoryId).orElseThrow(() -> new ResourceNotFoundExcetion("Category","category Id",categoryId));
        cat.setCategoryTitle(categoryDto.getCategoryTitle());
        cat.setCategoryDescription(categoryDto.getCategoryDescription());
        Category updatecat = this.categoryRepo.save(cat);

        return this.modelMapper.map(updatecat,CategoryDto.class);
    }

    @Override
    public void deleteCategory(Integer categoryId) {
        Category cat=this.categoryRepo.findById(categoryId).orElseThrow(()-> new ResourceNotFoundExcetion("Category","category id",categoryId));
        this.categoryRepo.delete(cat);

    }

    @Override
    public CategoryDto getCategory(Integer categoryId) {
        Category cat = this.categoryRepo.findById(categoryId).orElseThrow(()-> new ResourceNotFoundExcetion("category","category id",categoryId));

        return this.modelMapper.map(cat,CategoryDto.class);
    }

    @Override
    public List<CategoryDto> getCategories() {
        List<Category> categories= this.categoryRepo.findAll();
        List<CategoryDto> catDtos = categories.stream().map((cat)->this.modelMapper.map(cat,CategoryDto.class)).collect((Collectors.toList()));
        return catDtos;
    }
}
