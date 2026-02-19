<script>
	import { getEstadoColor, getEstadoBgColor } from '$lib/utils/helpers.js';

	let { convenios } = $props();

	let sortKey = $state('anio');
	let sortDir = $state(-1);

	function sort(key) {
		if (sortKey === key) {
			sortDir *= -1;
		} else {
			sortKey = key;
			sortDir = key === 'convenio' || key === 'pais' ? 1 : -1;
		}
	}

	const sorted = $derived(
		[...convenios].sort((a, b) => {
			const va = a[sortKey] ?? '';
			const vb = b[sortKey] ?? '';
			if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * sortDir;
			return String(va).localeCompare(String(vb), 'es') * sortDir;
		})
	);

	const columns = [
		{ key: 'convenio', label: 'Convenio' },
		{ key: 'pais', label: 'País' },
		{ key: 'anio', label: 'Año' },
		{ key: 'estado', label: 'Estado' },
		{ key: 'suscripcion', label: 'Suscripción' },
		{ key: 'caducidad', label: 'Caducidad' },
		{ key: 'duracion', label: 'Duración' }
	];
</script>

<div class="table-wrapper">
	<table class="convenios-table">
		<thead>
			<tr>
				{#each columns as col}
					<th>
						<button class="sort-btn" onclick={() => sort(col.key)}>
							{col.label}
							{#if sortKey === col.key}
								<span class="sort-arrow">{sortDir === 1 ? '▲' : '▼'}</span>
							{/if}
						</button>
					</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each sorted as c (c.id)}
				<tr>
					<td class="col-convenio" title={c.convenio}>{c.convenio}</td>
					<td>{c.pais || '—'}</td>
					<td>{c.anio || '—'}</td>
					<td>
						<span class="badge" style="background: {getEstadoBgColor(c.estado)}; color: {getEstadoColor(c.estado)}">
							{c.estado}
						</span>
					</td>
					<td>{c.suscripcion || '—'}</td>
					<td>{c.caducidad || '—'}</td>
					<td>{c.duracion || '—'}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.table-wrapper {
		overflow-x: auto;
		background: var(--color-surface);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-sm);
		border: 1px solid var(--color-border);
	}

	.convenios-table {
		width: 100%;
		border-collapse: separate;
		border-spacing: 0;
		font-size: 0.875rem;
		min-width: 900px;
	}

	thead {
		background: var(--color-bg);
	}

	th {
		text-align: left;
		padding: 0;
		white-space: nowrap;
		border-bottom: 1px solid var(--color-border);
		font-weight: 600;
	}
	
	th:first-child {
		border-top-left-radius: var(--radius-lg);
	}
	
	th:last-child {
		border-top-right-radius: var(--radius-lg);
	}

	.sort-btn {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		width: 100%;
		padding: 1rem 1.25rem;
		background: none;
		border: none;
		cursor: pointer;
		font-weight: 700;
		font-size: 0.75rem;
		color: var(--color-text-light);
		font-family: inherit;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		transition: background 0.2s;
	}

	.sort-btn:hover {
		background: rgba(0, 0, 0, 0.02);
		color: var(--color-primary);
	}

	.sort-arrow {
		font-size: 0.65rem;
		color: var(--color-primary);
	}

	td {
		padding: 1rem 1.25rem;
		border-bottom: 1px solid var(--color-border);
		vertical-align: middle;
		color: var(--color-text);
		transition: background 0.2s;
	}
	
	tr:last-child td {
		border-bottom: none;
	}

	.col-convenio {
		max-width: 400px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-weight: 500;
	}

	tbody tr:hover td {
		background: var(--color-bg);
	}

	.badge {
		display: inline-flex;
		align-items: center;
		padding: 0.25rem 0.75rem;
		border-radius: 9999px;
		font-size: 0.75rem;
		font-weight: 700;
		white-space: nowrap;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}
</style>
