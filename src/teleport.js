import * as THREE from 'three';

export function setupTeleport(scene, userGroup, controllers, floor) {
    const marker = new THREE.Mesh(
        new THREE.RingGeometry(0.15, 0.2, 32).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: 0x00ff88 })
    );
    marker.visible = false;
    scene.add(marker);

    const raycaster = new THREE.Raycaster();
    const tempMatrix = new THREE.Matrix4();

    // Trigger movement
    controllers.forEach(controller => {
        controller.addEventListener('selectend', () => {
            if (marker.visible) {
                userGroup.position.set(marker.position.x, 0.1, marker.position.z);
            }
        });
    });

    return {
        update: () => {
            marker.visible = false;
            controllers.forEach((c) => {
                tempMatrix.identity().extractRotation(c.matrixWorld);
                raycaster.ray.origin.setFromMatrixPosition(c.matrixWorld);
                raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);

                const intersects = raycaster.intersectObject(floor);
                if (intersects.length > 0) {
                    marker.position.copy(intersects[0].point);
                    marker.position.y += 0.1;
                    marker.visible = true;
                }
            });
        }
    };
}