import glsl from 'vite-plugin-glsl'
export default {
    base: '/threejs-glsl-no1-2/',  // GitHub Pages用など
    build: {
      outDir: 'docs',
    },
    plugins: [glsl()]
}
