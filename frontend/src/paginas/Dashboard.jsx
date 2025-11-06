import React, { useEffect, useState } from 'react'
import ChartBar from '../componentes/ChartBar'
import ChartLine from '../componentes/ChartLine'
import ChartPie from '../componentes/ChartPie'
import api from '../servicos/api'

export default function Dashboard(){
  const [dados, setDados] = useState(null)
  const [erro, setErro] = useState(null)

  useEffect(()=>{
    api.get('/dados/mock')
      .then(res => setDados(res.data))
      .catch(err => setErro('Erro ao buscar dados: ' + err.message))
  },[])

  if(erro) return <div>{erro}</div>
  if(!dados) return <div>Carregando dados...</div>

  return (
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, padding: 24}}>
      <div style={{gridColumn: '1 / span 2'}}>
        <ChartBar dados={dados.barra} />
      </div>
      <ChartLine dados={dados.linha} />
      <ChartPie dados={dados.pizza} />
    </div>
  )
}
