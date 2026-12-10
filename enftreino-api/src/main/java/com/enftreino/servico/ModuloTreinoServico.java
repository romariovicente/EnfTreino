package com.enftreino.servico;

import com.enftreino.modelo.ModuloTreino;
import java.util.List;
import java.util.Optional;

public class ModuloTreinoServico {

    public static final String DIRETRIZ_IA_EDUCATIVA =
        "EnfTreino I.A destina-se exclusivamente ao apoio teórico em cenários fictícios, "
        + "sem prescrição, diagnóstico ou inserção de dados reais de pacientes.";

    public List<ModuloTreino> listarModulosDemonstrativos() {
        return List.of(
            new ModuloTreino("comunicacao", "Comunicação na prática", "Comunicação"),
            new ModuloTreino("checklist", "Passagem de plantão — Lista de verificação", "Checklist"),
            new ModuloTreino("simulacao", "Cenário fictício: Informação incompleta", "Simulação"),
            new ModuloTreino("questionario", "Questionário de revisão", "Avaliação formativa")
        );
    }

    public Optional<ModuloTreino> buscarModuloPorId(String id) {
        if (id == null || id.isBlank()) {
            return Optional.empty();
        }
        String idLimpo = id.trim().toLowerCase();
        return listarModulosDemonstrativos()
            .stream()
            .filter(modulo -> modulo.getId().equalsIgnoreCase(idLimpo))
            .findFirst();
    }
}