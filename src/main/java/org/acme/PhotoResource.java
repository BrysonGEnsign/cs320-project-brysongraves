package org.acme;
// this one is where the magic happens for the crud oprations. Mostly im using it to get and list the things
// but it also handles creating and deleting from database

import jakarta.transaction.Transactional;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/photos")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class PhotoResource {

    // (1) DTO class for both create and update
    public static class PhotoRequest {
        public String title;
        public String body;
    }

    // GET /photos
    @GET
    public List<Photo> listAll() {
        return Photo.listAll();                 // Panache listAll()
    }

    // GET /photos/{id}
    @GET
    @Path("/{id}")
    public Photo getOne(@PathParam("id") Long id) {
        Photo photo = Photo.findById(id);
        if (photo == null) {
            throw new NotFoundException();       // Returns HTTP 404
        }
        return photo;
    }

    // POST /photos
    @POST
    @Transactional
    public Photo create(PhotoRequest request) {
        // Insist that both fields are non-null or else JPA will reject
        if (request.title == null || request.body == null) {
            throw new BadRequestException("title and body must be provided");
        }
        Photo photo = new Photo();
        photo.title = request.title;
        photo.body = request.body;
        photo.persist();                        // Saves into DB
        return photo;                           // Returns the persisted entity (including generated ID)
    }

    // PUT /photos/{id}
    @PUT
    @Path("/{id}")
    @Transactional
    public Photo update(@PathParam("id") Long id, PhotoRequest request) {
        Photo photo = Photo.findById(id);
        if (photo == null) {
            throw new NotFoundException();
        }
        if (request.title != null) {
            photo.title = request.title;
        }
        if (request.body != null) {
            photo.body = request.body;
        }
        // Panache will auto-flush on transaction commit, so no explicit `persist()` needed
        return photo;
    }

    // DELETE /photos/{id}
    @DELETE
    @Path("/{id}")
    @Transactional
    public void delete(@PathParam("id") Long id) {
        boolean deleted = Photo.deleteById(id);
        if (!deleted) {
            throw new NotFoundException();
        }
        // If successful, return HTTP 204 No Content by default (void response)
    }
}
