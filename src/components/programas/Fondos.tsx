'use client';

import DotGrid from '../DotGrid';

// Fondos de la sección Programas. Van detrás del contenido y no capturan el puntero:
// DotGrid escucha el cursor en la ventana.
const capa = 'pointer-events-none absolute inset-0 -z-10';

// Tela fina: puntos de 2.5px cada 11px, translúcidos, hasta los bordes de la sección.
export function FondoTupido() {
	return (
		<div className={capa} aria-hidden="true">
			<DotGrid dotSize={2.5} gap={11} baseColor="#4a52c4" opacity={0.5} activeColor="#d6d9ff" proximity={230} strength={0.8} glow={0.9} />
		</div>
	);
}
