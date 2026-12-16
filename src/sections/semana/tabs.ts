// Selector con avance automático: la barra de progreso de la pestaña activa dispara `animationend`.
export function initTabs(root: HTMLElement) {
	const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role=tab]')];
	const panels = [...root.querySelectorAll<HTMLElement>('[role=tabpanel]')];
	const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let auto = !reduce;
	if (auto) root.setAttribute('data-auto', '');

	const select = (i: number, focus = false) => {
		tabs.forEach((t, k) => {
			t.setAttribute('aria-selected', String(k === i));
			t.tabIndex = k === i ? 0 : -1;
			panels[k].hidden = k !== i;
		});
		if (focus) tabs[i].focus();
	};
	const stopAuto = () => {
		auto = false;
		root.removeAttribute('data-auto');
	};
	tabs.forEach((t, i) => {
		t.addEventListener('click', () => { stopAuto(); select(i); });
		t.addEventListener('keydown', (e) => {
			const n = tabs.length;
			if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); stopAuto(); select((i + 1) % n, true); }
			if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); stopAuto(); select((i - 1 + n) % n, true); }
		});
		t.querySelector('.sv-bar')?.addEventListener('animationend', () => {
			if (auto) select((i + 1) % tabs.length);
		});
	});
	new IntersectionObserver(([e]) => root.toggleAttribute('data-inview', e.isIntersecting), { threshold: 0.4 }).observe(root);
}
