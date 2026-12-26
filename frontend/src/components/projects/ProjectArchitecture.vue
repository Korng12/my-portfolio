<template>
  <figure class="system-diagram">
    <figcaption><span>{{ diagram.title }}</span><small>Explore the services</small></figcaption>
    <p class="intro">{{ diagram.description }}</p>
    <div class="diagram-layout">
    <svg class="diagram-svg" :viewBox="`0 0 480 ${diagram.height}`" role="group" :aria-label="diagram.title">
      <defs><marker :id="`arrow-${kind}`" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8" fill="#747d85" /></marker></defs>
      <g v-for="(edge, index) in diagram.edges" :key="`${edge.from}-${edge.to}`">
        <path :d="edge.path" class="connection" :class="{ connected: isConnected(edge) }" :marker-end="`url(#arrow-${kind})`" :marker-start="edge.bidirectional ? `url(#arrow-${kind})` : undefined" />
        <text :x="edge.labelX" :y="edge.labelY" class="edge-label">{{ edge.label }}</text>
        <circle class="packet" r="3" :style="{ animationDelay: `${index * 2}s` }" aria-hidden="true">
          <animateMotion :path="edge.path" dur="14s" :begin="`${index * 2}s`" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.1;1" calcMode="linear" />
        </circle>
      </g>
      <g v-for="node in diagram.nodes" :key="node.id" class="service" :class="{ selected: activeNode === node.id, neighbour: isNeighbour(node.id) }" :transform="`translate(${node.x} ${node.y})`" role="button" tabindex="0" :aria-label="`${node.label}: ${node.description}`" :aria-pressed="selectedNode === node.id" @mouseenter="transientNode = node.id" @mouseleave="transientNode = null" @focus="transientNode = node.id" @blur="transientNode = null" @click="select(node.id)" @keydown.enter.prevent="select(node.id)" @keydown.space.prevent="select(node.id)">
        <rect width="150" height="62" rx="2" :class="{ arrival: arrivalDelay(node.id) !== null }" :style="{ animationDelay: `${arrivalDelay(node.id) ?? 0}s` }" /><text x="12" y="25" class="service-label">{{ node.label }}</text><text x="12" y="45" class="service-detail">{{ node.detail }}</text>
      </g>
    </svg>
    <div class="mobile-services" :aria-label="`${diagram.title} services`">
      <div v-for="node in diagram.nodes" :key="node.id" class="mobile-service">
        <button type="button" :aria-pressed="selectedNode === node.id" @click="select(node.id)">
          <strong>{{ node.label }}</strong><span>{{ node.detail }}</span>
        </button>
        <p v-for="edge in outgoing(node.id)" :key="`${edge.from}-${edge.to}`" class="mobile-connection">{{ edge.bidirectional ? '↕' : '↓' }} {{ edge.label }} {{ edge.bidirectional ? '↔' : '→' }} {{ label(edge.to) }}</p>
      </div>
    </div>
    <aside class="diagram-panel" aria-label="Component details">
      <p class="panel-label">Component details</p>
      <p class="panel-name">{{ activeService?.label ?? 'Explore the system' }}</p>
      <p class="panel-detail" v-if="activeService">{{ activeService.detail }}</p>
      <p class="service-explanation" aria-live="polite">{{ activeDescription }}</p>
      <p class="diagram-note">{{ diagram.note }}</p>
    </aside>
    </div>
  </figure>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { architectures, type ArchitectureEdge } from '@/data/architecture'
const props = defineProps<{ kind: string }>()
const diagram = computed(() => architectures[props.kind]!)
const selectedNode = ref<string | null>(null)
const transientNode = ref<string | null>(null)
const activeNode = computed(() => transientNode.value ?? selectedNode.value)
watch(() => props.kind, () => { selectedNode.value = null; transientNode.value = null })
const activeService = computed(() => diagram.value.nodes.find(node => node.id === activeNode.value))
const activeDescription = computed(() => activeService.value?.description ?? 'Select a component to see its responsibility and connected paths.')
function select(id: string) { selectedNode.value = selectedNode.value === id ? null : id }
function outgoing(id: string) { return diagram.value.edges.filter(edge => edge.from === id) }
function isConnected(edge: ArchitectureEdge) { return !!activeNode.value && (edge.from === activeNode.value || edge.to === activeNode.value) }
function isNeighbour(id: string) { return !!activeNode.value && diagram.value.edges.some(edge => (edge.from === activeNode.value && edge.to === id) || (edge.to === activeNode.value && edge.from === id)) }
function arrivalDelay(id: string) { const index = diagram.value.edges.findIndex(edge => edge.to === id); return index < 0 ? null : index * 2 + 1.4 }
function label(id: string) { return diagram.value.nodes.find(node => node.id === id)?.label ?? id }
</script>
<style scoped>
.system-diagram{--diagram-ink:#1A1D21;--diagram-rule:#E3E5E8;--diagram-blue:#2B59C3;color:var(--diagram-ink);font-family:'IBM Plex Sans',sans-serif;min-width:0}figcaption{display:flex;justify-content:space-between;gap:12px;font-size:1rem;font-weight:600}figcaption small{font:400 .7rem 'IBM Plex Mono',monospace;color:#5B616B}.intro,.diagram-note,.service-explanation{font-size:.82rem;line-height:1.65;color:#5B616B}.intro{margin:7px 0 14px}.diagram-layout{display:grid;grid-template-columns:minmax(0,680px) minmax(220px,1fr);gap:32px;align-items:start;margin-top:24px}.diagram-svg{display:block;width:100%;height:auto;overflow:visible}.diagram-panel{border-top:1px solid var(--diagram-rule);padding-top:20px}.panel-label{font:500 .68rem var(--case-mono);letter-spacing:.08em;text-transform:uppercase;color:#5B616B}.panel-name{font-size:1.2rem;font-weight:600;margin-top:12px}.panel-detail{font:400 .75rem var(--case-mono);color:#5B616B;margin-top:5px}.connection{fill:none;stroke:#9ca2ab;stroke-width:1.3}.connection.connected{stroke:var(--diagram-blue);stroke-width:2}.edge-label{font:10px 'IBM Plex Mono',monospace;fill:#5B616B}.service{cursor:pointer;outline:none}.service rect{fill:#FBFBFA;stroke:#aab0b8;stroke-width:1.2}.service .arrival{animation:arrival 14s ease-out infinite}.service.selected rect,.service:focus rect{stroke:var(--diagram-blue);stroke-width:2;animation:none}.service.neighbour rect{stroke:var(--diagram-blue);stroke-width:1.4;animation:none}.service-label{font:600 14px 'IBM Plex Sans',sans-serif;fill:var(--diagram-ink)}.service-detail{font:10px 'IBM Plex Mono',monospace;fill:#5B616B}.packet{fill:var(--diagram-blue);opacity:0;animation:packet 14s linear infinite}.service-explanation{min-height:3em;margin-top:14px;color:var(--diagram-ink)}.diagram-note{margin-top:24px;padding-top:16px;border-top:1px solid var(--diagram-rule)}.mobile-services{display:none}@keyframes arrival{0%,8%,100%{stroke:#aab0b8}2%,5%{stroke:#2B59C3;stroke-width:2}}@keyframes packet{0%,9%{opacity:1}10%,100%{opacity:0}}@media(max-width:900px){.diagram-layout{grid-template-columns:1fr}.diagram-svg{max-width:680px}}@media(max-width:640px){.diagram-svg{display:none}.mobile-services{display:flex;flex-direction:column;gap:14px}.mobile-service{border-left:1px solid #c4c8cc;padding-left:14px}.mobile-services button{width:100%;text-align:left;border:1px solid #aab0b8;background:transparent;padding:10px}.mobile-services button[aria-pressed=true]{border-color:var(--diagram-blue);outline:1px solid var(--diagram-blue)}.mobile-services strong,.mobile-services span{display:block}.mobile-services strong{font-size:.85rem}.mobile-services span{font:10px 'IBM Plex Mono',monospace;margin-top:4px;color:#5B616B}.mobile-connection{font:11px/1.7 'IBM Plex Mono',monospace;color:#5B616B;margin:7px 0 0}}@media(prefers-reduced-motion:reduce){.packet{display:none;animation:none}.service .arrival{animation:none}}
</style>
