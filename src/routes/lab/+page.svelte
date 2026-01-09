<script lang="ts">
	import Viewport from '$lib/ui/Viewport.svelte';
    import { simulationState } from '$lib/simulation/state.svelte';
    import { rendererState } from '$lib/render/rendererState.svelte';

	let timeString = $state("");

	$effect(()=>{
		const date = new Date(simulationState.currentTime);
		const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]

		const month = months[date.getMonth()]; 
		const day = date.getDate();

		// Time components (local time)
		const year = date.getFullYear();

		const hour = date.getHours();
		const minute = date.getMinutes();
		const second = date.getSeconds();

		const hString = String(hour).padStart(2, '0');
		const mString = String(minute).padStart(2, '0');
		const sString = String(second).padStart(2, '0');

		let ampm = hour >= 12 ? 'PM':'AM';
		let twelveHourFormat = hour % 12;
		twelveHourFormat = twelveHourFormat === 0? 12: twelveHourFormat;
		let twelveHourStr = String(twelveHourFormat).padStart(2, '0');

		timeString = `${month} ${String(day).padStart(2, '0')}, ${year} ${twelveHourStr}:${mString}:${sString} ${ampm}`;

	})
</script>

<svelte:head>
	<title>Orbital Canvas - Lab</title>
</svelte:head>

<div class="lab-container">
	<Viewport/>
	
	<div class="overlays">
		<div class="header">
			<button class="crt-btn" onclick={()=>{rendererState.crtStyleEnabled = !rendererState.crtStyleEnabled}} class:crt={rendererState.crtStyleEnabled} aria-label="toggle crt style">
				<svg width="30" height="30" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M42.25 6H15.75C14.5096 6.00264 13.3208 6.49656 12.4437 7.37366C11.5666 8.25076 11.0726 9.4396 11.07 10.68V33.11C11.0726 34.3504 11.5666 35.5392 12.4437 36.4163C13.3208 37.2934 14.5096 37.7874 15.75 37.79H42.25C43.4904 37.7874 44.6792 37.2934 45.5563 36.4163C46.4334 35.5392 46.9274 34.3504 46.93 33.11V10.68C46.9274 9.4396 46.4334 8.25076 45.5563 7.37366C44.6792 6.49656 43.4904 6.00264 42.25 6ZM44.93 33.11C44.9274 33.82 44.6442 34.5001 44.1421 35.0021C43.6401 35.5042 42.96 35.7874 42.25 35.79H15.75C15.04 35.7874 14.3599 35.5042 13.8579 35.0021C13.3558 34.5001 13.0726 33.82 13.07 33.11V10.68C13.07 9.96922 13.3524 9.28755 13.855 8.78495C14.3576 8.28236 15.0392 8 15.75 8H42.25C42.9608 8 43.6424 8.28236 44.145 8.78495C44.6476 9.28755 44.93 9.96922 44.93 10.68V33.11Z" fill="white"/>
				<path fill-rule="evenodd" clip-rule="evenodd" d="M7.07 5C7.07 4.20435 7.38607 3.44129 7.94868 2.87868C8.51129 2.31607 9.27435 2 10.07 2H48C48.7956 2 49.5587 2.31607 50.1213 2.87868C50.6839 3.44129 51 4.20435 51 5V41.79H7.07V5ZM15.75 6H42.25C43.4904 6.00264 44.6792 6.49656 45.5563 7.37366C46.4334 8.25076 46.9274 9.4396 46.93 10.68V33.11C46.9274 34.3504 46.4334 35.5392 45.5563 36.4163C44.6792 37.2934 43.4904 37.7874 42.25 37.79H15.75C14.5096 37.7874 13.3208 37.2934 12.4437 36.4163C11.5666 35.5392 11.0726 34.3504 11.07 33.11V10.68C11.0726 9.4396 11.5666 8.25076 12.4437 7.37366C13.3208 6.49656 14.5096 6.00264 15.75 6Z" fill="white"/>
				<path fill-rule="evenodd" clip-rule="evenodd" d="M56 56H2V43.79H56V56ZM29 49.57H49C49.2652 49.57 49.5196 49.6754 49.7071 49.8629C49.8946 50.0504 50 50.3048 50 50.57C50 50.8352 49.8946 51.0896 49.7071 51.2771C49.5196 51.4646 49.2652 51.57 49 51.57H29C28.7348 51.57 28.4804 51.4646 28.2929 51.2771C28.1054 51.0896 28 50.8352 28 50.57C28 50.3048 28.1054 50.0504 28.2929 49.8629C28.4804 49.6754 28.7348 49.57 29 49.57ZM9.14 49.57H11C11.2652 49.57 11.5196 49.6754 11.7071 49.8629C11.8946 50.0504 12 50.3048 12 50.57C12 50.8352 11.8946 51.0896 11.7071 51.2771C11.5196 51.4646 11.2652 51.57 11 51.57H9.14C8.87478 51.57 8.62043 51.4646 8.43289 51.2771C8.24536 51.0896 8.14 50.8352 8.14 50.57C8.14 50.3048 8.24536 50.0504 8.43289 49.8629C8.62043 49.6754 8.87478 49.57 9.14 49.57ZM15 49.57H16.85C17.1152 49.57 17.3696 49.6754 17.5571 49.8629C17.7446 50.0504 17.85 50.3048 17.85 50.57C17.85 50.8352 17.7446 51.0896 17.5571 51.2771C17.3696 51.4646 17.1152 51.57 16.85 51.57H15C14.7348 51.57 14.4804 51.4646 14.2929 51.2771C14.1054 51.0896 14 50.8352 14 50.57C14 50.3048 14.1054 50.0504 14.2929 49.8629C14.4804 49.6754 14.7348 49.57 15 49.57Z" fill="white"/>
				</svg>
			</button>
		</div>

		<div class="time-container">
			<div class="time-info" class:retro={rendererState.crtStyleEnabled} >
				{timeString}
			</div>
		</div>
	</div>
</div>

<style>
	:global(body, html) {
		height: 100%;
	}

	.lab-container {
		width: 100%;
		max-height: 100%;
		max-width: 100%;
		height: 100%;

	}

	.overlays {
		width: 100%;
		height: 100%;
		position: absolute;
		display: flex;
		justify-content: space-between;
		flex-direction: column;
		pointer-events: none;
	}

	.header {
		width: 100%;
		padding: 10px 6px;
		box-sizing: border-box;
		
		display: flex;
		justify-content: end
	}

	.crt-btn {
		background-color: transparent; 
		border: none; 
		pointer-events: all; 
		cursor: pointer;
	}

	.crt-btn svg path {
		transition-duration: 0.1s;
	}

	.crt-btn:hover svg path {
		fill: rgb(132, 132, 132);
	}

	.crt-btn.crt svg path {
		fill: #00ff66;	
	}

	.crt-btn.crt:hover svg path {
		fill: #00983d;	

	}

	.time-container {
		height: 200px;
		display: flex;
		justify-content: center;
		align-items: center;
	}
	
	.time-info {
		padding: 20px 40px;

		/* From https://css.glass */
		/* From https://css.glass */
		background: rgba(87, 87, 87, 0.1);
		border-radius: 16px;
		box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
		backdrop-filter: blur(3.2px);
		-webkit-backdrop-filter: blur(3.2px);
		border: 1px solid rgba(87, 87, 87, 0.35);

		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		font-family: "Roboto Mono", monospace;
		font-weight: 300;
		border: 1px solid #333;

		pointer-events: all;
	}

	.time-info.retro {
		background: none;
		box-shadow: none;
		border: none;
		backdrop-filter:unset;
		
        font-family: 'VT323', monospace; /* pixelated terminal font */
        font-size: 40px;
        color: #00ff66;                   /* classic green phosphor */
	}

</style>