import type { IconName } from '../components/Icon.astro';

export interface ItemSemana {
	icon: IconName;
	titulo: string;
	texto: string;
}

// "Tarea de audio" pasó a "Audios con feedback": el cliente la sentía poco profesional.
export const semana: ItemSemana[] = [
	{
		icon: 'video',
		titulo: 'Clase individual',
		texto: 'Una reunión de una hora por Meet, armada para tu caso: simular una entrevista, explicar tu trabajo o preparar la meeting que se viene.'
	},
	{
		icon: 'users',
		titulo: 'Clase grupal',
		texto: 'Una vez por semana nos juntamos en grupo para debatir temas de IT y dar tu opinión frente a otros profesionales.'
	},
	{
		icon: 'mic',
		titulo: 'Audios con feedback',
		texto: 'A lo largo de las clases nos mandás audios como ejercicio y te los devolvemos corregidos, con los puntos que encontramos para mejorar.'
	},
	{
		icon: 'bookOpen',
		titulo: 'Material',
		texto: 'Vas a poder acceder desde Classroom a todo el material que trabajás, además de las presentaciones y los videos que usamos en clase, para repasar cuando quieras.'
	},
	{
		icon: 'messageCircle',
		titulo: 'Comunidad',
		texto: 'Te sumamos a nuestra comunidad de WhatsApp con los demás alumnos, donde compartimos información. Además, tu CV queda disponible para una consultora.'
	}
];
