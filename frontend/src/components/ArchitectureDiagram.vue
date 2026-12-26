<template>
  <figure class="w-full">
    <figcaption class="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-text-secondary">
      Application architecture · illustrative
    </figcaption>

    <svg
      class="architecture-diagram mt-4 hidden w-full sm:block"
      viewBox="0 0 580 410"
      role="img"
      aria-labelledby="architecture-title architecture-description"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="architecture-title">Web application architecture</title>
      <desc id="architecture-description">
        A browser sends requests through Nginx to a NestJS backend API. The API reads and writes PostgreSQL and Redis, and stores files in object storage.
      </desc>

      <defs>
        <marker
          id="architecture-arrow"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M1 1L7 4L1 7" fill="none" style="stroke: var(--text-secondary)" stroke-width="1.2" />
        </marker>
        <path id="browser-to-proxy" d="M198 70H382" />
        <path id="proxy-to-api" d="M466 102V132H290V160" />
        <path id="api-to-postgres" d="M290 232V270H89V306" />
        <path id="api-to-redis" d="M290 232V306" />
        <path id="api-to-storage" d="M290 232V270H491V306" />
      </defs>

      <g class="architecture-routes" fill="none" style="stroke: var(--text-tertiary)" stroke-width="1.25" marker-end="url(#architecture-arrow)">
        <path class="architecture-route route-client" pathLength="1" d="M198 70H382" />
        <path class="architecture-route route-proxy" pathLength="1" d="M466 102V132H290V160" />
        <path class="architecture-route route-postgres" pathLength="1" d="M290 232V270H89V306" />
        <path class="architecture-route route-redis" pathLength="1" d="M290 232V306" />
        <path class="architecture-route route-storage" pathLength="1" d="M290 232V270H491V306" />
      </g>

      <g class="architecture-packets" style="fill: var(--color-signal)" aria-hidden="true">
        <circle r="3" visibility="hidden">
          <set attributeName="visibility" to="visible" begin="0.3s" fill="freeze" />
          <animateMotion dur="3.2s" begin="0.3s" repeatCount="indefinite" path="M198 70H382" />
        </circle>
        <circle r="3" visibility="hidden">
          <set attributeName="visibility" to="visible" begin="1.4s" fill="freeze" />
          <animateMotion dur="3.6s" begin="1.4s" repeatCount="indefinite" path="M466 102V132H290V160" />
        </circle>
        <circle r="3" visibility="hidden">
          <set attributeName="visibility" to="visible" begin="2s" fill="freeze" />
          <animateMotion dur="4.1s" begin="2s" repeatCount="indefinite" path="M290 232V270H89V306" />
        </circle>
        <circle r="3" visibility="hidden">
          <set attributeName="visibility" to="visible" begin="2.8s" fill="freeze" />
          <animateMotion dur="3.8s" begin="2.8s" repeatCount="indefinite" path="M290 232V306" />
        </circle>
        <circle r="3" visibility="hidden">
          <set attributeName="visibility" to="visible" begin="3.4s" fill="freeze" />
          <animateMotion dur="4.4s" begin="3.4s" repeatCount="indefinite" path="M290 232V270H491V306" />
        </circle>
      </g>

      <g class="architecture-node node-browser">
        <rect x="30" y="38" width="168" height="64" />
        <g class="node-icon" transform="translate(46 57)">
          <rect x="0.75" y="0.75" width="23.5" height="17.5" rx="1.5" />
          <path d="M1 5.5H24M5 22H20M12.5 18.5V22" />
          <circle cx="4" cy="3" r="0.7" class="icon-dot" />
          <circle cx="7" cy="3" r="0.7" class="icon-dot" />
        </g>
        <text class="node-index" x="82" y="62">01 / EDGE</text>
        <text class="node-label" x="82" y="82">Browser</text>
      </g>

      <g class="architecture-node node-proxy">
        <rect x="382" y="38" width="168" height="64" />
        <g class="node-icon" transform="translate(398 56)">
          <rect x="1" y="1" width="22" height="20" rx="1.5" />
          <path d="M1 7H23M8 11L5 14L8 17M16 11L19 14L16 17" />
        </g>
        <text class="node-index" x="434" y="62">02 / PROXY</text>
        <text class="node-label" x="434" y="82">Nginx</text>
      </g>

      <g class="architecture-node node-api">
        <rect x="206" y="160" width="168" height="72" />
        <g class="node-icon" transform="translate(222 182)">
          <path d="M5 1L1 12L5 23M19 1L23 12L19 23M15 0L9 24" />
        </g>
        <text class="node-index" x="258" y="186">03 / APPLICATION</text>
        <text class="node-label" x="258" y="207">Backend API</text>
        <text class="node-detail" x="258" y="222">NestJS</text>
      </g>

      <g class="architecture-node node-postgres">
        <rect x="5" y="306" width="168" height="64" />
        <g class="node-icon" transform="translate(21 324)">
          <ellipse cx="12" cy="4" rx="10" ry="3" />
          <path d="M2 4V18C2 22 22 22 22 18V4M2 11C2 15 22 15 22 11M2 18C2 22 22 22 22 18" />
        </g>
        <text class="node-index" x="57" y="330">04 / DATABASE</text>
        <text class="node-label" x="57" y="350">PostgreSQL</text>
      </g>

      <g class="architecture-node node-redis">
        <rect x="206" y="306" width="168" height="64" />
        <g class="node-icon" transform="translate(222 324)">
          <path d="M2 8L12 3L22 8L12 13L2 8ZM2 13L12 18L22 13M2 18L12 23L22 18" />
        </g>
        <text class="node-index" x="258" y="330">05 / CACHE</text>
        <text class="node-label" x="258" y="350">Redis</text>
      </g>

      <g class="architecture-node node-storage">
        <rect x="407" y="306" width="168" height="64" />
        <g class="node-icon" transform="translate(423 324)">
          <path d="M3 5.5L12 1L21 5.5V18.5L12 23L3 18.5V5.5ZM3 5.5L12 10L21 5.5M12 10V23" />
        </g>
        <text class="node-index" x="459" y="330">06 / FILES</text>
        <text class="node-label" x="459" y="350">Object storage</text>
      </g>

      <text class="diagram-note" x="5" y="398">REQUEST PATH  /  API-OWNED DATA SERVICES</text>
    </svg>

    <div
      class="mobile-architecture mt-4 sm:hidden"
      role="img"
      aria-label="Browser sends requests through Nginx to a NestJS backend API, which connects to PostgreSQL, Redis, and object storage."
    >
      <div class="mobile-node">
        <span class="mobile-node-index">01 / EDGE</span>
        <span class="mobile-node-label">Browser</span>
      </div>
      <div class="mobile-connector" aria-hidden="true"></div>
      <div class="mobile-node">
        <span class="mobile-node-index">02 / PROXY</span>
        <span class="mobile-node-label">Nginx</span>
      </div>
      <div class="mobile-connector" aria-hidden="true"></div>
      <div class="mobile-node mobile-node-api">
        <span class="mobile-node-index">03 / APPLICATION</span>
        <span class="mobile-node-label">Backend API <span class="mobile-node-detail">/ NestJS</span></span>
      </div>
      <p class="mobile-dependencies-label">API-managed data services</p>
      <div class="mobile-dependencies">
        <div class="mobile-node">
          <span class="mobile-node-index">04 / DATABASE</span>
          <span class="mobile-node-label">PostgreSQL</span>
        </div>
        <div class="mobile-node">
          <span class="mobile-node-index">05 / CACHE</span>
          <span class="mobile-node-label">Redis</span>
        </div>
        <div class="mobile-node">
          <span class="mobile-node-index">06 / FILES</span>
          <span class="mobile-node-label">Object storage</span>
        </div>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.mobile-architecture {
  color: var(--text-primary);
}

.mobile-node {
  display: flex;
  min-height: 58px;
  flex-direction: column;
  justify-content: center;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  padding: 9px 14px;
  animation: mobile-node-arrival 5s ease-in-out infinite;
}

.mobile-node-index {
  color: var(--text-tertiary);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
}

.mobile-node-label {
  margin-top: 3px;
  color: var(--text-primary);
  font-size: 16px;
  font-weight: 600;
}

.mobile-node-detail {
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 400;
}

.mobile-node-api {
  border-color: var(--text-tertiary);
  background: var(--color-soft-accent);
}

.mobile-connector {
  position: relative;
  height: 24px;
  width: 1px;
  margin-inline: auto;
  background: var(--text-tertiary);
}

.mobile-connector::after {
  position: absolute;
  bottom: 0;
  left: -3px;
  width: 6px;
  height: 6px;
  border-right: 1px solid var(--text-secondary);
  border-bottom: 1px solid var(--text-secondary);
  content: '';
  transform: rotate(45deg);
}

.mobile-connector::before {
  position: absolute;
  top: 0;
  left: -2px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--text-primary);
  content: '';
  animation: mobile-packet 2.8s ease-in-out infinite;
}

.mobile-dependencies-label {
  margin: 20px 0 9px;
  color: var(--text-tertiary);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.mobile-dependencies {
  display: grid;
  gap: 8px;
  border-left: 1px solid var(--text-tertiary);
  margin-left: 10px;
  padding-left: 15px;
}

.mobile-dependencies .mobile-node {
  position: relative;
}

.mobile-dependencies .mobile-node::before {
  position: absolute;
  top: 50%;
  right: 100%;
  width: 16px;
  border-top: 1px solid var(--text-tertiary);
  content: '';
}

.mobile-dependencies .mobile-node::after {
  position: absolute;
  top: calc(50% - 3px);
  left: -4px;
  width: 5px;
  height: 5px;
  border-top: 1px solid var(--text-secondary);
  border-right: 1px solid var(--text-secondary);
  content: '';
  transform: rotate(45deg);
}

.architecture-diagram {
  overflow: visible;
  height: auto;
}

.architecture-route {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: route-draw 900ms ease-out forwards;
}

.route-proxy {
  animation-delay: 180ms;
}

.route-postgres {
  animation-delay: 360ms;
}

.route-redis {
  animation-delay: 480ms;
}

.route-storage {
  animation-delay: 600ms;
}

.architecture-node rect:first-child {
  fill: var(--color-surface);
  stroke: var(--color-border);
  stroke-width: 1;
  transition: fill 500ms ease, stroke 500ms ease;
}

.architecture-node text {
  font-family: var(--font-sans);
}

.node-index {
  fill: var(--text-tertiary);
  font-family: var(--font-mono) !important;
  font-size: 10px;
  letter-spacing: 0.08em;
}

.node-label {
  fill: var(--text-primary);
  font-size: 16px;
  font-weight: 600;
}

.node-detail {
  fill: var(--text-secondary);
  font-family: var(--font-mono) !important;
  font-size: 12px;
}

.node-icon {
  fill: none;
  stroke: var(--text-primary);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.2;
}

.icon-dot {
  fill: var(--text-primary);
  stroke: none;
}

.node-api rect:first-child {
  fill: var(--color-soft-accent);
  stroke: var(--text-tertiary);
}

.node-proxy rect:first-child {
  animation: node-arrival 4.8s ease-in-out 1.8s infinite;
}

.node-api rect:first-child {
  animation: node-arrival 4.8s ease-in-out 2.4s infinite;
}

.node-postgres rect:first-child {
  animation: node-arrival 4.8s ease-in-out 3s infinite;
}

.node-redis rect:first-child {
  animation: node-arrival 4.8s ease-in-out 3.3s infinite;
}

.node-storage rect:first-child {
  animation: node-arrival 4.8s ease-in-out 3.6s infinite;
}

.diagram-note {
  fill: var(--text-tertiary);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
}

@keyframes route-draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes node-arrival {
  0%, 74%, 100% {
    fill: var(--color-surface);
    stroke: var(--color-border);
  }
  82% {
    fill: var(--color-soft-accent);
    stroke: var(--text-tertiary);
  }
}

@keyframes mobile-packet {
  0%, 10% {
    transform: translateY(0);
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
  85%, 100% {
    transform: translateY(17px);
    opacity: 0;
  }
}

@keyframes mobile-node-arrival {
  0%, 74%, 100% {
    border-color: var(--color-border);
    background: var(--color-surface);
  }
  82% {
    border-color: var(--text-tertiary);
    background: var(--color-soft-accent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .architecture-route {
    animation: none;
    stroke-dashoffset: 0;
  }

  .architecture-packets {
    display: none;
  }

  .architecture-node rect:first-child {
    animation: none;
  }

  .mobile-connector::before,
  .mobile-node {
    animation: none;
  }
}
</style>
