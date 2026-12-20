// Programas. El precio "desde" es PENDIENTE: valor de ejemplo hasta que Tati y Vicky confirmen la cifra.
export const precioDesde = {
	moneda: 'USD',
	porMes: { 3: '000', 5: '000' } as Record<number, string>
};

export const programas = [
	{
		meses: 3,
		para: 'Para quien ya tiene base y necesita destrabarse para hablar.',
		incluye: ['Clase individual semanal de 60 minutos', 'Clase grupal semanal opcional', 'Los cuatro módulos de T-TECH', 'Audios corregidos y material en Classroom'],
		destacado: false
	},
	{
		meses: 5,
		para: 'Para quien arranca con un nivel más bajo y necesita más tiempo.',
		incluye: ['La misma metodología, con más tiempo', 'Más práctica para construir la base', 'Clase individual y grupal cada semana', 'Audios corregidos y material en Classroom'],
		destacado: true
	}
];
