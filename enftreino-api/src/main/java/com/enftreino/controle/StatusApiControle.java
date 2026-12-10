package com.enftreino.controle;

import com.enftreino.configuracao.ConfiguracaoEducativa;
import com.enftreino.modelo.ModuloTreino;
import com.enftreino.servico.ModuloTreinoServico;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public class StatusApiControle {

    private final ConfiguracaoEducativa configuracao = new ConfiguracaoEducativa();
    private final ModuloTreinoServico moduloServico = new ModuloTreinoServico();

    public Map<String, Object> obterResumoDemonstrativo() {
        List<ModuloTreino> modulos = moduloServico.listarModulosDemonstrativos();
        Map<String, Object> resposta = new LinkedHashMap<>();
        resposta.put("projeto", "EnfTreino");
        resposta.put("modo", "demonstrativo-educativo");
        resposta.put("avisoEducativo", configuracao.obterAvisoEducativo());
        resposta.put("diretrizIA", ModuloTreinoServico.DIRETRIZ_IA_EDUCATIVA);
        resposta.put("totalModulos", modulos.size());
        resposta.put("modulos", modulos);
        return resposta;
    }

    public Optional<ModuloTreino> consultarModuloPorId(String id) {
        return moduloServico.buscarModuloPorId(id);
    }
}