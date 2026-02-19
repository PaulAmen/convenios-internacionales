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
		border-radius: var(--radius-lg);
		padding: 1.5rem;
		box-shadow: var(--shadow-sm);
		margin-bottom: 2rem;
		border: 1px solid var(--color-border);
	}

	.search-row {
		margin-bottom: 1rem;
	}

	.search-box {
		position: relative;
		display: flex;
		align-items: center;
	}

	.search-icon {
		position: absolute;
		left: 1rem;
		color: var(--color-text-light);
		pointer-events: none;
		opacity: 0.6;
	}

	.search-input {
		width: 100%;
		padding: 0.875rem 1rem 0.875rem 3rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		font-size: 1rem;
		font-family: inherit;
		transition: all 0.2s ease;
		background: var(--color-bg);
		color: var(--color-text);
	}

	.search-input:focus {
		outline: none;
		border-color: var(--color-primary);
		box-shadow: 0 0 0 3px var(--color-primary-light);
		background: var(--color-surface);
	}

	.search-input::placeholder {
		color: var(--color-text-light);
		opacity: 0.8;
	}

	.filter-row {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.filter-select {
		flex: 1;
		min-width: 180px;
		padding: 0.625rem 1rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		font-size: 0.9rem;
		font-family: inherit;
		background-color: var(--color-bg);
		color: var(--color-text);
		cursor: pointer;
		transition: all 0.2s ease;
		appearance: none;
		background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
		background-position: right 0.5rem center;
		background-repeat: no-repeat;
		background-size: 1.5em 1.5em;
		padding-right: 2.5rem;
	}

	.filter-select:hover {
		border-color: #cbd5e1;
	}

	.filter-select:focus {
		outline: none;
		border-color: var(--color-primary);
		box-shadow: 0 0 0 3px var(--color-primary-light);
		background-color: var(--color-surface);
	}

	.clear-btn {
		padding: 0.625rem 1.25rem;
		border: 1px solid var(--color-caducado);
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--color-caducado);
		font-size: 0.9rem;
		font-family: inherit;
		cursor: pointer;
		font-weight: 600;
		transition: all 0.2s;
		white-space: nowrap;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.clear-btn:hover {
		background: var(--color-caducado-bg);
	}

	.result-count {
		margin-top: 1rem;
		font-size: 0.875rem;
		color: var(--color-text-light);
		text-align: right;
	}

	@media (max-width: 768px) {
		.filter-select {
			min-width: 100%;
		}
		
		.clear-btn {
			width: 100%;
		}
		
		.result-count {
			text-align: left;
		}
	}
</style>
