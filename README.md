# Portfolio Website

My portfolio, built as a macOS-style desktop and drawn in pencil: draggable and resizable windows, a magnifying Dock, a menu bar, search (Ctrl/Cmd + K), a working terminal, and live project demos. The desktop is paper, so visitors can draw on it. It also has two desktop pets (Pointer the dog and Null the cat), an arcade, and nine hidden secrets. On phones it becomes a home screen with full-screen apps.  

**Live Site:** [ashishguleria.vercel.app](https://ashishguleria.vercel.app)  
**Repository:** [GitHub](https://github.com/ashishguleria04/portfolio-website-2)  

---

## Tech Stack

- **Frontend:** React, Vite  
- **Styling:** Tailwind CSS, Framer Motion  
- **Deployment:** Vercel  

---

## Where things live

- `src/data/portfolio.tsx`: all content (work, education, projects, skills, links)
- `src/data/fun.ts`: jokes, fun facts, Instagram handles and the contents of the Trash
- `src/desktop/pencil.ts`: the pencil itself (strokes, hatching, paper grain); `drawings.ts`, `sprites.ts` and `scene.ts` draw with it
- `src/desktop/`: the desktop shell (windows, Dock, menu bar, search)
- `src/desktop/apps/`: one file per app window

---

## Setup Instructions

1. **Clone the repository**

   ```bash
   git clone https://github.com/ashishguleria04/portfolio-website-2.git
   cd portfolio-website-2
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview production build**

   ```bash
   npm run preview
   ```

## License

This project is licensed under the MIT License.


[def]: https://ashishguleria.tech/