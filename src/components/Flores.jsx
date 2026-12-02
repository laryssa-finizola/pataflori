// Flor do logo: seis pétalas redondas e miolo amarelo.
export function FlorLogo({ tamanho = 28 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <g fill="#FD5CCB">
        <circle cx="20" cy="8.4" r="7.3" />
        <circle cx="30" cy="14.2" r="7.3" />
        <circle cx="30" cy="25.8" r="7.3" />
        <circle cx="20" cy="31.6" r="7.3" />
        <circle cx="10" cy="25.8" r="7.3" />
        <circle cx="10" cy="14.2" r="7.3" />
      </g>
      <circle cx="20" cy="20" r="5.5" fill="#FCF183" />
    </svg>
  )
}

// Flor decorativa de pétalas compridas (usada no fechamento).
const PETALAS = [0, 60, 120, 180, 240, 300]

export function FlorDecorativa({ cor, miolo = '#FCF183', rotacao = 0, className }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <g fill={cor} transform={`rotate(${rotacao} 100 100)`}>
        {PETALAS.map((angulo) => (
          <ellipse key={angulo} cx="100" cy="52" rx="31" ry="47" transform={`rotate(${angulo} 100 100)`} />
        ))}
      </g>
      <circle cx="100" cy="100" r="27" fill={miolo} />
    </svg>
  )
}
