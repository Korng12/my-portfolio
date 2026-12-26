import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'node:path'
import { defineConfig, type ResolvedConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { projects } from './src/data/projects'

function projectEntryPages() {
  let outDir = ''
  return {
    name: 'project-entry-pages',
    apply: 'build' as const,
    configResolved(config: ResolvedConfig) { outDir = resolve(config.root, config.build.outDir) },
    async closeBundle() {
      const html = await readFile(resolve(outDir, 'index.html'), 'utf8')
      const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
      await writeFile(resolve(outDir, '404.html'), html)
      for (const project of projects) {
        const title = escape(`${project.name} — Engineering Case Study | Mengkong`)
        const description = escape(project.subtitle)
        const page = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
        const directory = resolve(outDir, 'projects', project.slug)
        await mkdir(directory, { recursive: true })
        await writeFile(resolve(directory, 'index.html'), page)
      }
    }
  }
}

export default defineConfig({
  plugins: [vue(), projectEntryPages()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }
})
