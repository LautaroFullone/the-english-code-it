import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './Spoiler.css';

type Fase = 'idle' | 'strike' | 'settle';
type Vars = CSSProperties & Record<`--${string}`, string>;

// Cuánto dura el trazo antes de enderezarse, por variante (ms).
const TRAZO: Record<number, number> = { 1: 1000, 2: 1000, 3: 800, 4: 1300, 5: 800 };

const Linea = ({ vars, punta = false }: { vars?: Vars; punta?: boolean }) => (
	<span className="sp-linea" style={vars} aria-hidden="true">
		<span />
		{punta && <span className="sp-punta" />}
	</span>
);

interface Props {
	variant: 1 | 2 | 3 | 4 | 5;
}

/** "No son clases tradicionales." con la frase tachada en vivo. Cinco maneras de tachar. */
export default function Spoiler({ variant }: Props) {
	const ref = useRef<HTMLParagraphElement>(null);
	const timers = useRef<number[]>([]);
	const [fase, setFase] = useState<Fase>('idle');
	const reduce = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

	useEffect(() => {
		if (reduce) {
			setFase('settle');
			return;
		}
		const el = ref.current;
		if (!el) return;
		const clear = () => {
			timers.current.forEach(clearTimeout);
			timers.current = [];
		};
		const io = new IntersectionObserver(
			([e]) => {
				clear();
				setFase('idle');
				if (!e.isIntersecting) return;
				timers.current.push(
					window.setTimeout(() => {
						setFase('strike');
						timers.current.push(window.setTimeout(() => setFase('settle'), TRAZO[variant]));
					}, 700)
				);
			},
			{ threshold: 0.8 }
		);
		io.observe(el);
		return () => {
			io.disconnect();
			clear();
		};
	}, []);

	let cuerpo;
	if (variant === 4) {
		cuerpo = (
			<>
				<span className="sp-w">
					clases
					<Linea vars={{ '--a': '-7deg', '--d': '0.45s' }} />
				</span>{' '}
				<span className="sp-w">
					tradicionales.
					<Linea vars={{ '--a': '5deg', '--d': '0.6s', '--delay': '0.55s' }} />
				</span>
			</>
		);
	} else {
		cuerpo = (
			<>
				<span className="sp-txt">clases tradicionales.</span>
				{variant === 1 && (
					<>
						<svg className="sp-garabato" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
							<path pathLength={1} d="M2 38 L298 12 L6 30 L294 22 L10 46 L296 30" />
						</svg>
						<Linea />
					</>
				)}
				{variant === 2 && (
					<>
						<Linea vars={{ '--top': '40%', '--a': '-5deg' }} />
						<Linea vars={{ '--top': '66%', '--a': '5deg', '--delay': '0.3s' }} />
					</>
				)}
				{variant === 3 && <Linea />}
				{variant === 5 && <Linea punta vars={{ '--a': '-6deg' }} />}
			</>
		);
	}

	return (
		<p ref={ref} className="display pb-1 text-[clamp(1.9rem,2.8vw,2.6rem)] text-navy-deep">
			No son&nbsp;
			<span className={`sp-frase sp-v${variant}`} data-phase={reduce ? 'settle' : fase}>
				{cuerpo}
			</span>
		</p>
	);
}
