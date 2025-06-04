package org.acme;

/**
 * Used by PUT /photos/{id} to update name and/or album.
 */
public class PhotoUpdateRequest {
    public String name;
    public String album;
}
