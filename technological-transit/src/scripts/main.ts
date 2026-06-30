function setupMobileNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>(".site-header__toggle");
  const nav = document.querySelector<HTMLElement>(".site-header__nav");
  const main = document.querySelector<HTMLElement>("main");
  const footer = document.querySelector<HTMLElement>(".site-footer");
  const logo = document.querySelector<HTMLElement>(".site-header .logo");
  if (!toggle || !nav) return;

  const mobileQuery = window.matchMedia("(max-width: 768px)");
  const focusableSelector =
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  let previousFocus: HTMLElement | null = null;

  function isOpen(): boolean {
    return nav.classList.contains("is-open");
  }

  function getTrapFocusables(): HTMLElement[] {
    const inNav = [...nav.querySelectorAll<HTMLElement>(focusableSelector)];
    return [toggle, ...inNav];
  }

  function syncInertState(): void {
    if (!mobileQuery.matches) {
      nav.removeAttribute("inert");
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      logo?.removeAttribute("inert");
      document.body.classList.remove("nav-scroll-lock");
      return;
    }

    if (isOpen()) {
      nav.removeAttribute("inert");
      main?.setAttribute("inert", "");
      footer?.setAttribute("inert", "");
      logo?.setAttribute("inert", "");
    } else {
      nav.setAttribute("inert", "");
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      logo?.removeAttribute("inert");
    }
  }

  function openNav(): void {
    if (!mobileQuery.matches || isOpen()) return;

    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fechar menu");
    document.body.classList.add("nav-scroll-lock");
    syncInertState();

    const firstNavItem = nav.querySelector<HTMLElement>(focusableSelector);
    firstNavItem?.focus();
  }

  function closeNav(returnFocus = true): void {
    if (!isOpen()) return;

    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    document.body.classList.remove("nav-scroll-lock");
    syncInertState();

    if (returnFocus && previousFocus) {
      previousFocus.focus();
    }
    previousFocus = null;
  }

  toggle.addEventListener("click", () => {
    if (!mobileQuery.matches) return;
    if (isOpen()) {
      closeNav(true);
    } else {
      openNav();
    }
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeNav(false));
  });

  document.addEventListener("keydown", (event) => {
    if (!isOpen() || !mobileQuery.matches) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeNav(true);
      return;
    }

    if (event.key !== "Tab") return;

    const focusables = getTrapFocusables();
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  });

  mobileQuery.addEventListener("change", () => {
    if (!mobileQuery.matches) {
      closeNav(false);
    }
    syncInertState();
  });

  syncInertState();
}

function setupScrollSpy(): void {
  const links = document.querySelectorAll<HTMLAnchorElement>(
    '.site-header__link[href^="#"]',
  );
  const sections = [...links]
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter((section): section is HTMLElement => section !== null);

  if (sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => {
          const href = link.getAttribute("href");
          link.classList.toggle("is-active", href === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
  );

  sections.forEach((section) => observer.observe(section));
}

function setupReveal(): void {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  if (items.length === 0) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  items.forEach((item) => observer.observe(item));
}

function getFieldErrorElement(
  input: HTMLInputElement | HTMLTextAreaElement,
): HTMLElement | null {
  const describedBy = input.getAttribute("aria-describedby");
  if (describedBy) {
    const linked = document.getElementById(describedBy);
    if (linked?.classList.contains("field__error")) return linked;
  }

  const field = input.closest(".field");
  return field?.querySelector<HTMLElement>(".field__error") ?? null;
}

function showFieldError(input: HTMLInputElement | HTMLTextAreaElement, message: string): void {
  input.setAttribute("aria-invalid", "true");
  const error = getFieldErrorElement(input);
  if (!error) return;

  const errorId = error.id || `${input.id}-error`;
  error.id = errorId;
  if (!input.getAttribute("aria-describedby")) {
    input.setAttribute("aria-describedby", errorId);
  }

  error.textContent = message;
  error.hidden = false;
  error.setAttribute("role", "alert");
}

function clearFieldError(input: HTMLInputElement | HTMLTextAreaElement): void {
  input.removeAttribute("aria-invalid");
  const error = getFieldErrorElement(input);
  if (!error) return;

  error.textContent = "";
  error.hidden = true;
  error.removeAttribute("role");
}

function validateEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function setupForms(): void {
  document.querySelectorAll<HTMLFormElement>("[data-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;

      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "input, textarea",
      ).forEach((input) => clearFieldError(input));

      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]").forEach(
        (input) => {
          if (!input.value.trim()) {
            showFieldError(input, "Este campo é obrigatório.");
            valid = false;
            return;
          }
          if (input.type === "email" && !validateEmail(input.value.trim())) {
            showFieldError(input, "Informe um e-mail válido.");
            valid = false;
          }
        },
      );

      const status = form.querySelector<HTMLElement>(".form-status");
      if (!valid) {
        if (status) {
          status.textContent = "Revise os campos destacados.";
          status.className = "form-status form-status--error";
        }
        const firstInvalid = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
          "[aria-invalid='true']",
        );
        firstInvalid?.focus();
        return;
      }

      if (status) {
        status.textContent = "Mensagem enviada com sucesso. Em breve entraremos em contato.";
        status.className = "form-status form-status--success";
      }
      form.reset();
    });
  });
}

setupMobileNav();
setupScrollSpy();
setupReveal();
setupForms();
