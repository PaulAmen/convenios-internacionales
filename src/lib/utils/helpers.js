/**
 * @param {string} estado
 * @returns {string}
 */
export function getEstadoColor(estado) {
	const colors = {
		'Activo': 'var(--color-activo)',
		'Activo pero inoperativo': 'var(--color-inoperativo)',
		'Por renovar': 'var(--color-renovar)',
		'Caducado': 'var(--color-caducado)'
	};
	return colors[estado] || 'var(--color-text-light)';
}

/**
 * @param {string} estado
 * @returns {string}
 */
export function getEstadoBgColor(estado) {
	const colors = {
		'Activo': 'var(--color-activo-bg)',
		'Activo pero inoperativo': 'var(--color-inoperativo-bg)',
		'Por renovar': 'var(--color-renovar-bg)',
		'Caducado': 'var(--color-caducado-bg)'
	};
	return colors[estado] || '#f8f9fa';
}

/**
 * @param {Array} convenios
 * @returns {{ total: number, activos: number, inoperativos: number, porRenovar: number, caducados: number, paises: number, porAnio: Record<number, number> }}
 */
export function calcularEstadisticas(convenios) {
	const stats = {
		total: convenios.length,
		activos: 0,
		inoperativos: 0,
		porRenovar: 0,
		caducados: 0,
		paises: 0,
		porAnio: {}
	};

	const paisesSet = new Set();

	for (const c of convenios) {
		if (c.estado === 'Activo') stats.activos++;
		else if (c.estado === 'Activo pero inoperativo') stats.inoperativos++;
		else if (c.estado === 'Por renovar') stats.porRenovar++;
		else if (c.estado === 'Caducado') stats.caducados++;

		if (c.pais) paisesSet.add(c.pais);
		if (c.anio) stats.porAnio[c.anio] = (stats.porAnio[c.anio] || 0) + 1;
	}

	stats.paises = paisesSet.size;
	return stats;
}

/**
 * @param {Array} convenios
 * @param {{ search: string, pais: string, estado: string, anio: string }} filters
 * @returns {Array}
 */
export function filtrarConvenios(convenios, filters) {
	return convenios.filter(c => {
		if (filters.search) {
			const term = filters.search.toLowerCase();
			const match = c.convenio.toLowerCase().includes(term) ||
				c.objeto.toLowerCase().includes(term) ||
				c.pais.toLowerCase().includes(term) ||
				c.actividad.toLowerCase().includes(term);
			if (!match) return false;
		}
		if (filters.pais && c.pais !== filters.pais) return false;
		if (filters.estado && c.estado !== filters.estado) return false;
		if (filters.anio && c.anio !== parseInt(filters.anio)) return false;
		return true;
	});
}

/** @type {Record<string, [number, number]>} */
export const coordenadasPaises = {
	'Venezuela': [6.42, -66.59],
	'España': [40.46, -3.75],
	'Ecuador': [-1.83, -78.18],
	'Panamá': [8.54, -80.78],
	'Canadá': [56.13, -106.35],
	'Perú': [-9.19, -75.02],
	'Argentina': [-38.42, -63.62],
	'México': [23.63, -102.55],
	'Italia': [41.87, 12.57],
	'Cuba': [21.52, -77.78],
	'Colombia': [4.57, -74.30],
	'Paraguay': [-23.44, -58.44],
	'Chile': [-35.68, -71.54]
};
