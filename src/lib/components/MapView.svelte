<script>
	import { onMount } from 'svelte';
	import { coordenadasPaises } from '$lib/utils/helpers.js';

	let { convenios, onSelectPais = () => {} } = $props();
	let mapContainer;
	let map = $state(null);
	let leaflet = $state(null);
	let markersLayer = $state(null);

	const convenioPorPais = $derived(() => {
		const counts = {};
		for (const c of convenios) {
			if (c.pais && coordenadasPaises[c.pais]) {
				counts[c.pais] = (counts[c.pais] || 0) + 1;
			}
		}
		return counts;
	});

	onMount(async () => {
		leaflet = await import('https://unpkg.com/leaflet@1.9.4/dist/leaflet-src.esm.js');

		map = leaflet.map(mapContainer, {
			scrollWheelZoom: false
		}).setView([10, -20], 2);

		leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
			maxZoom: 18
		}).addTo(map);

		markersLayer = leaflet.layerGroup().addTo(map);

		return () => {
			map.remove();
		};
	});

	$effect(() => {
		const counts = convenioPorPais();
		if (!map || !leaflet || !markersLayer) return;

		markersLayer.clearLayers();

		for (const [pais, coords] of Object.entries(coordenadasPaises)) {
			const count = counts[pais];
			if (!count) continue;

			const radius = Math.max(8, Math.min(25, count * 5));

			const marker = leaflet.circleMarker(coords, {
				radius,
				fillColor: '#006837',
				color: '#004d29',
				weight: 2,
				fillOpacity: 0.7
			});

			marker.bindPopup(`
				<div style="text-align:center;font-family:system-ui;min-width:120px">
					<strong style="font-size:1rem">${pais}</strong><br>
					<span style="font-size:1.5rem;font-weight:800;color:#006837">${count}</span><br>
					<span style="font-size:0.8rem;color:#666">convenio${count > 1 ? 's' : ''}</span>
				</div>
			`);

			marker.on('click', () => {
				onSelectPais(pais);
			});

			markersLayer.addLayer(marker);
		}
	});
</script>

<svelte:head>
	<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
</svelte:head>

<section class="map-section" aria-label="Mapa de convenios internacionales">
	<h2 class="section-title">Mapa de Convenios</h2>
	<p class="section-desc">Haz clic en un país para filtrar los convenios</p>
	<div class="map-container" bind:this={mapContainer}></div>
</section>

<style>
	.map-section {
		margin-bottom: 2rem;
	}

	.section-title {
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--color-text);
		margin-bottom: 0.5rem;
	}

	.section-desc {
		font-size: 0.95rem;
		color: var(--color-text-light);
		margin-bottom: 1rem;
	}

	.map-container {
		height: 400px;
		border-radius: var(--radius-lg);
		overflow: hidden;
		box-shadow: var(--shadow-md);
		border: 1px solid var(--color-border);
		z-index: 1;
	}

	@media (max-width: 600px) {
		.map-container {
			height: 300px;
		}
	}
</style>
