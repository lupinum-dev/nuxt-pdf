const frameworkPackages = ['nuxt', 'vue', 'pdfjs-dist', '@napi-rs/canvas', 'comark']
// Optional peers that one more profile leaves out: the app must still build
// and render, and the feature must fail with its typed error.
const optionalFeaturePackages = ['comark']
// Nuxt 5 is a preview: one pinned alpha, moved by hand. It leaves the server engine to the app.
const previewRange = '^5.0.0-0'
const previewVersions = { nuxt: '5.0.0-alpha.0', nitro: '3.0.261221-rc' }
// The repository's own build tools need TypeScript 5.9, the oldest supported version. New apps have 6.
const newestTypescript = '6.0.3'
const compare = (left, right) => left[0] - right[0] || left[1] - right[1] || left[2] - right[2]

export function consumerVersions(peers, current) {
  const minimum = { ...current }
  for (const name of frameworkPackages) {
    const ranges = peers[name]?.split(' || ').filter(range => `${name}@${range}` !== `nuxt@${previewRange}`).map(range => range.match(/^\^(\d+)\.(\d+)\.(\d+)$/))
    if (!ranges?.length || ranges.some(range => !range)) {
      throw new Error(`Define a consumer profile for unsupported ${name} peer range: ${peers[name]}`)
    }
    const floors = ranges.map(range => range.slice(1).map(Number))
    const installed = current[name]?.match(/^(\d+)\.(\d+)\.(\d+)$/)?.slice(1).map(Number)
    if (!installed || !floors.some((floor) => {
      const upper = floor[0] ? [floor[0] + 1, 0, 0] : floor[1] ? [0, floor[1] + 1, 0] : [0, 0, floor[2] + 1]
      return compare(installed, floor) >= 0 && compare(installed, upper) < 0
    })) throw new Error(`Installed ${name}@${current[name]} is outside the declared peer range.`)
    minimum[name] = floors.sort(compare)[0].join('.')
  }
  const newest = { ...current, typescript: newestTypescript }
  const withoutOptional = Object.fromEntries(Object.entries(newest).filter(([name]) => !optionalFeaturePackages.includes(name)))
  const optional = { name: `without-${optionalFeaturePackages.join('-')}`, versions: withoutOptional }
  const profiles = frameworkPackages.every(name => minimum[name] === current[name])
    ? [{ name: 'current', versions: newest }, optional]
    : [{ name: 'minimum', versions: minimum }, { name: 'current', versions: newest }, optional]
  if (peers.nuxt.split(' || ').includes(previewRange)) {
    profiles.push({ name: 'nuxt-5-preview', versions: { ...newest, ...previewVersions } })
  }
  return profiles
}
