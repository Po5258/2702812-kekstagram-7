import { createPhotos } from './data.js';
import { renderPictures } from './render-pictures.js';

const simulatedPhotos = createPhotos();
renderPictures(simulatedPhotos);
