export async function connect(join: string, on: (e: string, d?: any) => void) {
  const { Peer } = await import('peerjs')
  const code = join || Math.random().toString(36).slice(2, 7).toUpperCase()
  const P: any = join ? new Peer() : new Peer('gambit-' + code)
  let c: any = null
  const wire = (x: any) => { c = x; x.on('open', () => on('open')); x.on('data', (d: any) => on('data', d)); x.on('close', () => on('close')) }
  P.on('open', () => { if (join) wire(P.connect('gambit-' + code, { reliable: true })); else on('wait') })
  P.on('connection', (x: any) => { if (c) x.close(); else wire(x) })
  P.on('error', (e: any) => on('error', e.type))
  return { code, send: (d: any) => c?.send(d), close: () => P.destroy() }
}
