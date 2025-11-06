import React from 'react'
import { Chart } from 'react-google-charts'

export default function ChartBar({ dados }){
  const data = [
    ['Categoria', 'Valor'],
    ...dados.map(item => [item.categoria, item.valor])
  ]

  const options = {
    title: 'Gráfico de Barras',
    legend: { position: 'none' }
  }

  return <Chart chartType='Bar' width='100%' height='300px' data={data} options={options} />
}
