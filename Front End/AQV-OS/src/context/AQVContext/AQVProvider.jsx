import { useContext, useState } from "react";
import api from "../../services/Services";
import { AQVContext } from "./AQVContext";
import { UsuarioContext } from "../UsuarioContext/UsuarioContext";

export const AQVProvider = ({ children }) => {
  const [listagemNotificacao, setListagemNotificacao] = useState([]);
  const [listagemOcorrencia, setListagemOcorrencia] = useState([]);
  const { usuario } = useContext(UsuarioContext);

  let tipoGet = usuario?.perfil === "Professor" ? "Minhas" : "Comigo";
  const getOcorrencia = async () => {
    try {
      const resposta = await api.get(`/Ocorrencia/${tipoGet}`);
      setListagemOcorrencia(resposta.data ?? []);
    } catch (error) {
      console.error(
        "Erro ao buscar ocorrências:",
        error.response?.data || error.message,
      );
    }
  }

  const getNotificacao = async () => {
    const idUsuario = usuario?.idUsuario

    try {
      console.log("Buscando notificações do usuário:", idUsuario);

      const resposta = await api.get(`/Notificacao/Usuario/${idUsuario}`);

      console.log("RESPOSTA DA API:", resposta.data);

      // Pega somente a lista de notificações
      setListagemNotificacao(resposta.data.itens ?? []);
    } catch (error) {
      console.error(
        "Erro ao buscar notificações:",
        error.response?.data || error.message,
      );
    }
  };

  const marcarTodasComoLidas = async (idUsuario) => {
    if (!idUsuario) return;

    try {
      console.log(
        "Marcando notificações como lidas para o usuário:",
        idUsuario,
      );
      const resposta = await api.patch(
        `/Notificacao/Usuario/${idUsuario}/lidas`,
      );
    } catch (error) {
      console.error(
        "Erro ao marcar notificações como lidas:",
        error.response?.data || error.message,
      );
    }
  };

  return (
    <AQVContext.Provider
      value={{
        listagemNotificacao,
        getNotificacao,
        marcarTodasComoLidas,
        getOcorrencia,
        listagemOcorrencia,
      }}
    >
      {children}
    </AQVContext.Provider>
  );
};
