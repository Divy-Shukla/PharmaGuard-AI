// Basic Three.js DNA Helix Animation
const container = document.getElementById('dna-container');

if (container) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Particles/DNA Structure
    const geometry = new THREE.BufferGeometry();
    const count = 200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const angle = i * 0.2;
        const radius = 2;

        // Double helix shape
        const x = Math.cos(angle) * radius;
        const y = (i - count / 2) * 0.1;
        const z = Math.sin(angle) * radius;

        positions[i3] = x;
        positions[i3 + 1] = y;
        positions[i3 + 2] = z;

        // Color gradient: Teal to Blue
        colors[i3] = 0.08;     // R
        colors[i3 + 1] = 0.94; // G
        colors[i3 + 2] = 0.85; // B
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.2,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Connecting lines (optional for better DNA look)
    // For simplicity in this demo, keeping it as point cloud helix

    camera.position.z = 15;
    camera.position.y = 0;

    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const animate = () => {
        requestAnimationFrame(animate);

        particles.rotation.y += 0.005;
        particles.rotation.z += 0.002;

        renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}
