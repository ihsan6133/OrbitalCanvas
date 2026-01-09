<script lang="ts">
    import type { LabelState } from "$lib/render/labels/labelState";
    import { labels } from "$lib/render/labels/labelStore.svelte";
    import { rendererState } from "$lib/render/rendererState.svelte";

    let el: HTMLDivElement;
    interface Props {
        label: LabelState
    }

    let {label}: Props = $props();
    let opacity = $state(0.8);

    setInterval(() => {
        const flicker = 0.65 +  Math.random() * 0.1;
    
        if (label.visible && rendererState.crtStyleEnabled) {
            opacity = flicker;
        }
    }, 100);


</script>

<div bind:this={el} class:invisible={!label.visible && rendererState.crtStyleEnabled} class="label" class:retro={rendererState.crtStyleEnabled} style="position: absolute; top: {label.y}px; left: {label.x}px; opacity: {label.visible? opacity : '0'};">{label.text}</div>

<style>

	:global(.label) {
        color: white;
		
		opacity: 0.8;
		transition-duration: 0.5s;
		transition-property: opacity;
        font-family: 'Montserrat', sans-serif;
	}

    :global(.retro) {
        transition: none;
        position: absolute;
        font-family: 'VT323', monospace; /* pixelated terminal font */
        font-size: 20px;                  /* small, readable */
        color: #00ff66;                   /* classic green phosphor */
        pointer-events: none;             /* click-through */
        white-space: nowrap;              /* keep label on one line */
    }

    .invisible {
        display: none;
    }
</style>