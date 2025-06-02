// src/main/java/User/SubmitNameResource.java
package User;

import jakarta.transaction.Transactional;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.List;

@Path("/submit-name")
public class SubmitNameResource {

    @POST
    @Transactional
    @Consumes(MediaType.APPLICATION_JSON)
    public Response submitName(UserName user) {
        // 1) Check if the name is null or blank
        if (user.name == null || user.name.trim().isEmpty()) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("Please enter words for a username.")
                    .build();
        }

        // 2) Check if name Is correct. NO NAMES WITH SPACES
        if (user.name.contains(" ")) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("The username cannot contain spaces.")
                    .build();
        }

        // 3) Check if the name already exists in the database
        List<UserName> existing = UserName.find("name", user.name.trim()).list();
        if (!existing.isEmpty()) {
            return Response.status(Response.Status.CONFLICT)
                    .entity("I'm Sorry friend. That name was taken by one of the old ones.")
                    .build();
        }

        // 4) Persist the new username
        user.name = user.name.trim();
        user.persist();

        // 5) Return success message
        return Response.ok("Welcome, " + user.name + "! Your name has been stored and recorded for the ages...").build();
    }
}
