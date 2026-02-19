<script>
	import { getEstadoColor, getEstadoBgColor } from '$lib/utils/helpers.js';

	let { convenio } = $props();

	let expanded = $state(false);
</script>

<article class="card" style="--estado-color: {getEstadoColor(convenio.estado)}; --estado-bg: {getEstadoBgColor(convenio.estado)}">
	<div class="card-header">
		<span class="badge" style="background: {getEstadoBgColor(convenio.estado)}; color: {getEstadoColor(convenio.estado)}">
			{convenio.estado}
		</span>
		{#if convenio.pais}
			<span class="pais">{convenio.pais}</span>
		{/if}
	</div>

	<h3 class="card-title">{convenio.convenio}</h3>

	{#if convenio.objeto}
		<p class="card-objeto">{convenio.objeto}</p>
	{/if}

	<div class="card-meta">
		{#if convenio.anio}
			<span class="meta-item">
				<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
				{convenio.anio}
			</span>
		{/if}
		{#if convenio.duracion}
			<span class="meta-item">
				<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
				{convenio.duracion}
			</span>
		{/if}
	</div>

	{#if convenio.suscripcion || convenio.caducidad}
		<div class="card-dates">
			{#if convenio.suscripcion}
				<span class="date-item">Suscripción: {convenio.suscripcion}</span>
			{/if}
			{#if convenio.caducidad}
				<span class="date-item">Caducidad: {convenio.caducidad}</span>
			{/if}
		</div>
	{/if}

	{#if convenio.actividad}
		<div class="actividad-section">
			<button class="actividad-toggle" onclick={() => expanded = !expanded}>
				{expanded ? 'Ocultar' : 'Ver'} actividades
				<svg class="chevron" class:rotated={expanded} viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5">
					<path d="m6 9 6 6 6-6" />
				</svg>
			</button>
			{#if expanded}
				<p class="actividad-text">{convenio.actividad}</p>
			{/if}
		</div>
	{/if}
</article>

<style>
	.card {
		background: var(--color-surface);
		border-radius: var(--radius-md);
		padding: 1.25rem;
		box-shadow: var(--shadow-sm);
		border-left: 4px solid var(--estado-color);
		transition: box-shadow 0.2s, transform 0.2s;
	}

	.card:hover {
		box-shadow: var(--shadow-md);
		transform: translateY(-2px);
	}

	.card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0.75rem;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.badge {
		display: inline-block;
		padding: 0.2rem 0.65rem;
		border-radius: 999px;
		font-size: 0.75rem;
		font-weight: 600;
	}

	.pais {
		font-size: 0.8rem;
		color: var(--color-text-light);
		font-weight: 500;
	}

	.card-title {
		font-size: 0.95rem;
		font-weight: 600;
		line-height: 1.4;
		margin-bottom: 0.5rem;
		color: var(--color-text);
	}

	.card-objeto {
		font-size: 0.85rem;
		color: var(--color-text-light);
		line-height: 1.5;
		margin-bottom: 0.5rem;
	}

	.card-meta {
		display: flex;
		gap: 1rem;
		margin-bottom: 0.5rem;
		flex-wrap: wrap;
	}

	.meta-item {
		display: flex;
		align-items: center;
		gap: 0.3rem;
		font-size: 0.8rem;
		color: var(--color-text-light);
	}

	.card-dates {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
		margin-bottom: 0.5rem;
	}

	.date-item {
		font-size: 0.78rem;
		color: var(--color-text-light);
	}

	.actividad-section {
		margin-top: 0.5rem;
		border-top: 1px solid var(--color-border);
		padding-top: 0.5rem;
	}

	.actividad-toggle {
		display: flex;
		align-items: center;
		gap: 0.3rem;
		background: none;
		border: none;
		color: var(--color-secondary);
		font-size: 0.8rem;
		cursor: pointer;
		font-weight: 500;
		font-family: inherit;
		padding: 0.2rem 0;
	}

	.actividad-toggle:hover {
		text-decoration: underline;
	}

	.chevron {
		transition: transform 0.2s;
	}

	.chevron.rotated {
		transform: rotate(180deg);
	}

	.actividad-text {
		font-size: 0.82rem;
		color: var(--color-text-light);
		line-height: 1.5;
		margin-top: 0.5rem;
		white-space: pre-line;
	}
</style>
