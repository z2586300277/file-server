import * as THREE from 'three'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

const install = ({ DOM }) => {

    const unrealBloomPass = new UnrealBloomPass(new THREE.Vector2(DOM.clientWidth, DOM.clientHeight), 1.5, 0.4, 0.85)

    unrealBloomPass.enabled = false

    return unrealBloomPass

}

const getStorage = (unrealBloomPass) => ({

    strength: unrealBloomPass.strength,

    radius: unrealBloomPass.radius,

    threshold: unrealBloomPass.threshold

})

const setStorage = (unrealBloomPass, storage) => {

    if (!storage) return

    if (storage.strength != null) unrealBloomPass.strength = storage.strength

    if (storage.radius != null) unrealBloomPass.radius = storage.radius

    if (storage.threshold != null) unrealBloomPass.threshold = storage.threshold

}

const setPanel = (unrealBloomPass, folder) => {

    folder.add(unrealBloomPass, 'strength').min(0).max(3).name('泛光强度')

    folder.add(unrealBloomPass, 'radius').min(0).max(1).name('泛光半径')

    folder.add(unrealBloomPass, 'threshold').min(0).max(1).name('泛光阈值')

}

const meta = {

    init: [],

    props: [

        { key: 'strength', type: 'number', label: '泛光强度', min: 0, max: 3, step: 0.01 },

        { key: 'radius', type: 'number', label: '泛光半径', min: 0, max: 1, step: 0.01 },

        { key: 'threshold', type: 'number', label: '泛光阈值', min: 0, max: 1, step: 0.01 }

    ]

}

export default { id: 'unrealBloomPass', name: '泛光', install, getStorage, setStorage, setPanel, meta }
