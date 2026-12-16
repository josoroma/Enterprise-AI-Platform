const PIECES: Record<string, string> = {
  '**/': '(?:.*/)?',
  '**': '.*',
  '*': '[^/]*',
  '?': '[^/]',
  '{': '(?:',
  ',': '|',
  '}': ')',
}

/**
 * Whether a pattern of `paths` matches a file, with the rules of the
 * documentation: `**` crosses folders, `*` does not, braces hold options, and a
 * pattern without a slash matches in any folder. Both start at the root of the
 * project.
 */
export const matchesGlob = (glob: string, file: string): boolean => {
  const anchored = glob.includes('/') ? glob.replace(/^\//, '') : `**/${glob}`
  const source = anchored.replace(
    /\*\*\/|\*\*|[*?{},]|[.+^$()|[\]\\]/g,
    (piece) => PIECES[piece] ?? `\\${piece}`,
  )
  return new RegExp(`^${source}$`).test(file)
}
