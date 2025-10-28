<script>
  import { T } from '@threlte/core'
  import * as THREE from 'three'

  // Simple toon shaded earth with subtle rotation
  let group
  const rotationSpeed = 0.02
  let clouds

  const loader = new THREE.TextureLoader()
  const colorMap = loader.load('https://threejs.org/examples/textures/planets/earthmap1k.jpg')
  const normalMap = loader.load('https://threejs.org/examples/textures/planets/earth_normal_2048.jpg')
  const specularMap = loader.load('https://threejs.org/examples/textures/planets/earth_specular_2048.jpg')
  const cloudMap = loader.load('https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg')

  function onFrame(_, delta) {
    if (group) group.rotation.y += rotationSpeed * delta
    if (clouds) clouds.rotation.y += rotationSpeed * 1.2 * delta
  }

  // Minimal Fresnel-like shader for atmosphere rim glow
  const vertexShader = `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `
  const fragmentShader = `
    varying vec3 vNormal;
    void main() {
      float intensity = pow(1.0 - abs(vNormal.z), 3.0);
      vec3 glow = vec3(0.45, 0.75, 1.0) * intensity;
      gl_FragColor = vec4(glow, intensity * 0.85);
    }
  `
</script>

<T.Group bind:this={group} on:frame={onFrame}>
  <T.Mesh castShadow receiveShadow>
    <T.SphereGeometry args={[1, 128, 128]} />
    <T.MeshStandardMaterial
      map={colorMap}
      normalMap={normalMap}
      metalness={0.0}
      roughness={0.8}
    />
  </T.Mesh>

  <T.Mesh bind:this={clouds}>
    <T.SphereGeometry args={[1.01, 128, 128]} />
    <T.MeshStandardMaterial
      map={cloudMap}
      transparent={true}
      opacity={1}
      depthWrite={false}
    />
  </T.Mesh>

  <!-- Atmosphere shell -->
  <T.Mesh>
    <T.SphereGeometry args={[1.03, 64, 64]} />
    <T.ShaderMaterial
      vertexShader={vertexShader}
      fragmentShader={fragmentShader}
      transparent
      depthWrite={false}
      blending={THREE.AdditiveBlending}
      side={THREE.BackSide}
    />
  </T.Mesh>
</T.Group>
