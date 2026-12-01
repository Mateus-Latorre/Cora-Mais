import { useContext, useEffect, useState } from "react";
import Menu from "../../components/menu/menu";
import "./HistOcorrencias.css";
import { Link } from "react-router-dom";
import { UsuarioContext } from "../../context/UsuarioContext/UsuarioContext";
import { AQVContext } from "../../context/AQVContext/AQVContext";

// ==========================================
// IDENTIFICAR COR DA PRIORIDADE
// ==========================================

const normalizarTexto = (texto) => {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase();
};

const obterClassePrioridade = (prioridade) => {
  const valor = normalizarTexto(prioridade);

  if (valor === "ROTINA") {
    return "prioridade-verde";
  }

  if (valor === "IMPORTANTE") {
    return "prioridade-amarela";
  }

  if (valor === "URGENTE") {
    return "prioridade-vermelha";
  }

  return "";
};

const HistOcorrencias = () => {
  const { usuario } = useContext(UsuarioContext);
  const { listagemOcorrencia, getOcorrencia } = useContext(AQVContext);

  const [busca, setBusca] = useState("");
  const [alunoSelecionado, setAlunoSelecionado] = useState(null);
  const [visibilidade, setVisibilidade] = useState(false);

  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroData, setFiltroData] = useState("");

  // ==========================================
  // LISTA DE OCORRÊNCIAS
  // ==========================================

  const ocorrencias = Array.isArray(listagemOcorrencia)
    ? listagemOcorrencia
    : [];

  // ==========================================
  // FORMATAR DATA
  // ==========================================

  const formatarData = (data) => {
    if (!data) return "Não informado";

    const partes = String(data).slice(0, 10).split("-");

    if (partes.length !== 3) return "Não informado";

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  };

  // ==========================================
  // IDENTIFICADOR DO ALUNO
  // ==========================================

  const obterIdAluno = (aluno) => aluno?.idAluno ?? aluno?.cpf ?? aluno?.nome;

  // ==========================================
  // LISTA DE ALUNOS SEM REPETIÇÃO
  // ==========================================

  const listaAlunos = [
    ...new Map(
      ocorrencias
        .filter((o) => o?.idAlunoNavigation != null)
        .map((o) => [obterIdAluno(o.idAlunoNavigation), o.idAlunoNavigation]),
    ).values(),
  ];

  // ==========================================
  // PESQUISA DE ALUNO POR NOME OU CPF
  // ==========================================

  const alunosEncontrados = listaAlunos.filter((aluno) => {
    const nome = String(aluno?.nome || "").toLowerCase();
    const cpf = String(aluno?.cpf || "").replace(/\D/g, "");

    const pesquisa = busca.trim().toLowerCase();
    const pesquisaCPF = busca.replace(/\D/g, "");

    return (
      aluno &&
      pesquisa.length > 0 &&
      (nome.includes(pesquisa) ||
        (pesquisaCPF.length > 0 && cpf.includes(pesquisaCPF)))
    );
  });

  // ==========================================
  // APLICAÇÃO DOS FILTROS
  // ==========================================

  const ocorrenciasFiltradas = ocorrencias.filter((ocorrencia) => {
    const aluno = ocorrencia.idAlunoNavigation;

    // Filtro por aluno
    const correspondeAluno =
      !alunoSelecionado ||
      obterIdAluno(aluno) === obterIdAluno(alunoSelecionado);

    // Filtro por status
    const correspondeStatus =
      !filtroStatus || ocorrencia.idOstatus === filtroStatus;

    // Filtro por data de abertura
    const dataOcorrencia = ocorrencia.dataAbertura
      ? String(ocorrencia.dataAbertura).slice(0, 10)
      : "";

    const correspondeData = !filtroData || dataOcorrencia === filtroData;

    return correspondeAluno && correspondeStatus && correspondeData;
  });

  // ==========================================
  // ORDEM DOS STATUS
  // ==========================================

  const ordemStatus = {
    ABERTA: 1,
    ANDAMENTO: 2,
    FINALIZADA: 3,
    FEEDBACK: 4,
  };

  // ==========================================
  // ORDEM DAS PRIORIDADES
  // ==========================================

  const ordemPrioridade = {
    URGENTE: 1,
    IMPORTANTE: 2,
    ROTINA: 3,
  };

  // ==========================================
  // CONVERTER DATA PARA ORDENAÇÃO
  // ==========================================

  const obterTimestamp = (data) => {
    if (!data) return 0;

    const timestamp = new Date(data).getTime();

    return Number.isFinite(timestamp) ? timestamp : 0;
  };

  // ==========================================
  // ORDENAÇÃO DAS OCORRÊNCIAS
  //
  // 1º STATUS
  // 2º PRIORIDADE
  // 3º DATA MAIS RECENTE
  // ==========================================

  const ocorrenciasOrdenadas = [...ocorrenciasFiltradas].sort((a, b) => {
    // PRIMEIRO: STATUS

    const ordemA = ordemStatus[a.idOstatus] ?? 99;
    const ordemB = ordemStatus[b.idOstatus] ?? 99;

    if (ordemA !== ordemB) {
      return ordemA - ordemB;
    }

    // SEGUNDO: PRIORIDADE

    const prioridadeA = normalizarTexto(a.prioridade);
    const prioridadeB = normalizarTexto(b.prioridade);

    const pesoA = ordemPrioridade[prioridadeA] ?? 99;
    const pesoB = ordemPrioridade[prioridadeB] ?? 99;

    if (pesoA !== pesoB) {
      return pesoA - pesoB;
    }

    // TERCEIRO: DATA MAIS RECENTE

    const dataA = obterTimestamp(a.dataAbertura);
    const dataB = obterTimestamp(b.dataAbertura);

    return dataB - dataA;
  });

  // ==========================================
  // CONTAGEM DOS CARDS
  // ==========================================

  const abertas = ocorrenciasFiltradas.filter(
    (o) => o.idOstatus === "ABERTA",
  ).length;

  const andamento = ocorrenciasFiltradas.filter(
    (o) => o.idOstatus === "ANDAMENTO",
  ).length;

  const feedback = ocorrenciasFiltradas.filter(
    (o) => o.idOstatus === "FEEDBACK",
  ).length;

<<<<<<< HEAD
  const finalizadas = ocorrenciasFiltradas.filter(
    (o) => o.idOstatus === "FINALIZADA"
  ).length + feedback; // Adiciona o número de ocorrências com status "FEEDBACK" ao total de finalizadas

  // Total de ocorrências após a aplicação dos filtros
  const total = ocorrenciasFiltradas.length ; // Subtrai o número de ocorrências com status "FEEDBACK" do total
=======
  const total = ocorrenciasFiltradas.length - feedback;
>>>>>>> ddbcfe7f3748b2f00db441a057f8e70df003d923

  // ==========================================
  // CARREGAR OCORRÊNCIAS
  // ==========================================

  useEffect(() => {
    if (usuario?.idUsuario) {
      getOcorrencia(usuario.idUsuario);
    }
  }, [usuario?.idUsuario]);

  // ==========================================
  // SELECIONAR ALUNO
  // ==========================================

  const selecionarAluno = (aluno) => {
    setAlunoSelecionado(aluno);
    setBusca(aluno.nome);
    setVisibilidade(false);
  };

  // ==========================================
  // LIMPAR PESQUISA
  // ==========================================

  const limparBusca = () => {
    setBusca("");
    setAlunoSelecionado(null);
    setVisibilidade(false);
  };

  // ==========================================
  // TELA
  // ==========================================

  return (
    <div className="fundo-pagina dashboard-body">
      <Menu />

      <main className="container-ocorrencias">
        {/* TÍTULO E BOTÃO */}

        <div className="div-Botao">
          <h1>Ocorrências</h1>

          {usuario?.perfil === "Professor" && (
            <Link to="/CadastroOcorrencia" className="button-criar">
              + Nova ocorrência
            </Link>
          )}
        </div>

        {/* CARDS DE STATUS */}

        <div className="etapas-ocorrencia">
          <article className="card">
            <div className="caxa">
              <div className="indicador total"></div>
              <h4>Total</h4>
            </div>
            <p>{total}</p>
          </article>

          <article className="card">
            <div className="caxa">
              <div className="indicador abertas"></div>
              <h4>Abertas</h4>
            </div>
            <p>{abertas}</p>
          </article>

          <article className="card">
            <div className="caxa">
              <div className="indicador EmAndamento"></div>
              <h4>Em andamento</h4>
            </div>
            <p>{andamento}</p>
          </article>

          <article className="card">
            <div className="caxa">
              <div className="indicador finalizadas"></div>
              <h4>Finalizadas</h4>
            </div>
            <p>{finalizadas}</p>
          </article>
        </div>

        {/* PESQUISA E FILTROS */}

        <div className="filtros-ocorrencias">
          {/* BUSCA POR ALUNO */}

          <div
            className="input-container"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setVisibilidade(false);
              }
            }}
          >
            <i className="fa-solid fa-user icon">
              <img src="/lupa.svg" alt="" />
            </i>

            <input
              type="text"
              placeholder="Buscar por CPF ou nome"
              value={busca}
              autoComplete="off"
              onChange={(e) => {
                setBusca(e.target.value);
                setAlunoSelecionado(null);
                setVisibilidade(true);
              }}
              onFocus={() => setVisibilidade(true)}
            />

            {/* RESULTADOS DA BUSCA */}

            {visibilidade && !alunoSelecionado && busca.trim() !== "" && (
              <section className="list-alu">
                {alunosEncontrados.length > 0 ? (
                  alunosEncontrados.map((aluno) => (
                    <button
                      type="button"
                      className="alu"
                      key={obterIdAluno(aluno)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => selecionarAluno(aluno)}
                    >
                      <strong>{aluno.nome}</strong>

                      <span>CPF: {aluno.cpf || "Não informado"}</span>
                    </button>
                  ))
                ) : (
                  <p className="sem-resultados">Nenhum aluno encontrado.</p>
                )}
              </section>
            )}

            {/* LIMPAR ALUNO SELECIONADO */}

            {alunoSelecionado && (
              <button
                type="button"
                className="limpar-busca-aluno"
                onClick={limparBusca}
                title="Limpar aluno selecionado"
              >
                ×
              </button>
            )}
          </div>

          {/* FILTRO DE STATUS */}

          <div className="input-wrapper">
            <select
              value={filtroStatus}
              onChange={(e) => setFiltroStatus(e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="ABERTA">Aberta</option>
              <option value="ANDAMENTO">Em andamento</option>
              <option value="FINALIZADA">Finalizada</option>
              <option value="FEEDBACK">Feedback</option>
            </select>
          </div>

          {/* FILTRO DE DATA */}

          <input
            type="date"
            value={filtroData}
            onChange={(e) => setFiltroData(e.target.value)}
          />
        </div>

        {/* TABELA */}

        <div className="tabela-ocorrencias">
          {/* CABEÇALHO - CINCO COLUNAS */}

          <div className="tabela-cabecalho">
            <span>OCORRÊNCIAS</span>
            <span>PROFESSOR</span>
            <span>DATA</span>
            <span>PRIORIDADE</span>
            <span>STATUS</span>
          </div>

          {/* CONTEÚDO */}

          <div className="tabela-conteudo">
            {ocorrenciasOrdenadas.length > 0 ? (
              ocorrenciasOrdenadas.map((ocorrencia) => {
                const classePrioridade = obterClassePrioridade(
                  ocorrencia.prioridade,
                );

                return (
                  <Link
                    key={ocorrencia.idOcorrencia}
                    to={`/Ocorrencias/${ocorrencia.idOcorrencia}`}
                    className="informacoes-ocorrencia"
                  >
                    {/* OCORRÊNCIA E ALUNO */}

                    <div className="descri">
                      <strong>{ocorrencia.titulo}</strong>

                      <p>
                        {ocorrencia.idAlunoNavigation?.nome ||
                          "Aluno não informado"}

                        {" · "}

                        {ocorrencia.idAlunoNavigation?.idTurmaNavigation
                          ?.nome || "Turma não informada"}
                      </p>
                    </div>

                    {/* PROFESSOR */}

                    <div className="prof">
                      {ocorrencia.idUsuarioNavigation?.nome || "Não informado"}
                    </div>

                    {/* DATA */}

                    <div className="data">
                      {formatarData(ocorrencia.dataAbertura)}
                    </div>

                    {/* PRIORIDADE */}

                    <div className="prioridade">
                      {classePrioridade && (
                        <span
                          className={`indicador-prioridade ${classePrioridade}`}
                        ></span>
                      )}

                      <strong>
                        {ocorrencia.prioridade || "Não informada"}
                      </strong>
                    </div>

                    {/* STATUS */}

                    <div
                      className={`status ${
                        ocorrencia.idOstatus === "ABERTA"
                          ? "aberta"
                          : ocorrencia.idOstatus === "ANDAMENTO"
                            ? "andamento"
                            : ocorrencia.idOstatus === "FINALIZADA"
                              ? "finalizada"
                              : ocorrencia.idOstatus === "FEEDBACK"
                                ? "finalizada"
                                : ""
                      }`}
                    >
                      <span></span>

                      <strong>
                        {ocorrencia.idOstatus === "ABERTA"
                          ? "Aberta"
                          : ocorrencia.idOstatus === "ANDAMENTO"
                            ? "Em andamento"
                            : ocorrencia.idOstatus === "FINALIZADA"
                              ? "Finalizada"
                              : ocorrencia.idOstatus === "FEEDBACK"
                                ? "Feedback"
                                : "Sem status"}
                      </strong>
                    </div>
                  </Link>
                );
              })
            ) : (
              <p className="sem-resultados">Nenhuma ocorrência encontrada.</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default HistOcorrencias;
