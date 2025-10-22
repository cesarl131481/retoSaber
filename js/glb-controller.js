// ================================================
// CONTROLADOR DEL MODELO GLB
// ================================================

const GLBController = (() => {
    let scene, camera, renderer, model, mixer, clock;
    let animations = [];
    let currentAction = null;
    let currentContainer = null;

    // Inicializar Three.js
    function init(containerId) {
        currentContainer = containerId;
        const container = document.getElementById(containerId);
        
        if (!container) {
            console.error('Container no encontrado:', containerId);
            return;
        }

        // Limpiar contenedor
        const existingCanvas = container.querySelector('canvas');
        if (existingCanvas) existingCanvas.remove();

        // Configuración de Three.js
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(
            75,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );
        camera.position.z = 5;

        clock = new THREE.Clock();

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        // Iluminación
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);

        const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.4);
        directionalLight2.position.set(-5, -5, -5);
        scene.add(directionalLight2);

        const pointLight = new THREE.PointLight(0xffffff, 0.5);
        pointLight.position.set(0, 3, 0);
        scene.add(pointLight);

        // Eventos
        window.addEventListener('resize', () => onWindowResize(containerId));

        // Cargar modelo
        loadModel();

        // Iniciar animación
        animate();
    }

    // Cargar modelo GLB
    function loadModel() {
        const containers = document.querySelectorAll('.canvas-container');
        containers.forEach(c => {
            const loading = c.querySelector('.loading');
            if (loading) loading.style.display = 'block';
        });

        const loader = new THREE.GLTFLoader();

        loader.load(
            CONFIG.model.path,
            function(gltf) {
                if (model) scene.remove(model);

                model = gltf.scene;

                // Centrar y escalar el modelo
                const box = new THREE.Box3().setFromObject(model);
                const center = box.getCenter(new THREE.Vector3());
                const size = box.getSize(new THREE.Vector3());
                const maxDim = Math.max(size.x, size.y, size.z);
                const scale = 8 / maxDim;

                model.scale.setScalar(scale);
                model.position.sub(center.multiplyScalar(scale));

                scene.add(model);

                // Procesar animaciones
                if (gltf.animations && gltf.animations.length > 0) {
                    mixer = new THREE.AnimationMixer(model);
                    animations = gltf.animations;

                    // Reproducir primera animación
                    if (animations.length > 0) {
                        playAnimation(0);
                    }
                }

                // Ocultar loading
                containers.forEach(c => {
                    const loading = c.querySelector('.loading');
                    if (loading) loading.style.display = 'none';
                });
            },
            function(xhr) {
                const percent = (xhr.loaded / xhr.total * 100).toFixed(0);
                containers.forEach(c => {
                    const loading = c.querySelector('.loading');
                    if (loading) loading.textContent = `Cargando: ${percent}%`;
                });
            },
            function(error) {
                console.error('Error cargando modelo:', error);
                containers.forEach(c => {
                    const loading = c.querySelector('.loading');
                    if (loading) loading.textContent = 'Error al cargar el modelo';
                });
            }
        );
    }

    // Reproducir animación
    function playAnimation(index) {
        if (!mixer || !animations[index]) return;

        if (currentAction) {
            currentAction.fadeOut(0.5);
        }

        const clip = animations[index];
        currentAction = mixer.clipAction(clip);
        currentAction.reset().fadeIn(0.5).play();
    }

    // Loop de animación
    function animate() {
        requestAnimationFrame(animate);

        const delta = clock.getDelta();

        if (mixer) {
            mixer.update(delta);
        }

        renderer.render(scene, camera);
    }

    // Ajustar tamaño
    function onWindowResize(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    }

    // Mover GLB a otro contenedor
    function moveToContainer(newContainerId) {
        if (newContainerId === currentContainer) return;

        const newContainer = document.getElementById(newContainerId);
        if (!newContainer || !renderer) return;

        // Mover canvas
        const canvas = renderer.domElement;
        newContainer.appendChild(canvas);

        // Actualizar tamaño
        renderer.setSize(newContainer.clientWidth, newContainer.clientHeight);
        camera.aspect = newContainer.clientWidth / newContainer.clientHeight;
        camera.updateProjectionMatrix();

        currentContainer = newContainerId;

        // Ocultar loading
        const loading = newContainer.querySelector('.loading');
        if (loading) loading.style.display = 'none';
    }

    // API pública
    return {
        init,
        moveToContainer,
        playAnimation
    };
})();