import { createContext } from "react";
import { Usuario } from "../modelos/Usuario";

export interface ContextoUsuarioType {
  usuario: Usuario;
  depositar: () => void;
  transferir: (monto: number, descripcion: string) => boolean;
}

const ContextoUsuario = createContext<ContextoUsuarioType>({
  usuario: { nombre: "Karin", saldo: 0, transacciones: [] },
  depositar: () => {},
  transferir: () => false,
});

export default ContextoUsuario;

