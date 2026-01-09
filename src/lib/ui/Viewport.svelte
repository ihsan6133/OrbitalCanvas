<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
    import { simulationState } from '$lib/simulation/state.svelte';
    import { labelManager, labels } from '$lib/render/labels/labelStore.svelte';
    import Label from './Label.svelte';
    import { SimulationEngine } from '$lib/simulation/simulationEngine';
    import { rendererState } from '$lib/render/rendererState.svelte';

	let container!: HTMLDivElement;

	let simEngine: SimulationEngine;
	
	onMount(()=>{
		simEngine = new SimulationEngine(container);
		simEngine.initialize();
		
		simEngine.run();
	})

	$effect(()=>{
		simEngine?.resize();
	})

	onDestroy(()=>{
		simEngine?.dispose();
	})

	function onkeydown(event: KeyboardEvent) {
		if (event.code == 'Backquote') {
			rendererState.crtStyleEnabled = !rendererState.crtStyleEnabled;
		} else if (event.code == 'BracketLeft' || event.code == 'BracketRight') {
			let index = simulationState.bodies.findIndex(b=> b.id == simulationState.focusedBody);
			index = event.code == 'BracketLeft' ? index - 1: index + 1;

			if (index == -1) {index = simulationState.bodies.length - 1}
			else if (index == simulationState.bodies.length ) {index = 0}

			simEngine?.updateFocus(simulationState.bodies[index].id);
		}
	}

	$effect(()=>{
		simEngine?.setCRT(rendererState.crtStyleEnabled);
		labelManager.recalculateSizes();
	})

</script>

<svelte:window on:keydown={onkeydown}></svelte:window>
<div class="viewport-container" ondblclick={(e)=>{simEngine?.handleDoubleClick(e)}} role="application">
	<div bind:this={container}  class="viewport" bind:clientHeight={simulationState.canvasHeight} bind:clientWidth={simulationState.canvasWidth}>
	</div>
	<div class="overlay-container">
		{#each labels as label}
			<Label {label}/>
		{/each}
	</div>
</div>


<style>
    .viewport-container {
		position: absolute;
		top: 0;
		left: 0;
		bottom: 0;
		right: 0;
		background-color: black;
	}

	.viewport {
		width: 100%;
		height: 100%;
		position: relative;
	}

	.viewport>:global(canvas) {
		max-width: 100%;
		width: 100%;
		height: 100%;
		image-rendering: pixelated;
	}

	.overlay-container {
		position: absolute;
		width: 100%;
		height: 100%;
		overflow: hidden;
		pointer-events: none;
		top: 0;
		left: 0;
	}

</style>