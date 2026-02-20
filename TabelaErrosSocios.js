import { LightningElement, track } from 'lwc';
import LISTA_CHEIA from '@salesforce/label/c.ListaCheia';

export default class TabelaErrosSocios extends LightningElement {
    @track modalAberto = false;
    @track paginaAtual = 1;
    @track totalPaginas = 1;
    @track registros = [];
    tamanhoPagina = 3;
    todosRegistros = [];

    connectedCallback() {   
        const dados = this.criarDadosMock();
        this.todosRegistros = dados.map((registro) =>
            this.criarRegistros(registro, 10)
        );

        this.totalPaginas = Math.max(
            Math.ceil(this.todosRegistros.length / this.tamanhoPagina), 1);

        this.aplicarPaginacao();
    }

    criarRegistros(registro, maximoVisivel = 10) {
        const erros = Array.isArray(registro.errosEndereco) ? registro.errosEndereco : [];

        const errosVisiveis = erros.slice(0, maximoVisivel).map((erro, indice) => {
            const textoExibicao = erro.message || erro.code || 'Erro desconhecido';
            const textoCompleto = `${erro.code ? erro.code + ': ' : ''}${textoExibicao}`;

            return {
                chave: `${registro.id}-erro-${indice}`,
                textoExibicao,
                textoCompleto
            };
        });

        const quantidadeRestante = Math.max(erros.length - maximoVisivel, 0);

        return {
            ...registro,
            nome: registro.name,
            errosVisiveis,
            temMais: quantidadeRestante > 0,
            quantidadeRestante
        };
    }

    criarDadosMock() {
        const gerarErros = (quantidade) => {
            const tiposMock = [
                { code: 'CEP_INVALIDO', message: 'CEP inválido' },
                { code: 'NUMERO_LOGRADOURO', message: 'Número do logradouro incorreto' },
                { code: 'NOME_CIDADE', message: 'Nome da cidade incorreto' },
                { code: 'COMPLEMENTO_INVALIDO', message: 'Complemento inválido' }
            ];

            const lista = [];
            for (let i = 0; i < quantidade; i++) {
                lista.push(tiposMock[i % tiposMock.length]);
            }

            return lista;
        };

        if (LISTA_CHEIA === 'SIM') {
            return [
                { id: 'c1', name: 'Lucas Vieira dos Santos Vaz', errosEndereco: gerarErros(1) },
                { id: 'c2', name: 'Dom', errosEndereco: gerarErros(2) },
                { id: 'c3', name: 'Gabriel', errosEndereco: gerarErros(3) },
                { id: 'c4', name: 'Bruna', errosEndereco: gerarErros(4) },
                { id: 'c5', name: 'Manu', errosEndereco: gerarErros(4) },
                { id: 'c6', name: 'Fabi', errosEndereco: gerarErros(2) },
                { id: 'c7', name: 'Hugo', errosEndereco: gerarErros(1) },
                { id: 'c8', name: 'Letícia', errosEndereco: gerarErros(3) },
                { id: 'c9', name: 'Donald', errosEndereco: gerarErros(2) },
                { id: 'c10', name: 'Paula', errosEndereco: gerarErros(1) }
            ];
        } else {
            return [
                { id: 'c1', name: 'Lucas Vieira dos Santos Vaz', errosEndereco: gerarErros(1) }
            ];
        }
    }

    paginaAnterior = () => {
        if (this.paginaAtual > 1) {
            this.paginaAtual -= 1;
            this.aplicarPaginacao();
        }
    };

    proximaPagina = () => {
        if (this.paginaAtual < this.totalPaginas) {
            this.paginaAtual += 1;
            this.aplicarPaginacao();
        }
    };

    abrirModal = () => {
        this.modalAberto = true;
    };

    fecharModal = () => {
        this.modalAberto = false;
    };

    aplicarPaginacao() {
        const inicio = (this.paginaAtual - 1) * this.tamanhoPagina;
        const fim = inicio + this.tamanhoPagina;
        this.registros = this.todosRegistros.slice(inicio, fim);
    }

    get anteriorDesabilitado() {
        return this.paginaAtual === 1;
    }

    get proximoDesabilitado() {
        return this.paginaAtual === this.totalPaginas;
    }

    get classeAnterior() {
        return this.anteriorDesabilitado ? 'proximoAnterior desabilitado' : 'proximoAnterior';
    }

    get classeProximo() {
        return this.proximoDesabilitado ? 'proximoAnterior desabilitado' : 'proximoAnterior';
    }

}