package com.enftreino.modelo;

public class ModuloTreino {

    private final String id;
    private final String titulo;
    private final String categoria;

    public ModuloTreino(String id, String titulo, String categoria) {
        this.id = id;
        this.titulo = titulo;
        this.categoria = categoria;
    }

    public String getId() {
        return id;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getCategoria() {
        return categoria;
    }
}