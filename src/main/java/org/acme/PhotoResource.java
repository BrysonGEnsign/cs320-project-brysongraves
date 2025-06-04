package org.acme;

import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.*;
import java.io.ByteArrayInputStream;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Path("/photos")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class PhotoResource {

    @Inject
    S3Service s3Service;

    @Context
    UriInfo uriInfo;

    /**
     * Create a new photo.
     *
     * Request JSON must include:
     * {
     *   "name": "MyPhoto",
     *   "album": "Vacation2025",
     *   "fileType": "image/png",
     *   "base64Data": "<Base64-encoded image bytes>"
     * }
     */
    @POST
    @Transactional
    public Response createPhoto(PhotoUploadRequest request) {
        // 1) Validate required fields
        if (request.name == null || request.name.isBlank()
                || request.album == null || request.album.isBlank()
                || request.fileType == null || request.fileType.isBlank()
                || request.base64Data == null || request.base64Data.isBlank()) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(Map.of("error", "name, album, fileType, and base64Data are required"))
                    .build();
        }

        // 2) Decode Base64 into bytes
        byte[] fileBytes;
        try {
            fileBytes = Base64.getDecoder().decode(request.base64Data);
        } catch (IllegalArgumentException ex) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(Map.of("error", "base64Data is not valid Base64"))
                    .build();
        }

        // 3) Upload to S3
        ByteArrayInputStream stream = new ByteArrayInputStream(fileBytes);
        String key = s3Service.uploadFile(stream, fileBytes.length, request.fileType);        String url = s3Service.getFileUrl(key);

        // 4) Persist in DB
        Photo photo = new Photo(request.name.trim(), request.album.trim(), key, url);
        photo.persist();

        // 5) Build response DTO
        PhotoResponse dto = new PhotoResponse();
        dto.id = photo.id;
        dto.name = photo.name;
        dto.album = photo.album;
        dto.url = photo.url;
        dto.createdAt = photo.createdAt;

        // 6) Return 201 Created
        UriBuilder builder = uriInfo.getAbsolutePathBuilder().path(photo.id.toString());
        return Response.created(builder.build()).entity(dto).build();
    }

    /**
     * List all photos.
     * GET /photos
     */
    @GET
    public List<PhotoResponse> listAllPhotos() {
        return Photo.<Photo>listAll().stream().map(photo -> {
            PhotoResponse dto = new PhotoResponse();
            dto.id = photo.id;
            dto.name = photo.name;
            dto.album = photo.album;
            dto.url = photo.url;
            dto.createdAt = photo.createdAt;
            return dto;
        }).collect(Collectors.toList());
    }

    /**
     * Get one photo by ID.
     * GET /photos/{id}
     */
    @GET
    @Path("/{id}")
    public Response getPhotoById(@PathParam("id") Long id) {
        Photo photo = Photo.findById(id);
        if (photo == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        PhotoResponse dto = new PhotoResponse();
        dto.id = photo.id;
        dto.name = photo.name;
        dto.album = photo.album;
        dto.url = photo.url;
        dto.createdAt = photo.createdAt;
        return Response.ok(dto).build();
    }

    /**
     * Update photo metadata (name and/or album).
     * PUT /photos/{id}
     * Body: { "name": "...", "album": "..." }
     */
    @PUT
    @Path("/{id}")
    @Transactional
    public Response updatePhoto(
            @PathParam("id") Long id,
            PhotoUpdateRequest req
    ) {
        Photo photo = Photo.findById(id);
        if (photo == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        if (req.name != null && !req.name.isBlank()) {
            photo.name = req.name.trim();
        }
        if (req.album != null && !req.album.isBlank()) {
            photo.album = req.album.trim();
        }
        PhotoResponse dto = new PhotoResponse();
        dto.id = photo.id;
        dto.name = photo.name;
        dto.album = photo.album;
        dto.url = photo.url;
        dto.createdAt = photo.createdAt;
        return Response.ok(dto).build();
    }

    /**
     * Delete a photo (metadata + S3 file).
     * DELETE /photos/{id}
     */
    @DELETE
    @Path("/{id}")
    @Transactional
    public Response deletePhoto(@PathParam("id") Long id) {
        Photo photo = Photo.findById(id);
        if (photo == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        s3Service.deleteFile(photo.s3Key);
        photo.delete();
        return Response.noContent().build();
    }
}
