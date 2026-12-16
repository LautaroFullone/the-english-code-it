// Rampa de las cards de "Así es una semana": de oscuro a claro según la posición.
// Ninguna llega a negro. Los dos últimos pasos pasan a texto oscuro para mantener el contraste.
export interface Tono {
	bg: string;
	fg: string;
	body: string;
	ico: string;
	icoFg: string;
}

const claro = { fg: '#13163d', body: '#1b2163', ico: '#13163d', icoFg: '#f2f4f5' };
const oscuro = { fg: '#f2f4f5', body: '#d3d8ea', ico: '#444dcc', icoFg: '#f2f4f5' };

export const tonos: Tono[] = [
	{ bg: '#1b2163', ...oscuro }, // navy
	{ bg: '#2f3797', ...oscuro }, // entre navy y code blue
	{ bg: '#444dcc', ...oscuro, body: '#f2f4f5', ico: '#13163d' }, // code blue
	{ bg: '#8a91ff', ...claro, ico: '#13163d' }, // violeta de pulso
	{ bg: '#d3d8ea', ...claro } // pale blue
];

export const tonoVars = (t: Tono) => `--bg:${t.bg};--fg:${t.fg};--body:${t.body};--ico:${t.ico};--icofg:${t.icoFg}`;
