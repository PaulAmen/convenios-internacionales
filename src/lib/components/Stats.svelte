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
		<div class="chart-header">
			<h3 class="chart-title">Convenios por año</h3>
			{#if activeAnio}
				<button class="clear-selection" onclick={() => toggleAnio(activeAnio)}>
					Ver todos
				</button>
			{/if}
		</div>
		<div class="chart-container">
			<div class="grid-lines">
				<div class="grid-line"><span>{maxAnio}</span></div>
				<div class="grid-line"><span>{Math.round(maxAnio / 2)}</span></div>
				<div class="grid-line"><span>0</span></div>
			</div>
			<div class="bar-chart">
				{#each anios as [anio, count]}
					<button class="bar-group" class:active={activeAnio === anio} onclick={() => toggleAnio(anio)} aria-pressed={activeAnio === anio}>
						<div class="bar-wrapper">
							<span class="bar-value">{count}</span>
							<div class="bar" style="height: {(count / maxAnio) * 100}%">
								<div class="bar-glow"></div>
							</div>
						</div>
						<span class="bar-label">{anio}</span>
					</button>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.stats {
		margin: 2rem 0;
	}

	.stats-cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.stat-card {
		background: var(--color-surface);
		border-radius: var(--radius-lg);
		padding: 1.25rem;
		text-align: center;
		box-shadow: var(--shadow-sm);
		border: 1px solid var(--color-border);
		transition: all 0.2s ease;
		cursor: pointer;
		font-family: inherit;
		position: relative;
		overflow: hidden;
	}

	.stat-card::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 4px;
		background: var(--accent, var(--color-primary));
		opacity: 0.7;
	}

	.stat-card:hover {
		transform: translateY(-3px);
		box-shadow: var(--shadow-md);
		border-color: var(--accent, var(--color-primary));
	}

	.stat-card.active {
		background-color: var(--accent-bg, var(--color-primary-light));
		border-color: var(--accent, var(--color-primary));
		box-shadow: var(--shadow-md);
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

	.stat-card.paises:hover {
		transform: none;
		border-color: var(--color-border);
		box-shadow: var(--shadow-sm);
	}

	.stat-number {
		display: block;
		font-size: 2.25rem;
		font-weight: 800;
		color: var(--accent, var(--color-primary));
		line-height: 1.1;
		margin-bottom: 0.25rem;
	}

	.stat-label {
		display: block;
		font-size: 0.75rem;
		color: var(--color-text-light);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.chart-section {
		background: var(--color-surface);
		border-radius: var(--radius-lg);
		padding: 1.5rem;
		box-shadow: var(--shadow-sm);
		border: 1px solid var(--color-border);
	}

	.chart-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1.5rem;
	}

	.chart-title {
		font-size: 1rem;
		color: var(--color-text);
		font-weight: 700;
		margin: 0;
	}

	.clear-selection {
		font-size: 0.75rem;
		color: var(--color-primary);
		background: var(--color-primary-light);
		border: none;
		padding: 0.25rem 0.75rem;
		border-radius: 999px;
		cursor: pointer;
		font-weight: 600;
		transition: all 0.2s;
	}

	.clear-selection:hover {
		background: var(--color-primary);
		color: white;
	}

	.chart-container {
		position: relative;
		height: 200px;
		margin-top: 1rem;
	}

	.grid-lines {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		pointer-events: none;
	}

	.grid-line {
		width: 100%;
		border-top: 1px dashed var(--color-border);
		position: relative;
	}

	.grid-line span {
		position: absolute;
		right: 100%;
		top: -0.5rem;
		margin-right: 0.5rem;
		font-size: 0.7rem;
		color: var(--color-text-light);
		font-weight: 600;
	}

	.bar-chart {
		position: relative;
		display: flex;
		align-items: flex-end;
		justify-content: center;
		gap: 1.5rem;
		height: 100%;
		z-index: 1;
		padding-left: 2rem;
		max-width: 600px;
		margin: 0 auto;
	}

	.bar-group {
		flex: 0 1 60px;
		display: flex;
		flex-direction: column;
		align-items: center;
		height: 100%;
		justify-content: flex-end;
		background: none;
		border: none;
		padding: 0;
		cursor: pointer;
		font-family: inherit;
		transition: all 0.2s;
	}

	.bar-wrapper {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		align-items: center;
		position: relative;
	}

	.bar {
		width: 100%;
		max-width: 44px;
		background: var(--color-primary);
		border-radius: var(--radius-sm) var(--radius-sm) 0 0;
		min-height: 4px;
		transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
		transform-origin: bottom;
		position: relative;
		overflow: hidden;
	}

	.bar-glow {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 40px;
		background: linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%);
	}

	.bar-group:hover .bar {
		background: var(--color-primary-dark);
		transform: scaleX(1.1);
	}

	.bar-group.active .bar {
		background: var(--color-primary-dark);
		box-shadow: 0 0 12px rgba(0, 104, 55, 0.3);
	}

	.bar-value {
		font-size: 0.75rem;
		font-weight: 700;
		color: var(--color-primary);
		margin-bottom: 0.5rem;
		opacity: 0;
		transform: translateY(5px);
		transition: all 0.2s;
	}

	.bar-group:hover .bar-value,
	.bar-group.active .bar-value {
		opacity: 1;
		transform: translateY(0);
	}

	.bar-label {
		font-size: 0.75rem;
		color: var(--color-text-light);
		margin-top: 0.75rem;
		font-weight: 700;
		transition: color 0.2s;
	}

	.bar-group:hover .bar-label,
	.bar-group.active .bar-label {
		color: var(--color-text);
	}

	@media (max-width: 640px) {
		.bar-chart {
			padding-left: 0;
			gap: 0.75rem;
		}

		.bar-group {
			flex: 1;
		}

		.bar-label {
			font-size: 0.65rem;
		}
	}
</style>
