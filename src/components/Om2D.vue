<template>
    <div
        ref="containerRef"
        class="om2d-container"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
    >
        <div id="oh-my-live2d" ref="om2dRef"></div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { loadOml2d } from 'oh-my-live2d'
import '//at.alicdn.com/t/c/font_5156008_4d5m1hquam7.js'

declare global {
    interface Window {
        electronAPI: {
            showDesktopToast: (message: string, duration: number) => void;
        }
    }
}

const om2dRef = ref<HTMLElement | null>(null)
const containerRef = ref<HTMLElement | null>(null)

const dragging = ref(false)
const startX = ref(0)
const startY = ref(0)
const originX = ref(0)
const originY = ref(0)
const translateX = ref(40) 
const translateY = ref(200)
const dragMode = ref(false)

function onPointerDown(e: PointerEvent) {
    if (!containerRef.value) return
    if (!dragMode.value) return
    containerRef.value.setPointerCapture(e.pointerId)
    dragging.value = true
    startX.value = e.clientX
    startY.value = e.clientY
    originX.value = translateX.value
    originY.value = translateY.value
    e.preventDefault()
}

function onPointerMove(e: PointerEvent) {
    if (!dragging.value) return
    const dx = e.clientX - startX.value
    const dy = e.clientY - startY.value
    translateX.value = originX.value + dx
    translateY.value = originY.value + dy
    updateTransform()
}

function onPointerUp(e: PointerEvent) {
    if (!containerRef.value) return
    try { containerRef.value.releasePointerCapture(e.pointerId) } catch {}
    dragging.value = false
    dragMode.value = false
}

function updateTransform() {
    if (!containerRef.value) return
    containerRef.value.style.transform = `translate(${translateX.value}px, ${translateY.value}px)`
}

let oml2d: any = null

onMounted(() => {
    updateTransform()

    oml2d = loadOml2d({
        parentElement: om2dRef.value,
        statusBar: { disable: true },
        menus: {
                items: [
                {
                    id: 'menu0',
                    title: '拖动',
                    icon: 'icon-tuodong',
                    onClick: () => {
                        dragMode.value = !dragMode.value
                        if (oml2d && oml2d.tipsMessage) {
                            oml2d.tipsMessage(dragMode.value ? '已开启拖动模式：按住并拖动' : '已关闭拖动模式', 2000)
                        }
                    }

                },
                {
                    id: 'menu1',
                    title: 'AI咨询',
                    icon: 'icon-ailiaotian',
                    onClick: () => console.log('点击了菜单1')
                },
                {
                    id: 'menu2',
                    title: '切换模型',
                    icon: 'icon-switch',
                    onClick: () => {
                        oml2d.loadNextModel().then(() => console.log('模型切换成功')).catch((err: any) => console.error('模型切换失败', err))
                    }
                },
                {
                    id: 'menu3',
                    title: '弹窗',
                    icon: 'icon-switch',
                    onClick: () => {
                        if (window.electronAPI) {
                            window.electronAPI.showDesktopToast('护眼小知识：久视伤血，用眼过度可按揉睛明穴，适量饮用枸杞菊花茶。', 4000, '每日推送');
                        }
                    }
                }
            ]
        },
        models: [
            {
                path: '/live2d/models/tororo_hijiki/hijiki/runtime/hijiki.model3.json',
                position: [10, 20],
                scale: 0.1,
            },
            {
                path: '/live2d/models/tororo_hijiki/tororo/runtime/tororo.model3.json',
                position: [10, 20],
                scale: 0.1,
            }
        ]
    })

    oml2d.onStageSlideIn(() => {
        oml2d.tipsMessage(`欢迎来到我的舞台！${oml2d.version}`, 4000, 10)
    })

    const tryAttachMenuHandle = () => {
        if (!om2dRef.value) return
        const root = om2dRef.value as HTMLElement
        let btn: HTMLElement | null = null
        btn = root.querySelector('[data-menu-id="menu0"]') as HTMLElement | null
        if (!btn) {
            const candidates = Array.from(root.querySelectorAll<HTMLElement>('*'))
            btn = candidates.find(el => el.innerText && el.innerText.trim() === '拖动') || null
        }
        if (!btn) {
            btn = root.querySelector('.icon-tuodong') as HTMLElement | null
            if (btn) btn = btn.closest('button') as HTMLElement | null || btn
        }

        if (btn) {
            const onHandlePointerDown = (e: PointerEvent) => {
                dragMode.value = true
                onPointerDown(e)
            }
            const onHandlePointerUp = (e: PointerEvent) => {
                onPointerUp(e)
            }
            btn.addEventListener('pointerdown', onHandlePointerDown)
            document.addEventListener('pointerup', onHandlePointerUp)
        } else {
            let attempts = 0
            const id = setInterval(() => {
                attempts++
                if (attempts > 10) { clearInterval(id); return }
                if (!om2dRef.value) return
                const root2 = om2dRef.value as HTMLElement
                let b = root2.querySelector('[data-menu-id="menu0"]') as HTMLElement | null
                if (!b) {
                    const candidates = Array.from(root2.querySelectorAll<HTMLElement>('*'))
                    b = candidates.find(el => el.innerText && el.innerText.trim() === '拖动') || null
                }
                if (!b) b = root2.querySelector('.icon-tuodong') as HTMLElement | null
                if (b) {
                    clearInterval(id)
                    b.addEventListener('pointerdown', (e: PointerEvent) => { dragMode.value = true; onPointerDown(e) })
                    document.addEventListener('pointerup', (e: PointerEvent) => onPointerUp(e))
                }
            }, 300)
        }
    }
    tryAttachMenuHandle()
})

onBeforeUnmount(() => {
    try { if (oml2d && oml2d.destroy) oml2d.destroy() } catch {}
})
</script>

<style scoped>
.om2d-container{
    position: fixed;
    left: 0;
    top: 0;
    touch-action: none;
    cursor: grab;
    will-change: transform;
    z-index: 9999;
}
.om2d-container:active{ cursor: grabbing; }
#oh-my-live2d{ }
</style>