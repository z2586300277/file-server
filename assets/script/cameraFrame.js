import gsap from 'gsap'

/* 绕当前目标转一圈，不改场景 */

let spin = null

export default {

    id: 'camera-orbit',

    name: '相机动画',

    execute(editor) {

        const { camera, controls } = editor

        const offset = camera.position.clone().sub(controls.target)

        const state = { angle: Math.atan2(offset.x, offset.z) }

        const radius = Math.hypot(offset.x, offset.z) || 1

        const y = camera.position.y

        spin?.kill()

        spin = gsap.to(state, {

            angle: state.angle + Math.PI * 2,

            duration: 3,

            ease: 'none',

            onUpdate() {

                camera.position.set(controls.target.x + Math.sin(state.angle) * radius, y, controls.target.z + Math.cos(state.angle) * radius)

                controls.update()

            }

        })

    }

}
