import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import "./menu.css";
import { UsuarioContext } from "../../context/UsuarioContext/UsuarioContext";
<<<<<<< HEAD
=======
import { AQVContext } from "../../context/AQVContext/AQVContext";
>>>>>>> ddbcfe7f3748b2f00db441a057f8e70df003d923

const Menu = () => {
  const [menuAberto, setMenuAberto] = useState(false);
  const location = useLocation();
  const { usuario } = useContext(UsuarioContext);
<<<<<<< HEAD
  const [quantidadeNaoLidas, setQuantidadeNaoLidas] = useState(34);
=======
>>>>>>> ddbcfe7f3748b2f00db441a057f8e70df003d923
  // Fecha o menu ao trocar de página
  useEffect(() => {
    setMenuAberto(false);
  }, [location.pathname]);
<<<<<<< HEAD

=======
  const { listagemNotificacao, getNotificacao } = useContext(AQVContext);

  const idLogado = usuario?.idUsuario ?? usuario?.id;

  const notificacoes = Array.isArray(listagemNotificacao)
    ? listagemNotificacao
    : [];

  const quantidadeNaoLidas = notificacoes.filter(
    (notificacao) => !notificacao.lida,
  ).length;

  // Busca as notificações do usuário
  useEffect(() => {
    if (idLogado) {
      getNotificacao(idLogado);
    }
  }, [idLogado]);
>>>>>>> ddbcfe7f3748b2f00db441a057f8e70df003d923
  // Fecha o menu ao voltar para a versão desktop
  useEffect(() => {
    const verificarTela = () => {
      if (window.innerWidth > 768) {
        setMenuAberto(false);
      }
    };

    window.addEventListener("resize", verificarTela);

    return () => {
      window.removeEventListener("resize", verificarTela);
    };
  }, []);
<<<<<<< HEAD

  // Fecha o menu manualmente
  const fecharMenu = () => {
    setMenuAberto(false);
  };

  // Função para sair da conta
  const sair = () => {
    localStorage.clear();
    sessionStorage.clear();
    setMenuAberto(false);
  };

  return (
    <>
      {/* BOTÃO MENU RESPONSIVO */}
      <button
        type="button"
        className={`botao-menu-mobile ${menuAberto ? "menu-ativo" : ""}`}
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuAberto}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* FUNDO ESCURO DO MENU MOBILE */}
      {menuAberto && <div className="fundo-menu-mobile" onClick={fecharMenu} />}

      {/* MENU LATERAL */}
      <header className={`menu ${menuAberto ? "menu-aberto" : ""}`}>
        {/* LOGO */}
        <div className="logo">
          <img src="/Logo-Img.svg" alt="Logo AQV" className="icon-logoI" />

          <img src="/Logo-Texto.svg" alt="AQV-OS" className="icon-logoT" />
        </div>

        {/* LINHA LARANJA */}
        <div className="LinhaLaranja"></div>

        {/* NAVEGAÇÃO */}
        <nav className="rotas">
          {/* INÍCIO */}
          <Link className="rota" to="/DashBoard" onClick={fecharMenu}>
            <img src="/Img-Casa.svg" alt="" className="icon-menu" />

            <h2 className="Texto-menu">Início</h2>
          </Link>

          {/* NOTIFICAÇÕES */}
          <Link className="rota" to="/Notificacoes" onClick={fecharMenu}>
            <img src="/Img-Notificacao.svg" alt="" className="icon-menu" />

            <h2 className="Texto-menu">Notificações</h2>
            {quantidadeNaoLidas > 0 && <span className="notificacao-num" >{quantidadeNaoLidas}</span>}
          </Link>

          {/* PERFIL */}
          <Link className="rota" to="/Perfil" onClick={fecharMenu}>
            <img src="/Img-Perfil-Laran.svg" alt="" className="icon-menu" />

            <h2 className="Texto-menu">Perfil</h2>
          </Link>

=======

  // Fecha o menu manualmente
  const fecharMenu = () => {
    setMenuAberto(false);
  };

  // Função para sair da conta
  const sair = () => {
    localStorage.clear();
    sessionStorage.clear();
    setMenuAberto(false);
  };

  return (
    <>
      {/* BOTÃO MENU RESPONSIVO */}
      <button
        type="button"
        className={`botao-menu-mobile ${menuAberto ? "menu-ativo" : ""}`}
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuAberto}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* FUNDO ESCURO DO MENU MOBILE */}
      {menuAberto && <div className="fundo-menu-mobile" onClick={fecharMenu} />}

      {/* MENU LATERAL */}
      <header className={`menu ${menuAberto ? "menu-aberto" : ""}`}>
        {/* LOGO */}
        <div className="logo">
          <img src="/Logo-Img.svg" alt="Logo AQV" className="icon-logoI" />

          <img src="/Logo-Texto.svg" alt="AQV-OS" className="icon-logoT" />
        </div>

        {/* LINHA LARANJA */}
        <div className="LinhaLaranja"></div>

        {/* NAVEGAÇÃO */}
        <nav className="rotas">
          {/* INÍCIO */}
          <Link className="rota" to="/DashBoard" onClick={fecharMenu}>
            <img src="/Img-Casa.svg" alt="" className="icon-menu" />

            <h2 className="Texto-menu">Início</h2>
          </Link>

          {/* NOTIFICAÇÕES */}
          <Link className="rota" to="/Notificacoes" onClick={fecharMenu}>
            <img src="/Img-Notificacao.svg" alt="" className="icon-menu" />

            <h2 className="Texto-menu">Notificações</h2>
            {quantidadeNaoLidas > 0 && (
              <span className="notificacao-num">
                {quantidadeNaoLidas > 99 ? "99+" : quantidadeNaoLidas}
              </span>
            )}
          </Link>

          {/* PERFIL */}
          <Link className="rota" to="/Perfil" onClick={fecharMenu}>
            <img src="/Img-Perfil-Laran.svg" alt="" className="icon-menu" />

            <h2 className="Texto-menu">Perfil</h2>
          </Link>

>>>>>>> ddbcfe7f3748b2f00db441a057f8e70df003d923
          {/* CADASTRO */}
          {usuario?.perfil === "AQV" && (
            <Link className="rota" to="/Cadastro" onClick={fecharMenu}>
              <img src="/Cadastro.svg" alt="" className="icon-menu" />

              <h2 className="Texto-menu">Cadastro</h2>
            </Link>
          )}
        </nav>
        {/* SAIR */}
        <Link className="rota rota-sair" to="/" onClick={sair}>
          <img src="/Img-Sair.svg" alt="" className="icon-menu" />
<<<<<<< HEAD

          <h2 className="Texto-sair">Sair</h2>
        </Link>
      </header>
    </>
  );
};
=======
>>>>>>> ddbcfe7f3748b2f00db441a057f8e70df003d923

          <h2 className="Texto-sair">Sair</h2>
        </Link>
      </header>
    </>
  );
};

export default Menu;
