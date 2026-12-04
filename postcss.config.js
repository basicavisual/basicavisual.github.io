
module.exports = {
  parser: 'postcss-scss',
  plugins: [
    require('postcss-scss'),
    require('tailwindcss'),
    require('autoprefixer'),
    ...(process.env.JEKYLL_ENV == "production"
      ? [require('cssnano')({ preset: 'default' })]
      : [])
  ]
}