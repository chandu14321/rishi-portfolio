/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from './components/Hero/Hero';
import { MusicPlayer } from './components/ui/MusicPlayer';

export default function App() {
  return (
    <div id="portfolio-app-root" className="min-h-screen w-full select-none">
      <Hero />
      <MusicPlayer 
        src="https://www.youtube.com/watch?v=lCKU-tI-upI&list=PLXiA6J3GRlnPx1V6GFVQpkzGyaCoIgeNN&index=5" 
        coverArt="/worry_cover.jpg"
      />
    </div>
  );
}
