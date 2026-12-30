'use client'
import { useState } from 'react'
import { connect } from '../lib/game/net'
export default function Multi({ api, start, close }: any) {
  const [input, setInput] = useState(''), [code, setCode] = useState(''), [msg, setMsg] = useState(''), [ready, setReady] = useState(false), [host, setHost] = useState(false)
  const leave = () => { api.current.net?.close(); api.current.net = null; setCode(''); setReady(false); setMsg('') }
  const go = async (join: string) => {
    leave(); setHost(!join); setMsg('Menghubungkan…')
    const n = await connect(join, (e, d) => {
      if (e === 'wait') setMsg('Bagikan kode ini, menunggu lawan…')
      if (e === 'open') { setReady(true); setMsg(join ? 'Terhubung. Menunggu host memulai…' : 'Lawan sudah masuk!') }
      if (e === 'data') { if (d.start) start('b'); if (d.m) api.current.recv(d.m) }
      if (e === 'close') { setReady(false); setMsg('Lawan keluar'); api.current.lost() }
      if (e === 'error') setMsg(d === 'peer-unavailable' ? 'Room tidak ditemukan' : 'Gagal terhubung: ' + d)
    })
    api.current.net = n; setCode(n.code)
  }
  return <div className="ov" style={{ zIndex: 22 }}><h1 className="serif" style={{ fontSize: 40 }}>Lobi Multiplayer</h1>
    {!code ? <><button onClick={() => go('')}>Buat Room</button>
      <input value={input} maxLength={5} placeholder="KODE ROOM" onChange={e => setInput(e.target.value.toUpperCase())} style={{ fontSize: 24, textAlign: 'center', width: 200, padding: 8 }} />
      <button disabled={input.length < 5} onClick={() => go(input)}>Gabung</button></>
      : <><h2 style={{ fontSize: 44, letterSpacing: 8 }}>{code}</h2><p>{host ? 'Kamu: Putih' : 'Kamu: Hitam'}</p>{host && ready && <button onClick={() => { api.current.net.send({ start: 1 }); start('w') }}>Mulai</button>}</>}
    <p>{msg}</p><button onClick={() => { leave(); close() }}>Kembali</button></div>
}
