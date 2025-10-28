<script>
  import GlobeCanvas from './lib/globe/GlobeCanvas.svelte'
</script>

<div class="w-screen h-screen relative overflow-hidden">
  <GlobeCanvas />

  <div class="absolute top-4 left-4 bg-neutral-900/60 backdrop-blur text-sm rounded px-3 py-2 border border-neutral-800">
    <div class="font-semibold">Pocket Earth</div>
    <div class="opacity-80">Stylized globe · MVP</div>
  </div>
</div>
