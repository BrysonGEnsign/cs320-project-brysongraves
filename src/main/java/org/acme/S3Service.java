package org.acme;

import jakarta.enterprise.context.ApplicationScoped;
import org.eclipse.microprofile.config.inject.ConfigProperty;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.ObjectCannedACL;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.util.UUID;

@ApplicationScoped
public class S3Service {

    // Quarkus will inject a fully-configured S3Client for us (no build() calls)
    private final S3Client s3;

    @ConfigProperty(name = "app.s3.bucket")
    String bucketName;

    @ConfigProperty(name = "app.aws.region")
    String awsRegion;

    public S3Service(S3Client s3) {
        this.s3 = s3;
    }

    /**
     * Upload a byte[] to S3 under a random key. Returns that key.
     */
    public String uploadFile(byte[] content, String contentType) {
        String key = "images/" + UUID.randomUUID();

        PutObjectRequest putReq = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(key)
                .contentType(contentType)
                .acl(ObjectCannedACL.PUBLIC_READ)
                .build();

        // Because Quarkus’s amazon-sdk-s3 extension has already wired up region/credentials,
        // we simply hand it our byte[] and let it do the work.
        s3.putObject(putReq, RequestBody.fromBytes(content));
        return key;
    }

    /**
     * Delete the object at the given key from S3.
     */
    public void deleteFile(String key) {
        DeleteObjectRequest delReq = DeleteObjectRequest.builder()
                .bucket(bucketName)
                .key(key)
                .build();
        s3.deleteObject(delReq);
    }

    /**
     * Build a public URL for the given S3 key.
     */
    public String getFileUrl(String key) {
        return String.format("https://%s.s3.%s.amazonaws.com/%s", bucketName, awsRegion, key);
    }
}
