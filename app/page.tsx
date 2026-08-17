export const dynamic = "force-static";

const sections = [
  { id: "privacidade", label: "Privacidade" },
  { id: "termos", label: "Termos de uso" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Vaptshorts, início">
          <span className="brand-mark">V</span>
          <span>vapt<span>shorts</span></span>
        </a>
        <nav aria-label="Navegação principal">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>{section.label}</a>
          ))}
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse" /> documentação oficial</p>
          <h1>Vídeos curtos.<br /><em>Ideias rápidas.</em></h1>
          <p className="hero-text">Bem-vindo ao espaço oficial do Vaptshorts. Aqui você encontra as informações sobre como cuidamos dos seus dados e as regras para usar o aplicativo.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#privacidade">Ler política de privacidade <span>↗</span></a>
            <a className="text-link" href="#termos">Ver termos de uso <span>↓</span></a>
          </div>
        </div>
        <div className="hero-card" aria-hidden="true">
          <div className="card-top"><span>VAPT</span><span>01 / 02</span></div>
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="play">▶</div>
          <div className="card-caption"><strong>Seu próximo<br />vídeo começa aqui.</strong><span>feito para ser rápido</span></div>
        </div>
      </section>

      <div className="content-layout">
        <aside className="contents" aria-label="Nesta página">
          <p>NESTA PÁGINA</p>
          <a href="#privacidade" className="active">01 <span>Política de privacidade</span></a>
          <a href="#termos">02 <span>Termos de uso</span></a>
          <div className="aside-note">Última atualização<br /><strong>15 de agosto de 2026</strong></div>
        </aside>

        <div className="documents">
          <section className="document-section" id="privacidade">
            <div className="section-kicker">01 / transparência</div>
            <h2>Política de<br /><span>privacidade</span></h2>
            <p className="lead">No Vaptshorts, privacidade não é uma nota de rodapé. Esta política explica, em linguagem simples, quais dados podem ser tratados quando você usa o aplicativo e por quê.</p>

            <div className="notice"><span>✦</span><p>Ao usar o Vaptshorts, você declara que leu e compreendeu esta política. Ela pode ser atualizada para refletir melhorias no app ou mudanças legais.</p></div>
            <h3>1. Dados que podemos coletar</h3>
            <p>Dependendo de como você usa o aplicativo, podemos tratar:</p>
            <div className="data-grid">
              <article><span>01</span><h4>Dados de uso</h4><p>Informações sobre interações, recursos acessados, duração de sessões e preferências, para melhorar a experiência.</p></article>
              <article><span>02</span><h4>Dados técnicos</h4><p>Modelo do dispositivo, sistema operacional, idioma, identificadores técnicos e registros de erros.</p></article>
              <article><span>03</span><h4>Conteúdo criado</h4><p>Vídeos, imagens, áudios e textos que você escolhe importar ou criar no app, apenas para oferecer os recursos solicitados.</p></article>
            </div>
            <h3>2. Como usamos essas informações</h3>
            <p>Usamos os dados para operar, manter e aprimorar o Vaptshorts; personalizar recursos; identificar falhas e proteger o aplicativo contra fraude, abuso ou uso indevido. Não vendemos seus dados pessoais.</p>
            <h3>3. Compartilhamento e armazenamento</h3>
            <p>Podemos compartilhar o mínimo necessário com provedores que ajudam na hospedagem, análise técnica e funcionamento do serviço, sempre sob obrigações de confidencialidade. Mantemos os dados pelo tempo necessário para as finalidades descritas ou para cumprir obrigações legais.</p>
            <h3>4. Seus direitos e contato</h3>
            <p>Você pode solicitar acesso, correção ou exclusão de dados pessoais, quando aplicável. Para dúvidas ou solicitações relacionadas à privacidade, escreva para <a className="inline-link" href="mailto:suporte@vaptshorts.com.br">suporte@vaptshorts.com.br</a>.</p>
          </section>

          <section className="document-section terms-section" id="termos">
            <div className="section-kicker">02 / combinado</div>
            <h2>Termos<br /><span>de uso</span></h2>
            <p className="lead">Estes termos estabelecem as condições para usar o Vaptshorts com segurança, respeito e responsabilidade.</p>
            <h3>1. Uso do aplicativo</h3>
            <p>O Vaptshorts oferece ferramentas para criação e edição de vídeos curtos. Você é responsável por ter autorização para usar qualquer conteúdo importado e por manter seus dados de acesso seguros.</p>
            <h3>2. Conteúdo e conduta</h3>
            <p>Não use o app para publicar ou produzir conteúdo ilegal, fraudulento, abusivo, que viole direitos de terceiros ou que incentive violência e discriminação. Você mantém os direitos sobre o conteúdo que cria, mas concede as permissões necessárias para que o app processe e entregue o recurso solicitado.</p>
            <h3>3. Disponibilidade e atualizações</h3>
            <p>Trabalhamos para manter o serviço disponível, mas recursos podem ser alterados, suspensos ou descontinuados para manutenção, segurança ou evolução do produto. O aplicativo deve ser usado conforme as leis aplicáveis.</p>
            <h3>4. Limitação de responsabilidade</h3>
            <p>Na medida permitida pela legislação, o Vaptshorts não se responsabiliza por perdas decorrentes de uso indevido do app, conteúdo de terceiros ou indisponibilidade causada por fatores fora do nosso controle.</p>
            <h3>5. Aceite e alterações</h3>
            <p>Ao continuar usando o Vaptshorts após uma atualização destes termos, você concorda com a nova versão. Se não concordar, interrompa o uso do aplicativo.</p>
            <div className="contact-card"><div><span className="contact-dot" /> precisa falar com a gente?</div><a href="mailto:suporte@vaptshorts.com.br">suporte@vaptshorts.com.br <span>↗</span></a></div>
          </section>
        </div>
      </div>

      <footer><a className="brand" href="#inicio"><span className="brand-mark">V</span><span>vapt<span>shorts</span></span></a><p>© 2026 Vaptshorts. Feito para criar mais rápido.</p><a href="#inicio">voltar ao topo ↑</a></footer>
    </main>
  );
}
