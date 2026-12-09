import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// The portfolio's shared fonts and resets, so this week sits in the same diary as the others.
import '../../assets/drawer/base.css';
import { ProjectGallery } from '../gallery/ProjectGallery.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProjectGallery />
  </StrictMode>
);
