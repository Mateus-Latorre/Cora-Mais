import { useContext, useEffect, useState } from "react";
import Menu from "../../components/menu/menu";
import "./Notificacoes.css";

import { AQVContext } from "../../context/AQVContext/AQVContext";
import { UsuarioContext } from "../../context/UsuarioContext/UsuarioContext";
import api from "../../services/Services";
import { Link, useNavigate } from "react-router-dom";

const LISTA_VAZIA = [];

const Notificacoes = () => {
  // Estados
  const [aba, setAba] = useState("todas");
  const [usuariosPorNotificacao, setUsuariosPorNotificacao] = useState({});

  // Contextos
  const { listagemNotificacao, getNotificacao, marcarTodasComoLidas } =
    useContext(AQVContext);

  const { usuario } = useContext(UsuarioContext);
  const navigate = useNavigate();

  // Garante que notificacoes seja sempre um array
  const notificacoes = Array.isArray(listagemNotificacao)
    ? listagemNotificacao
    : LISTA_VAZIA;

  // ID do usuário logado
  const idLogado = usuario?.idUsuario ?? usuario?.id;

  // 1. Buscar notificações do usuário
  useEffect(() => {
    if (idLogado) {
      getNotificacao(idLogado);
    }
  }, [idLogado]);

  // 2. Marcar uma notificação como lida
  const marcarLida = async (idNotificacao) => {
    try {
      await api.patch(`/Notificacao/${idNotificacao}/lida`);

      console.log("Notificação marcada como lida:", idNotificacao);
    } catch (error) {
      console.error(
        "Erro ao marcar notificação como lida:",
        error.response?.data || error.message,
      );

      console.error("Status HTTP:", error.response?.status);
      return false;
    }

    // Atualiza a lista depois de marcar
    try {
      if (idLogado) {
        await getNotificacao(idLogado);
      }
    } catch (error) {
      console.error(
        "Erro ao atualizar notificações:",
        error.response?.data || error.message,
      );
    }

    return true;
  };

  // 3. Abrir ocorrência e marcar notificação como lida
  const abrirNotificacao = async (event, notificacao) => {
    event.preventDefault();

    await marcarLida(notificacao.idNotificacao);

    if (notificacao.idOcorrencia) {
      navigate(`/Ocorrencias/${notificacao.idOcorrencia}`);
    }
  };

  // 4. Marcar todas como lidas
  const marcarTodas = async () => {
    try {
      await marcarTodasComoLidas(idLogado);

      if (idLogado) {
        await getNotificacao(idLogado);
      }

      console.log("Todas as notificações foram marcadas como lidas.");
    } catch (error) {
      console.error(
        "Erro ao marcar todas como lidas:",
        error.response?.data || error.message,
      );
    }
  };

  // 5. Buscar a ocorrência e o usuário que a registrou
  useEffect(() => {
    let ativo = true;

    const carregarUsuarios = async () => {
      const cacheUsuarios = new Map();

      const resultados = await Promise.all(
        notificacoes.map(async (notificacao) => {
          try {
            if (!notificacao.idOcorrencia) {
              return [
                notificacao.idNotificacao,
                { usuario: null, carregado: true },
              ];
            }

            // Busca a ocorrência
            const respostaOcorrencia = await api.get(
              `/Ocorrencia/${notificacao.idOcorrencia}`,
            );

            const idUsuario = respostaOcorrencia.data?.idUsuario;

            if (!idUsuario) {
              return [
                notificacao.idNotificacao,
                { usuario: null, carregado: true },
              ];
            }

            // Evita buscar o mesmo usuário várias vezes
            if (!cacheUsuarios.has(idUsuario)) {
              cacheUsuarios.set(
                idUsuario,
                api
                  .get(`/Usuario/${idUsuario}`)
                  .then((resposta) => resposta.data)
                  .catch((error) => {
                    console.error(
                      "Erro ao buscar usuário:",
                      error.response?.data || error.message,
                    );

                    return null;
                  }),
              );
            }

            const dadosUsuario = await cacheUsuarios.get(idUsuario);

            return [
              notificacao.idNotificacao,
              {
                usuario: dadosUsuario,
                carregado: true,
              },
            ];
          } catch (error) {
            console.error(
              "Erro ao buscar ocorrência ou usuário:",
              error.response?.data || error.message,
            );

            return [
              notificacao.idNotificacao,
              { usuario: null, carregado: true },
            ];
          }
        }),
      );

      if (ativo) {
        setUsuariosPorNotificacao(Object.fromEntries(resultados));
      }
    };

    if (notificacoes.length > 0) {
      carregarUsuarios();
    } else {
      setUsuariosPorNotificacao({});
    }

    return () => {
      ativo = false;
    };
  }, [notificacoes]);

  // 6. Filtrar notificações não lidas
  const notificacoesNaoLidas = notificacoes.filter(
    (notificacao) => !notificacao.lida,
  );

  const notificacoesFiltradas =
    aba === "todas" ? notificacoes : notificacoesNaoLidas;

  // 7. Tela
  return (
    <div className="fundo-pagina notificacoes-body">
      <Menu />

      <div className="container">
        {/* Cabeçalho */}
        <div className="cabecalho">
          <div className="titulo">
            <h1 className="titulo_l">Notificações</h1>

            <p className="subtitulo">
              Acompanhe as ocorrências registradas pela equipe.
            </p>
          </div>

          <div className="btn-lidas">
            <button
              className="noti_lidas"
              onClick={marcarTodas}
              disabled={notificacoesNaoLidas.length === 0}
            >
              <img src="/lidas.png" alt="" className="lidas_img" />

              <p className="noti-txt">Marcar todas como lidas</p>
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="filtro" role="tablist">
          <button
            role="tab"
            aria-selected={aba === "todas"}
            className={aba === "todas" ? "ativo" : ""}
            onClick={() => setAba("todas")}
          >
            Todas <span>{notificacoes.length}</span>
          </button>

          <button
            role="tab"
            aria-selected={aba === "naoLidas"}
            className={aba === "naoLidas" ? "ativo" : ""}
            onClick={() => setAba("naoLidas")}
          >
            Não lidas <span>{notificacoesNaoLidas.length}</span>
          </button>
        </div>

        {/* Lista de notificações */}
        <div className="notis">
          {notificacoesFiltradas.length === 0 ? (
            <p className="noti-txt">Nenhuma notificação encontrada.</p>
          ) : (
            notificacoesFiltradas.map((notificacao) => {
              // Formatação da data
              const dataObjeto = notificacao.dataEnvio
                ? new Date(notificacao.dataEnvio)
                : null;

              const dataValida = dataObjeto && !isNaN(dataObjeto.getTime());

              const horaFormatada = dataValida
                ? dataObjeto.toLocaleTimeString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "Hora não disponível";

              const dataFormatada = dataValida
                ? dataObjeto.toLocaleDateString("pt-BR")
                : "Data não disponível";

              const ehHoje =
                dataValida &&
                dataObjeto.toDateString() === new Date().toDateString();

              const nomeData = ehHoje ? "Hoje" : dataFormatada;

              // Recupera o usuário associado
              const resultadoUsuario =
                usuariosPorNotificacao[notificacao.idNotificacao];

              const dadosUsuario = resultadoUsuario?.usuario;

              const nomeUsuario = !resultadoUsuario
                ? "Buscando autor..."
                : (dadosUsuario?.nome ?? "Usuário não identificado");

              return (
                <div
                  className="notificacao-item"
                  key={notificacao.idNotificacao}
                >
                  <p className="noti-txt">{nomeData}</p>

                  <div className="campo-todas-notis">
                    <div className="campo-noti">
                      {/* Ícone */}
                      <div className="campo-noti-img">
                        <img src="/sino.png" alt="" className="img-noti" />
                      </div>

                      {/* Informações */}
                      <Link
                        className="campo-noti-txt"
                        to={`/Ocorrencias/${notificacao.idOcorrencia}`}
                        onClick={(event) =>
                          abrirNotificacao(event, notificacao)
                        }
                      >
                        <p className="txt-noti">
                          <span className="noti-prof">{nomeUsuario}</span>{" "}
                          {notificacao.mensagem}
                        </p>

                        <p className="hora-txt">{horaFormatada}</p>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Notificacoes;
