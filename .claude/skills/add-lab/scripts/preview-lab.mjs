// Shows one lab in every lesson that uses it, in a copy of the project, so a
// lab under construction never breaks a page that somebody else is using.
// Usage: node preview-lab.mjs <lab-id> <port> <new-folder>
// Then open /preview/ and /en/preview/. Saving a file of the lab updates them.
import { spawn } from 'node:child_process'
import {
  constants,
  cpSync,
  existsSync,
  mkdirSync,
  rmSync,
  watch,
  writeFileSync,
} from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'

const root = join(import.meta.dirname, '../../../..')

const [id = '', port = '', target = ''] = process.argv.slice(2)
const copy = resolve(target)
const isUsable =
  existsSync(join(root, `components/labs/${id}-lab.tsx`)) &&
  Number(port) > 0 &&
  target !== '' &&
  !existsSync(copy) &&
  !`${copy}${sep}`.startsWith(`${root}${sep}`)
if (!isUsable) {
  console.error('Usage: node preview-lab.mjs <lab-id> <port> <new-folder>')
  console.error('The folder must not exist yet, nor be inside the project.')
  process.exit(2)
}

const name = id.replace(/(^|-)(\w)/g, (_, _dash, letter) =>
  letter.toUpperCase(),
)
const page = (locale) => `
import { ${name}Lab } from '@/components/labs/${id}-lab'
import { LAB_USES } from '@/lib/testing/lab-sample'

const labs = LAB_USES.flatMap(({ lesson, section, spec }) =>
  spec.id === '${id}'
    ? [
        <section key={[lesson, section].join()} className='grid grid-cols-[minmax(0,1fr)] gap-3'>
          <h2 className='font-mono text-sm'>{lesson} {section}</h2>
          <${name}Lab spec={spec} locale='${locale}' />
        </section>,
      ]
    : [],
)

const PreviewPage = () => (
  <div className='mx-auto grid max-w-214 grid-cols-[minmax(0,1fr)] gap-12 px-[min(1.25rem,6.25vw)] py-8'>
    {labs.length > 0
      ? labs
      : 'No lesson uses ${id}. Put its settings in lib/testing/lab-samples/${id}--<lesson>.json and start this script again.'}
  </div>
)

export default PreviewPage
`

// A copy on write where the disk has it, so node_modules costs no space.
const copyOver = (from, to) =>
  cpSync(from, to, {
    recursive: true,
    force: true,
    verbatimSymlinks: true,
    mode: constants.COPYFILE_FICLONE,
    filter: (path) => !/^(\.next|out)(\/|$)/.test(relative(root, path)),
  })

console.log(`Copying the project to ${copy}`)
copyOver(root, copy)
for (const [locale, edition] of [
  ['es', '(es)'],
  ['en', 'en'],
]) {
  const file = join(copy, 'app', edition, 'preview/page.tsx')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(locale))
}

const OWN = [
  ['lib/labs', `${id}${sep}`],
  ['hooks', `use-${id}-`],
  ['components/labs', `${id}-`],
  ['lib/testing/lab-samples', `${id}--`],
]
for (const [folder, start] of OWN) {
  if (!existsSync(join(root, folder))) continue
  watch(join(root, folder), { recursive: true }, (_, changed) => {
    if (!changed?.startsWith(start)) return
    const from = join(root, folder, changed)
    const to = join(copy, folder, changed)
    if (existsSync(from)) copyOver(from, to)
    else rmSync(to, { recursive: true, force: true })
  })
}

const server = spawn(
  join(copy, 'node_modules/.bin/next'),
  ['dev', '--port', port],
  { cwd: copy, stdio: 'inherit' },
)
const stop = () => server.kill('SIGTERM')
process.on('SIGINT', stop)
process.on('SIGTERM', stop)
server.on('exit', () => {
  rmSync(copy, { recursive: true, force: true })
  process.exit()
})
