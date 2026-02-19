<script>
	import { getEstadoColor, getEstadoBgColor } from '$lib/utils/helpers.js';

	let { stats, activeEstado = '', activeAnio = '', onFilterEstado = () => {}, onFilterAnio = () => {} } = $props();

	const maxAnio = $derived(Math.max(...Object.values(stats.porAnio)));
	const anios = $derived(Object.entries(stats.porAnio).sort(([a], [b]) => Number(a) - Number(b)));

	function toggleEstado(estado) {
		onFilterEstado(activeEstado === estado ? '' : estado);
	}

	function toggleAnio(anio) {
		onFilterAnio(activeAnio === anio ? '' : anio);
	}
</script>

<section class="stats" aria-label="Estadísticas de convenios">
	<div class="stats-cards">
		<button
			class="stat-card total"
			class:active={activeEstado === ''}
			onclick={() => onFilterEstado('')}
			aria-pressed={activeEstado === ''}
		>
			<span class="stat-number">{stats.total}</span>
			<span class="stat-label">Total Convenios</span>
		</button>
		<button
			class="stat-card"
			class:active={activeEstado === 'Activo'}
			style="--accent: var(--color-activo); --accent-bg: var(--color-activo-bg)"
			onclick={() => toggleEstado('Activo')}
			aria-pressed={activeEstado === 'Activo'}
		>
			<span class="stat-number">{stats.activos}</span>
			<span class="stat-label">Activos</span>
		</button>
		<button
			class="stat-card"
			class:active={activeEstado === 'Activo pero inoperativo'}
			style="--accent: var(--color-inoperativo); --accent-bg: var(--color-inoperativo-bg)"
			onclick={() => toggleEstado('Activo pero inoperativo')}
			aria-pressed={activeEstado === 'Activo pero inoperativo'}
		>
			<span class="stat-number">{stats.inoperativos}</span>
			<span class="stat-label">Inoperativos</span>
		</button>
		<button
			class="stat-card"
			class:active={activeEstado === 'Por renovar'}
			style="--accent: var(--color-renovar); --accent-bg: var(--color-renovar-bg)"
			onclick={() => toggleEstado('Por renovar')}
			aria-pressed={activeEstado === 'Por renovar'}
		>
			<span class="stat-number">{stats.porRenovar}</span>
			<span class="stat-label">Por renovar</span>
		</button>
		<button
			class="stat-card"
			class:active={activeEstado === 'Caducado'}
			style="--accent: var(--color-caducado); --accent-bg: var(--color-caducado-bg)"
			onclick={() => toggleEstado('Caducado')}
			aria-pressed={activeEstado === 'Caducado'}
		>
			<span class="stat-number">{stats.caducados}</span>
			<span class="stat-label">Caducados</span>
		</button>
		<div class="stat-card paises">
			<span class="stat-number">{stats.paises}</span>
			<span class="stat-label">Países</span>
		</div>
	</div>

	<div class="chart-section">
		<h3 class="chart-title">Convenios por año</h3>
		<div class="bar-chart">
			{#each anios as [anio, count]}
				<button class="bar-group" class:active={activeAnio === anio} onclick={() => toggleAnio(anio)} aria-pressed={activeAnio === anio}>
					<span class="bar-value">{count}</span>
					<div class="bar" style="height: {(count / maxAnio) * 100}%"></div>
					<span class="bar-label">{anio}</span>
				</button>
			{/each}
		</div>
	</div>
</section>

<style>
	.stats {
		margin: 1.5rem 0;
	}

	.stats-cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
		gap: 0.75rem;
		margin-bottom: 1.5rem;
	}

	.stat-card {
		background: var(--color-surface);
		border-radius: var(--radius-md);
		padding: 1rem;
		text-align: center;
		box-shadow: var(--shadow-sm);
		border: 2px solid transparent;
		border-left: 4px solid var(--accent, var(--color-primary));
		background-color: var(--accent-bg, var(--color-primary-light));
		transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
		cursor: pointer;
		font-family: inherit;
	}

	.stat-card:hover {
		transform: translateY(-2px);
		box-shadow: var(--shadow-md);
	}

	.stat-card.active {
		border-color: var(--accent, var(--color-primary));
		box-shadow: var(--shadow-md), 0 0 0 2px var(--accent, var(--color-primary));
		transform: translateY(-2px);
	}

	.stat-card.total {
		--accent: var(--color-primary);
		--accent-bg: var(--color-primary-light);
	}

	.stat-card.paises {
		--accent: var(--color-secondary);
		--accent-bg: var(--color-secondary-light);
		cursor: default;
	}

	.stat-number {
		display: block;
		font-size: 2rem;
		font-weight: 800;
		color: var(--accent, var(--color-primary));
		line-height: 1;
	}

	.stat-label {
		display: block;
		font-size: 0.8rem;
		color: var(--color-text-light);
		margin-top: 0.25rem;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.5px;
	}

	.chart-section {
		background: var(--color-surface);
		border-radius: var(--radius-md);
		padding: 1.25rem;
		box-shadow: var(--shadow-sm);
	}

	.chart-title {
		font-size: 0.95rem;
		color: var(--color-text-light);
		margin-bottom: 1rem;
		font-weight: 600;
	}

	.bar-chart {
		display: flex;
		align-items: flex-end;
		gap: 0.75rem;
		height: 150px;
		padding-top: 1.5rem;
	}

	.bar-group {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		height: 100%;
		justify-content: flex-end;
		background: none;
		border: 2px solid transparent;
		border-radius: var(--radius-sm);
		padding: 0.25rem;
		cursor: pointer;
		font-family: inherit;
		transition: border-color 0.2s, background-color 0.2s;
	}

	.bar-group:hover {
		background-color: var(--color-primary-light);
	}

	.bar-group.active {
		border-color: var(--color-primary);
		background-color: var(--color-primary-light);
	}

	.bar-value {
		font-size: 0.8rem;
		font-weight: 700;
		color: var(--color-primary);
		margin-bottom: 0.25rem;
	}

	.bar {
		width: 100%;
		max-width: 60px;
		background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
		border-radius: var(--radius-sm) var(--radius-sm) 0 0;
		min-height: 8px;
		transition: height 0.5s ease;
	}

	.bar-label {
		font-size: 0.8rem;
		color: var(--color-text-light);
		margin-top: 0.5rem;
		font-weight: 600;
	}
</style>
