'use client';

import type { ReactNode } from 'react';
import SpecularButton from '../SpecularButton';
import StarBorder, { type StarBorderHover } from '../StarBorder';
import Magnet from '../Magnet';

const Flecha = () => (
	<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M5 12h14" />
		<path d="m12 5 7 7-7 7" />
	</svg>
);

// Imán: el botón se acerca al cursor y vuelve. En mobile ocupa todo el ancho.
function Iman({ children, activo }: { children: ReactNode; activo?: boolean }) {
	if (!activo) return <>{children}</>;
	return (
		<Magnet padding={70} magnetStrength={5} maxOffset={14} wrapperClassName="max-sm:!block max-sm:!w-full">
			{children}
		</Magnet>
	);
}

const TONOS = {
	rojo: { tint: '#c9202d', tintOpacity: 0.92, lineColor: '#ffd9dc', baseColor: '#7a1018' },
	navy: { tint: '#13163d', tintOpacity: 0.9, lineColor: '#8a91ff', baseColor: '#2f2f75' },
	vidrio: { tint: '#ffffff', tintOpacity: 0.1, lineColor: '#ffffff', baseColor: '#6b73c9' }
};

// Botón de vidrio con borde especular. El destino se abre con un solo window.open.
export function SpecularCta({
	href,
	children,
	tono = 'rojo',
	speed = 1,
	iman = false
}: {
	href: string;
	children: ReactNode;
	tono?: keyof typeof TONOS;
	speed?: number;
	iman?: boolean;
}) {
	const t = TONOS[tono];
	return (
		<Iman activo={iman}>
			<SpecularButton
				size="lg"
				radius={12}
				{...t}
				textColor="#ffffff"
				glow={0.9}
				speed={speed}
				autoAnimate
				onClick={() => window.open(href, '_blank', 'noopener')}
				className="w-full sm:w-auto"
			>
				<span className="font-bold">{children}</span>
				<Flecha />
			</SpecularButton>
		</Iman>
	);
}

// Borde con estrellas que lo recorren. Cada botón puede ir a su propio ritmo y sentido.
export function StarCta({
	href,
	children,
	solid = false,
	duration = 3.5,
	direction = 'clockwise',
	stars = 1,
	sparkle = false,
	hover = 'lap',
	iman = false
}: {
	href: string;
	children: ReactNode;
	solid?: boolean;
	duration?: number;
	direction?: 'clockwise' | 'counterclockwise';
	stars?: number;
	sparkle?: boolean;
	hover?: StarBorderHover;
	iman?: boolean;
}) {
	return (
		<Iman activo={iman}>
			<StarBorder
				as="a"
				href={href}
				target="_blank"
				rel="noopener"
				radius={12}
				duration={duration}
				direction={direction}
				stars={stars}
				sparkle={sparkle}
				hover={hover}
				glow={0.8}
				color={solid ? '#ffd9dc' : '#d3d8ea'}
				backgroundColor={solid ? '#c9202d' : 'transparent'}
				textColor="#ffffff"
				borderColor={solid ? 'rgb(255 255 255 / 0.25)' : 'rgb(242 244 245 / 0.35)'}
				className="min-h-14 w-full justify-center px-6 text-[1.125rem] font-bold no-underline sm:w-auto"
			>
				<span className="inline-flex items-center gap-2.5">
					{children}
					<Flecha />
				</span>
			</StarBorder>
		</Iman>
	);
}
