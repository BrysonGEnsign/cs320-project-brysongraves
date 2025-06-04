package org.acme;

public class PhotoUploadRequest {
    public String name;
    public String album;
    public String fileType;
    public long fileSize;
    public byte[] file;

    // ✅ This is what your Resource is expecting
    public String base64Data;
}
