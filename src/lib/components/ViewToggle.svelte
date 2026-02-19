<script>
	let { view = $bindable() } = $props();
</script>

<div class="toggle-wrapper">
	<div class="toggle" role="radiogroup" aria-label="Tipo de vista">
		<button
			class="toggle-btn"
			class:active={view === 'cards'}
			onclick={() => view = 'cards'}
			role="radio"
			aria-checked={view === 'cards'}
		>
			<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
				<rect x="3" y="3" width="7" height="7" rx="1" />
				<rect x="14" y="3" width="7" height="7" rx="1" />
				<rect x="3" y="14" width="7" height="7" rx="1" />
				<rect x="14" y="14" width="7" height="7" rx="1" />
			</svg>
			Tarjetas
		</button>
		<button
			class="toggle-btn"
			class:active={view === 'table'}
			onclick={() => view = 'table'}
			role="radio"
			aria-checked={view === 'table'}
		>
			<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
				<path d="M3 6h18M3 12h18M3 18h18" />
			</svg>
			Tabla
		</button>
	</div>
</div>

<style>
	.toggle-wrapper {
		display: flex;
		justify-content: flex-end;
		margin-bottom: 1.5rem;
	}

	.toggle {
		display: inline-flex;
		background: var(--color-bg);
		border-radius: 9999px;
		padding: 0.25rem;
		border: 1px solid var(--color-border);
		box-shadow: inset 0 1px 2px rgba(0,0,0,0.05);
	}

	.toggle-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 1rem;
		border: none;
		background: none;
		cursor: pointer;
		font-size: 0.875rem;
		font-family: inherit;
		font-weight: 600;
		color: var(--color-text-light);
		border-radius: 9999px;
		transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
		line-height: 1;
	}

	.toggle-btn.active {
		background: var(--color-surface);
		color: var(--color-primary);
		box-shadow: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06);
	}

	.toggle-btn:not(.active):hover {
		color: var(--color-text);
		background: rgba(0,0,0,0.03);
	}
	
	.toggle-btn svg {
		opacity: 0.8;
	}
	
	.toggle-btn.active svg {
		opacity: 1;
	}
</style>
