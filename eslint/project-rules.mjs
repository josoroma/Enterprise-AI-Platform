/**
 * Project rules that Prettier, TypeScript and the Next.js preset cannot check.
 * Each one enforces a line marked **lint** in `.claude/rules/`. Change both
 * together, and extend `project-rules.test.ts`.
 */
import path from 'node:path'

const SOURCE_ROOTS = ['app', 'components', 'hooks', 'lib']
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const ROUTE_FOLDER =
  /^(?:\([a-z0-9-]+\)|\[[a-zA-Z]+\]|[a-z0-9]+(?:-[a-z0-9]+)*)$/

/** Files Next.js loads by name. Only these may use a default export. */
const NEXT_FILES = new Set([
  'page',
  'layout',
  'not-found',
  'global-not-found',
  'error',
  'global-error',
  'loading',
  'template',
  'sitemap',
  'robots',
  'manifest',
  'icon',
  'apple-icon',
  'opengraph-image',
])

/** React hooks that hold state or run effects. They belong in hooks/. */
const STATEFUL = new Set([
  'useState',
  'useReducer',
  'useEffect',
  'useLayoutEffect',
  'useInsertionEffect',
  'useRef',
  'useMemo',
  'useCallback',
  'useSyncExternalStore',
  'useTransition',
  'useOptimistic',
  'useActionState',
])

const RAW_HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/
const PALETTE_CLASS =
  /(?:^|[\s:])(?:bg|text|border|ring|fill|stroke|from|via|to|outline|decoration|divide|shadow|accent|caret)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d{2,3})?(?:\/\d+)?(?=$|\s)/

const toPascal = (kebab) =>
  kebab
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

const toCamel = (kebab) => {
  const pascal = toPascal(kebab)
  return pascal.charAt(0).toLowerCase() + pascal.slice(1)
}

const describe = (context) => {
  const relative = path
    .relative(context.cwd, context.filename)
    .split(path.sep)
    .join('/')
  const segments = relative.split('/')
  const file = segments.at(-1) ?? ''
  const root = segments[0] ?? ''
  return {
    relative,
    root,
    folders: segments.slice(0, -1),
    base: file.replace(/(?:\.test)?\.[cm]?[jt]sx?$/, ''),
    isTsx: /\.tsx$/.test(file),
    isTest: /\.test\.[cm]?[jt]sx?$/.test(file),
    isSource: SOURCE_ROOTS.includes(root),
  }
}

const rule = (description, messages, create) => ({
  meta: { type: 'problem', docs: { description }, schema: [], messages },
  create,
})

const isComponentFile = (file) =>
  file.root === 'components' && file.isTsx && !file.isTest

/** Names a module exports at run time, with the node that declares each. */
const runtimeExports = (program) =>
  program.body.flatMap((statement) => {
    if (statement.type !== 'ExportNamedDeclaration') return []
    if (statement.exportKind === 'type') return []
    const { declaration } = statement
    if (!declaration)
      return statement.specifiers.map((item) => ({
        name: item.exported.name,
        node: item,
      }))
    if (declaration.type === 'VariableDeclaration')
      return declaration.declarations.map((item) => ({
        name: item.id.name,
        node: item,
      }))
    if (/^TS/.test(declaration.type)) return []
    return [{ name: declaration.id?.name, node: declaration }]
  })

const fileNames = rule(
  'Kebab-case files and folders; hook files start with use-.',
  {
    file: 'Use a kebab-case file name instead of "{{name}}".',
    folder: 'Use a kebab-case folder name instead of "{{name}}".',
    hook: 'Files in hooks/ are named use-<name>.ts.',
    component: 'components/ holds .tsx files. Move this file to lib/.',
  },
  (context) => {
    const file = describe(context)
    if (!file.isSource) return {}
    return {
      Program(node) {
        if (!KEBAB.test(file.base))
          context.report({ node, messageId: 'file', data: { name: file.base } })
        for (const name of file.folders)
          if (!(file.root === 'app' ? ROUTE_FOLDER : KEBAB).test(name))
            context.report({ node, messageId: 'folder', data: { name } })
        if (file.root === 'hooks' && !file.base.startsWith('use-'))
          context.report({ node, messageId: 'hook' })
        if (file.root === 'components' && !file.isTsx)
          context.report({ node, messageId: 'component' })
      },
    }
  },
)

const namedExports = rule(
  'Named exports, except in the files Next.js loads by name.',
  {
    named:
      'Use a named export. Only page, layout and the other files Next.js loads by name export a default.',
  },
  (context) => {
    const file = describe(context)
    if (!file.isSource) return {}
    if (file.root === 'app' && NEXT_FILES.has(file.base)) return {}
    return {
      ExportDefaultDeclaration(node) {
        context.report({ node, messageId: 'named' })
      },
    }
  },
)

const aliasImports = rule(
  'Import through the @/ alias.',
  { alias: 'Import "{{source}}" through the @/ alias.' },
  (context) => {
    const file = describe(context)
    if (!file.isSource) return {}
    const check = (node) => {
      const source = node.source?.value
      if (typeof source !== 'string' || !/^\.\.?\//.test(source)) return
      if (source.endsWith('.css')) return
      context.report({
        node: node.source,
        messageId: 'alias',
        data: { source },
      })
    }
    return {
      ImportDeclaration: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
      ImportExpression: check,
    }
  },
)

const oneComponent = rule(
  'A component file exports one component, named after the file.',
  {
    name: 'Export one component named {{name}} from this file; found "{{found}}".',
    missing: 'Export the component {{name}} from this file.',
    helper:
      'Only the component lives here. Move "{{name}}" to lib/ (data, pure functions) or hooks/ (state).',
  },
  (context) => {
    const file = describe(context)
    if (!isComponentFile(file)) return {}
    const expected = toPascal(file.base)
    // UI SDK wrappers expose a family of parts: Dialog, DialogTitle…
    const isUi = file.relative.startsWith('components/ui/')
    return {
      Program(node) {
        const exported = runtimeExports(node)
        if (!exported.some((item) => item.name === expected))
          context.report({
            node,
            messageId: 'missing',
            data: { name: expected },
          })
        for (const item of exported) {
          if (item.name === expected) continue
          if (isUi && item.name?.startsWith(expected)) continue
          context.report({
            node: item.node,
            messageId: 'name',
            data: { name: expected, found: item.name ?? 'anonymous' },
          })
        }
        if (isUi) return
        // next/dynamic only splits the code when it is called outside a component.
        const isSplit = (item) => item.init?.callee?.name === 'dynamic'
        for (const statement of node.body) {
          const names =
            statement.type === 'VariableDeclaration'
              ? statement.declarations
                  .filter((item) => !isSplit(item))
                  .map((item) => item.id.name)
              : statement.type === 'FunctionDeclaration'
                ? [statement.id.name]
                : []
          for (const name of names)
            context.report({
              node: statement,
              messageId: 'helper',
              data: { name },
            })
        }
      },
    }
  },
)

const statelessComponents = rule(
  'Components render. State, effects and stores live in hooks/.',
  {
    react: 'Move {{name}} into a hook in hooks/ that returns what to render.',
    store: 'Read the progress store through a hook in hooks/.',
  },
  (context) => {
    const file = describe(context)
    if (!isComponentFile(file)) return {}
    return {
      ImportDeclaration(node) {
        if (node.importKind === 'type') return
        const source = node.source.value
        if (/^zustand(?:\/|$)/.test(source) || /\/store$/.test(source))
          context.report({ node, messageId: 'store' })
        if (source !== 'react') return
        for (const item of node.specifiers)
          if (
            item.type === 'ImportSpecifier' &&
            STATEFUL.has(item.imported.name)
          )
            context.report({
              node: item,
              messageId: 'react',
              data: { name: item.imported.name },
            })
      },
      MemberExpression(node) {
        if (
          node.object.type === 'Identifier' &&
          node.object.name === 'React' &&
          node.property.type === 'Identifier' &&
          STATEFUL.has(node.property.name)
        )
          context.report({
            node,
            messageId: 'react',
            data: { name: node.property.name },
          })
      },
    }
  },
)

const oneHook = rule(
  'A hook file exports one hook, named after the file.',
  { name: 'Export only {{name}} from this file.' },
  (context) => {
    const file = describe(context)
    if (file.root !== 'hooks' || file.isTest) return {}
    const expected = toCamel(file.base)
    return {
      Program(node) {
        const exported = runtimeExports(node)
        if (exported.length !== 1 || exported[0].name !== expected)
          context.report({ node, messageId: 'name', data: { name: expected } })
      },
    }
  },
)

const deterministicRender = rule(
  'Rendering gives the same result every time.',
  {
    clock:
      'Reading the clock here breaks hydration. Read it in an event handler or effect in hooks/ and pass it in.',
    random:
      'Math.random() makes rendering unpredictable. Use the seeded helpers in lib/random.',
  },
  (context) => {
    const file = describe(context)
    if (!file.isSource || file.isTest) return {}
    return {
      CallExpression(node) {
        const { callee } = node
        if (callee.type !== 'MemberExpression') return
        const name = `${callee.object.name}.${callee.property.name}`
        if (name === 'Math.random')
          context.report({ node, messageId: 'random' })
        if (name === 'Date.now' && file.root !== 'hooks')
          context.report({ node, messageId: 'clock' })
      },
      NewExpression(node) {
        if (
          node.callee.name === 'Date' &&
          node.arguments.length === 0 &&
          file.root !== 'hooks'
        )
          context.report({ node, messageId: 'clock' })
      },
    }
  },
)

const serverOnlyContent = rule(
  'The catalog and the lesson files stay out of the browser bundle.',
  {
    server:
      'Only server files in app/, lib/catalog and lib/content import {{source}}. From anywhere else it can reach the browser and ship every lesson to every page. Pass the data down as props.',
    testing: 'Only tests import {{source}}.',
  },
  (context) => {
    const file = describe(context)
    if (!file.isSource || file.isTest) return {}
    // Naming the folders, instead of looking for client files, also stops a
    // lib/ helper from carrying the content into a hook or a component.
    let mayImport = /^(?:app|lib\/(?:catalog|content|testing))\//.test(
      file.relative,
    )
    const isTesting = file.relative.startsWith('lib/testing/')
    const check = (node) => {
      const source = node.source?.value
      if (!isTesting && /^@\/lib\/testing\//.test(source))
        context.report({ node, messageId: 'testing', data: { source } })
      const isContent =
        source === '@/lib/catalog/constants' ||
        /^@\/lib\/content\/[^/]+\/.+/.test(source)
      const isType = node.importKind === 'type' || node.exportKind === 'type'
      if (!mayImport && isContent && !isType)
        context.report({ node, messageId: 'server', data: { source } })
    }
    return {
      Program(node) {
        mayImport &&= !node.body.some(
          (statement) => statement.directive === 'use client',
        )
      },
      ImportDeclaration: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
      ImportExpression: check,
    }
  },
)

/** Zod schemas, and the files that say what is wrong with a lesson or a lab. */
const CHECKS =
  /^(?:zod|@\/lib\/content\/(?:schema|issues)|@\/lib\/labs\/(?:settings|(?:[^/]+\/)?(?:schema|issues)))$/

const checksStayOut = rule(
  'What only checks a lesson or a lab stays out of the browser bundle.',
  {
    check:
      '{{source}} only checks data, and from here it can reach the browser. Import its types with `import type`. Logic a lab needs goes in its utils.ts.',
  },
  (context) => {
    const file = describe(context)
    if (!file.isSource || file.isTest) return {}
    const isCheck = /^lib\/labs\/settings\.ts$|\/(?:schema|issues)\.ts$/.test(
      file.relative,
    )
    if (isCheck || /^lib\/(?:catalog|testing)\//.test(file.relative)) return {}
    const check = (node) => {
      const source = node.source?.value
      const isType = node.importKind === 'type' || node.exportKind === 'type'
      if (CHECKS.test(source) && !isType)
        context.report({ node, messageId: 'check', data: { source } })
    }
    return {
      ImportDeclaration: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
      ImportExpression: check,
    }
  },
)

/** Whether a value is part of an `href`, where `#add` is an element's id. */
const isInHref = (node) => {
  let owner = node.parent
  while (owner && owner.type !== 'JSXAttribute') owner = owner.parent
  return owner?.name.name === 'href'
}

const themeColors = rule(
  'Colors come from the theme tokens.',
  {
    color:
      'Use a theme token (bg-card, text-muted-foreground, fill-primary…) instead of "{{found}}".',
  },
  (context) => {
    const file = describe(context)
    if (!file.isSource || file.isTest) return {}
    // The logo keeps the exact artwork of docs/design/design-common.md.
    if (file.relative === 'components/layout/josoroma-logo.tsx') return {}
    if (!file.isTsx && !file.relative.endsWith('/styles.ts')) return {}
    const check = (node, text) => {
      const found = RAW_HEX.exec(text) ?? PALETTE_CLASS.exec(text)
      if (found && !/^https?:/i.test(text.trim()) && !isInHref(node))
        context.report({
          node,
          messageId: 'color',
          data: { found: found[0].trim() },
        })
    }
    return {
      Literal(node) {
        if (typeof node.value === 'string') check(node, node.value)
      },
      TemplateElement(node) {
        check(node, node.value.raw)
      },
    }
  },
)

export const projectRules = {
  meta: { name: 'project-rules', version: '1.0.0' },
  rules: {
    'file-names': fileNames,
    'named-exports': namedExports,
    'alias-imports': aliasImports,
    'one-component': oneComponent,
    'stateless-components': statelessComponents,
    'one-hook': oneHook,
    'deterministic-render': deterministicRender,
    'server-only-content': serverOnlyContent,
    'checks-stay-out': checksStayOut,
    'theme-colors': themeColors,
  },
}
