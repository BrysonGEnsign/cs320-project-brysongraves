package org.acme;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;

// Wrapper class for the POST request
class Person {
    private String first;
    private String last;

    public String getFirst() {
        return first;
    }

    public void setFirst(String first) {
        this.first = first;
    }

    public String getLast() {
        return last;
    }

    public void setLast(String last) {
        this.last = last;
    }
}

@Path("/hello")
public class GreetingResource {

    @GET
    @Produces(MediaType.TEXT_PLAIN)
    public String hello() {
        return "Hello RESTEasy";
    }

    // GET endpoint with a path parameter
    @GET
    @Path("/personalized/{name}")
    @Produces(MediaType.TEXT_PLAIN)
    public String personalizedHello(@PathParam("name") String name) {
        return "Hello, " + name + "! Welcome to Quarkus. You shall Love it here. I demand it :)";
    }

    // POST endpoint that receives JSON
    @POST
    @Path("/personalized")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.TEXT_PLAIN)
    public String personalizedHelloPost(Person p) {
        return "Hello, " + p.getFirst() + " " + p.getLast() + "! This was a POST request.";
    }
}
