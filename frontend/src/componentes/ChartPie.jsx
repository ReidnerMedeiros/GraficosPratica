import React from 'react'
import { Chart } from 'react-google-charts'

export default function ChartPie({ dados }){
  const data = [
    ['Rótulo', 'Valor'],
    ...dados.map(item => [item.rotulo, item.valor])
  ]

  const options = {
    title: 'Gráfico de Pizza',
    pieHole: 0.4
  }

  return <Chart chartType='PieChart' width='100%' height='300px' data={data} options={options} />
}
