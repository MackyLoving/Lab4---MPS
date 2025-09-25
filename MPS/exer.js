// Classe base para componentes do cadastro
class ComponenteCadastro {
    constructor(tipo, dados = {}) {
        this.tipo = tipo;
        this.dados = dados;
        this.subsecoes = [];
    }

    // Adicionar subseção
    adicionarSubsecao(subsecao) {
        this.subsecoes.push(subsecao);
    }

    // Remover subseção por índice
    removerSubsecao(index) {
        this.subsecoes.splice(index, 1);
    }

    // Método que exibe a estrutura hierárquica
    exibir(nivel = 0) {
        const indentacao = '  '.repeat(nivel);
        let resultado = `${indentacao}${this.tipo}:\n`;
        
        // Exibir dados da seção atual
        for (const [chave, valor] of Object.entries(this.dados)) {
            if (valor !== '' && valor !== null && valor !== undefined) {
                resultado += `${indentacao}  ${chave}: ${valor}\n`;
            }
        }
        
        // Exibir subseções recursivamente
        this.subsecoes.forEach(subsecao => {
            resultado += subsecao.exibir(nivel + 1);
        });
        
        return resultado;
    }
}

// Padrão Composite para gerenciar o cadastro completo
class GerenciadorCadastro {
    constructor() {
        this.secoes = [];
    }

    adicionarSecao(secao) {
        this.secoes.push(secao);
    }

    // Método único que exibe toda a estrutura
    exibir() {
        let resultado = "=== CADASTRO DO COLABORADOR ===\n\n";
        this.secoes.forEach(secao => {
            resultado += secao.exibir();
            resultado += "\n";
        });
        return resultado;
    }
}

// Exemplo de uso prático
function exemploUso() {
    const cadastro = new GerenciadorCadastro();

    // 1. Dados Pessoais
    const dadosPessoais = new ComponenteCadastro('Dados Pessoais', {
        nome: 'João Silva',
        dataNascimento: '1990-05-15',
        estadoCivil: 'Casado'
    });

    // Adicionar dependentes (subseções)
    const dependente1 = new ComponenteCadastro('Dependente', {
        nome: 'Maria Silva',
        parentesco: 'Filha',
        idade: 8
    });

    const contato1 = new ComponenteCadastro('Contato', {
        tipo: 'Celular',
        valor: '(11) 99999-9999'
    });

    dadosPessoais.adicionarSubsecao(dependente1);
    dadosPessoais.adicionarSubsecao(contato1);

    // 2. Dados Admissionais
    const dadosAdmissionais = new ComponenteCadastro('Dados Admissionais', {
        cargo: 'Desenvolvedor Full Stack',
        dataAdmissao: '2023-01-15',
        salario: 8000.00,
        departamento: 'TI'
    });

    // 3. Endereço
    const endereco = new ComponenteCadastro('Endereço', {
        tipo: 'Residencial',
        logradouro: 'Rua das Flores, 123',
        cep: '01234-567',
        cidade: 'São Paulo',
        estado: 'SP'
    });

    // 4. Documentos
    const documentos = new ComponenteCadastro('Documentos', {
        rg: '12.345.678-9',
        cpf: '123.456.789-00'
    });

    // Adicionar documento adicional
    const ctps = new ComponenteCadastro('Documento Adicional', {
        tipo: 'CTPS',
        numero: '12345678',
        serie: '001'
    });

    documentos.adicionarSubsecao(ctps);

    // Adicionar todas as seções ao cadastro
    cadastro.adicionarSecao(dadosPessoais);
    cadastro.adicionarSecao(dadosAdmissionais);
    cadastro.adicionarSecao(endereco);
    cadastro.adicionarSecao(documentos);

    // Exibir estrutura completa
    console.log(cadastro.exibir());

    return cadastro;
}

// Funções auxiliares para manipulação dinâmica
function criarColaborador() {
    return new GerenciadorCadastro();
}

function criarSecao(tipo, dados) {
    return new ComponenteCadastro(tipo, dados);
}

function adicionarDependente(dadosPessoais, nomeDependente, parentesco) {
    const dependente = new ComponenteCadastro('Dependente', {
        nome: nomeDependente,
        parentesco: parentesco
    });
    dadosPessoais.adicionarSubsecao(dependente);
}

function adicionarContato(dadosPessoais, tipo, valor) {
    const contato = new ComponenteCadastro('Contato', {
        tipo: tipo,
        valor: valor
    });
    dadosPessoais.adicionarSubsecao(contato);
}

function adicionarDocumento(documentos, tipo, numero) {
    const documento = new ComponenteCadastro('Documento Adicional', {
        tipo: tipo,
        numero: numero
    });
    documentos.adicionarSubsecao(documento);
}

// Executar exemplo
exemploUso();

/* 
SAÍDA ESPERADA:
=== CADASTRO DO COLABORADOR ===

Dados Pessoais:
  nome: João Silva
  dataNascimento: 1990-05-15
  estadoCivil: Casado
  Dependente:
    nome: Maria Silva
    parentesco: Filha
    idade: 8
  Contato:
    tipo: Celular
    valor: (11) 99999-9999

Dados Admissionais:
  cargo: Desenvolvedor Full Stack
  dataAdmissao: 2023-01-15
  salario: 8000
  departamento: TI

Endereço:
  tipo: Residencial
  logradouro: Rua das Flores, 123
  cep: 01234-567
  cidade: São Paulo
  estado: SP

Documentos:
  rg: 12.345.678-9
  cpf: 123.456.789-00
  Documento Adicional:
    tipo: CTPS
    numero: 12345678
    serie: 001
*/