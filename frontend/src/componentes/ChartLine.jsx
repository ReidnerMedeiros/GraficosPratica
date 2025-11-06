import React from 'react'
import { Chart } from 'react-google-charts'

export default function ChartLine({ dados }){
  const data = [
    ['Mês', 'Valor'],
    ...dados.map(item => [item.mes, item.valor])
  ]

  const options = {
    title: 'Gráfico de Linha',
    curveType: 'function',
    legend: { position: 'bottom' }
  }

  return <Chart chartType='Line' width='100%' height='300px' data={data} options={options} />
}
