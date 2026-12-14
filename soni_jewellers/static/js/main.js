(() => {
  const dataEl = document.getElementById("site-data");
  if (!dataEl) return;

  const { pieces, contact, imageBase } = JSON.parse(dataEl.textContent);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Scroll progress bar
  const progressBar = document.getElementById("scrollProgress");
  if (progressBar) {
    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${pct}%`;
    }, { passive: true });
  }

  // 2. Subtle desktop silver-light cursor glow
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && !reducedMotion) {
    window.addEventListener("mousemove", (e) => {
      cursorGlow.style.opacity = "1";
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });
  }

  // 3. IntersectionObserver scroll reveals
  const revealItems = document.querySelectorAll(".reveal");
  if (!reducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Gallery category filtering
  const filterPills = document.querySelectorAll(".filter-pill");
  const pieceCards = document.querySelectorAll(".piece-card");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const selected = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");

      pieceCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // 5. Interactive Piece Detail Modal
  const modal = document.getElementById("pieceModal");
  const modalClose = document.getElementById("modalClose");
  const modalMedia = document.getElementById("modalMedia");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalPurity = document.getElementById("modalPurity");
  const modalFinish = document.getElementById("modalFinish");
  const modalDimensions = document.getElementById("modalDimensions");
  const modalEdition = document.getElementById("modalEdition");
  const modalMakerNote = document.getElementById("modalMakerNote");
  const modalEmailBtn = document.getElementById("modalEmailBtn");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");
  const modalCounter = document.getElementById("modalCounter");

  let activeIndex = 0;

  function renderModal(index) {
    activeIndex = (index + pieces.length) % pieces.length;
    const piece = pieces[activeIndex];

    if (piece.image) {
      modalMedia.innerHTML = `<img src="${imageBase}${piece.image}" alt="${piece.title}" />`;
    } else {
      modalMedia.innerHTML = `
        <div class="art-placeholder" aria-hidden="true">
          <svg viewBox="0 0 220 220" class="silver-emblem">
            <circle cx="110" cy="110" r="70" fill="none" stroke="rgba(214,220,229,0.5)" stroke-width="1.2" />
            <circle cx="110" cy="110" r="46" fill="none" stroke="rgba(242,244,247,0.85)" stroke-width="2.5" />
          </svg>
          <span class="placeholder-caption">${piece.title} · Photo Slot</span>
        </div>
      `;
    }

    modalCategory.textContent = piece.category_label;
    modalTitle.textContent = piece.title;
    modalDescription.textContent = piece.description;
    modalPurity.textContent = piece.purity;
    modalFinish.textContent = piece.finish;
    modalDimensions.textContent = piece.dimensions;
    modalEdition.textContent = piece.edition;
    modalMakerNote.textContent = piece.maker_note;

    const subject = encodeURIComponent(`Inquiry regarding ${piece.title} — ${contact.brand}`);
    const body = encodeURIComponent(
      `Hello ${contact.brand},\n\nI would like to discuss "${piece.title}" (or a personalized silver variation).\n\nBest regards,`
    );
    modalEmailBtn.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    modalCounter.textContent = `${activeIndex + 1} / ${pieces.length}`;
  }

  function openModalById(pieceId) {
    const idx = pieces.findIndex((p) => p.id === pieceId);
    if (idx === -1) return;
    renderModal(idx);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => modal.classList.add("is-open"));
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      modal.hidden = true;
    }, 260);
  }

  document.querySelectorAll(".open-piece-modal").forEach((trigger) => {
    trigger.addEventListener("click", () => openModalById(trigger.dataset.pieceId));
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModalById(trigger.dataset.pieceId);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalPrev) modalPrev.addEventListener("click", () => renderModal(activeIndex - 1));
  if (modalNext) modalNext.addEventListener("click", () => renderModal(activeIndex + 1));

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") renderModal(activeIndex - 1);
    if (e.key === "ArrowRight") renderModal(activeIndex + 1);
  });

  // 6. Click-to-copy for Phone & Email
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        const original = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = original; }, 1600);
      } catch {
        btn.textContent = "Error";
      }
    });
  });
})();