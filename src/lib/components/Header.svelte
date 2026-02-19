<script>
	import { base } from '$app/paths';
</script>

<header class="header">
	<div class="container header-inner">
		<div class="brand">
			<div class="logo" aria-hidden="true">
				<span class="logo-icon">🌐</span>
				<span class="logo-text">UNESUM</span>
			</div>
			<div class="titles">
				<h1>Convenios Internacionales</h1>
				<p class="subtitle">Universidad Estatal del Sur de Manabí</p>
			</div>
		</div>
	</div>
</header>

<style>
	.header {
		background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
		color: white;
		padding: 1.25rem 0;
		box-shadow: var(--shadow-md);
		position: sticky;
		top: 0;
		z-index: 1000;
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		background: rgba(255, 255, 255, 0.15);
		border-radius: var(--radius-md);
		padding: 0.4rem 0.75rem;
	}

	.logo-icon {
		font-size: 1.75rem;
	}

	.logo-text {
		font-weight: 800;
		font-size: 1.1rem;
		letter-spacing: 1px;
	}

	.titles h1 {
		font-size: 1.35rem;
		font-weight: 700;
		line-height: 1.2;
	}

	.subtitle {
		font-size: 0.85rem;
		opacity: 0.85;
		font-weight: 400;
	}

	@media (max-width: 600px) {
		.brand {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.5rem;
		}

		.titles h1 {
			font-size: 1.1rem;
		}
	}
</style>
