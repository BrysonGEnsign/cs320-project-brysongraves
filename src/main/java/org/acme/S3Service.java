package org.acme;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.eclipse.microprofile.config.inject.ConfigProperty;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.ObjectCannedACL;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.InputStream;
import java.util.UUID;

@ApplicationScoped
public class S3Service {

    @Inject
    S3Client s3;

    @ConfigProperty(name = "quarkus.s3.bucket.name")
    String bucketName;

    @ConfigProperty(name = "quarkus.s3.aws.region")
    String awsRegion;

    /**
     * Uploads the given InputStream to S3 under a random key, returns that key.
     */
    public String uploadFile(InputStream input, long contentLength, String contentType) {
        String key = "images/" + UUID.randomUUID();

        PutObjectRequest putReq = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(key)
                .contentLength(contentLength)
                .contentType(contentType)
                .acl(ObjectCannedACL.PUBLIC_READ)
                .build();

        s3.putObject(putReq, RequestBody.fromInputStream(input, contentLength));
        return key;
    }

    /**
     * Deletes the object at the given key from S3.
     */
    public void deleteFile(String key) {
        DeleteObjectRequest delReq = DeleteObjectRequest.builder()
                .bucket(bucketName)
                .key(key)
                .build();
        s3.deleteObject(delReq);
    }

    /**
     * Builds a public URL for the given S3 key.
     */
    public String getFileUrl(String key) {
        return String.format("https://%s.s3.%s.amazonaws.com/%s", bucketName, awsRegion, key);
    }
}
