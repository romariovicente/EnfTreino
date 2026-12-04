import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { auth } from "./firebaseConfig.js";

const googleProvider = new GoogleAuthProvider();

export async function entrarComGoogle() {
  const resultado = await signInWithPopup(auth, googleProvider);
  return resultado.user;
}

export async function sairDaConta() {
  await signOut(auth);
}

export function observarUsuario(callback) {
  return onAuthStateChanged(auth, callback);
}