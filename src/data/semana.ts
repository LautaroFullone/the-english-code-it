import type { IconName } from '../components/Icon.astro';

export interface ItemSemana {
	icon: IconName;
	titulo: string;
	meta: string;
	texto: string;
}

// "Tarea de audio" pasó a "Práctica con feedback": el cliente la sentía poco profesional.
export const semana: ItemSemana[] = [
	{
		icon: 'video',
		titulo: 'Clase individual',
		meta: '1:1 · 60 min · Meet',
		texto: 'Armada para tu caso: simular una entrevista, explicar tu trabajo o preparar la meeting que se viene.'
	},
	{
		icon: 'users',
		titulo: 'Clase grupal',
		meta: 'Opcional · con Tati o Vicky',
		texto: 'Una vez por semana: debatir temas de IT y dar tu opinión frente a otros profesionales.'
	},
	{
		icon: 'mic',
		titulo: 'Práctica con feedback',
		meta: 'Semanal · en audio',
		texto: 'Grabás, te devolvemos la corrección y seguís practicando entre clase y clase.'
	},
	{
		icon: 'bookOpen',
		titulo: 'Material',
		meta: 'Google Classroom',
		texto: 'Las clases quedan grabadas, con PDFs para repasar cuando quieras.'
	},
	{
		icon: 'messageCircle',
		titulo: 'Comunidad',
		meta: 'Extra',
		texto: 'Grupo de WhatsApp de alumnos y acceso a la base de CVs de una consultora.'
	}
];
