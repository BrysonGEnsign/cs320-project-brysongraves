package org.acme;

import io.quarkus.hibernate.orm.panache.PanacheEntity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;

@Entity
public class Photo extends PanacheEntity {
    // PanacheEntity already provides: public Long id;

    @Column(length = 255, nullable = false)
    public String title;

    // “body” can hold a larger amount of text—adjust length as needed
    @Column(length = 10_000, nullable = false)
    public String body;
}
