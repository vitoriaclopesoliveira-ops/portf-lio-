"""
Portfólio interativo - Vitória Carolina Lopes de Oliveira
Servidor Python (apenas biblioteca padrão, sem instalar nada).

Como executar:
    python app.py
Depois abra no Chrome:  http://localhost:8000
"""
import json
import webbrowser
from http.server import SimpleHTTPRequestHandler, HTTPServer
from pathlib import Path

PORTA = 8000
PASTA = Path(__file__).parent

DADOS = {
    "nome": "Vitória Carolina Lopes de Oliveira",
    "titulo": "Engenharia de Software • Telecomunicações • Sistemas • Tecnologia",
    "sobre": (
        "Estudante de Engenharia de Software com experiência em Telecomunicações, "
        "gestão de última milha, infraestrutura de redes e acompanhamento de projetos "
        "técnicos. Conhecimentos em Engenharia IP, redes L2/L3, conectividade, circuitos "
        "ponto a ponto, análise de viabilidade e soluções de infraestrutura, em constante "
        "desenvolvimento nas áreas de programação e sistemas."
    ),
    "objetivo": (
        "Ampliar continuamente os conhecimentos em redes, projetos, gestão de equipes, "
        "infraestrutura, cloud, desenvolvimento e integração de sistemas, unindo a "
        "experiência prática à formação acadêmica, em ambientes desafiadores."
    ),
    "numeros": [
        {"valor": "2024", "rotulo": "Início na área de TI"},
        {"valor": "3", "rotulo": "Cargos na área de telecom"},
        {"valor": "4+", "rotulo": "Fabricantes de equipamentos"},
        {"valor": "2028", "rotulo": "Previsão de formatura"},
    ],
    "experiencias": [
        {
            "empresa": "Alhambra IT Brasil",
            "cargo": "Gestão de Viabilidades Last Mile",
            "periodo": "Julho/2026 – Atual",
            "tags": ["Last Mile", "Negociação", "ERP Omie", "Contratos"],
            "itens": [
                "Gestão e administração de operações de última milha: viabilidade técnica, contratação, implantação, manutenção e acompanhamento de serviços de conectividade.",
                "Negociação com provedores de redes privadas sobre abordagens, taxas de instalação, mensalidades, prazos contratuais e meio de serviço (link dedicado, L2L, rádio, firewall e serviços cloud).",
                "Verificação jurídica dos contratos com fornecedores e operadoras.",
                "Elaboração e alinhamento de projetos internos e externos.",
                "Participação estratégica na implementação do ERP OMIE: levantamento de requisitos e estruturação dos processos de gestão de última milha.",
            ],
        },
        {
            "empresa": "Mundivox Comunicações Ltda",
            "cargo": "Analista de Telecomunicações (Delivery)",
            "periodo": "Julho/2025 – Julho/2026",
            "tags": ["BGP", "Fibra óptica", "Ponto a ponto", "Projetos"],
            "itens": [
                "Pioneira do projeto Delivery, sendo o ponto focal de clientes de perfil Última Milha.",
                "Contato com clientes para agendamento de instalação last-mile, upgrade ou mudança de circuito.",
                "Análise de rotas de fibra óptica, projetos, configuração de equipamentos e criação de rotas estáticas ou via BGP.",
                "Criação e configuração de circuitos ponto a ponto.",
                "Comunicação direta com equipes de campo e registro de informações em sistema interno.",
                "Elaboração e alinhamento de projetos internos e externos.",
            ],
        },
        {
            "empresa": "Mundivox Comunicações Ltda",
            "cargo": "Analista de Suporte III",
            "periodo": "Janeiro/2025 – Julho/2025",
            "tags": ["Suporte N3", "DSLAM", "Cisco", "Huawei", "Mikrotik"],
            "itens": [
                "Diagnóstico e resolução de falhas em serviços de dados e telefonia.",
                "Configuração remota de equipamentos (DSLAM, SW L2/L3, CPEs – Cisco, Huawei, Mikrotik, Ubiquiti, TP-Link).",
                "Suporte direto a clientes empresariais, orientando sobre o uso correto dos serviços.",
                "Registro detalhado de incidentes e comunicação entre setores via sistema interno.",
            ],
        },
        {
            "empresa": "Mundivox Comunicações Ltda",
            "cargo": "Estagiária de Suporte Técnico",
            "periodo": "Outubro/2024 – Janeiro/2025",
            "tags": ["Switches", "Roteamento", "Desenvolvimento"],
            "itens": [
                "Suporte na configuração de switches e roteadores (Cisco, Mikrotik, Huawei).",
                "Criação e alteração de roteamentos estáticos e dinâmicos.",
                "Apoio em testes de sistemas e desenvolvimento de aplicações.",
                "Auxílio na arquitetura e design estrutural de softwares.",
            ],
        },
    ],
    "outras_experiencias": [
        {
            "empresa": "Hasson & Advogados",
            "cargo": "Auxiliar Administrativo",
            "periodo": "Maio/2024 – Outubro/2024",
            "itens": ["Atendimento ao cliente e organização de agendas e pautas trabalhistas.",
                      "Gestão de correspondentes e notas fiscais; apoio financeiro e termos LGPD."],
        },
        {
            "empresa": "Colégio Santo Anjo",
            "cargo": "SDR (Pré-vendas / Inside Sales)",
            "periodo": "Agosto/2023 – Fevereiro/2024",
            "itens": ["Prospecção e qualificação de leads por telefone, e-mail e WhatsApp.",
                      "Agendamento de visitas e atualização de dados no CRM (RD Station)."],
        },
        {
            "empresa": "Colégio Santo Anjo",
            "cargo": "Secretaria Escolar",
            "periodo": "Novembro/2021 – Agosto/2023",
            "itens": ["Atendimento a pais, alunos e responsáveis; negociação de pendências financeiras.",
                      "Relatórios gerenciais e uso de sistemas TOTVS, Brix e Decodificar Checkout."],
        },
    ],
    # nível de 0 a 100 (autoavaliação aproximada, ajuste como preferir)
    "habilidades": {
        "Redes": [
            {"nome": "Roteamento / BGP", "nivel": 80},
            {"nome": "Redes L2/L3", "nivel": 85},
            {"nome": "Fibra óptica", "nivel": 75},
            {"nome": "Circuitos ponto a ponto", "nivel": 85},
        ],
        "Equipamentos": [
            {"nome": "Cisco", "nivel": 75},
            {"nome": "Huawei", "nivel": 75},
            {"nome": "Mikrotik", "nivel": 80},
            {"nome": "Ubiquiti (UniFi)", "nivel": 75},
            {"nome": "TP-Link Omada", "nivel": 70},
        ],
        "Sistemas e Ferramentas": [
            {"nome": "Zabbix", "nivel": 70},
            {"nome": "Grafana", "nivel": 65},
            {"nome": "Microsoft SQL Server", "nivel": 55},
            {"nome": "ERP Omie / RD Station", "nivel": 80},
            {"nome": "TOTVS-RM / Pacote Office", "nivel": 80},
        ],
        "Programação": [
            {"nome": "Python 3", "nivel": 50},
            {"nome": "HTML e CSS", "nivel": 55},
        ],
        "Gestão": [
            {"nome": "Negociação last-mile", "nivel": 90},
            {"nome": "Atendimento ao cliente", "nivel": 90},
            {"nome": "Elaboração de projetos", "nivel": 80},
        ],
    },
    "formacao": [
        {"curso": "Engenharia de Software", "instituicao": "Universidade Estácio de Sá",
         "status": "Cursando • previsão de conclusão: Março/2028"},
        {"curso": "Enfermagem", "instituicao": "Universidade Positivo",
         "status": "Incompleto • 8 de 10 semestres concluídos"},
    ],
    "cursos": [
        "HTML e CSS: estrutura, classes, posicionamento e flexbox",
        "Python 3: fundamentos e estruturas de controle",
        "Workshop de Excelência em Vendas (Fev/2024 – Mai/2024)",
    ],
    "idiomas": ["Inglês", "Espanhol"],
    "contato": {
        "email": "vitoriaclopes.oliveira@gmail.com",
        "telefone": "41 99811-1399",
        "cidade": "Curitiba/PR",
    },
}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PASTA), **kwargs)

    def do_GET(self):
        if self.path.split("?")[0] == "/api/dados":
            corpo = json.dumps(DADOS, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(corpo)))
            self.end_headers()
            self.wfile.write(corpo)
        else:
            super().do_GET()

    def log_message(self, *args):
        pass  # terminal limpo


if __name__ == "__main__":
    url = f"http://localhost:{PORTA}"
    print(f"Portfólio rodando em {url}  (Ctrl+C para encerrar)")
    try:
        webbrowser.open(url)
    except Exception:
        pass
    HTTPServer(("localhost", PORTA), Handler).serve_forever()
