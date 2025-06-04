package org.acme;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "photos")
public class Photo extends PanacheEntityBase {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(nullable = false)
    public String name;

    @Column(nullable = false)
    public String album;

    @Column(nullable = false, unique = true)
    public String s3Key;

    @Column(nullable = false)
    public String url;

    @Column(nullable = false)
    public Instant createdAt;

    public Photo() { }

    public Photo(String name, String album, String s3Key, String url) {
        this.name = name;
        this.album = album;
        this.s3Key = s3Key;
        this.url = url;
        this.createdAt = Instant.now();
    }
}
