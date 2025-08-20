import React, { useState } from "react";
import ContextoUsuario from "./ContextoUsuario";
import { Usuario } from "../modelos/Usuario";

interface Props {
  children: React.ReactNode;
}

const UsuarioProvider = ({ children }: Props) => {
  const [usuario, setUsuario] = useState<Usuario>({
    nombre: "Karin",
    saldo: 10000,
    transacciones: [],
  });

  const depositar = () => {
    const nuevoSaldo = usuario.saldo + 500;
    setUsuario({
      ...usuario,
      saldo: nuevoSaldo,
      transacciones: [
        { tipo: "Depósito", monto: 500, nuevoSaldo },
        ...usuario.transacciones,
      ],
    });
  };

  const transferir = (monto: number, descripcion: string) => {
    if (monto > usuario.saldo) return false;
    const nuevoSaldo = usuario.saldo - monto;
    setUsuario({
      ...usuario,
      saldo: nuevoSaldo,
      transacciones: [
        { tipo: descripcion, monto, nuevoSaldo },
        ...usuario.transacciones,
      ],
    });
    return true;
  };

  return (
    <ContextoUsuario.Provider value={{ usuario, depositar, transferir }}>
      {children}
    </ContextoUsuario.Provider>
  );
};

export default UsuarioProvider;
