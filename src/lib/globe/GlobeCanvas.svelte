<script>
  import { T, Canvas, extend } from '@threlte/core'
  import * as THREE from 'three'
  import { OrbitControls } from '@threlte/extras'
  import Earth from './Earth.svelte'

  extend(THREE)
</script>

<div class="w-full h-full">
  <Canvas dpr={2} shadows toneMapping={THREE.ACESFilmicToneMapping}>
    <T.PerspectiveCamera makeDefault position={[0, 0, 3]} fov={45}>
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        minDistance={1.6}
        maxDistance={6}
        maxPolarAngle={Math.PI * 0.9}
      />
    </T.PerspectiveCamera>
    <T.HemisphereLight skyColor={0x88aaff} groundColor={0x0a0a0a} intensity={0.4} />
    <T.AmbientLight intensity={0.2} />
    <T.DirectionalLight position={[5, 3, 5]} intensity={1.4} castShadow />

    <Earth />
  </Canvas>
</div>
