import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Papa from 'papaparse';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const csvPath = path.resolve(__dirname, '..', 'convenios.csv');
const outputPath = path.resolve(__dirname, '..', 'src', 'lib', 'data', 'convenios.js');

const csvContent = fs.readFileSync(csvPath, 'utf-8');

const { data } = Papa.parse(csvContent, {
	header: true,
	skipEmptyLines: true,
	transformHeader: (header) => {
		const map = {
			'CONVENIO': 'convenio',
			'PAIS': 'pais',
			'OBJETO': 'objeto',
			'AÑO': 'anio',
			'DURACIÓN': 'duracion',
			'SUSCRIPCIÓN': 'suscripcion',
			'CADUCIDAD': 'caducidad',
			'ESTADO': 'estado',
			'ACTIVIDAD': 'actividad'
		};
		return map[header.trim()] || header.trim().toLowerCase();
	}
});

// Clean and normalize data
const convenios = data
	.filter(row => row.convenio && row.convenio.trim())
	.map((row, index) => ({
		id: index + 1,
		convenio: (row.convenio || '').trim(),
		pais: normalizePais((row.pais || '').trim()),
		objeto: (row.objeto || '').trim(),
		anio: parseInt(row.anio) || null,
		duracion: (row.duracion || '').trim(),
		suscripcion: (row.suscripcion || '').trim(),
		caducidad: (row.caducidad || '').trim(),
		estado: normalizeEstado((row.estado || '').trim()),
		actividad: (row.actividad || '').trim()
	}));

function normalizePais(pais) {
	const map = {
		'Pánama': 'Panamá',
		'Quito': 'Ecuador'
	};
	return map[pais] || pais;
}

function normalizeEstado(estado) {
	if (!estado) return 'Sin estado';
	if (estado.toLowerCase().includes('activo pero inoperativo')) return 'Activo pero inoperativo';
	if (estado.toLowerCase().includes('por renovar')) return 'Por renovar';
	if (estado.toLowerCase().includes('caducado')) return 'Caducado';
	if (estado.toLowerCase().includes('activo')) return 'Activo';
	return estado;
}

const output = `// Auto-generated from convenios.csv — do not edit manually
// Generated on ${new Date().toISOString()}

export const convenios = ${JSON.stringify(convenios, null, '\t')};
`;

fs.writeFileSync(outputPath, output, 'utf-8');
console.log(`Parsed ${convenios.length} convenios → ${outputPath}`);
