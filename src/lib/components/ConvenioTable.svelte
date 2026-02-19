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
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-sm);
	}

	.convenios-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.85rem;
		min-width: 900px;
	}

	thead {
		background: var(--color-primary-light);
	}

	th {
		text-align: left;
		padding: 0;
		white-space: nowrap;
	}

	.sort-btn {
		display: flex;
		align-items: center;
		gap: 0.3rem;
		width: 100%;
		padding: 0.75rem;
		background: none;
		border: none;
		cursor: pointer;
		font-weight: 600;
		font-size: 0.8rem;
		color: var(--color-primary-dark);
		font-family: inherit;
		text-transform: uppercase;
		letter-spacing: 0.3px;
	}

	.sort-btn:hover {
		background: rgba(0, 104, 55, 0.08);
	}

	.sort-arrow {
		font-size: 0.65rem;
	}

	td {
		padding: 0.65rem 0.75rem;
		border-bottom: 1px solid var(--color-border);
		vertical-align: top;
	}

	.col-convenio {
		max-width: 350px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	tr:hover td {
		background: var(--color-bg);
	}

	.badge {
		display: inline-block;
		padding: 0.15rem 0.5rem;
		border-radius: 999px;
		font-size: 0.72rem;
		font-weight: 600;
		white-space: nowrap;
	}
</style>
