import {artwork} from './embedded-art.js';
// Only warm the next likely interaction. Do not enqueue the rest of the catalogue.
const nextImages = {
  home: ['0cd6e.lossless.webp','3cc85.svg'],
  prepare: ['714b7.webp','6a300.svg','f84c9.svg','3fb59.webp'],
  scan: ['3fb59.webp','53f2e.webp','55cd5.webp','4d107.svg'],
  found: ['4fdce.lossless.webp','400e9.lossless.webp','c573c.png'],
  connecting: ['4fdce.lossless.webp','400e9.lossless.webp','6c973.svg','a317e.svg'],
  family: ['cat-welcome-transparent.webp','de35f.webp','1dabe.png','f1d20.png'],
  name: ['cat-new-main.png','cat-welcome-wave-24fps.webp'],
  welcome: ['cat-new-main.png','cat-upgrade-transparent.lossless.webp'],
  dashboard: ['monitor/db8d9277f5aec4a5.webp','cat-new-main.png','91b8e.png'],
  'cat-detail': ['monitor/db8d9277f5aec4a5.webp'],
  'seat-detail': ['seat-tilt-recline/001.png','seat-tilt-recline/002.png'],
  'monitor-detail': ['monitor/b0796944ae1a4f9d.svg','monitor/597570b2c1d5330a.svg'],
  'scenes-empty': ['91b8e.png'],
};
let generation=0;
const retained=new Map();
export function anticipate(route) {
  const ticket=++generation;
  const queue=[...(nextImages[route]||[])];
  if(navigator.connection?.saveData)queue.splice(1);
  function pump(){
    if(ticket!==generation||!queue.length||document.hidden)return;
    const url=artwork('assets/'+queue.shift());
    if(retained.has(url)){pump();return;}
    const img=new Image();
    img.decoding='async';img.fetchPriority='low';
    img.onload=()=>{retained.set(url,img);if(retained.size>10)retained.delete(retained.keys().next().value);pump()};
    img.onerror=pump;img.src=url;
  }
  pump();pump();
}
