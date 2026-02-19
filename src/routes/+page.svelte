<script>
	import { convenios as allConvenios } from '$lib/data/convenios.js';
	import { calcularEstadisticas, filtrarConvenios } from '$lib/utils/helpers.js';
	import Header from '$lib/components/Header.svelte';
	import Stats from '$lib/components/Stats.svelte';
	import MapView from '$lib/components/MapView.svelte';
	import Filters from '$lib/components/Filters.svelte';
	import ViewToggle from '$lib/components/ViewToggle.svelte';
	import ConvenioCard from '$lib/components/ConvenioCard.svelte';
	import ConvenioTable from '$lib/components/ConvenioTable.svelte';

	let filters = $state({ search: '', pais: '', estado: '', anio: '' });
	let view = $state('cards');

	const stats = calcularEstadisticas(allConvenios);

	const filteredConvenios = $derived(filtrarConvenios(allConvenios, filters));

	const paises = [...new Set(allConvenios.map(c => c.pais).filter(Boolean))].sort();
	const estados = ['Activo', 'Activo pero inoperativo', 'Por renovar', 'Caducado'];
	const anios = [...new Set(allConvenios.map(c => c.anio).filter(Boolean))].sort();

	function handleSelectPais(pais) {
		filters.pais = filters.pais === pais ? '' : pais;
	}

	function handleFilterEstado(estado) {
		filters.estado = estado;
	}

	function handleFilterAnio(anio) {
		filters.anio = anio;
	}
</script>

<svelte:head>
	<title>Convenios Internacionales - UNESUM</title>
	<meta name="description" content="Consulta los convenios internacionales vigentes de la Universidad Estatal del Sur de Manabí" />
</svelte:head>

<Header />

<main class="container">
	<Stats
		{stats}
		activeEstado={filters.estado}
		activeAnio={filters.anio}
		onFilterEstado={handleFilterEstado}
		onFilterAnio={handleFilterAnio}
	/>

	<MapView convenios={filteredConvenios} onSelectPais={handleSelectPais} />

	<Filters
		bind:filters
		{paises}
		{estados}
		{anios}
		resultCount={filteredConvenios.length}
		total={allConvenios.length}
	/>

	<ViewToggle bind:view />

	{#if filteredConvenios.length === 0}
		<div class="empty-state">
			<p>No se encontraron convenios con los filtros seleccionados.</p>
		</div>
	{:else if view === 'cards'}
		<div class="cards-grid">
			{#each filteredConvenios as convenio (convenio.id)}
				<ConvenioCard {convenio} />
			{/each}
		</div>
	{:else}
		<ConvenioTable convenios={filteredConvenios} />
	{/if}
</main>

<footer class="footer">
	<div class="container">
		<p>&copy; {new Date().getFullYear()} Universidad Estatal del Sur de Manabí — Dirección de Cooperación e Internacionalización</p>
		<p class="credits">by: <a href="mailto:paul.amen@unesum.edu.ec">paul.amen@unesum.edu.ec</a></p>
	</div>
</footer>

<style>
	main {
		padding-top: 2.5rem;
		padding-bottom: 4rem;
	}

	.cards-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
	}

	@media (min-width: 768px) {
		.cards-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1100px) {
		.cards-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.empty-state {
		text-align: center;
		padding: 4rem 1.5rem;
		background: var(--color-surface);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-sm);
		color: var(--color-text-light);
		font-size: 1.125rem;
		border: 1px dashed var(--color-border);
	}

	.footer {
		background: #1e293b;
		color: rgba(255, 255, 255, 0.8);
		text-align: center;
		padding: 2.5rem 0;
		font-size: 0.875rem;
		margin-top: auto;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.credits {
		font-size: 0.95rem;
		opacity: 0.9;
		font-weight: 700;
		margin-top: 0.5rem;
	}

	.credits a {
		color: inherit;
		text-decoration: none;
	}

	.credits a:hover {
		text-decoration: underline;
		opacity: 1;
	}
</style>
