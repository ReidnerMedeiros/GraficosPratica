// Camada de domínio - lógica central e dados mockados
function obterDadosMock() {
  return {
    barra: [
      { categoria: 'A', valor: 30 },
      { categoria: 'B', valor: 45 },
      { categoria: 'C', valor: 20 }
    ],
    linha: [
      { mes: 'Jan', valor: 10 },
      { mes: 'Fev', valor: 15 },
      { mes: 'Mar', valor: 20 },
      { mes: 'Abr', valor: 25 },
      { mes: 'Mai', valor: 30 }
    ],
    pizza: [
      { rotulo: 'Android', valor: 60 },
      { rotulo: 'iOS', valor: 30 },
      { rotulo: 'Outro', valor: 10 }
    ]
  };
}

function obterDadosPorTipo(tipo) {
  if (tipo === 'anual') {
    return {
      barra: [
        { categoria: '2021', valor: 120 },
        { categoria: '2022', valor: 150 },
        { categoria: '2023', valor: 170 }
      ],
      linha: [
        { mes: 'Jan', valor: 80 },
        { mes: 'Fev', valor: 90 },
        { mes: 'Mar', valor: 100 }
      ],
      pizza: [
        { rotulo: 'Desktop', valor: 40 },
        { rotulo: 'Mobile', valor: 60 }
      ]
    };
  }
  return obterDadosMock();
}

module.exports = { obterDadosMock, obterDadosPorTipo };
