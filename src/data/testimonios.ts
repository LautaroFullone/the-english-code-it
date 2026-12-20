// Testimonios reales, tomados de las capturas de WhatsApp de su Instagram (brief/testimonios-info.txt).
// Solo se corrigieron tildes y puntuación. PENDIENTE: consentimiento de cada alumno para mostrar nombre.
// PENDIENTE: confirmar si Ezequiel es el mismo Eze de otro chat; si lo es, sacarlo.
// "Valentina" es un nombre de ejemplo para la alumna que en el chat figura sin nombre en la web.
export interface Mensaje {
	id: string;
	nombre: string;
	hora: string;
	/** Mensajes del chat, en orden, tal como los escribieron (recortados). */
	textos: string[];
}

export const mensajes: Mensaje[] = [
	{
		id: 'eze',
		nombre: 'Eze',
		hora: '18:42',
		textos: ['¡Me súper gustó!', 'Desde el minuto cero hablando inglés.']
	},
	{
		id: 'calvin',
		nombre: 'Calvin',
		hora: '16:48',
		textos: ['Me gustan mucho las clases, la verdad.', 'Siento que estoy aprendiendo y de a poquitos voy mejorando.']
	},
	{
		id: 'nico',
		nombre: 'Nico',
		hora: '20:05',
		textos: ['Fue divertido. Lo bueno es que me hizo preguntas que no me hicieron nunca en otros lados, con respecto a explicar cosas de mi trabajo.']
	},
	{
		id: 'ezequiel',
		nombre: 'Ezequiel',
		hora: '21:15',
		textos: ['Les quería agradecer por las clases.', 'Me sentí muy cómodo haciéndolas, me parecieron súper entretenidas y están muy buenas.']
	},
	{
		id: 'valentina',
		nombre: 'Valentina',
		hora: '09:12',
		textos: [
			'Me preocupaba que fuera un curso más del montón. Pero al ver que todo era en inglés […] sentí que era diferente a lo que había probado antes.',
			'Principalmente tengo más confianza para hablar en inglés.'
		]
	},
	{
		id: 'tici',
		nombre: 'Tici',
		hora: '11:30',
		textos: [
			'…simulamos una entrevista y pudo darme tips y consejos prácticos que me dieron seguridad para poder hablar con fluidez.',
			'La recomiendo […] por su calidez y gran profesionalismo.'
		]
	}
];

/** Retraso (ms) con que aparece cada mensaje de un chat, según lo que tarda en leerse el anterior. */
export function retardos(m: Mensaje): number[] {
	const out: number[] = [];
	let t = 0;
	m.textos.forEach((x) => {
		out.push(t);
		t += 250 + x.length * 2.5;
	});
	return out;
}

export const porId = (id: string) => mensajes.find((m) => m.id === id)!;
