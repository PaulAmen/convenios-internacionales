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
				<svg class="meta-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
				{convenio.anio}
			</span>
		{/if}
		{#if convenio.duracion}
			<span class="meta-item">
				<svg class="meta-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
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
		border-radius: var(--radius-lg);
		padding: 1.5rem;
		box-shadow: var(--shadow-sm);
		border: 1px solid var(--color-border);
		border-left: 5px solid var(--estado-color);
		transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.card:hover {
		box-shadow: var(--shadow-lg);
		transform: translateY(-3px);
		border-color: transparent;
	}

	.card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1rem;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		padding: 0.25rem 0.75rem;
		border-radius: 9999px;
		font-size: 0.7rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.pais {
		font-size: 0.875rem;
		color: var(--color-text-light);
		font-weight: 600;
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}

	.card-title {
		font-size: 1.125rem;
		font-weight: 700;
		line-height: 1.4;
		margin-bottom: 0.75rem;
		color: var(--color-text);
	}

	.card-objeto {
		font-size: 0.95rem;
		color: var(--color-text-light);
		line-height: 1.6;
		margin-bottom: 1rem;
		flex-grow: 1;
	}

	.card-meta {
		display: flex;
		gap: 1rem;
		margin-bottom: 1rem;
		flex-wrap: wrap;
		font-size: 0.875rem;
		color: var(--color-text-light);
		background: var(--color-bg);
		padding: 0.75rem;
		border-radius: var(--radius-md);
	}

	.meta-item {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-weight: 500;
	}

	.meta-icon {
		color: var(--color-text-light);
		opacity: 0.7;
	}

	.card-dates {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
		margin-bottom: 1rem;
		font-size: 0.8rem;
		color: var(--color-text-light);
		padding-top: 0.5rem;
		border-top: 1px dashed var(--color-border);
	}

	.date-item {
		font-weight: 500;
	}

	.actividad-section {
		margin-top: auto;
		padding-top: 0.75rem;
	}

	.actividad-toggle {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		background: none;
		border: none;
		color: var(--color-primary);
		font-size: 0.875rem;
		cursor: pointer;
		font-weight: 600;
		padding: 0.5rem 0.25rem;
		border-radius: var(--radius-sm);
		transition: background-color 0.2s;
	}

	.actividad-toggle:hover {
		background-color: var(--color-primary-light);
		text-decoration: none;
		padding-left: 0.5rem;
		padding-right: 0.5rem;
		margin: 0 -0.5rem;
	}

	.chevron {
		transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.chevron.rotated {
		transform: rotate(180deg);
	}

	.actividad-text {
		font-size: 0.9rem;
		color: var(--color-text);
		line-height: 1.6;
		margin-top: 0.75rem;
		padding: 1rem;
		background: var(--color-bg);
		border-radius: var(--radius-md);
		white-space: pre-line;
		box-shadow: inset 0 1px 2px rgba(0,0,0,0.05);
	}
</style>
