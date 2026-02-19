<script>
	import { base } from '$app/paths';
</script>

<header class="header">
	<div class="container header-inner">
		<div class="brand">
			<div class="logo" aria-hidden="true">
				<img src="{base}/logo.png" alt="Logo UNESUM" class="logo-img" />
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
		padding: 1rem 0;
		box-shadow: var(--shadow-lg);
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
		gap: 1.25rem;
	}

	.logo {
		display: flex;
		align-items: center;
		justify-content: center;
		background: #ffffff;
		border-radius: var(--radius-md);
		height: 80px;
		width: auto;
		min-width: 150px;
		padding: 4px 10px;
		box-shadow: var(--shadow-md);
	}

	.logo-img {
		height: 100%;
		width: auto;
		object-fit: contain;
		display: block;
	}

	.titles {
		display: flex;
		flex-direction: column;
	}

	.titles h1 {
		font-size: 1.5rem;
		font-weight: 800;
		line-height: 1.1;
		letter-spacing: -0.02em;
	}

	.subtitle {
		font-size: 0.875rem;
		opacity: 0.9;
		font-weight: 500;
		letter-spacing: 0.01em;
	}

	@media (max-width: 640px) {
		.header {
			padding: 0.75rem 0;
		}

		.brand {
			gap: 0.75rem;
		}

		.logo {
			height: 60px;
			min-width: 120px;
			padding: 2px 6px;
		}

		.titles h1 {
			font-size: 1.125rem;
		}

		.subtitle {
			font-size: 0.75rem;
		}
	}
</style>
