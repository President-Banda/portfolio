import styles from './OpeningSequence.module.css'

const count = 448
const layerCount = 12
const goldenAngle = Math.PI * (3 - Math.sqrt(5))

// Interleave points from the whole sphere across layers. Each layer can
// drift at a different depth without repainting hundreds of moving shadows.
const layers = Array.from({ length: layerCount }, () => [])
for (let i = 0; i < count; i++) {
  const latitude = 1 - 2 * (i + 0.5) / count
  const radius = Math.sqrt(1 - latitude * latitude)
  const angle = i * goldenAngle
  const depth = Math.cos(angle) * radius
  const across = Math.sin(angle) * radius
  const light = depth * .68 - latitude * .46 - across * .32
  const colour = light > .54 ? 'var(--mote-glint)' : light > .12 ? 'var(--mote-lit)' : depth > 0 ? 'var(--mote-mid)' : 'var(--mote-shade)'
  layers[i % layerCount].push(`${(across * 61).toFixed(1)}em ${(latitude * 61).toFixed(1)}em 0 ${depth > .3 ? '.28em' : '0'} ${colour}`)
}

const dustStyles = layers.map((points, layer) => {
  const phase = layer * goldenAngle
  return {
    boxShadow: points.join(','),
    '--spread': (1.45 + layer * .105).toFixed(2),
    '--twist': `${Math.round(Math.sin(phase) * 35)}deg`,
    '--drift-x': `${Math.round(Math.cos(phase) * 27)}em`,
    '--drift-y': `${Math.round(Math.sin(phase) * 33 - 15)}em`,
  }
})

export default function OpeningSequence() {
  return (
    <div aria-hidden="true" className={styles.opening}>
      <div className={styles.upper} />
      <div className={styles.lower} />
      <div className={styles.left} />
      <div className={styles.right} />
      <div className={styles.tableau}>
        <div className={styles.sphere}>
          {dustStyles.map((style, layer) => <i key={layer} className={styles.motes} style={style} />)}
        </div>
        <i className={styles.socket} />
        <div className={styles.sword} />
      </div>
      <div className={`${styles.stroke} ${styles.downstroke}`}><i /></div>
      <div className={`${styles.stroke} ${styles.backstroke}`}><i /></div>
    </div>
  )
}
