import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";
import { db } from "./firebaseConfig.js";

export async function salvarRegistroEstudo(uid, registro) {
  if (!uid) {
    throw new Error("Usuario nao autenticado para salvar historico.");
  }

  const refColecao = collection(db, "usuarios", uid, "historicoEstudos");
  const docRef = await addDoc(refColecao, {
    modulo: registro.modulo ?? "Modulo Demonstrativo",
    topico: registro.topico ?? "Simulacao Ficticia",
    pontuacao: registro.pontuacao ?? 0,
    observacao: registro.observacao ?? "Registro educativo ficticio",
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