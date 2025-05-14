package User;

import jakarta.transaction.Transactional;
import jakarta.ws.rs.*;

import User.UserName;
import jakarta.ws.rs.core.MediaType;

@Path("/user")
public class UserNameResource {

    // Create
    @POST
    @Path("/{name}")
    @Produces(MediaType.TEXT_PLAIN)
    @Transactional
    public String createUser(@PathParam("name") String name) {
        UserName userName = new UserName(name);
        userName.persist();
        return "Hello " + name + "! I have taken your name and stored it within my servers.";
    }

    @GET
    @Produces(MediaType.TEXT_PLAIN)
    public String getNames() {
        // Retrieve & list all names from the database
        return UserName.listAll().toString();
    }

    @PATCH
    @Path("/{id}")
    @Produces(MediaType.TEXT_PLAIN)
    @Transactional
    public String updateName(@PathParam("id") String id, String newName) {
        UserName userName = UserName.findById(id); // Find user by ID
        String oldName = userName.name;            // Save old name
        userName.name = newName;                   // Update to new name
        return "I shall make a note of this, '" + oldName + "' has been updated to '" + newName + "' in the Servers.";
    }
    @DELETE
    @Path("/{id}")
    @Produces(MediaType.TEXT_PLAIN)
    @Transactional
    public String deleteName(@PathParam("id") String id) {
        UserName userName = UserName.findById(id);  // Find the user by ID
        userName.delete();                          // Delete the user from DB
        return userName.name + " has been removed from the servers I shall no longer retain,any information of," + userName.name;
    }

}
