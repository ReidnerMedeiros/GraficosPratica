// Camada de aplicação - orquestra regras simples e chamaria o domínio/serviços
const graficoServico = require('../dominio/graficoServico');

function obterDadosMock() {
  return graficoServico.obterDadosMock();
}

function obterDadosPorTipo(tipo) {
  return graficoServico.obterDadosPorTipo(tipo);
}

module.exports = { obterDadosMock, obterDadosPorTipo };
