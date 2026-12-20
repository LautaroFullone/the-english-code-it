import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './Spoiler.css';

type Fase = 'idle' | 'on';
interface Sello {
	texto: string;
	rojo?: boolean;
	giro: string;
}

// Dos sellos: el segundo (rojo) responde lo que el primero deja abierto.
const SELLOS: Sello[] = [
	{ texto: 'No son clases tradicionales:', giro: '-1.5deg' },
	{ texto: 'hablás desde la primera clase.', rojo: true, giro: '1.2deg' }
];

export default function Spoiler() {
	const ref = useRef<HTMLParagraphElement>(null);
	const timer = useRef(0);
	const [fase, setFase] = useState<Fase>('idle');
	const reduce = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

	useEffect(() => {
		if (reduce) {
			setFase('on');
			return;
		}
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([e]) => {
				// Se juega una sola vez: al entrar por primera vez y queda fijo.
				if (!e.isIntersecting) return;
				io.disconnect();
				timer.current = window.setTimeout(() => setFase('on'), 350);
			},
			{ threshold: 0.8 }
		);
		io.observe(el);
		return () => {
			io.disconnect();
			clearTimeout(timer.current);
		};
	}, []);

	return (
		<p ref={ref} className="sp display text-[clamp(1.6rem,2.3vw,2.2rem)]" data-phase={reduce ? 'on' : fase}>
			{SELLOS.map((s, i) => (
				<span key={s.texto} className={`sp-b ${s.rojo ? 'rojo' : ''}`} style={{ '--i': i, '--r': s.giro } as CSSProperties}>
					{s.texto}
				</span>
			))}
		</p>
	);
}
