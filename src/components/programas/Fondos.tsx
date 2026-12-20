'use client';

import DotGrid from '../DotGrid';
import LineWaves from '../LineWaves';
import GradientBlinds from '../GradientBlinds';

// Fondos de la sección Programas. Van detrás del contenido y no capturan el puntero:
// los componentes escuchan el cursor en la ventana.
const capa = 'pointer-events-none absolute inset-0 -z-10';

export function FondoPuntos() {
	return (
		<div className={capa} aria-hidden="true">
			<DotGrid dotSize={5} gap={26} baseColor="#3a41a6" activeColor="#c4c8ff" proximity={190} glow={0.7} />
		</div>
	);
}

export function FondoOndas() {
	return (
		<div className={capa} aria-hidden="true">
			<LineWaves color1="#5560e8" color2="#3a41a6" color3="#aab0ff" brightness={1} edgeFade={0.25} speed={0.6} />
		</div>
	);
}

export function FondoPersianas() {
	return (
		<div className={`${capa} opacity-80`} aria-hidden="true">
			<GradientBlinds gradientColors={['#1b2163', '#2f2f75', '#444dcc', '#2f2f75']} angle={18} noise={0.2} blindCount={16} spotlightRadius={0.45} spotlightOpacity={0.5} shine={0.4} mixBlendMode="screen" />
		</div>
	);
}
