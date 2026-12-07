import * as THREE from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'

// 自行定义参数
const mirrorParameters = {

    clipBias: 0.01,

    textureWidth: 1024,

    textureHeight: 1024,

    color: 0xc1cbcb

}

const meta = {

    // 映射到组件的 initParams
    init: [

        { key: "clipBias", type: "number", label: "裁剪偏移", min: 0, max: 1, step: 0.001 },

        { key: "textureWidth", type: "number", label: "映图宽度", min: 128, max: 4096, step: 1 },

        { key: "textureHeight", type: "number", label: "映图高度", min: 128, max: 4096, step: 1 }

    ], // 非常用字段, 只有在用户必须要修改初始化参数的情况再增加

    // 映射到组件示例对象
    props: [

        { key: "material.visible", type: "boolean", label: "可见" },

        { key: "material.wireframe", type: "boolean", label: "线框" },

        { key: "material.uniforms.color.value", type: "color", label: "颜色" }

    ]

}

function initPanel(folder) {

    folder.add(mirrorParameters, 'clipBias').name('裁剪偏移')

    folder.add(mirrorParameters, 'textureWidth').name('映图宽度')

    folder.add(mirrorParameters, 'textureHeight').name('映图高度')

}

// 创建对象
function create(storage) {

    const params = { ...mirrorParameters, ...storage?.mirrorParameters }

    const mesh = new Reflector(new THREE.PlaneGeometry(100, 100), params)

    mesh.mirrorParameters = params

    mesh.rotateX(-Math.PI / 2)

    return mesh

}

// 创建修改面板
function setPanel(mesh, folder) {

    const { material } = mesh

    folder.add(material, 'visible').name('可见')

    folder.add(material, 'wireframe').name('线框')

    folder.addHexColor(material.uniforms.color.value).name('颜色')
}

// 获取存储
function getStorage(mesh) {

    const { material, mirrorParameters } = mesh

    return {

        mirrorParameters,

        material: {

            visible: material.visible,

            wireframe: material.wireframe,

            color: material.uniforms.color.value.getHex(),

        }

    }

}

// 设置存储
function setStorage(mesh, storage) {

    if (!storage) return

    const { material } = mesh

    material.visible = storage.material.visible

    material.wireframe = storage.material.wireframe

    material.uniforms.color.value.setHex(storage.material.color)

}

export default { id: 'mirror', name: '镜面', initPanel, create, setPanel, getStorage, setStorage, mirrorParameters, initParams: mirrorParameters, meta }
