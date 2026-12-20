'use client';

import type { ReactNode } from 'react';
import StarBorder, { type StarBorderHover } from '../StarBorder';

const Flecha = () => (
	<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M5 12h14" />
		<path d="m12 5 7 7-7 7" />
	</svg>
);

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
}: {
	href: string;
	children: ReactNode;
	solid?: boolean;
	duration?: number;
	direction?: 'clockwise' | 'counterclockwise';
	stars?: number;
	sparkle?: boolean;
	hover?: StarBorderHover;
}) {
	// Los enlaces internos (#asesoria) bajan al calendario; solo los externos abren otra pestaña
	const externo = /^https?:/.test(href);
	return (
		<>
			<StarBorder
				as="a"
				href={href}
				target={externo ? '_blank' : undefined}
				rel={externo ? 'noopener' : undefined}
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
		</>
	);
}
