// Subtle Professional Background
if (document.getElementById('bg-canvas') && typeof THREE !== 'undefined') {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
        canvas: document.getElementById('bg-canvas'), 
        alpha: true, 
        antialias: true 
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Very subtle slow-moving points
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    for (let i = 0; i < 2000; i++) {
        vertices.push(THREE.MathUtils.randFloatSpread(1500));
        vertices.push(THREE.MathUtils.randFloatSpread(1500));
        vertices.push(THREE.MathUtils.randFloatSpread(1500));
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    const material = new THREE.PointsMaterial({ 
        color: 0x2563eb, 
        size: 2, 
        transparent: true, 
        opacity: 0.2 
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    camera.position.z = 800;

    function animate() {
        requestAnimationFrame(animate);
        points.rotation.y += 0.0002;
        points.rotation.x += 0.0001;
        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
