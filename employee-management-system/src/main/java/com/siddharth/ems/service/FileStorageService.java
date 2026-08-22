package com.siddharth.ems.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import java.nio.file.StandardCopyOption;

import java.util.UUID;


@Service
public class FileStorageService {

    @Value("${file.upload-dir}")
    private String uploadDir;


    // =========================================================
    // UPLOAD FILE
    // =========================================================

    public String uploadFile(
            MultipartFile file) {

        try {

            if (file == null ||
                    file.isEmpty()) {

                throw new RuntimeException(
                        "File is empty."
                );
            }


            Path uploadPath =
                    Paths.get(uploadDir);


            if (!Files.exists(uploadPath)) {

                Files.createDirectories(
                        uploadPath
                );
            }


            String originalFileName =
                    file.getOriginalFilename();


            if (originalFileName == null ||
                    originalFileName.isBlank()) {

                originalFileName =
                        "profile-photo";
            }


            String fileName =
                    UUID.randomUUID()
                            + "_"
                            + originalFileName;


            Path filePath =
                    uploadPath.resolve(fileName);


            Files.copy(
                    file.getInputStream(),
                    filePath,
                    StandardCopyOption.REPLACE_EXISTING
            );


            return fileName;


        } catch (IOException e) {

            throw new RuntimeException(
                    "Could not upload file.",
                    e
            );
        }
    }


    // =========================================================
    // GET FILE
    // =========================================================

    public byte[] getFile(
            String fileName) {

        try {

            Path filePath =
                    Paths.get(uploadDir)
                            .resolve(fileName)
                            .normalize();


            if (!Files.exists(filePath)) {

                throw new RuntimeException(
                        "File not found: "
                                + fileName
                );
            }


            return Files.readAllBytes(
                    filePath
            );


        } catch (IOException e) {

            throw new RuntimeException(
                    "Could not read file.",
                    e
            );
        }
    }


    // =========================================================
    // GET CONTENT TYPE
    // =========================================================

    public String getContentType(
            String fileName) {

        try {

            Path filePath =
                    Paths.get(uploadDir)
                            .resolve(fileName)
                            .normalize();


            String contentType =
                    Files.probeContentType(
                            filePath
                    );


            if (contentType != null) {

                return contentType;
            }


            // Default image type
            if (fileName.toLowerCase()
                    .endsWith(".png")) {

                return "image/png";
            }


            if (fileName.toLowerCase()
                    .endsWith(".jpg") ||
                    fileName.toLowerCase()
                            .endsWith(".jpeg")) {

                return "image/jpeg";
            }


            if (fileName.toLowerCase()
                    .endsWith(".gif")) {

                return "image/gif";
            }


            if (fileName.toLowerCase()
                    .endsWith(".webp")) {

                return "image/webp";
            }


            return "application/octet-stream";


        } catch (IOException e) {

            return "application/octet-stream";
        }
    }
}