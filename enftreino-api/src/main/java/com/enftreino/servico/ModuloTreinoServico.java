package com.enftreino.servico;

import com.enftreino.modelo.ModuloTreino;
import java.util.List;

public class ModuloTreinoServico {

    public List<ModuloTreino> listarModulosDemonstrativos() {
        return List.of(
            new ModuloTreino("comunicacao", "Comunicação na prática", "Comunicação"),
            new ModuloTreino("checklist", "Passagem de plantão — Lista de verificação", "Checklist"),
            new ModuloTreino("simulacao", "Cenário fictício: Informação incompleta", "Simulação"),
            new ModuloTreino("questionario", "Questionário de revisão", "Avaliação formativa")
        );
    }
}