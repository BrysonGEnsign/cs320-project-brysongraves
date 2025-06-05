package org.acme;

public class PhotoUploadRequest {
    public String name;
    public String album;
    public String fileType;
    public String base64Data;    // <-- match exactly the JSON “base64Data” field
}
