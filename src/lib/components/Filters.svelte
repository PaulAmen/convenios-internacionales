<script>
	let { filters = $bindable(), paises = [], estados = [], anios = [], resultCount = 0, total = 0 } = $props();

	function clearFilters() {
		filters = { search: '', pais: '', estado: '', anio: '' };
	}

	const hasFilters = $derived(filters.search || filters.pais || filters.estado || filters.anio);
</script>

<section class="filters" aria-label="Filtros de búsqueda">
	<div class="search-row">
		<div class="search-box">
			<svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
				<circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
			</svg>
			<input
				type="search"
				placeholder="Buscar convenio, institución o país..."
				bind:value={filters.search}
				class="search-input"
			/>
		</div>
	</div>

	<div class="filter-row">
		<select bind:value={filters.pais} class="filter-select">
			<option value="">Todos los países</option>
			{#each paises as pais}
				<option value={pais}>{pais}</option>
			{/each}
		</select>

		<select bind:value={filters.estado} class="filter-select">
			<option value="">Todos los estados</option>
			{#each estados as estado}
				<option value={estado}>{estado}</option>
			{/each}
		</select>

		<select bind:value={filters.anio} class="filter-select">
			<option value="">Todos los años</option>
			{#each anios as anio}
				<option value={anio}>{anio}</option>
			{/each}
		</select>

		{#if hasFilters}
			<button class="clear-btn" onclick={clearFilters}>
				Limpiar filtros
			</button>
		{/if}
	</div>

	<div class="result-count">
		Mostrando <strong>{resultCount}</strong> de <strong>{total}</strong> convenios
	</div>
</section>

<style>
	.filters {
		background: var(--color-surface);
		border-radius: var(--radius-md);
		padding: 1.25rem;
		box-shadow: var(--shadow-sm);
		margin-bottom: 1rem;
	}

	.search-row {
		margin-bottom: 0.75rem;
	}

	.search-box {
		position: relative;
		display: flex;
		align-items: center;
	}

	.search-icon {
		position: absolute;
		left: 0.85rem;
		color: var(--color-text-light);
		pointer-events: none;
	}

	.search-input {
		width: 100%;
		padding: 0.7rem 1rem 0.7rem 2.75rem;
		border: 2px solid var(--color-border);
		border-radius: var(--radius-md);
		font-size: 0.95rem;
		font-family: inherit;
		transition: border-color 0.2s;
		background: var(--color-bg);
	}

	.search-input:focus {
		outline: none;
		border-color: var(--color-primary);
		box-shadow: 0 0 0 3px rgba(0, 104, 55, 0.1);
	}

	.filter-row {
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
	}

	.filter-select {
		flex: 1;
		min-width: 150px;
		padding: 0.55rem 0.75rem;
		border: 2px solid var(--color-border);
		border-radius: var(--radius-sm);
		font-size: 0.875rem;
		font-family: inherit;
		background: var(--color-bg);
		cursor: pointer;
		transition: border-color 0.2s;
	}

	.filter-select:focus {
		outline: none;
		border-color: var(--color-primary);
	}

	.clear-btn {
		padding: 0.55rem 1rem;
		border: none;
		border-radius: var(--radius-sm);
		background: var(--color-caducado);
		color: white;
		font-size: 0.85rem;
		font-family: inherit;
		cursor: pointer;
		font-weight: 500;
		transition: opacity 0.2s;
		white-space: nowrap;
	}

	.clear-btn:hover {
		opacity: 0.85;
	}

	.result-count {
		margin-top: 0.75rem;
		font-size: 0.85rem;
		color: var(--color-text-light);
	}

	@media (max-width: 600px) {
		.filter-select {
			min-width: 100%;
		}
	}
</style>
