import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";
import { db } from "./firebaseConfig.js";

function normalizarPontuacao(valor) {
  const numero = Number(valor);
  if (!Number.isFinite(numero) || numero < 0) {
    return 0;
  }
  return numero;
}

export function prepararRegistroEstudo(registro = {}) {
  const origem = registro && typeof registro === "object" ? registro : {};
  const modulo = String(origem.modulo ?? "").trim() || "Modulo Demonstrativo";
  const topico = String(origem.topico ?? "").trim() || "Simulacao Ficticia";
  const observacao = String(origem.observacao ?? "").trim() || "Registro educativo ficticio";

  return {
    modulo,
    topico,
    pontuacao: normalizarPontuacao(origem.pontuacao),
    observacao
  };
}

export async function salvarRegistroEstudo(uid, registro = {}) {
  if (!uid) {
    throw new Error("Usuario nao autenticado para salvar historico.");
  }

  const dadosNormalizados = prepararRegistroEstudo(registro);
  const refColecao = collection(db, "usuarios", uid, "historicoEstudos");
  const docRef = await addDoc(refColecao, {
    ...dadosNormalizados,
    criadoEm: serverTimestamp()
  });

  return docRef.id;
}

export async function listarHistoricoEstudos(uid) {
  if (!uid) {
    return [];
  }

  const refColecao = collection(db, "usuarios", uid, "historicoEstudos");
  const consulta = query(refColecao, orderBy("criadoEm", "desc"));
  const snapshot = await getDocs(consulta);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data()
  }));
}