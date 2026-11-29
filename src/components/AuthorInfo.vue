<template lang="pug">
.row.pb-2
  .col
    p.mb-2 BBoxes are in the format
      code.ms-2 [minLon, minLat, maxLon, maxLat]
    .d-flex.justify-content-between.align-items-center
      div
        p.mb-0 #[i.bi.bi-laptop] Made by #[a.fw-bold(href="https://alrico.es", target="_blank") Alberto Rico]
      div
        p.mb-0 Code on
          a.ms-2(
            href="https://github.com/alrico88/Simple-BBox",
            target="_blank"
          ) #[i.bi.bi-github] Github
</template>
